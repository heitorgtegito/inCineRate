<script setup lang="ts">
import { ref } from 'vue'
import perfil from '../assets/icons/perfil.png'
import config from '../assets/icons/config.svg'
import insta from '../assets/icons/insta.svg'
import twitter from '../assets/icons/twitter.svg'

import profile from './ProfileModal.vue'
const perfilAberto = ref(false)
function abrirPerfil() {
    perfilAberto.value = true
}

function fecharPerfil() {
    perfilAberto.value = false
}
</script>

<template>
    <footer>
        <div class="perfil">
            <img :src="perfil" alt="Foto de perfil">
            <div>
                <p class="nome">Matheus M.</p>
                <p class="usr">@boy_duro</p>
            </div>
            <img class="config" :src="config" alt="Configurações">
        </div>

        <div class="direitos">
            <p>© 2026 InCineRate</p>
            <p>Watch. Rate. Ignite</p>
        </div>

        <div class="redes">
            <a src=""><img :src="insta" alt=""></a>
            <a src=""><img :src="twitter" alt=""></a>
        </div>
    </footer>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&family=Raleway:ital,wght@0,100..900;1,100..900&family=Spline+Sans+Mono:ital,wght@0,300..700;1,300..700&display=swap');
footer {
    display: flex;
    flex-direction: column;
    gap: 24px;
    margin-top: auto;
    width: 100%;
}
div {
    display: flex;
    align-items: center;
}
p {
    margin: 0;
}
.usr {
    font-family: "Spline Sans Mono";
    font-size: 12px;
}
.perfil {
    gap: 12px;
    border-top: 1px solid #332C2C;
    padding-top: 12px;
}
.perfil div {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    color: #8E8885;
}
.perfil img {
    border-radius: 50%;
    width: 36px;
    height: 36px;
}
.perfil .config {
    width: 20px;
    height: 20px;
    margin-left: auto;
}
.nome {
    color: white;
    font-family: "Raleway";
}
.direitos {
    font-family: "Manrope";
    font-size: 13px;
    font-weight: bold;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    color: #8E8885;
}
.redes {
    gap: 16px;
}
.redes img {
    width: 30px;
    height: 30px;
}
</style>