<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { User, X, Film } from '@lucide/vue'
import { useProfileStore, type PerfilUsuario } from '../stores/useProfileStore'
import { useDiaryStore } from '../stores/useDiaryStore'

const profileStore = useProfileStore()
const diaryStore = useDiaryStore()

const { perfil, perfilAberto } = storeToRefs(profileStore)
const { totalFilmesVistos, primeiroFilmeVisto, ultimoFilmeVisto } = storeToRefs(diaryStore)

const form = reactive<PerfilUsuario>({
    fotoPerfil: perfil.value.fotoPerfil,
    nomeUsuario: perfil.value.nomeUsuario,
    pais: perfil.value.pais,
    biografia: perfil.value.biografia
})

const salvoRecentemente = ref(false)
let feedbackTimeout: ReturnType<typeof setTimeout> | undefined

watch(perfilAberto, (aberto) => {
    if (aberto) {
        Object.assign(form, perfil.value)
        salvoRecentemente.value = false
    }
})

function onFotoChange(event: Event) {
    const input = event.target as HTMLInputElement
    const arquivo = input.files?.[0]
    if (!arquivo) return

    const leitor = new FileReader()
    leitor.onload = () => {
        if (typeof leitor.result === 'string') {
            form.fotoPerfil = leitor.result
        }
    }
    leitor.readAsDataURL(arquivo)
    input.value = ''
}

function removerFoto() {
    form.fotoPerfil = ''
}

function handleSalvarPerfil() {
    profileStore.salvarPerfil({
        fotoPerfil: form.fotoPerfil,
        nomeUsuario: form.nomeUsuario.trim() || 'Usuário',
        pais: form.pais.trim(),
        biografia: form.biografia.trim()
    })
    salvoRecentemente.value = true
    if (feedbackTimeout) clearTimeout(feedbackTimeout)
    feedbackTimeout = setTimeout(() => {
        salvoRecentemente.value = false
    }, 2000)
}

function formatarDataBr(dataIso: string): string {
    return dataIso.split('-').reverse().join('/')
}

const destaquesFilmes = computed(() => [
    { chave: 'primeiro', rotulo: 'Primeiro filme visto', item: primeiroFilmeVisto.value },
    { chave: 'ultimo', rotulo: 'Último filme visto', item: ultimoFilmeVisto.value }
])
</script>

<template>
    <div v-if="perfilAberto" class="perfil-overlay" @click.self="profileStore.fecharPerfil()">
        <div class="perfil">
            <header class="perfil-header">
                <h2>Perfil do Usuário</h2>
                <button type="button" class="close-button" @click="profileStore.fecharPerfil()">
                    <X :stroke-width="2" class="icon" />
                </button>
            </header>

            <form class="perfil-form" @submit.prevent="handleSalvarPerfil">
                <div class="foto-campo">
                    <div class="avatar-preview">
                        <img v-if="form.fotoPerfil" :src="form.fotoPerfil" alt="Foto de perfil" />
                        <User v-else :size="36" class="avatar-placeholder" />
                    </div>
                    <div class="foto-acoes">
                        <label class="btn-upload">
                            <span>Escolher foto</span>
                            <input type="file" accept="image/*" hidden @change="onFotoChange" />
                        </label>
                        <button
                            v-if="form.fotoPerfil"
                            type="button"
                            class="btn-remover-foto"
                            @click="removerFoto"
                        >
                            Remover
                        </button>
                    </div>
                </div>

                <label class="campo">
                    <span>Nome de Usuário</span>
                    <input
                        v-model="form.nomeUsuario"
                        type="text"
                        placeholder="Digite seu nome de usuário"
                    />
                </label>

                <label class="campo">
                    <span>País da conta</span>
                    <input
                        v-model="form.pais"
                        type="text"
                        placeholder="Ex: Brasil"
                    />
                </label>

                <label class="campo">
                    <span>Biografia</span>
                    <textarea
                        v-model="form.biografia"
                        rows="3"
                        placeholder="Conte um pouco sobre você..."
                    ></textarea>
                </label>

                <div class="form-footer">
                    <span v-if="salvoRecentemente" class="feedback-salvo">Perfil salvo!</span>
                    <button type="submit" class="btn-salvar">Salvar perfil</button>
                </div>
            </form>

            <section class="perfil-metricas">
                <div class="metrica-total">
                    <span class="metrica-label">Total de filmes vistos</span>
                    <strong class="metrica-valor">{{ totalFilmesVistos }}</strong>
                </div>

                <div class="destaques-grid">
                    <article
                        v-for="destaque in destaquesFilmes"
                        :key="destaque.chave"
                        class="destaque-card"
                    >
                        <span class="destaque-rotulo">{{ destaque.rotulo }}</span>
                        <div v-if="destaque.item" class="destaque-conteudo">
                            <img
                                v-if="destaque.item.filme.poster"
                                :src="destaque.item.filme.poster"
                                :alt="destaque.item.filme.titulo"
                                class="destaque-poster"
                            />
                            <div v-else class="destaque-poster-fallback">
                                <Film :size="20" />
                            </div>
                            <div class="destaque-info">
                                <strong class="destaque-titulo">{{ destaque.item.filme.titulo }}</strong>
                                <span class="destaque-data">{{ formatarDataBr(destaque.item.registro.data) }}</span>
                            </div>
                        </div>
                        <p v-else class="destaque-vazio">Nenhum filme registrado ainda.</p>
                    </article>
                </div>
            </section>
        </div>
    </div>
</template>

<style scoped>
.perfil-overlay {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 16px;
    z-index: 1000;
}

.perfil {
    width: 100%;
    max-width: 520px;
    max-height: 90vh;
    overflow-y: auto;
    background-color: #252020;
    border: 1px solid #332C2C;
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
    display: flex;
    flex-direction: column;
    gap: 20px;
    color: #fff;
}

.perfil-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.perfil-header h2 {
    margin: 0;
    font-size: 20px;
    color: #fff;
}

.close-button {
    background: none;
    color: #8E8885;
    border: none;
    padding: 4px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
}

.close-button:hover {
    color: #fff;
}

.perfil-form {
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.foto-campo {
    display: flex;
    align-items: center;
    gap: 16px;
}

.avatar-preview {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background-color: #1e1a1a;
    border: 2px solid #332C2C;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    flex-shrink: 0;
}

.avatar-preview img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.avatar-placeholder {
    color: #8E8885;
}

.foto-acoes {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
}

.btn-upload {
    background-color: #332C2C;
    color: #fff;
    padding: 8px 12px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
}

.btn-upload:hover {
    background-color: #423939;
}

.btn-remover-foto {
    background: none;
    border: 1px solid #332C2C;
    color: #8E8885;
    padding: 8px 12px;
    border-radius: 8px;
    font-size: 13px;
    cursor: pointer;
}

.btn-remover-foto:hover {
    color: #FF572E;
    border-color: #FF572E;
}

.campo {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 13px;
    color: #8E8885;
}

.campo input,
.campo textarea {
    background-color: #1e1a1a;
    border: 1px solid #332C2C;
    border-radius: 8px;
    padding: 10px 12px;
    color: #fff;
    font-family: inherit;
    font-size: 14px;
}

.campo textarea {
    resize: vertical;
}

.campo input:focus,
.campo textarea:focus {
    outline: none;
    border-color: #FF572E;
}

.form-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
}

.feedback-salvo {
    font-size: 13px;
    color: #4ade80;
}

.btn-salvar {
    background-color: #FF572E;
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 9px 18px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
}

.btn-salvar:hover {
    opacity: 0.9;
}

.perfil-metricas {
    border-top: 1px solid #332C2C;
    padding-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.metrica-total {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #1e1a1a;
    border: 1px solid #332C2C;
    border-radius: 8px;
    padding: 12px 14px;
}

.metrica-label {
    font-size: 14px;
    color: #8E8885;
}

.metrica-valor {
    font-size: 20px;
    color: #FF572E;
}

.destaques-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
}

.destaque-card {
    background-color: #1e1a1a;
    border: 1px solid #332C2C;
    border-radius: 8px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.destaque-rotulo {
    font-size: 12px;
    color: #8E8885;
}

.destaque-conteudo {
    display: flex;
    align-items: center;
    gap: 10px;
}

.destaque-poster {
    width: 44px;
    height: 64px;
    object-fit: cover;
    border-radius: 4px;
    flex-shrink: 0;
}

.destaque-poster-fallback {
    width: 44px;
    height: 64px;
    border-radius: 4px;
    background-color: #252020;
    border: 1px solid #332C2C;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #8E8885;
    flex-shrink: 0;
}

.destaque-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
}

.destaque-titulo {
    font-size: 13px;
    color: #fff;
    line-height: 1.3;
    word-break: break-word;
}

.destaque-data {
    font-size: 12px;
    color: #8E8885;
}

.destaque-vazio {
    margin: 0;
    font-size: 13px;
    color: #8E8885;
}

@media (max-width: 520px) {
    .destaques-grid {
        grid-template-columns: 1fr;
    }
}
</style>
