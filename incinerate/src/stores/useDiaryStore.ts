import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { FilmeVisto } from '../types/filmesvistos'

export const useDiaryStore = defineStore('diary', () => {
    const FILMES_VISTOS_KEY = 'incinerate_filmes_vistos'
    const ANOTACOES_KEY = 'incinerate_diary_anotacoes'

    const carregarFilmesVistos = (): FilmeVisto[] => {
        const salvos = localStorage.getItem(FILMES_VISTOS_KEY)
        if (salvos) {
            try {
                return JSON.parse(salvos)
            } catch (e) {
                console.error('Erro ao carregar os filmes vistos', e)
            }
        }
        return []
    }

    const carregarAnotacoes = (): string => {
        return localStorage.getItem(ANOTACOES_KEY) ?? ''
    }

    const filmesVistos = ref<FilmeVisto[]>(carregarFilmesVistos())
    const anotacoes = ref<string>(carregarAnotacoes())

    const adicionarFilmeVisto = (id_filme: number, data: string, horario?: string) => {
        const novoId = filmesVistos.value.length > 0
            ? Math.max(...filmesVistos.value.map((item) => item.id)) + 1
            : 1

        filmesVistos.value.push({
            id: novoId,
            id_filme,
            data,
            horario: horario?.trim() || undefined
        })
    }

    const removerFilmeVisto = (id: number) => {
        filmesVistos.value = filmesVistos.value.filter((item) => item.id !== id)
    }

    const salvarAnotacoes = (texto: string) => {
        anotacoes.value = texto
        localStorage.setItem(ANOTACOES_KEY, texto)
    }

    watch(
        filmesVistos,
        (novosFilmes) => {
            localStorage.setItem(FILMES_VISTOS_KEY, JSON.stringify(novosFilmes))
        },
        { deep: true }
    )

    return {
        filmesVistos,
        anotacoes,
        adicionarFilmeVisto,
        removerFilmeVisto,
        salvarAnotacoes
    }
})
