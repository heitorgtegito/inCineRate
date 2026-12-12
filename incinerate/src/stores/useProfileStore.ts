import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface PerfilUsuario {
    fotoPerfil: string
    nomeUsuario: string
    pais: string
    biografia: string
}

const STORAGE_KEY = 'incinerate_perfil_usuario'

const PERFIL_PADRAO: PerfilUsuario = {
    fotoPerfil: '',
    nomeUsuario: 'Matheus M.',
    pais: '',
    biografia: ''
}

export const useProfileStore = defineStore('profile', () => {
    const carregarPerfil = (): PerfilUsuario => {
        const salvo = localStorage.getItem(STORAGE_KEY)
        if (salvo) {
            try {
                return { ...PERFIL_PADRAO, ...JSON.parse(salvo) }
            } catch (e) {
                console.error('Erro ao carregar perfil do usuário', e)
            }
        }
        return { ...PERFIL_PADRAO }
    }

    const perfil = ref<PerfilUsuario>(carregarPerfil())
    const perfilAberto = ref(false)

    const abrirPerfil = () => {
        perfilAberto.value = true
    }

    const fecharPerfil = () => {
        perfilAberto.value = false
    }

    const salvarPerfil = (dados: PerfilUsuario) => {
        perfil.value = { ...dados }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(perfil.value))
    }

    return {
        perfil,
        perfilAberto,
        abrirPerfil,
        fecharPerfil,
        salvarPerfil
    }
})
