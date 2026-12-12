<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { Plus, ChevronLeft, ChevronRight, Trash2, X } from '@lucide/vue'
import { filmes } from '../data/filmesData'
import type { Filme } from '../types/filmes'
import { usePlaylistStore, type Playlist } from '../stores/usePlaylistStore'
import FilmeCard from '../components/FilmeCard.vue'

const playlistStore = usePlaylistStore()
const { playlists } = storeToRefs(playlistStore)

const filmesPorId = new Map<number, Filme>(filmes.map((filme) => [filme.id, filme]))

function obterFilmesDaPlaylist(playlist: Playlist): Filme[] {
    return playlist.filmesIds
        .map((id) => filmesPorId.get(id))
        .filter((filme): filme is Filme => Boolean(filme))
}

function dividirEmPaginas(lista: Filme[]): Filme[][] {
    const paginas: Filme[][] = []
    for (let i = 0; i < lista.length; i += 4) {
        paginas.push(lista.slice(i, i + 4))
    }
    return paginas
}

// Estado do carrossel contínuo, pausa no hover, salto por página e expansão (Ver Mais)
const posicoes = reactive<Record<number, number>>({})
const alvos = reactive<Record<number, number | null>>({})
const pausadas = reactive<Record<number, boolean>>({})
const expandidas = reactive<Record<number, boolean>>({})
const viewports = new Map<number, HTMLElement>()

function registrarViewport(playlistId: number, el: unknown) {
    if (el instanceof HTMLElement) {
        viewports.set(playlistId, el)
    } else {
        viewports.delete(playlistId)
    }
}

function estaExpandida(playlistId: number): boolean {
    return Boolean(expandidas[playlistId])
}

function alternarExpansao(playlistId: number) {
    expandidas[playlistId] = !expandidas[playlistId]
}

function definirPausa(playlistId: number, valor: boolean) {
    pausadas[playlistId] = valor
}

function paginasParaTrilha(playlist: Playlist): Filme[][] {
    const paginas = dividirEmPaginas(obterFilmesDaPlaylist(playlist))
    if (paginas.length <= 1) return paginas
    return [...paginas, ...paginas]
}

function voltarCarrossel(playlist: Playlist) {
    const viewport = viewports.get(playlist.id)
    const paginas = dividirEmPaginas(obterFilmesDaPlaylist(playlist))
    if (!viewport || paginas.length <= 1) return

    const pageWidth = viewport.clientWidth
    const halfWidth = pageWidth * paginas.length
    if (pageWidth <= 0) return

    let atual = posicoes[playlist.id] ?? 0
    if (atual < 1) {
        atual += halfWidth
        posicoes[playlist.id] = atual
    }
    const paginaAtual = Math.ceil(atual / pageWidth)
    alvos[playlist.id] = Math.max(0, (paginaAtual - 1) * pageWidth)
}

function avancarCarrossel(playlist: Playlist) {
    const viewport = viewports.get(playlist.id)
    const paginas = dividirEmPaginas(obterFilmesDaPlaylist(playlist))
    if (!viewport || paginas.length <= 1) return

    const pageWidth = viewport.clientWidth
    if (pageWidth <= 0) return

    const atual = posicoes[playlist.id] ?? 0
    const paginaAtual = Math.floor(atual / pageWidth)
    alvos[playlist.id] = (paginaAtual + 1) * pageWidth
}

let rafId: number | undefined
let ultimoTempo = 0
const VELOCIDADE_PX_POR_SEG = 28

function animarCarrosseis(tempoAtual: number) {
    const dt = ultimoTempo ? Math.min((tempoAtual - ultimoTempo) / 1000, 0.05) : 0
    ultimoTempo = tempoAtual

    for (const playlist of playlists.value) {
        if (estaExpandida(playlist.id)) continue
        const paginas = dividirEmPaginas(obterFilmesDaPlaylist(playlist))
        if (paginas.length <= 1) {
            posicoes[playlist.id] = 0
            continue
        }

        const viewport = viewports.get(playlist.id)
        if (!viewport || viewport.clientWidth <= 0) continue

        const halfWidth = viewport.clientWidth * paginas.length
        let pos = posicoes[playlist.id] ?? 0
        const alvo = alvos[playlist.id]

        if (alvo !== undefined && alvo !== null) {
            const diff = alvo - pos
            if (Math.abs(diff) <= 1) {
                pos = ((alvo % halfWidth) + halfWidth) % halfWidth
                alvos[playlist.id] = null
            } else {
                pos += diff * Math.min(1, dt * 10)
            }
        } else if (!pausadas[playlist.id]) {
            pos += VELOCIDADE_PX_POR_SEG * dt
            if (pos >= halfWidth) {
                pos -= halfWidth
            }
        }

        posicoes[playlist.id] = pos
    }

    rafId = requestAnimationFrame(animarCarrosseis)
}

onMounted(() => {
    rafId = requestAnimationFrame(animarCarrosseis)
})

onBeforeUnmount(() => {
    if (rafId !== undefined) cancelAnimationFrame(rafId)
})

// Modal: Nova Playlist
const modalNovaAberto = ref(false)
const novoNome = ref('')
const filmesSelecionadosIds = ref<number[]>([])

function abrirModalNova() {
    novoNome.value = ''
    filmesSelecionadosIds.value = []
    modalNovaAberto.value = true
}

function fecharModalNova() {
    modalNovaAberto.value = false
}

function confirmarNovaPlaylist() {
    if (!novoNome.value.trim()) return
    playlistStore.criarPlaylist(novoNome.value, filmesSelecionadosIds.value)
    fecharModalNova()
}

// Modal: Adicionar filme a uma playlist existente
const playlistAlvoId = ref<number | null>(null)
const filmeParaAdicionarId = ref<number>(filmes[0]?.id ?? 0)

function abrirModalAdicionarFilme(playlist: Playlist) {
    playlistAlvoId.value = playlist.id
    const disponivel = filmes.find((f) => !playlist.filmesIds.includes(f.id))
    filmeParaAdicionarId.value = disponivel?.id ?? filmes[0]?.id ?? 0
}

function fecharModalAdicionarFilme() {
    playlistAlvoId.value = null
}

function confirmarAdicionarFilme() {
    if (playlistAlvoId.value === null || !filmeParaAdicionarId.value) return
    playlistStore.adicionarFilmeNaPlaylist(playlistAlvoId.value, filmeParaAdicionarId.value)
    fecharModalAdicionarFilme()
}
</script>

<template>
    <div class="playlists-page">
        <header class="page-header">
            <div>
                <h1>Playlists</h1>
                <p class="subtitle">Organize seus filmes favoritos em coleções personalizadas.</p>
            </div>
            <button type="button" class="btn-nova-playlist" @click="abrirModalNova">
                <Plus :size="18" />
                <span>Nova Playlist</span>
            </button>
        </header>

        <div v-if="playlists.length === 0" class="empty-state">
            <p>Você ainda não criou nenhuma playlist.</p>
        </div>

        <section
            v-for="playlist in playlists"
            :key="playlist.id"
            class="playlist-section"
        >
            <div class="playlist-header">
                <div class="playlist-title-group">
                    <h2>{{ playlist.nome }}</h2>
                    <span class="playlist-count">{{ obterFilmesDaPlaylist(playlist).length }} filmes</span>
                </div>

                <div class="playlist-actions">
                    <button
                        type="button"
                        class="btn-acao"
                        @click="abrirModalAdicionarFilme(playlist)"
                    >
                        <Plus :size="15" />
                        <span>Adicionar filme</span>
                    </button>
                    <button
                        type="button"
                        class="btn-remover-playlist"
                        title="Remover playlist"
                        @click="playlistStore.removerPlaylist(playlist.id)"
                    >
                        <Trash2 :size="16" />
                    </button>
                </div>
            </div>

            <div v-if="obterFilmesDaPlaylist(playlist).length === 0" class="playlist-empty">
                Nenhum filme adicionado nesta playlist ainda.
            </div>

            <div v-else-if="estaExpandida(playlist.id)" class="cards-grid">
                <div
                    v-for="filme in obterFilmesDaPlaylist(playlist)"
                    :key="filme.id"
                    class="card-slot"
                >
                    <button
                        type="button"
                        class="btn-remover-filme"
                        title="Remover da playlist"
                        @click="playlistStore.removerFilmeDaPlaylist(playlist.id, filme.id)"
                    >
                        <X :size="14" />
                    </button>
                    <FilmeCard :filme="filme" />
                </div>
            </div>

            <div
                v-else
                class="carousel-wrapper"
                @mouseenter="definirPausa(playlist.id, true)"
                @mouseleave="definirPausa(playlist.id, false)"
            >
                <button
                    v-if="obterFilmesDaPlaylist(playlist).length > 4"
                    type="button"
                    class="nav-arrow nav-prev"
                    @click="voltarCarrossel(playlist)"
                >
                    <ChevronLeft :size="20" />
                </button>

                <div
                    :ref="(el) => registrarViewport(playlist.id, el)"
                    class="carousel-viewport"
                >
                    <div
                        class="carousel-track"
                        :style="{ transform: `translateX(-${posicoes[playlist.id] ?? 0}px)` }"
                    >
                        <div
                            v-for="(pagina, pIndex) in paginasParaTrilha(playlist)"
                            :key="pIndex"
                            class="carousel-page"
                        >
                            <div
                                v-for="filme in pagina"
                                :key="`${pIndex}-${filme.id}`"
                                class="card-slot"
                            >
                                <button
                                    type="button"
                                    class="btn-remover-filme"
                                    title="Remover da playlist"
                                    @click="playlistStore.removerFilmeDaPlaylist(playlist.id, filme.id)"
                                >
                                    <X :size="14" />
                                </button>
                                <FilmeCard :filme="filme" />
                            </div>
                        </div>
                    </div>
                </div>

                <button
                    v-if="obterFilmesDaPlaylist(playlist).length > 4"
                    type="button"
                    class="nav-arrow nav-next"
                    @click="avancarCarrossel(playlist)"
                >
                    <ChevronRight :size="20" />
                </button>
            </div>

            <div
                v-if="obterFilmesDaPlaylist(playlist).length > 4"
                class="ver-mais-wrapper"
            >
                <button
                    type="button"
                    class="btn-ver-mais"
                    @click="alternarExpansao(playlist.id)"
                >
                    {{ estaExpandida(playlist.id) ? 'Ver Menos' : 'Ver Mais' }}
                </button>
            </div>
        </section>

        <!-- Modal Nova Playlist -->
        <div v-if="modalNovaAberto" class="modal-backdrop" @click.self="fecharModalNova">
            <div class="modal-card">
                <header class="modal-header">
                    <h3>Nova Playlist</h3>
                    <button type="button" class="btn-fechar" @click="fecharModalNova">
                        <X :size="18" />
                    </button>
                </header>

                <form class="modal-form" @submit.prevent="confirmarNovaPlaylist">
                    <label class="modal-field">
                        <span>Nome da playlist</span>
                        <input
                            v-model="novoNome"
                            type="text"
                            placeholder="Ex: Maratona de Ficção Científica"
                            required
                        />
                    </label>

                    <div class="modal-field">
                        <span>Selecionar filmes iniciais</span>
                        <div class="filmes-checklist">
                            <label
                                v-for="filme in filmes"
                                :key="filme.id"
                                class="filme-check-item"
                            >
                                <input
                                    v-model="filmesSelecionadosIds"
                                    type="checkbox"
                                    :value="filme.id"
                                />
                                <img :src="filme.poster" :alt="filme.titulo" class="mini-poster" />
                                <div class="mini-info">
                                    <strong>{{ filme.titulo }}</strong>
                                    <span>{{ filme.ano }} • {{ filme.diretor }}</span>
                                </div>
                            </label>
                        </div>
                    </div>

                    <div class="modal-actions">
                        <button type="button" class="btn-cancelar" @click="fecharModalNova">Cancelar</button>
                        <button type="submit" class="btn-confirmar">Criar Playlist</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Modal Adicionar Filme na Playlist -->
        <div v-if="playlistAlvoId !== null" class="modal-backdrop" @click.self="fecharModalAdicionarFilme">
            <div class="modal-card modal-compacto">
                <header class="modal-header">
                    <h3>Adicionar filme à playlist</h3>
                    <button type="button" class="btn-fechar" @click="fecharModalAdicionarFilme">
                        <X :size="18" />
                    </button>
                </header>

                <form class="modal-form" @submit.prevent="confirmarAdicionarFilme">
                    <label class="modal-field">
                        <span>Filme</span>
                        <select v-model="filmeParaAdicionarId" required>
                            <option v-for="filme in filmes" :key="filme.id" :value="filme.id">
                                {{ filme.titulo }} ({{ filme.ano }})
                            </option>
                        </select>
                    </label>

                    <div class="modal-actions">
                        <button type="button" class="btn-cancelar" @click="fecharModalAdicionarFilme">Cancelar</button>
                        <button type="submit" class="btn-confirmar">Adicionar</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<style scoped>
.playlists-page {
    display: flex;
    flex-direction: column;
    width: 100%;
    min-width: 0;
    margin-left: 0;
    box-sizing: border-box;
    border: 2px solid #332C2C;
    border-radius: 5px;
    padding: 16px 10px;
    gap: 2rem;
}

.page-header {
    margin-top: 2vh;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
}

.page-header h1 {
    margin: 0;
    font-size: 28px;
    color: #fff;
}

.subtitle {
    margin: 4px 0 0;
    font-size: 14px;
    color: #8E8885;
}

.btn-nova-playlist {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background-color: #FF572E;
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 10px 16px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
}

.btn-nova-playlist:hover {
    opacity: 0.9;
}

.empty-state {
    background-color: #252020;
    border: 1px solid #332C2C;
    border-radius: 12px;
    padding: 32px;
    text-align: center;
    color: #8E8885;
}

.playlist-section {
    background-color: #252020;
    border: 1px solid #332C2C;
    border-radius: 12px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.playlist-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

.playlist-title-group {
    display: flex;
    align-items: baseline;
    gap: 12px;
}

.playlist-title-group h2 {
    margin: 0;
    font-size: 20px;
    color: #fff;
}

.playlist-count {
    font-size: 13px;
    color: #8E8885;
}

.playlist-actions {
    display: flex;
    align-items: center;
    gap: 8px;
}

.btn-acao {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background-color: #332C2C;
    color: #fff;
    border: none;
    border-radius: 6px;
    padding: 7px 12px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
}

.btn-acao:hover {
    background-color: #423939;
}

.btn-remover-playlist {
    background: none;
    border: 1px solid #332C2C;
    color: #8E8885;
    border-radius: 6px;
    padding: 6px;
    display: inline-flex;
    align-items: center;
    cursor: pointer;
}

.btn-remover-playlist:hover {
    color: #FF572E;
    border-color: #FF572E;
}

.playlist-empty {
    font-size: 14px;
    color: #8E8885;
    padding: 12px 0;
}

.carousel-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
}

.carousel-viewport {
    flex: 1;
    min-width: 0;
    overflow: hidden;
}

.carousel-track {
    display: flex;
    will-change: transform;
    gap: 16px;
}

.carousel-page {
    flex: 0 0 100%;
    min-width: 0;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
}

.cards-grid {
    flex: 1;
    min-width: 0;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
}

.card-slot {
    position: relative;
}

.btn-remover-filme {
    position: absolute;
    top: 8px;
    right: 8px;
    z-index: 2;
    background-color: rgba(24, 20, 20, 0.85);
    color: #fff;
    border: 1px solid #332C2C;
    border-radius: 50%;
    width: 26px;
    height: 26px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.15s ease;
}

.card-slot:hover .btn-remover-filme {
    opacity: 1;
}

.btn-remover-filme:hover {
    background-color: #FF572E;
    border-color: #FF572E;
}

.nav-arrow {
    background-color: #332C2C;
    color: #fff;
    border: none;
    border-radius: 50%;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
}

.nav-arrow:hover:not(:disabled) {
    background-color: #FF572E;
}

.nav-arrow:disabled {
    opacity: 0.35;
    cursor: default;
}

.ver-mais-wrapper {
    display: flex;
    justify-content: center;
}

.btn-ver-mais {
    background: none;
    border: 1px solid #FF572E;
    color: #FF572E;
    border-radius: 8px;
    padding: 8px 20px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
}

.btn-ver-mais:hover {
    background-color: #FF572E;
    color: #fff;
}

/* Modais */

.modal-backdrop {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.72);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    z-index: 1000;
}

.modal-card {
    width: 100%;
    max-width: 500px;
    max-height: 90vh;
    overflow-y: auto;
    background-color: #252020;
    border: 1px solid #332C2C;
    border-radius: 12px;
    padding: 22px;
    color: #fff;
}

.modal-compacto {
    max-width: 400px;
}

.modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
}

.modal-header h3 {
    margin: 0;
    font-size: 18px;
}

.btn-fechar {
    background: none;
    border: none;
    color: #8E8885;
    cursor: pointer;
    padding: 4px;
    display: inline-flex;
}

.btn-fechar:hover {
    color: #fff;
}

.modal-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.modal-field {
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 13px;
    color: #8E8885;
}

.modal-field input[type="text"],
.modal-field select {
    background-color: #1e1a1a;
    border: 1px solid #332C2C;
    border-radius: 8px;
    padding: 10px 12px;
    color: #fff;
    font-size: 14px;
}

.modal-field input[type="text"]:focus,
.modal-field select:focus {
    outline: none;
    border-color: #FF572E;
}

.filmes-checklist {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-height: 260px;
    overflow-y: auto;
    padding-right: 4px;
}

.filme-check-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px;
    border-radius: 8px;
    background-color: #1e1a1a;
    border: 1px solid #332C2C;
    cursor: pointer;
}

.filme-check-item:hover {
    border-color: #FF572E;
}

.mini-poster {
    width: 34px;
    height: 50px;
    object-fit: cover;
    border-radius: 4px;
    flex-shrink: 0;
}

.mini-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
}

.mini-info strong {
    font-size: 13px;
    color: #fff;
}

.mini-info span {
    font-size: 12px;
    color: #8E8885;
}

.modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
}

.btn-cancelar {
    background-color: #332C2C;
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 8px 14px;
    cursor: pointer;
}

.btn-confirmar {
    background-color: #FF572E;
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 8px 16px;
    font-weight: 600;
    cursor: pointer;
}

@media (max-width: 1024px) {
    .cards-grid,
    .carousel-page {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 600px) {
    .page-header {
        flex-direction: column;
        align-items: flex-start;
    }

    .cards-grid,
    .carousel-page {
        grid-template-columns: 1fr;
    }
}
</style>
