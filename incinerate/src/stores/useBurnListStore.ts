import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useBurnListStore = defineStore('burnList', () => {
    const STORAGE_KEY = 'incinerate_burn_list'
    const carregarBurnList = () => {
        const filmesSalvos = localStorage.getItem(STORAGE_KEY)
        if (filmesSalvos){
            try{
                return JSON.parse(filmesSalvos)
            }catch (e){
                console.error('Erro ao carregar a Burn List')
            }
        }

        return []
    }
    const burnList = ref<number[]>(carregarBurnList())

    const adicionarFilme = (id: number) => {
        if (!burnList.value.includes(id)) {
            burnList.value.push(id)
        }
    }

    const removerFilme = (id: number) => {
        burnList.value = burnList.value.filter(filmeId => filmeId !== id)
    }

    const estaNaBurnList = (id: number) => {
        return burnList.value.includes(id)
    }

    watch(
        burnList,
        (novosFilmes) => {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(novosFilmes))
        },
        { deep: true }
    )
    return {
        burnList,
        adicionarFilme,
        removerFilme,
        estaNaBurnList
    }
})