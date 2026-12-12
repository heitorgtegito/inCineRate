<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { filmes } from '../data/filmesData'
import { useDiaryStore } from '../stores/useDiaryStore'
import { useProfileStore } from '../stores/useProfileStore'
import type { FilmeVisto } from '../types/filmesvistos'
import { ChevronRight, ChevronLeft, Plus, Trash2, X } from '@lucide/vue'

const diaryStore = useDiaryStore()
const profileStore = useProfileStore()
const { filmesVistos, anotacoes, totalFilmesVistos, ultimoFilmeVisto } = storeToRefs(diaryStore)

const filmesPorId = new Map(filmes.map((filme) => [filme.id, filme.titulo]))

function obterTituloFilme(idFilme: number): string {
    return filmesPorId.get(idFilme) ?? 'Filme não encontrado'
}

// Modal de adicionar filme visto
const modalAberto = ref(false)
const filmeSelecionadoId = ref<number>(filmes[0]?.id ?? 0)
const horarioInput = ref('')

function abrirModal() {
    filmeSelecionadoId.value = filmes[0]?.id ?? 0
    horarioInput.value = ''
    modalAberto.value = true
}

function fecharModal() {
    modalAberto.value = false
}

function confirmarAdicaoFilme() {
    if (!filmeSelecionadoId.value) return
    diaryStore.adicionarFilmeVisto(
        filmeSelecionadoId.value,
        diaSelecionado.value,
        horarioInput.value
    )
    fecharModal()
}

// Bloco de notas (independente do dia)
const rascunhoAnotacoes = ref(anotacoes.value)
const anotacoesSalvasRecentemente = ref(false)
let feedbackTimeout: ReturnType<typeof setTimeout> | undefined

const temAlteracoesNaoSalvas = computed(
    () => rascunhoAnotacoes.value !== anotacoes.value
)

function handleSalvarAnotacoes() {
    diaryStore.salvarAnotacoes(rascunhoAnotacoes.value)
    anotacoesSalvasRecentemente.value = true
    if (feedbackTimeout) clearTimeout(feedbackTimeout)
    feedbackTimeout = setTimeout(() => {
        anotacoesSalvasRecentemente.value = false
    }, 2000)
}

// Data que está sendo visualizada
const dataAtual = ref(new Date());

// Dia selecionado
const diaSelecionado = ref(formatarData(new Date()));

function formatarData(data: Date): string {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');

    return `${ano}-${mes}-${dia}`;
}

// Informações do mês
const mesAtual = computed(() => dataAtual.value.getMonth());
const anoAtual = computed(() => dataAtual.value.getFullYear());

const nomeMes = computed(() =>
    dataAtual.value.toLocaleDateString('pt-BR', {
        month: 'long',
        year: 'numeric'
    })
);

// Montagem dos dias do calendário
const dias = computed(() => {
    const primeiroDia = new Date(
        anoAtual.value,
        mesAtual.value,
        1
    ).getDay();

    const quantidadeDias = new Date(
        anoAtual.value,
        mesAtual.value + 1,
        0
    ).getDate();

    return [
        ...Array(primeiroDia).fill(null),
        ...Array.from(
            { length: quantidadeDias },
            (_, i) => i + 1
        )
    ];
});

// Navegação entre meses
function mudarMes(valor: number) {
    dataAtual.value = new Date(
        anoAtual.value,
        mesAtual.value + valor,
        1
    );

    diaSelecionado.value = formatarData(dataAtual.value);
}


// Verifica se determinado dia possui eventos
const filmesPorData = computed(() => {
    const agrupados: Record<string, FilmeVisto[]> = {};

    for (const filme of filmesVistos.value) {
        const lista = (agrupados[filme.data] ??= []);
        lista.push(filme);
    }

    return agrupados;
});

function filmesDoDia(dia: number) {
    const data = formatarData(
        new Date(anoAtual.value, mesAtual.value, dia)
    );

    return filmesPorData.value[data] ?? [];
}
const filmesSelecionados = computed(() =>
    filmesPorData.value[diaSelecionado.value] ?? []
);


// Seleciona um dia
function selecionarDia(dia: number) {
    diaSelecionado.value = formatarData(
        new Date(anoAtual.value, mesAtual.value, dia)
    );
}
</script>

<template>
    <div class="diary">
        <div class="metricas">
            <div class="metrica_esquerda">
                <div class="titulo">
                    Filmes vistos
                </div>
                <div class="descricao">
                    {{ totalFilmesVistos }}
                </div>
                <div class="rodape">
                    Total registrado no diário
                </div>
            </div>
            <div class="metrica_direita">
                <div class="titulo">
                    Último filme visto
                </div>
                <div class="descricao">
                    {{ ultimoFilmeVisto ? ultimoFilmeVisto.filme.titulo : 'Nenhum filme ainda' }}
                </div>
                <div class="rodape">
                    <template v-if="ultimoFilmeVisto">
                        Visto em {{ ultimoFilmeVisto.registro.data.split('-').reverse().join('/') }}
                    </template>
                    <template v-else>
                        Adicione um filme no calendário abaixo
                    </template>
                </div>
            </div>
            <div class="visualizar_perfil">
                <button type="button" class="btn-visualizar-perfil" @click="profileStore.abrirPerfil()">
                    Visualizar Perfil
                </button>
            </div>
        </div>
        <div class="conteudo">
            <section class="calendar">
                <header class="calendar-header">
                    <button @click="mudarMes(-1)"><ChevronLeft/></button>
                    <h2>{{ nomeMes }}</h2>
                    <button @click="mudarMes(1)"><ChevronRight/></button>
                </header>

                <div class="calendar-grid">
                    <div v-for="dia in ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']" :key="dia" class="weekday">{{ dia }}</div>

                    <button v-for="(dia, index) in dias" :key="index" class="day" :class="{selected: dia && formatarData(new Date(anoAtual, mesAtual, dia)) === diaSelecionado, 'has-filmes': dia && filmesDoDia(dia).length > 0 }" :disabled="!dia" @click="dia && selecionarDia(dia)">
                        <span>{{ dia }}</span>
                        <div v-if="dia && filmesDoDia(dia).length" class="event-indicator">
                            <span v-for="filme in filmesDoDia(dia)" :key="filme.id" class="event-dot"></span>
                        </div>
                    </button>
                </div>

                <section class="filmes">
                    <div class="filmes-header">
                        <h3>Filmes vistos em {{ diaSelecionado.split('-').reverse().join('/') }}</h3>
                        <button type="button" class="btn-adicionar" @click="abrirModal">
                            <Plus :size="16" />
                            <span>Adicionar filme</span>
                        </button>
                    </div>

                    <div v-if="filmesSelecionados.length">
                        <article v-for="filme in filmesSelecionados" :key="filme.id" class="event">
                            <span class="event-time">{{ filme.horario || 'Sem horário' }}</span>
                            <span class="event-title">{{ obterTituloFilme(filme.id_filme) }}</span>
                            <button
                                type="button"
                                class="btn-remover"
                                title="Remover registro"
                                @click="diaryStore.removerFilmeVisto(filme.id)"
                            >
                                <Trash2 :size="15" />
                            </button>
                        </article>
                    </div>

                    <p v-else class="empty">Nenhum filme para este dia.</p>
                </section>
            </section>
        
            <section class="anotacoes">
                <header class="anotacoes-header">
                    <h2>Anotações</h2>
                    <span v-if="anotacoesSalvasRecentemente" class="status-salvo">Salvo!</span>
                    <span v-else-if="temAlteracoesNaoSalvas" class="status-pendente">Alterações não salvas</span>
                </header>

                <textarea
                    v-model="rascunhoAnotacoes"
                    class="anotacoes-textarea"
                    placeholder="Escreva suas anotações, listas ou pensamentos sobre filmes..."
                ></textarea>

                <div class="anotacoes-footer">
                    <button type="button" class="btn-salvar" @click="handleSalvarAnotacoes">
                        Salvar anotações
                    </button>
                </div>
            </section>
        </div>

        <div v-if="modalAberto" class="modal-backdrop" @click.self="fecharModal">
            <div class="modal-card">
                <header class="modal-header">
                    <h3>Adicionar filme visto</h3>
                    <button type="button" class="btn-fechar" @click="fecharModal">
                        <X :size="18" />
                    </button>
                </header>

                <p class="modal-data">
                    Data: <strong>{{ diaSelecionado.split('-').reverse().join('/') }}</strong>
                </p>

                <form class="modal-form" @submit.prevent="confirmarAdicaoFilme">
                    <label class="modal-field">
                        <span>Filme</span>
                        <select v-model="filmeSelecionadoId" required>
                            <option v-for="filme in filmes" :key="filme.id" :value="filme.id">
                                {{ filme.titulo }} ({{ filme.ano }})
                            </option>
                        </select>
                    </label>

                    <label class="modal-field">
                        <span>Horário (opcional)</span>
                        <input v-model="horarioInput" type="time" />
                    </label>

                    <div class="modal-actions">
                        <button type="button" class="btn-cancelar" @click="fecharModal">Cancelar</button>
                        <button type="submit" class="btn-confirmar">Adicionar</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<style scoped>
.metricas {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2vw;
    padding: 20px;
    border-radius: 12px;
    background-color: #252020;
    border: 2px solid #332C2C;
    color: #fff;
}

.metrica_esquerda,
.metrica_direita {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.metricas .titulo {
    font-size: 13px;
    color: #8E8885;
}

.metricas .descricao {
    font-size: 22px;
    font-weight: 700;
    color: #FF572E;
}

.metricas .rodape {
    font-size: 12px;
    color: #8E8885;
}

.btn-visualizar-perfil {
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

.btn-visualizar-perfil:hover {
    opacity: 0.9;
}

.calendar {
    width: 100%;
    max-width: 420px;
    padding: 20px;
    background-color: #252020;
    border: 1px solid #332C2C;
    border-radius: 12px;
    color: #8E8885;
}

/* Cabeçalho */

.calendar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
}

.calendar-header h2 {
    text-transform: capitalize;
    font-size: 18px;
}

.calendar-header button {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    padding: 4px 10px;
}

/* Grade */

.calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 5px;
}

.weekday {
    text-align: center;
    font-size: 12px;
    font-weight: bold;
    padding: 8px 0;
}

.day {
    position: relative;
    min-width: 0;
    aspect-ratio: 1 / 1;
    border: none;
    border-radius: 8px;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
}

.day:hover:not(:disabled) {
    background: #332C2C;
}

.day:disabled {
    cursor: default;
}

/* Dia selecionado */

.day.selected {
    background: #332C2C;
    color: #FF572E;
}

/* Indicadores de eventos */

.event-indicator {
    position: absolute;
    bottom: 5px;
    display: flex;
    gap: 3px;
}

.event-dot {
    width: 4px;
    height: 4px;
    background: #FF572E;
    border-radius: 50%;
}

/* Lista de eventos */

.filmes {
    margin-top: 24px;
    border-top: 1px solid #8e888586;
    padding-top: 16px;
}

.filmes-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
}

.filmes h3 {
    font-size: 15px;
    margin-bottom: 0;
}

.btn-adicionar {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background-color: #FF572E;
    color: #fff;
    border: none;
    border-radius: 6px;
    padding: 6px 10px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
}

.btn-adicionar:hover {
    opacity: 0.9;
}

.event {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px;
    border-radius: 6px;
    margin-bottom: 6px;
    border-left: 4px solid #FF572E;
    background-color: #1e1a1a;
}

.event-time {
    font-weight: bold;
    font-size: 12px;
}

.event-title {
    flex: 1;
    color: #fff;
    font-size: 14px;
}

.btn-remover {
    background: none;
    border: none;
    color: #8E8885;
    cursor: pointer;
    padding: 4px;
    display: inline-flex;
    align-items: center;
    border-radius: 4px;
}

.btn-remover:hover {
    color: #FF572E;
    background-color: #332C2C;
}

.empty {
    font-size: 13px;
    color: #888;
}

/* Layout principal abaixo das métricas */

.conteudo {
    display: flex;
    gap: 24px;
    align-items: stretch;
    margin-top: 24px;
}

/* Seção de anotações */

.anotacoes {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    padding: 20px;
    background-color: #252020;
    border: 1px solid #332C2C;
    border-radius: 12px;
    color: #8E8885;
}

.anotacoes-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
}

.anotacoes-header h2 {
    font-size: 18px;
    color: #fff;
}

.status-salvo {
    font-size: 12px;
    color: #4ade80;
}

.status-pendente {
    font-size: 12px;
    color: #FF572E;
}

.anotacoes-textarea {
    flex: 1;
    min-height: 260px;
    width: 100%;
    resize: vertical;
    background-color: #1e1a1a;
    border: 1px solid #332C2C;
    border-radius: 8px;
    padding: 12px;
    color: #fff;
    font-family: inherit;
    font-size: 14px;
    line-height: 1.5;
}

.anotacoes-textarea:focus {
    outline: none;
    border-color: #FF572E;
}

.anotacoes-footer {
    display: flex;
    justify-content: flex-end;
    margin-top: 12px;
}

.btn-salvar {
    background-color: #FF572E;
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 8px 16px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
}

.btn-salvar:hover {
    opacity: 0.9;
}

/* Modal */

.modal-backdrop {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    z-index: 1000;
}

.modal-card {
    width: 100%;
    max-width: 420px;
    background-color: #252020;
    border: 1px solid #332C2C;
    border-radius: 12px;
    padding: 20px;
    color: #fff;
}

.modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
}

.modal-header h3 {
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

.modal-data {
    font-size: 13px;
    color: #8E8885;
    margin-bottom: 16px;
}

.modal-form {
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.modal-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 13px;
    color: #8E8885;
}

.modal-field select,
.modal-field input {
    background-color: #1e1a1a;
    border: 1px solid #332C2C;
    border-radius: 8px;
    padding: 10px 12px;
    color: #fff;
    font-size: 14px;
}

.modal-field select:focus,
.modal-field input:focus {
    outline: none;
    border-color: #FF572E;
}

.modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 6px;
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
    padding: 8px 14px;
    font-weight: 600;
    cursor: pointer;
}

@media (max-width: 768px) {
    .conteudo {
        flex-direction: column;
    }

    .calendar {
        max-width: 100%;
    }
}

</style>