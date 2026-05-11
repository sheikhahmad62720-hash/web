<template>
  <div class="about">
    <div class="img"><img src="https://www.now.net.pk/assets/imgs/banners/about-us-banner.jpg" alt=""></div>
    <div class="overly-text">
      <h1>Contact Us</h1>
      <h3>Ready to build something great?</h3>
      <h3>We’d love to be of help.</h3>
    </div>
  </div>
  <div class="section2">
    <p>Think our broad expertise in web and mobile development can help bring your business value?
      Send us a message using the contact form below and we will be in touch soon.</p>
  </div>
  <div class="contact-container">
    <form class="contact-form">

      <div class="form-row">

        <div class="form-inputs">
          <div class="input-group">

            <input type="text" placeholder="Name" required>
          </div>

          <div class="input-group">

            <input type="email" placeholder="Email" required>
          </div>

          <div class="input-group">

            <select>
              <option value="pakistan">Pakistan</option>
              <option value="usa">USA</option>
              <option value="uk">UK</option>
              <option value="uae">UAE</option>
            </select>
          </div>
        </div>

      
        <div class="form-message">
          <textarea placeholder="Message"></textarea>
          <button type="submit" class="submit-btn">SEND</button>
        </div>
      </div>


    </form>
  </div>
  <div class="contact-info-section">
    <div class="info-grid">

      <!-- Left Side: Text Details -->
      <div class="details-box">
        <p>Alternatively, feel free to give us a phone call on our landline or drop by our office.</p>
        <p class="sub-text">We’d love to have you with us.</p>

        <div class="contact-item">
          <div class="icon">📞</div>
          <div class="text">
            <p>+92 331 6918 426</p>
          </div>
        </div>

        <div class="contact-item">
          <div class="icon">✉️</div>
          <div class="text">
            <p>sheikhahmad62720@gmail.com</p>
          </div>
        </div>

        <div class="contact-item">
          <div class="icon">📍</div>
          <div class="text">
            <p>Haroonabad,Punjab Pakistan</p>
          </div>
        </div>
      </div>

     
      <div class="map-box">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.835474328514!2d73.0645!3d33.7125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf6736a4397b%3A0x67397e164f260384!2sISE%20Tower!5e0!3m2!1sen!2spk!4v1620000000000!5m2!1sen!2spk"
          width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy">
        </iframe>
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
  name: "Contact"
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
  color: #FFFFFF;
  padding: 0 20px;
}

.overly-text h1 {
  font-size: 50.5px;
  font-weight: 800;
  color: #FFFFFF;
  margin-top: 120px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.overly-text h3 {
  font-size: 26.4px;
  font-weight: 400;
  line-height: 1.2;
  color: #FFFFFF;
  margin: 5px 0;
}

.section2 {
  width: 50%;
  margin: 40px auto;
  height: 80px;
}

.section2 p {
  font-size: 24px;
  letter-spacing: 1px;
  color: #000000;
}

.contact-container {
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 10px 0;
  /* background-color: #f4f7f6; */
}

.contact-form {
  background: #fff;
  width: 50%;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}



.form-row {
  display: flex;
  gap: 30px;
  margin-bottom: 20px;
}

.form-inputs {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-message {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.input-group {
  display: flex;
  flex-direction: column;
}



input,
select,
textarea {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 15px;
  outline: none;
  transition: 0.3s;
}

input:focus,
select:focus,
textarea:focus {
  border-color: #4da63c;
}

textarea {
  height: 100%;
  resize: none;
}

.submit-btn {
  width: 130px;
  padding: 10px 30px;
  background-color: #4da63c;
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s;
  margin-top: 10px;
  display: block;
  
}

.submit-btn:hover {
  background-color: #3d8b31;
  transform: translateY(-2px);
}



.contact-info-section {
  width: 50%;
  margin: 60px auto;
  padding: 20px;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.05);
}

.info-grid {
  display: flex;
  gap: 60px;
  align-items: center;
}

.details-box {
  flex: 1;
}

.details-box>p:first-child {
  font-size: 26px;
  line-height: 1;
  color: #000000;
  margin-bottom: 10px;
}

.sub-text {
  font-size: 18px;
  color: #000000;
  font-weight: 500;
  margin-bottom: 40px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
  padding: 15px;
  background: #fdfdfd;
  border-radius: 12px;
  transition: 0.3s;
}

.contact-item:hover {
  background: #f0f9f0;
  transform: translateX(5px);
}

.icon {
  font-size: 20px;
  color: white;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 10px rgba(77, 166, 60, 0.2);
}

.text p {
  font-size: 17px;
  margin: 0;
  color: #000000;
  ;
}

.map-box {
  flex: 1.2;
  height: 450px;
  border-radius: 20px;
  overflow: hidden;
  border: 5px solid #f8f8f8;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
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
