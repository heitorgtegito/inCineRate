import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export interface Playlist {
    id: number
    nome: string
    filmesIds: number[]
}

const STORAGE_KEY = 'incinerate_playlists'

const PLAYLISTS_INICIAIS: Playlist[] = [
    {
        id: 1,
        nome: 'Favoritos da Galera',
        filmesIds: [1, 2, 3, 4, 5, 6]
    }
]

export const usePlaylistStore = defineStore('playlists', () => {
    const carregarPlaylists = (): Playlist[] => {
        const salvas = localStorage.getItem(STORAGE_KEY)
        if (salvas !== null) {
            try {
                return JSON.parse(salvas)
            } catch (e) {
                console.error('Erro ao carregar playlists', e)
            }
        }
        return PLAYLISTS_INICIAIS.map((p) => ({ ...p, filmesIds: [...p.filmesIds] }))
    }

    const playlists = ref<Playlist[]>(carregarPlaylists())

    const criarPlaylist = (nome: string, filmesIds: number[]) => {
        const novoId = playlists.value.length > 0
            ? Math.max(...playlists.value.map((p) => p.id)) + 1
            : 1

        playlists.value.push({
            id: novoId,
            nome: nome.trim(),
            filmesIds: [...new Set(filmesIds)]
        })
    }

    const removerPlaylist = (playlistId: number) => {
        playlists.value = playlists.value.filter((p) => p.id !== playlistId)
    }

    const adicionarFilmeNaPlaylist = (playlistId: number, filmeId: number) => {
        const playlist = playlists.value.find((p) => p.id === playlistId)
        if (!playlist) return
        if (!playlist.filmesIds.includes(filmeId)) {
            playlist.filmesIds.push(filmeId)
        }
    }

    const removerFilmeDaPlaylist = (playlistId: number, filmeId: number) => {
        const playlist = playlists.value.find((p) => p.id === playlistId)
        if (!playlist) return
        playlist.filmesIds = playlist.filmesIds.filter((id) => id !== filmeId)
    }

    watch(
        playlists,
        (novasPlaylists) => {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(novasPlaylists))
        },
        { deep: true }
    )

    return {
        playlists,
        criarPlaylist,
        removerPlaylist,
        adicionarFilmeNaPlaylist,
        removerFilmeDaPlaylist
    }
})
