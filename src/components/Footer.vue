<template>
    <footer class="main-footer">
        <div class="footer-container">


            <div class="footer-col">
                <h3>Our Services</h3>
                <ul>
                    <li><a href="#">Mobile App Development</a></li>
                    <li><a href="#">Web Development</a></li>
                    <li><a href="#">UX & UI Design</a></li>
                    <li><a href="#">QA & Software Testing</a></li>
                    <li><a href="#">Digital Performance Marketing</a></li>
                    <li><a href="#">IT Consulting</a></li>
                </ul>
            </div>

            <!-- Contact Column -->
            <div class="footer-col">
                <h3>Contact Info</h3>
                <p class="contact-text">
                    Haroonabad,<br>
                    Dunga Bunga,<br>
                    Lahore, Pakistan.
                </p>
                <p class="contact-link"><strong>P:</strong> +92 3316918426</p>
                <p class="contact-link"><strong>E:</strong> sheikhahmad62720@gmail.com</p>
            </div>

            <!-- Social & Map Column -->
            <div class="footer-col">
                <h3>We are social on</h3>
                <div class="social-icons">
                    <a href="#" class="icon-box"><i class="fa-brands fa-facebook-f"></i></a>
                    <a href="#" class="icon-box"><i class="fa-brands fa-linkedin-in"></i></a>
                    <a href="#" class="icon-box"><i class="fa-brands fa-instagram"></i></a>
                </div>

                <div class="map-box">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.263593361834!2d73.064567!3d33.71113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf60741639d1%3A0x633e7281f629c18d!2sISE%20Tower!5e0!3m2!1sen!2spk!4v1715115000000"
                        width="100%" height="120" style="border:0;" allowfullscreen="" loading="lazy">
                    </iframe>
                </div>
            </div>

        </div>

        <div class="footer-bottom">
            <p>&copy; 2026 NOW Software. All rights reserved.</p>
        </div>
    </footer>
</template>
<script>
export default {
    name: "Footer"
}
</script>

<style scoped>
.main-footer {
    background-color: #111;
    /* Dark Black Background */
    color: #ccc;
    padding: 60px 0 20px 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.footer-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    gap: 40px;
}

.footer-col {
    flex: 1;
    min-width: 250px;
}


.footer-col h3 {
    color: #FFFFFF;
    font-size: 20px;
    font-weight: 500;
    margin-bottom: 25px;
    position: relative;
}


.footer-col h3::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -8px;
    width: 40px;
    height: 2px;
    background-color: #4da63c;
}


.footer-col ul {
    list-style: none;
    padding: 0;
}

.footer-col ul li {
    margin-bottom: 12px;
}

.footer-col ul li a {
    color: #FFFFFF;
    text-decoration: none;
    transition: 0.3s;
    font-size: 13.6px;
}

.footer-col ul li a:hover {
    color: #4da63c;
    padding-left: 5px;
}


.contact-text {
    line-height: 1.6;
    margin-bottom: 15px;
    color: #FFFFFF;
    font-size: 13.6px;
}

.contact-link {
    margin-bottom: 8px;
    color: #FFFFFF;
    font-size: 13.6px;
}


.social-icons {
    display: flex;
    gap: 12px;
    margin-bottom: 20px;
}

.icon-box {
    width: 38px;
    height: 38px;
    background-color: #222;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    text-decoration: none;
    font-size: 15px;
    transition: all 0.5s ease;
}

.icon-box:hover {
    background-color: #4da63c;
    transform: translateY(-5px) scale(1.1);
    color: #FFFFFF;
}


.map-box {
    margin-top: 15px;
    border: 1px solid #333;
    padding: 5px;
    border-radius: 10px;
    overflow: hidden;
}


.footer-bottom {
    text-align: center;
    margin-top: 50px;
    padding-top: 20px;
    border-top: 1px solid #222;
    font-size: 13px;
    color: #666;
}
</style>