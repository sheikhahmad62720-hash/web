<template>
  <section class="hero">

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

  </section>
  <div class="section1">
    <p>Core Services</p>
    <h1>We Build Commercially Creative Websites and Apps</h1>
    <h2>Our team of experts gives clients the confidence they need in four performance areas:</h2>
    <h3>IT consulting and optimizations, Web Design & Development, Mobile App Development, and Software Testing.</h3>

  </div>
  <section class="hero1">
    <div class="left">
      <p>ABOUT NOW SOFTWARE</p>
      <h1>An End-to-End IT Consulting,
        Development & Integration
        Solutions Provider</h1>
      <h4>NOW Software is an end-to-end IT consulting and web
        design/development agency based in Islamabad.
        We work with international clients to deliver smart,
        scalable IT solutions.</h4>
    </div>
    <div class="right">
      <img src="https://www.now.net.pk/assets/imgs/section-imgs/end-to-end-consulting.jpg" alt="">
    </div>

  </section>
</template>
<script>
export default {
  name: "Hero"
}
</script>
<style scoped>
.hero1 {
  width: 60%;
  height: 350px;
  margin: 50px auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
}

.hero1 .left {
  flex: 1;
}

.hero1 .left p {
  color: #4da63c;
  font-weight: bold;
  letter-spacing: 1px;
  margin-bottom: 10px;
}

.hero1 .left h1 {
  font-size: 35px;
  line-height: 1.1;
  color: #000000;
  font-weight: 700;
  margin-bottom: 10px;
}

.hero1 .left h4 {
  font-size: 16px;
  line-height: 1.6;
  font-weight: 400;
  color: #000000;
}

.hero1 .right {
  flex: 1;
  display: flex;
  justify-content: center;
}

.hero1 .right img {
  width: 100%;
  max-width: 450px;
  height: 350px;
  border-radius: 10px;
  object-fit: cover;
}

.section1 {
  width: 50%;
  margin: 80px auto;
  text-align: center;
  display: flex;
  flex-direction: column;

}

.section1 p {
  color: #4DA63C;
  font-size: 20px;
  font-weight: 600;
}

.section1 h1 {
  font-size: 32px;
  font-weight: 700;
  color: #000000;
  padding-bottom: 10px;
  line-height: 1.1;
}

.section1 h2 {
  font-size: 16px;
  color: #000000;
  font-weight: 400;
}

.section1 h3 {
  font-size: 16px;
  color: #000000;
  font-weight: 400;
  line-height: 1.6;
}


.hero {
  width: 100%;
  height: 100vh;
  background:
    linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
    url('https://www.now.net.pk/assets/imgs/banners/web-development-services.jpg') center/cover no-repeat;

  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
    padding-left: 10%;
}

.hero p {
  font-size: 20px;
  color: #ffffff;
  letter-spacing: 1px;
}

.hero h1 {
  font-size: 65px;
}

.hero h3 {
  max-width: 700px;
  font-size: 20px;
  line-height: 1.2;
  font-weight: 400;
  color: #e5e5e5;
  margin-bottom: 35px;
}

.hero button {
  width: 170px;
  padding: 7.6px 28px;
  border: none;
  background: #4da63c;
  color: #FFFFFF;
  font-size: 17px;
  border-radius: 50px;
  cursor: pointer;
  transition: 0.4s;
  margin-right: 15px;
}

.hero button:hover {
  background: #308320;
}

.hero .btn1 {
  background-color: #fff;
  color: #4da63c;
}

.hero .btn1:hover {
  background-color: #FFFFFF;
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