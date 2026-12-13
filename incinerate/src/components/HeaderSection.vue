<script setup lang="ts">
    import { House, Search, Bell, Compass, CalendarDays, Bookmark, LayoutList, Dice6} from '@lucide/vue';
</script>

<template>
    <header>
        <div>
            <h1>InCineRate</h1>
            <div><Bell :stroke-width="2" class="icon bell"/></div>
        </div>
        <form>
            <Search :stroke-width="1.75" class="icon"/>
            <input type="search" placeholder="Filmes muito legais aqui...">
            <button type="button">
                <Dice6 :stroke-width="2" class="icon"/>
            </button>
        </form>
        <nav>
            <ul>
                <li>
                    <RouterLink to="/"><House :stroke-width="1.75" class="icon"/>Home</RouterLink>
                </li>
                <li>
                    <RouterLink to="/discover"><Compass :stroke-width="1.75" class="icon"/>Discover</RouterLink>
                </li>
                <li>
                    <RouterLink to="/diary"><CalendarDays :stroke-width="1.75" class="icon"/>Diary</RouterLink>
                </li>
                <li>
                    <RouterLink to="/burnlist"><Bookmark :stroke-width="1.75" class="icon"/>Burn List</RouterLink>
                </li>
                <li>
                    <RouterLink to="/playlists"><LayoutList :stroke-width="1.75" class="icon"/>Playlists</RouterLink>
                </li>
            </ul>
        </nav>
    </header>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;1,100;1,200;1,300;1,400;1,500;1,600;1,700&family=Manrope:wght@200..800&family=Space+Grotesk:wght@300..700&display=swap');

header {
    display: flex;
    flex-direction: column;
    width: 100%;
    min-width: 0;
    color: #8E8885;
}
div:has(> .icon) {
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
.icon {
    width: 1vw;
    height: 1vw;
}
div:has(> .bell) {
    margin-right: 8px;
}
.bell {
    width: 1.1vw;
    height: 1.1vw;
}
div {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
h1 {
    font-family: "Space Grotesk";
    font-size: 20px;
    color: white;
}
div img {
    width: 38px;
}
form {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    border: 1px solid #332C2C;
    border-radius: 4px;
    padding: 8px;
    margin: 8px 0;
    gap: 2%;
}
form img {
    width: 20px;
}
input {
    font-family: "IBM Plex Mono";
    font-size: 11px;
    flex: 1;
    min-width: 0;
    background: transparent;
    border: none;
    outline: none;
    color: white;
}
input::placeholder {
    color: #8E8885;
}
button {
    color: #8E8885; 
    background: transparent;
    border: none;
    cursor: pointer;
}
nav img {
    width: 16px;
}
ul {
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
}
li a{
    display: flex;
    margin-left: 0.5vw;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    background-color: #332C2C;
    border-radius: 4px;
    border-left: 3px solid transparent;
    transition: transform 0.2s ease, margin 0.2s ease, background-color 0.2s ease;
    box-sizing: border-box;
}
li a.router-link-active.router-link-exact-active {
    margin-left: 0;
    padding: 12px;
    border-left: 4px solid #FF572E;
    color: #FF572E;
}
nav a {
    font-family: "Manrope";
    font-weight: bold;
    text-decoration: none;
    color: #8E8885;
    transition: color 0.2s ease;
}
li:hover {
    transform: scale(1.02);
    margin: 2px 0;
    border-left-color: #FF572E;
}
li:hover a {
    color: #FF572E;
}
li:hover img {
    filter: brightness(0) saturate(100%) invert(42%) sepia(79%) saturate(2650%) hue-rotate(340deg) brightness(101%) contrast(101%);
}
li:has(a.router-link-active) {
    border-left-color: #FF572E;
}
li:has(a.router-link-active) a {
    color: #FF572E;
}
li:has(a.router-link-active) img {
    filter: brightness(0) saturate(100%) invert(42%) sepia(79%) saturate(2650%) hue-rotate(340deg) brightness(101%) contrast(101%);
}
</style>