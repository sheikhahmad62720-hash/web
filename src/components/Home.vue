<template>
  <div>
    <Hero />
    <Header />
  </div>
</template>

<script>
import Hero from './Hero.vue'
import Header from './Header.vue'

export default {
  name: 'Home',
  components: {
    Hero,
    Header,

  }
}
</script>