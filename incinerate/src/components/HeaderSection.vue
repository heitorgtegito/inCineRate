<script setup lang="ts">
    import notification from '../assets/icons/notification.svg'
    import lupa from '../assets/icons/lupa.svg'
    import dado from '../assets/icons/dado.svg'
    import home from '../assets/icons/home.svg'
    import discover from '../assets/icons/discover.svg'
    import diary from '../assets/icons/diary.svg'
    import burnlist from '../assets/icons/burnlist.svg'
    import playlist from '../assets/icons/playlist.svg'
</script>

<template>
    <header>
        <div>
            <h1>InCineRate</h1>
            <img :src="notification" alt="">
        </div>
        <form>
            <img :src="lupa" alt="">
            <input type="search" placeholder="Filmes muito legais aqui...">
            <button type="button">
                <img :src="dado" alt="">
            </button>
        </form>
        <nav>
            <ul>
                <li>
                    <img :src="home" alt="">
                    <RouterLink to="/">Home</RouterLink>
                </li>
                <li>
                    <img :src="discover" alt="">
                    <RouterLink to="/discover">Discover</RouterLink>
                </li>
                <li>
                    <img :src="diary" alt="">
                    <a href="">Diary</a>
                </li>
                <li>
                    <img :src="burnlist" alt="">
                    <RouterLink to="/burnlist">Burnlist</RouterLink>
                </li>
                <li>
                    <img :src="playlist" alt="">
                    <a href="">Playlists</a>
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
    text-align: center;
}
input::placeholder {
    color: #8E8885;
}
button {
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
li {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 7px;
    background-color: #332C2C;
    border-radius: 4px;
    border-left: 3px solid transparent;
    transition: transform 0.2s ease, margin 0.2s ease, background-color 0.2s ease;
    box-sizing: border-box;
}
li a {
    flex: 1;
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