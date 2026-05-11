<template>
  <div class="slider-section">
    <div class="slider-wrapper">
      <!-- Navigation Buttons -->
      <button class="nav-btn prev" @click="prevSlide">&#10094;</button>

      <div class="cards-container">
        <!-- Loop through cards -->
        <div v-for="(card, index) in visibleCards" :key="index" class="card">
          <!-- Image Section -->
          <img :src="card.image" :alt="card.title" class="card-img">

          <!-- Content Section -->
          <div class="card-content">
            <h1>{{ card.title }}</h1>
            <p>{{ card.description || 'Expert solutions for your digital needs and business growth.' }}</p>
            <button class="action-btn">Learn More</button>
          </div>
        </div>
      </div>

      <button class="nav-btn next" @click="nextSlide">&#10095;</button>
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
  name: "Header",
  data() {
    return {
      startIndex: 0,
      cards: [
        { title: "Web Development", description: "Building high-performance, responsive websites using modern frameworks like Laravel and PHP to ensure a seamless digital experience across all devices and platforms.", image: "https://www.now.net.pk/assets/imgs/section-imgs/web-development.jpg" },
        { title: "UI & UX Design", description: "Crafting intuitive and visually stunning user interfaces focused on enhancing user satisfaction by improving usability, accessibility, and the overall interaction journey.", image: "https://www.now.net.pk/assets/imgs/section-imgs/uiux-design.jpg" },
        { title: "Digital Marketing", description: "Driving business growth through data-backed strategies, SEO, and targeted advertising to maximize online visibility, lead generation, and measurable return on investment.", image: "https://www.now.net.pk/assets/imgs/section-imgs/digital-marketing.jpg" },
        { title: "QA & Testing", description: "Ensuring software excellence by rigorously identifying bugs and performance issues, delivering secure, reliable, and error-free applications to meet the highest industry standards.", image: "https://www.now.net.pk/assets/imgs/section-imgs/qa-and-software-testing.jpg" },
        { title: "IT Consulting", description: "Providing expert strategic guidance to align your technology infrastructure with business goals, optimizing workflows, and implementing innovative solutions for digital transformation.", image: "https://www.now.net.pk/assets/imgs/section-imgs/it-consulting.jpg" },
        { title: "Mobile Apps", description: "Developing powerful, native, and cross-platform mobile applications for iOS and Android that offer high speed, robust security, and an engaging user experience.", image: "https://www.now.net.pk/assets/imgs/section-imgs/mobile-development.jpg" },
      ]
    }
  },
  computed: {
    visibleCards() {
      let result = [];
      for (let i = 0; i < 4; i++) {
        result.push(this.cards[(this.startIndex + i) % this.cards.length]);
      }
      return result;
    }
  },
  methods: {
    nextSlide() {
      this.startIndex = (this.startIndex + 1) % this.cards.length;
    },
    prevSlide() {
      this.startIndex = (this.startIndex - 1 + this.cards.length) % this.cards.length;
    }
  }
}
</script>

<style scoped>
.slider-section {
  padding: 60px 10px;
  background: #f8f9fa;

}

.slider-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin: 0 auto;
  max-width: 90%;
}

.cards-container {
  display: flex;
  gap: 20px;
  flex: 1;
}

.card {
  flex: 1;
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
}



.card-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.card-content {
  padding: 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.card-content h1 {
  font-size: 18.4px;
  color: #000000;
  margin: 0 0 10px 0;
  font-weight: 700;
}

.card-content p {
  font-size: 13.6px;
  color: #000000;
  line-height: 1.5;
  margin-bottom: 20px;
  flex-grow: 1;
}

.action-btn {
  background-color: #4da63c;
  color: white;
  border: none;
  padding: 8px 28px;
  border-radius: 50px;
  margin: auto;
  font-size: 16px;
  cursor: pointer;
  font-weight: 500;
  align-self: flex-start;
  transition: background 0.3s;
}

.nav-btn {
  background: white;
  border: 1px solid grey;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  font-size: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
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