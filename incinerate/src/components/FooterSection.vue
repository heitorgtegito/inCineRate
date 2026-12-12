<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { Settings, User } from '@lucide/vue';
import { Twitter, Instagram } from '@iconoir/vue';
import { useProfileStore } from '../stores/useProfileStore';

const profileStore = useProfileStore();
const { perfil } = storeToRefs(profileStore);
</script>

<template>
    <footer>
        <div class="profile">
            <div class="infos">
                <div class="avatar-box">
                    <img v-if="perfil.fotoPerfil" :src="perfil.fotoPerfil" alt="Foto de perfil" class="avatar-img" />
                    <User v-else :stroke-width="1.75" class="icon user-icon"/>
                </div>
                <div>
                    <p class="nome">{{ perfil.nomeUsuario || 'Usuário' }}</p>
                    <p class="usr">{{ perfil.pais || '@boy_duro' }}</p>
                </div>
            </div>
            <button type="button" class="config" title="Configurações do perfil" @click="profileStore.abrirPerfil()">
                <Settings :stroke-width="2.25" class="icon"/>
            </button>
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
.profile {
    display: flex;
    justify-content: space-between;
    border-top: 1px solid #332C2C;
    padding-top: 12px;
}
.profile div {
    gap: 12px;
}
.profile div div {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    color: #8E8885;
}
.profile div img {
    border-radius: 50%;
    width: 36px;
    height: 36px;
}
.profile .config {
    width: 28px;
    height: 28px;
    margin-left: auto;
    background: none;
    border: none;
    color: #8E8885;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
    border-radius: 6px;
}
.profile .config:hover {
    color: #fff;
    background-color: #332C2C;
}
.avatar-img {
    border-radius: 50%;
    width: 36px;
    height: 36px;
    object-fit: cover;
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