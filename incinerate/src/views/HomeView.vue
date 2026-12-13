<script setup lang="ts">
import { filmes } from '../data/filmesData'
import { Flame, BookmarkPlus } from '@lucide/vue'
import perfil from '../assets/icons/perfil.png'
import poster from '../assets/posters/poster.png'
import jaburnlist from '../assets/icons/listjaadd.svg'
import FilmeCard from '../components/FilmeCard.vue'
import { useBurnListStore } from '@/stores/useBurnListStore'

const idsCarrossel = [1, 2, 3]
const filmesCarrossel = filmes.filter(filme =>
    idsCarrossel.includes(filme.id)
)
const idsHeats = [1, 2, 3, 4]
const filmesHeats = filmes.filter(filme =>
    idsHeats.includes(filme.id)
)
const burnListStore = useBurnListStore()
</script>

<template>
    <div class="tudo">
        <div id="carouselExample" class="carousel slide carrossel-home">
            <div class="carousel-inner">
                <div v-for="(filme, index) in filmesCarrossel" :key="filme.id" class="carousel-item" :class="{ active: index === 0 }">
                    <img :src="filme.carrossel" class="d-block w-100" :alt="filme.titulo">
                    <div class="conteudo-slide">
                        <div class="informacoes">
                            <h2>{{ filme.titulo }}</h2>
                            <p>{{ filme.sinopse }}</p>
                        </div>

                        <div class="botoes">
                            <button class="avaliacao"><Flame :size="20" :strokeWidth="2.5" />Rate Combustion</button>
                            <button class="burnlist" @click="burnListStore.estaNaBurnlist(filme.id) ? burnListStore.removerFilme(filme.id) : burnListStore.adicionarFilme(filme.id)">
                                <BookmarkPlus :size="20" :strokeWidth="1.75" :color="burnListStore.estaNaBurnlist(filme.id) ? '#FF572E' : '8E8885'"/>
                                <span v-if="burnListStore.estaNaBurnlist(filme.id)">Já está na Burn List</span>
                                <span v-else>Burn List</span>
                                <BookmarkPlus :size="20" :strokeWidth="1.75" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <button class="carousel-control-prev" type="button"
                data-bs-target="#carouselExample" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Anterior</span>
            </button>

            <button class="carousel-control-next" type="button"
                data-bs-target="#carouselExample" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Próximo</span>
            </button>
        </div>

        <section class="filmes">
            <h2>Trending Heats</h2>
            <p class="infoheat">Films burning up, discussions, igniting debates and dominating the community index.</p>
            <div class="heats">
                <FilmeCard v-for="filme in filmesHeats" :key="filme.id" :filme="filme" />
            </div>
        </section>

        <section class="opinioes">
            <section class="hottakes">
                <h2>Hot Takes</h2>
                <p class="infoheat">Films burning up, discussions, igniting debates and dominating the community index.</p>

                <div>
                    <div class="perfil">
                        <img :src="perfil" alt="">
                        <div>
                            <p class="nome">Matheus M.</p>
                            <p>Reviewed <a href="">Star Wars</a></p>
                        </div>
                        <div class="valorheat">
                            <p><Flame :size="12" :strokeWidth="2.5" color="#FF572E" />98% Heat</p>
                        </div>
                    </div>

                    <p>"Not just a film about catastrophe, but cinema as a chain reaction. The ticking score by Göransson turns the Trinity test into the tensest sequence of the 21st century. Unflinching, incandescent mastery."</p>
                </div>
                <div>
                    <div class="perfil">
                        <img :src="perfil" alt="">
                        <div>
                            <p class="nome">Matheus M.</p>
                            <p>Reviewed <a href="">Star Wars</a></p>
                        </div>
                        <div class="valorheat">
                            <p><Flame :size="12" :strokeWidth="2.5" color="#FF572E" />98% Heat</p>
                        </div>
                    </div>

                    <p>"Not just a film about catastrophe, but cinema as a chain reaction. The ticking score by Göransson turns the Trinity test into the tensest sequence of the 21st century. Unflinching, incandescent mastery."</p>
                </div>
            </section>

            <section class="recopinioes">
                <div class="infoopn">
                    <h2>Recent Opinions</h2>
                    <p>Live Activity</p>
                </div>
                

                <div>
                    <div class="caixaopn">
                        <img :src="poster">
                        <div>
                            <h3>The Zone of Interest</h3>
                            <p>Rated by <a href="">@Egito</a></p>
                            <p>12mins ago</p>
                        </div>
                        <div class="combustion">
                            <p class="nota">88%</p>
                            <p>COMBUSTION</p>
                        </div>
                    </div>
                    <div class="caixaopn">
                        <img :src="poster">
                        <div>
                            <h3>The Zone of Interest</h3>
                            <p>Rated by <a href="">@Egito</a></p>
                            <p>12mins ago</p>
                        </div>
                        <div class="combustion">
                            <p class="nota">88%</p>
                            <p>COMBUSTION</p>
                        </div>
                    </div>
                    <div class="caixaopn">
                        <img :src="poster">
                        <div>
                            <h3>The Zone of Interest</h3>
                            <p>Rated by <a href="">@Egito</a></p>
                            <p>12mins ago</p>
                        </div>
                        <div class="combustion">
                            <p class="nota">88%</p>
                            <p>COMBUSTION</p>
                        </div>
                    </div>
                </div>
            </section>
        </section>

        <section class="colecoes">
            <h2>Curated Collections</h2>
            <p>Handpicked cinema rosters assembled by critics and guest directors.</p>

            <div>
                <div class="cardcolecao">       
                    <div class="colecaoinfo">
                        <p class="tipocolecao">DIRECTOR FOCUS</p>
                        <p>12 Films</p>
                    </div>
                    <h3>The Architeeture of Dread: Villeneuve Chronology</h3>
                    <p>From incendies to Arrakis tracking existential scale and precise spatial sound.</p>
                    <div>
                        <p>By <a href="">@Egito</a></p>
                        <p class="notamedia">95% Avg Heat</p>
                    </div>
                </div>
                <div class="cardcolecao">       
                    <div class="colecaoinfo">
                        <p class="tipocolecao">DIRECTOR FOCUS</p>
                        <p>12 Films</p>
                    </div>
                    <h3>The Architeeture of Dread: Villeneuve Chronology</h3>
                    <p>From incendies to Arrakis tracking existential scale and precise spatial sound.</p>
                    <div>
                        <p>By <a href="">@Egito</a></p>
                        <p class="notamedia">95% Avg Heat</p>
                    </div>
                </div>
                <div class="cardcolecao">       
                    <div class="colecaoinfo">
                        <p class="tipocolecao">DIRECTOR FOCUS</p>
                        <p>12 Films</p>
                    </div>
                    <h3>The Architeeture of Dread: Villeneuve Chronology</h3>
                    <p>From incendies to Arrakis tracking existential scale and precise spatial sound.</p>
                    <div>
                        <p>By <a href="">@Egito</a></p>
                        <p class="notamedia">95% Avg Heat</p>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Manrope:wght@200..800&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Raleway:ital,wght@0,100..900;1,100..900&family=Space+Grotesk:wght@300..700&family=Spline+Sans+Mono:ital,wght@0,300..700;1,300..700&display=swap');
.tudo {
    display: flex;
    flex-direction: column;
    width: 100%;
    min-width: 0;
    margin-left: 0;
    box-sizing: border-box;
    border: 2px solid #332C2C;
    border-radius: 5px;
}
.carousel {
    width: 100%;
}
.carousel-item img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1152 / 560;
    object-fit: cover;
    filter: brightness(70%);
}
.carousel-inner {
    border-radius: 8px;
    overflow: hidden;
}
.carousel-item {
    position: relative;
}
.conteudo-slide {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: end;
    padding: 3.5%;
    box-sizing: border-box;
}
.informacoes {
    color: white;
    width: 40%;
    max-width: 430px;
}
.informacoes h2 {
    font-family: "Archivo Black";
    font-size: 25px;
}
.informacoes p {
    font-family: "Manrope";
    font-size: 13px;
}
.botoes {
    background-color: #171313;
    border: solid 1px #332C2C;
    border-radius: 20px;
    padding: 15px;
    width: 25%;
    max-width: 260px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.botoes button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 100%;
    gap: 4px;
    min-height: 40px;
    padding: 5px;
    border-radius: 6px;
    font-family: "Raleway";
    font-size: 12px;
    transition: transform 0.2s ease;
}
.botoes button:hover {
    transform: scale(1.02);
    margin: 2px 0;
    font-size: 14px;
}
.botoes button img {
    width: 20px;
    height: 20px;
    object-fit: contain;
    margin: 0;
}
.avaliacao {
    font-weight: bold;
    border: None;
    background-color: #FF572E;
    color: #171313;
}
.burnlist {
    border: solid 1px #332C2C;
    background-color: #252020;
    color: #F5F0E8;
}
section {
    padding: 52px 8px;
}
section h2 {
    font-family: "Space Grotesk";
    font-size: 24px;
    color: white;
}
.infoheat {
    font-family: "Manrope";
    font-size: 15px;
    border-bottom: solid 1px #8E8885;
    width: 100%;
    padding-bottom: 10px;
}
.hottakes .infoheat, .filmes .infoheat {
    color: #8E8885;
}
.heats {
    display: flex;
    gap: clamp(12px, 2vw, 32px);
    width: 100%;
}
.heats > div {
    background-color: #252020;
    border-radius: 8px;
    flex: 1;
    min-width: 0;
    box-sizing: border-box;
}
.opinioes {
    display: flex;
    align-items: flex-start;
    gap: 32px;
    width: 100%;
}
.hottakes {
    flex: 1;
    min-width: 0;
}
.hottakes > div {
    width: 100%;
    height: 199px;
    box-sizing: border-box;
    background-color: #252020;
    border: 1px solid #332C2C;
    border-radius: 8px;
    margin-bottom: 10px;
}
.hottakes .infoheat {
    width: 100%;
}
.hottakes p {
    font-family: "Manrope";
    color: #F5F0E8;
}
.hottakes > div > p {
    padding: 0 20px;
}
.perfil {
    padding: 20px;
    display: flex;
}
.perfil img {
    border-radius: 50%;
    width: 50px;
    height: 50px
}
.perfil p.nome {
    color: white;
    font-size: 16px;

}
.perfil p {
    font-size: 13px;
    color: #8E8885;
    margin: 0 15px;
}
.perfil a {
    text-decoration: None;
    color: white;
}
.valorheat {
    width: 98px;
    height: 26px;
    margin-left: auto;
    font-family: "IBM Plex Mono";
    font-weight: bold;
    background-color: #171313;
    border: 1px solid #FF572E4D;
    border-radius: 6px;
}
.valorheat p {
    display: flex;
    gap: 2px;
    align-items: center;
    margin-top: 4px;
    font-size: 11px;
    color: #FFD0B0;
}
.valorheat img {
    width: 14px;
    height: 14px;
}
.caixaopn {
    margin-top: 15px;
    padding: 24px;
    display: flex;
    align-items: center;
    gap: 24px;
    width: 100%;
    height: 102px;
    box-sizing: border-box;
    background-color: #252020;
    border: 1px solid #332C2C;
    border-radius: 16px;
}
.caixaopn img {
    width: 48px;
    height: 64px;
    border-radius: 6px;
}
.caixaopn h3 {
    font-family: "Raleway";
    font-size: 14px;
    font-weight: bold;
    color: white;
    margin: 0 0 6px;
}
.caixaopn p {
    font-family: "Raleway";
    font-size: 12px;
    color: #8E8885;
    margin: 0;
}
.caixaopn a {
    text-decoration: None;
    color: #F5F0E8;
}
.combustion {
    text-align: right;
    margin-left: auto;
    font-family: "Spline Sans Mono";
    font-weight: bold;
}
p.nota {
    font-size: 17px;
    color: #FF572E;
}
.recopinioes {
    width: 35%;
    min-width: 0;
}
.infoopn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #8E8885;
    padding-bottom: 33px;
}
.infoopn p {
    font-family: "Spline Sans Mono";
    font-size: 13px;
    color: #8E8885;
}
.colecoes > div {
    display: flex;
    gap: 15px;
    width: 100%;
}
.colecoes h2 {
    font-family: "Playfair Display";
    color: white;
}
.colecoes p {
    font-family: "Raleway";
    color: #8E8885;
}
.colecoes > p {
    border-bottom: 1px solid #8E8885;
    padding-bottom: 10px;
    width: 100%;
}
.colecoes .cardcolecao {
    padding: 11px;
    background-color: #252020;
    flex: 1;
    min-width: 0;
    height: 214px;
    box-sizing: border-box;
    border: 1px solid #332C2C;
    border-radius: 20px;
}
div.colecaoinfo p {
    font-family: "Spline Sans Mono";
    color: #8E8885;
}
.colecaoinfo p.tipocolecao {
    font-family: "Spline Sans Mono";
    color: #FF572E;
}
.colecoes h3 {
    font-family: "Playfair Display";
    font-size: 19px;
    color: white;
}
.colecoes > div > p {
    font-size: 13px;
}
.colecoes div div div {
    display: flex;
    justify-content: space-between;
}
.colecoes div div p {
    font-family: "Raleway";
    font-size: 15px;
    color: #8E8885;
}
.colecoes div div p a {
    text-decoration: None;
    color: #F5F0E8;
}
.colecoes p.notamedia {
    font-family: "Spline Sans Mono";
    color: #FFD0B0;
}
</style>