<template>
  <div class="about">
    <div class="img"><img src="https://www.now.net.pk/assets/imgs/banners/about-us-banner.jpg" alt=""></div>
    <div class="overly-text">
      <h1>About Us</h1>
      <h3>We build software and apps that meet</h3>
      <h3>modern day business demands.</h3>
    </div>
  </div>
  <div class="section5">
    <h1>We Are NOW Software</h1>
    <p>Our story began in 2012, with capable clients like you and a talented team to help them overcome
      business challenges. Before we began, our management spent years working with
      some of the most successful teams in the world.</p>
  </div>
  <div class="img">
    <img src="https://www.now.net.pk/assets/imgs/section-imgs/about-us-we-are-now-software.jpg" alt="">
  </div>
  <div class="text1">
    <p>We have come a long way, and have helped high profile clients with software development,
      mobile apps, UI/UX design, and the list goes on.</p>
    <p>With hands-on experience in Agile project management, software development, and recruiting the best talent in the
      industry, our management assembled together a team of seasoned developers and founded NOW Software.</p>
    <p>Our goal is simple: Bridging the gap that exists between premium software and web development services
      and finding the right talent that can make it happen.</p>

  </div>
  <div class="section6">
    <div class="left1">
      <img src="https://www.now.net.pk/assets/imgs/section-imgs/unmatched-experience.jpg" alt="">
    </div>
    <div class="right1">
      <h1>Unmatched Software
        Development Expertise</h1>
      <p>When you partner with NOW Software, we give our all. By that, we mean we use everything we have learned over
        the past number of years to your advantage. We offer and build software solutions that have helped several
        industry leading companies.</p>
      <p>Rest assured, we will put you first and work hard to help your digital investments take off.</p>
    </div>
  </div>
  <div class="section3">
    <p>TESTIMONIALS</p>
    <H1>Don’t Just Take Our Word for It</H1>
    <h3>Still not convinced? Here’s recent feedback and comments some of</h3>
    <h3>our clients had to share after working with our team..</h3>

  </div>
  <div class="testimonial-section">
    <div class="testimonial-container">

      <!-- Testimonial 1 -->
      <div class="testimonial-card">
        <p class="quote">
          "We are very happy with Now Software; very serious and consistent in their work. Usama and his team of
          programmers have always been there for us all the time. This is a company I can recommend to anyone to perform
          any work."
        </p>
        <div class="client-info">
          <h4 class="name">Eric Shun</h4>
          <span class="location">UK</span>
        </div>
      </div>

      <!-- Testimonial 2 -->
      <div class="testimonial-card">
        <p class="quote">
          "Under tight deadlines and with high expectations, Now Software was a pleasure to partner with, on a high
          profile political campaign website. Professional, conscientious and thoroughly competent - I wouldn't hesitate
          in recommending them to other agencies."
        </p>
        <div class="client-info">
          <h4 class="name">Otto Matic</h4>
          <span class="location">USA</span>
        </div>
      </div>

      <!-- Testimonial 3 -->
      <div class="testimonial-card">
        <p class="quote">
          "When our own skills did not manage to get where we wanted, Now Software took care of the rest. The expertize,
          customer service and "follow up" we experienced from Now Software were simply flawless."
        </p>
        <div class="client-info">
          <h4 class="name">Anna Mull</h4>
          <span class="location">UK</span>
        </div>
      </div>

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
  name: "About"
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
  width: 40%;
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
  font-family: 'Poppins', sans-serif;
  color: #000000;
  margin-bottom: 15px;
}

.section5 p {
  font-size: 16px;
  line-height: 1.6;
  max-width: 700px;
}

.img {
  width: 40%;
  height: 350px;
  margin: 10px auto;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.text1 {
  width: 45%;
  min-height: 270px;
  margin: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 20px;
}

.text1 p {
  font-size: 16px;
  color: #000000;
  margin-bottom: 15px;
  font-weight: 500;
  line-height: 1.5;
}

.section6 {
  width: 50%;
  margin: 40px auto;
  display: flex;
  align-items: center;
  gap: 30px;
  /* border: 1px solid black; */
  /* padding: 20px; */
}

.left1 {
  flex: 1;
}

.left1 img {
  width: 100%;
  object-fit: cover;
  /* height: 250px; */
  display: block;
}

.right1 {
  flex: 1;
}

.right1 h1 {
  font-size: 32px;
  margin-bottom: 15px;
  color: #000000;
  font-family: sans-serif;
}

.right1 p {
  font-size: 16px;
  color: #000000;
  margin-bottom: 10px;
  line-height: 1.5;
}

.section3 {
  width: 40%;
  margin: 80px auto;
  text-align: center;
  display: flex;
  flex-direction: column;

}

.section3 p {
  color: #4DA63C;
  font-size: 20px;
  font-weight: 600;
}

.section3 h1 {
  font-size: 32px;
  font-weight: 700;
  color: #000000;
  padding-bottom: 10px;
  line-height: 1.1;
}


.section3 h3 {
  font-size: 16px;
  color: #000000;
  font-weight: 400;
  line-height: 1.6;
}

.testimonial-section {
  background-color: #f9f9f9;
  padding: 20px;
  /* font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; */
}

.testimonial-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.testimonial-card {
  background: #ffffff;
  padding: 40px 30px;
  cursor: pointer;
  text-align: center;
  position: relative;
  border: .1px solid rgb(216, 215, 215);
  /* border-top: .1px solid rgb(216, 215, 215);   
  border-bottom: .1px solid rgb(216, 215, 215); */
}


.quote {
  font-style: italic;
  color: #000000;
  line-height: 1.8;
  font-size: 18.4px;
  margin-bottom: 25px;
}

.client-info .name {
  margin: 0;
  color: #000000;
  font-size: 1.1rem;
  font-weight: bold;
}

.client-info .location {
  color: #4DA63C;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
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
  font-size: 13.6;
  cursor: pointer;
  border: none;
  border-radius: 50px;
  transition: all 0.3s ease;
}
</style>
