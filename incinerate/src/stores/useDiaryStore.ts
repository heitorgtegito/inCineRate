import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { filmes } from '../data/filmesData'
import type { Filme } from '../types/filmes'
import type { FilmeVisto } from '../types/filmesvistos'

export interface FilmeVistoDetalhado {
    registro: FilmeVisto
    filme: Filme
}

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

    const filmesPorId = new Map(filmes.map((filme) => [filme.id, filme]))

    const filmesVistosOrdenados = computed(() => {
        return [...filmesVistos.value].sort((a, b) => {
            const cmpData = a.data.localeCompare(b.data)
            if (cmpData !== 0) return cmpData

            const cmpHorario = (a.horario || '00:00').localeCompare(b.horario || '00:00')
            if (cmpHorario !== 0) return cmpHorario

            return a.id - b.id
        })
    })

    const totalFilmesVistos = computed(() => filmesVistos.value.length)

    const detalharRegistro = (registro?: FilmeVisto): FilmeVistoDetalhado | null => {
        if (!registro) return null
        const filme = filmesPorId.get(registro.id_filme)
        if (!filme) return null
        return { registro, filme }
    }

    const primeiroFilmeVisto = computed<FilmeVistoDetalhado | null>(() =>
        detalharRegistro(filmesVistosOrdenados.value[0])
    )

    const ultimoFilmeVisto = computed<FilmeVistoDetalhado | null>(() => {
        const lista = filmesVistosOrdenados.value
        return detalharRegistro(lista[lista.length - 1])
    })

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
        totalFilmesVistos,
        primeiroFilmeVisto,
        ultimoFilmeVisto,
        adicionarFilmeVisto,
        removerFilmeVisto,
        salvarAnotacoes
    }
})
