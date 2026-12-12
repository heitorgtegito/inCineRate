<script setup lang="ts">
import { Settings, User } from '@lucide/vue';
import { Twitter, Instagram } from '@iconoir/vue';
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
            <div class="infos">
                <div><User :stroke-width="1.75" class="icon user-icon"/></div>
                <div>
                    <p class="nome">Matheus M.</p>
                    <p class="usr">@boy_duro</p>
                </div>
            </div>
            <div class="config">
                <Settings :stroke-width="2.25" class="icon"/>
            </div>
        </div>

        <div class="direitos">
            <p>© 2026 InCineRate</p>
            <p>Watch. Rate. Ignite</p>
        </div>

        <div class="redes">
            <a src=""><div><Instagram :stroke-width="1.75" class="icon"/></div></a>
            <a src=""><div><Twitter :stroke-width="1.75" class="icon"/></div></a>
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
    color:#8E8885;
}
div:has(> .icon):not(.config) {
    height: fit-content;
    width: fit-content;
    padding: 4px;
    aspect-ratio: 1 / 1;
    display: flex;
    justify-content: center;
    align-items: center;
    border: 1px solid #8e888586;
    border-radius: 100%;
}
.config .icon {
    width: 1.3vw;
    height: 1.3vw;
}
.icon {
    width: 1vw;
    height: 1vw;
}
.user-icon{
    width: 1.3vw;
    height: 1.3vw;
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
    display: flex;
    justify-content: space-between;
    border-top: 1px solid #332C2C;
    padding-top: 12px;
}
.perfil div {
    gap: 12px;
}
.perfil div div {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    color: #8E8885;
}
.perfil div img {
    border-radius: 50%;
    width: 36px;
    height: 36px;
}
.perfil div .config {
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