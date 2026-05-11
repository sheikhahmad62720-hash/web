<template>
  <div class="about">
    <div class="img"><img src="https://www.now.net.pk/assets/imgs/banners/about-us-banner.jpg" alt=""></div>
    <div class="overly-text">
      <h1>Core Services</h1>
      <h3>We Build Commercially Creative</h3>
      <h3>Websites and Apps</h3>
    </div>
  </div>
  <div class="section5">
    <h1>We Build Commercially</h1>
    <h1>Creative Websites and Apps</h1>
    <p>Our team of experts gives clients the confidence they need in four performance areas:
      IT consulting and optimizations, Web Design & Development, Mobile App Development, and Software Testing.</p>
  </div>
  <div class="cards">
    <div class="card">
      <img src="https://www.now.net.pk/assets/imgs/section-imgs/mobile-development.jpg" alt="Service 1">
      <h2>Mobile App Development</h2>
      <p>We enable a mobile-first experience for our clients and their customers with custom mobile app development
        solutions.</p>
      <button>Read More</button>
    </div>
    <div class="card">
      <img src="https://www.now.net.pk/assets/imgs/section-imgs/web-development.jpg" alt="Service 2">
      <h2>Web Development</h2>
      <p>Our broad expertise with the latest web development technologies has helped us undertake the most challenging
        projects.</p>
      <button>Read More</button>
    </div>
    <div class="card">
      <img src="https://www.now.net.pk/assets/imgs/section-imgs/uiux-design.jpg" alt="Service 3">
      <h2>UI/UX Design</h2>
      <p>We work with some of the most experienced graphic designers from all across Pakistan to create unique brand
        experiences for our clients.</p>
      <button>Read More</button>
    </div>
    <div class="card">
      <img src="https://www.now.net.pk/assets/imgs/section-imgs/digital-marketing.jpg" alt="Service 4">
      <h2>Digital Performance Marketing</h2>
      <p>Performance-oriented marketing aimed at bringing you the results and your customers the value that they
        deserve.</p>
      <button>Read More</button>
    </div>
    <div class="card">
      <img src="https://www.now.net.pk/assets/imgs/section-imgs/qa-and-software-testing.jpg" alt="Service 5">
      <h2>QA & Software Testing</h2>
      <p>Dependable software testing and quality assurance services that enable our clients to have complete
        transparency throughout.</p>
      <button>Read More</button>
    </div>
    <div class="card">
      <img src="https://www.now.net.pk/assets/imgs/section-imgs/it-consulting.jpg" alt="Service 6">
      <h2>IT Consulting</h2>
      <p>We help clients carefully plan and optimize their digital investments – be it websites, apps, or any other
        digital identity.</p>
      <button>Read More</button>
    </div>
  </div>
  <div class="section4">
    <h2>CAREERS</h2>
    <H1>Interested in Working with Us?</H1>
    <p>We are always looking for amazing talent. Be a part of a team you can be proud of.</p>
    <h4>Explore some exciting new positions at NOW Software.</h4>
    <button class="btn4">See Open Positions</button>
  </div>
</template>
<script>
export default {
  name: "Services"
}
</script>
<style scoped>
.about {
  position: relative;
  width: 100%;
  height: 400px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.about .img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  margin-top: 0;
  height: 100%;
}

.about .img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}


.about::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  /* background: rgba(0, 0, 0, 0.5);  */
  z-index: 0;
}

.overly-text {
  position: relative;
  z-index: 1;
  text-align: center;
  color: #ffffff;
  padding: 0 20px;
}

.overly-text h1 {
  font-size: 50px;
  font-weight: 800;
  margin-top: 120px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.overly-text h3 {
  font-size: 26.4px;
  font-weight: 400;
  line-height: 1.2;
  margin: 5px 0;
}

.section5 {
  width: 50%;
  min-height: 230px;
  margin: 20px auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  text-align: center;
}

.section5 h1 {
  font-size: 32px;
  font-weight: 700;
  font-family: 'Poppins', sans-serif;
  color: #000000;
}

.section5 p {
  font-size: 16px;
  line-height: 1.6;
  max-width: 700px;
}

.cards {
  width: 60%;
  ;
  margin: 50px auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.card {
  padding: 15px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
}

.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  margin-bottom: 15px;
}

.card h2 {
  font-size: 24px;
  margin-bottom: 10px;
}

.card p {
  font-size: 14px;
  letter-spacing: 1px;
  color: #000000;
  margin-bottom: 15px;
}

.card button {
  background-color: #4da63c;
  color: white;
  border: none;
  padding: 10px 28px;
  cursor: pointer;
  font-size: 16px;
  border-radius: 50px;
}

.card button:hover {
  background-color: #4f9a40;
}

.section4 {
  width: 100%;
  min-height: 300px;
  background-color: #4da63c;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 20px;
  font-family: sans-serif;
}

.section4 h2 {
  font-size: 20px;
  color: #ffffff;
  letter-spacing: 2px;
  opacity: 0.9;
}

.section4 h1 {
  font-size: 32px;
  font-weight: 800;
  color: #FFFFFF;
  margin: 0 0 10px 0;
}

.section4 p {
  font-size: 13.6px;
  margin-bottom: px;
  color: #FFFFFF;
}

.section4 h4 {
  margin-bottom: 30px;
  opacity: 0.8;
  color: #FFFFFF;
}

.btn4 {
  background-color: #FFFFFF;
  color: #4da63c;
  padding: 7.6px 28px;
  font-size: 15px;
  cursor: pointer;
  border: none;
  border-radius: 50px;
  transition: all 0.3s ease;
}
</style>