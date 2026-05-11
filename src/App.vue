<template>
  <div id="app">
    <!-- Navbar har page par nazar aayegi -->
    <Navbar />

    <!-- Yahan Home, About, Services wagera load honge -->
    <main class="content-area">
      <router-view />
    </main>

    <!-- Footer har page par nazar aayega -->
    <Footer />
  </div>
</template>

<script>
// Sirf Navbar aur Footer yahan chahiye
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: {
    Navbar,
    Footer
  }
}
</script>

<style>
*{
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}
</style>