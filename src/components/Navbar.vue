<template>
  <nav class="navbar" id="navbar">

    <div class="logo">
      <img src="https://www.now.net.pk/assets/imgs/now-software-logo.png" alt="">
    </div>

    <div class="nav-links">
      <router-link to="/">Home</router-link>
      <router-link to="/about">About Us</router-link>
      <router-link to="/services">Services</router-link>
      <router-link to="/career">Career</router-link>
      <router-link to="/portfolio">Portfolio</router-link>
      <router-link to="/contact">Contact</router-link>
    </div>

    <div class="btn">
      <a href="">GET QUOTE</a>
    </div>

  </nav>

  <!-- HERO IMAGE -->

  <!-- <section class="hero">

    <p>Our Services</p>

    <h1>Web Development services</h1>

    <h3>
      From websites to web apps, our web development experts ensure your online
      presence is streamlined, fast, and completely user-friendly.
    </h3>

    <div class="btn-group">
      <button>Read More</button>
      <button class="btn1">Our Services</button>
    </div>

  </section> -->
</template>

<script>
export default {
  name: "Navbar",

  mounted() {
    window.addEventListener("scroll", this.handleScroll);
  },

  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  },

  methods: {
    handleScroll() {
      let navbar = document.getElementById("navbar");

      if (window.scrollY > 50) {
        navbar.classList.add("active");
      } else {
        navbar.classList.remove("active");
      }
    }
  }
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Roboto', sans-serif;
}

body {
  background: #f5f5f5;
}

.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 20px 100px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  transition: 0.4s;
  z-index: 1000;
}

.logo img {
  height: 85px;
  width: 90px;
}

.nav-links {
  display: flex;
  gap: 30px;
}

.nav-links a {
  text-decoration: none;
  color: white;
  font-size: 16px;
  transition: 0.4s;
}

.nav-links a:hover {
  color: #4da63c;
}

.navbar.active {
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 15px 60px;
}

.navbar.active .nav-links a {
  color: black;
}

.btn a {
  padding: 18px 30px;
  background-color: #4da63c;
  border-radius: 50px;
  color: white;
  text-decoration: none;
}

.btn-group {
  display: flex;
  gap: 15px;
}
</style>