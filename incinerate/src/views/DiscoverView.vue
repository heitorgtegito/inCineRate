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
            <div class="infocateg">
                <div>
                    <h2>Recomendados</h2>
                    <p class="infoheat">Films burning up, discussions, igniting debates and dominating the community index.</p>
                </div>
            </div>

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
                <div class="sort">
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
                <div class="sort">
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
    display: flex;
    flex-direction: column;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    border: 2px solid #332C2C;
    border-radius: 5px;
    padding: 0 10px;
}

.discover section {
    width: 100%;
    padding: 52px 8px;
    box-sizing: border-box;
}

.discover h2 {
    font-family: "Space Grotesk";
    font-size: 24px;
    color: white;
    margin-bottom: 5px;
}

p.infoheat {
    font-family: "Manrope";
    font-size: 15px;
    color: #8E8885;
    margin-bottom: 10px;
}

.infocateg {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    border-bottom: 1px solid #8E8885;
    margin-bottom: 20px;
}
.sort p {
    font-family: "Spline Sans Mono";
    font-size: 13px;
    color: #8E8885;
    margin: 0 0 20px;
}

.sort p button {
    background: none;
    border: none;
    font-family: "Spline Sans Mono";
    font-size: 13px;
    color: #FF572E;
}

.sort p button:hover {
    filter: brightness(0) saturate(100%) invert(27%) sepia(72%) saturate(1900%) hue-rotate(347deg) brightness(85%) contrast(95%);
}

.filmes {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 32px;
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