<template>
  <div class="about">
    <div class="img"><img src="https://www.now.net.pk/assets/imgs/banners/about-us-banner.jpg" alt=""></div>
    <div class="overly-text">
      <h1>Portfolio</h1>
      <h3>We Build Commercially Creative</h3>
      <h3>Websites and Apps</h3>
    </div>
  </div>
  <div class="section2">
    <p>OUR WORK</p>
    <H1>We Thrive on Digital Enablement and Transformation</H1>
    <h3>From mobile apps to website development, UI/UX design, and beyond</h3>
    <h3>we get digital like no other web development agency in Islamabad.</h3>
    <h3>Check out some amazing work our team is proud to have been a part of.</h3>
  </div>
  <div class="grid-container">
    <!-- 8 Image Cards -->
    <div class="image-card"><img src="https://www.now.net.pk/assets/imgs/section-imgs/thumb-thcc.jpg" alt="1"></div>
    <div class="image-card"><img src="https://www.now.net.pk/assets/imgs/section-imgs/thumb-world-talk.jpg" alt="2">
    </div>
    <div class="image-card"><img src="https://www.now.net.pk/assets/imgs/section-imgs/thumb-thm.jpg" alt="3"></div>
    <div class="image-card"><img src="https://www.now.net.pk/assets/imgs/section-imgs/thumb-nowtel-cards.jpg" alt="4">
    </div>
    <div class="image-card"><img src="https://www.now.net.pk/assets/imgs/section-imgs/thumb-dashboard.jpg" alt="5">
    </div>
    <div class="image-card"><img src="https://www.now.net.pk/assets/imgs/section-imgs/thumb-transferhome-app.jpg"
        alt="6"></div>
    <div class="image-card"><img src="https://www.now.net.pk/assets/imgs/section-imgs/thumb-now-mobile.jpg" alt="7">
    </div>
    <div class="image-card"><img src="https://www.now.net.pk/assets/imgs/section-imgs/thumb-talkhome-app.jpg" alt="8">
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
  name: "Porfolio"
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

.section2 {
  width: 50%;
  margin: 80px auto;
  text-align: center;
  display: flex;
  flex-direction: column;

}

.section2 p {
  color: #4DA63C;
  font-size: 20px;
  font-weight: 600;
}

.section2 h1 {
  font-size: 32px;
  font-weight: 700;
  color: #000000;
  padding-bottom: 10px;
  line-height: 1.1;
}


.section2 h3 {
  font-size: 16px;
  color: #000000;
  font-weight: 400;
  line-height: 1.6;
}


.grid-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  background-color: #000000;
  padding: 40px;
}

.image-card {
  position: relative;
  background-color: #1a1a1a;
  cursor: pointer;
  height: 320px;
  overflow: hidden;
  transition: all ease 1s;
}

.image-card:hover {
  scale: 1.1;
  z-index: 10;
}

.image-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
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