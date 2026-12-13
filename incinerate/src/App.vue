<script setup lang="ts">
  import HeaderSection from './components/HeaderSection.vue';
  import FooterSection from './components/FooterSection.vue';
  import ProfileModal from './components/ProfileModal.vue';
</script>

<template>
  <aside>
    <HeaderSection />
    <FooterSection />
  </aside>
  <main>
    <RouterView />
  </main>
  <ProfileModal />
</template>

<style scoped>
aside {
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0;
    left: 0;
    width: 20vw;
    height: 100vh;
    padding: 15px;
    box-sizing: border-box;
    background-color: #252020;
    border: 2px solid #332C2C;
    border-top: none;
    border-left: none;
}
main {
    width: calc(80vw - 2vw);
    min-width: 0;
    margin-left: calc(20vw + 1vw);
    box-sizing: border-box;
}
main div {
  padding: 1rem;
}
</style>
