<script setup lang="ts">
import { ref } from 'vue'
import { filmes } from '../data/filmesData'
import FilmeCard from '../components/FilmeCard.vue'
import seta from '../assets/icons/Setinha.svg'

const mostrarMaisDrama = ref(false)
const mostrarMaisFantasy = ref(false)
</script>

<template>
    <div class="discover">

        <section class="recomendados">
            <h2>Recomendados</h2>
            <p class="infoheat">Films burning up, discussions, igniting debates and dominating the community index.</p>

            <div class="filmes">
                <FilmeCard v-for="filme in filmes.slice(0, 4)" :key="filme.id" :filme="filme" />
            </div>
        </section>

        <section class="categoria">
            <div class="infocateg">
                <div>
                    <h2>Drama</h2>
                    <p class="infoheat">Films burning up, discussions, igniting debates and dominating the community index.</p>
                </div>
                <div>
                    <p>Sorted by <button>Popularity <img :src="seta" alt=""></button></p>
                </div>
            </div>

            <div class="filmes">
                <template v-for="repeticao in (mostrarMaisDrama ? 3 : 1)" :key="repeticao">
                    <FilmeCard v-for="filme in filmes.filter(filme => filme.genero === 'Drama')" :key="`${repeticao}-${filme.id}`" :filme="filme" />
                </template>
            </div>

            <button class="maisfilmes" @click="mostrarMaisDrama = !mostrarMaisDrama">
                {{ mostrarMaisDrama ? 'Ver menos' : 'Ver mais' }}
            </button>
        </section>

        <section class="categoria">
            <div class="infocateg">
                <div>
                    <h2>Fantasy</h2>
                    <p class="infoheat">Films burning up, discussions, igniting debates and dominating the community index.</p>
                </div>
                <div>
                    <p>Sorted by <button>Popularity <img :src="seta" alt=""></button></p>
                </div>
            </div>

            <div class="filmes">
                <template v-for="repeticao in (mostrarMaisFantasy ? 3 : 1)" :key="repeticao">
                    <FilmeCard v-for="filme in filmes.filter(filme => filme.genero === 'Fantasy')":key="`${repeticao}-${filme.id}`" :filme="filme" />
                </template>
            </div>

            <button class="maisfilmes" @click="mostrarMaisFantasy = !mostrarMaisFantasy">
                {{ mostrarMaisFantasy ? 'Ver menos' : 'Ver mais' }}
            </button>
        </section>

    </div>
</template>

<style scoped>
.discover {
    width: 100%;
    box-sizing: border-box;
    padding: 20px;
}
.discover section {
    width: 100%;
    margin-bottom: 40px;
}
.discover h2 {
    font-family: "Space Grotesk";
    font-size: 20px;
    color: white;
    margin-bottom: 5px;
}
.infoheat {
    font-family: "Manrope";
    font-size: 12px;
    color: #8E8885;
    margin-bottom: 20px;
}
.filmes {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
    width: 100%;
}
.filmes > div {
    background-color: #252020;
    border-radius: 8px;
    min-width: 0;
    overflow: hidden;
}
button.maisfilmes {
    display: block;
    margin: 24px auto 0;
    padding: 9px 24px;
    background-color: #252020;
    border: 1px solid #332C2C;
    border-radius: 60px;
    color: #FF572E;
    font-family: "Spline Sans Mono";
    font-size: 13px;
    cursor: pointer;
}
button.maisfilmes:hover {
    background-color: #332C2C;
}
</style>