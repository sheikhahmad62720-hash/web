<template>
    <div class="about">
    <div class="img"><img src="https://www.now.net.pk/assets/imgs/banners/about-us-banner.jpg" alt=""></div>
    <div class="overly-text">
      <h1>Career</h1>
      <h3>We create opportunities and careers that help talented people</h3>
      <h3>grow in the modern tech industry.</h3>
    </div>
  </div>

    <section class="section">
        <div class="text">
            <h1>Career</h1>
            <p>Want to join this merry band of Rebels?</p>
        </div>

        <img src="https://www.now.net.pk/assets/imgs/banners/career-banner.jpg" alt="" />
    </section>

    <!-- TEXT SECTION -->

    <section class="section2">
        <p>
            We're always looking for talented people to join us and help make NOW
            Software the largest IT enterprise in the region!
        </p>
    </section>

    <!-- JOB CARDS -->

    <section class="jobs">

        <div class="section6">
            <div class="left1">
                <img src="https://www.now.net.pk/assets/imgs/section-imgs/dot-net.png" alt="" />
            </div>

            <div class="right1">
                <h1>.Net Developer</h1>

                <p>
                    2-3 years’ experience in .Net Core, MVC/ASP.Net (C#), Web APIs,
                    SQL Server, Dapper, JQuery and JavaScript.
                </p>

                <button>Read More</button>
            </div>
        </div>

        <div class="section6">
            <div class="left1">
                <img src="https://www.now.net.pk/assets/imgs/section-imgs/digitalmarketing.png" alt="" />
            </div>

            <div class="right1">
                <h1>PPC Manager</h1>

                <p>
                    We are looking for a PPC Manager to run campaigns and monitor paid
                    search budgets with strong SEM and SEO knowledge.
                </p>

                <button>Read More</button>
            </div>
        </div>

        <div class="section6">
            <div class="left1">
                <img src="https://www.now.net.pk/assets/imgs/section-imgs/videographe.png" alt="" />
            </div>

            <div class="right1">
                <h1>Videographer</h1>

                <p>
                    Looking for a creative Video Editor who can capture, edit and produce
                    engaging visual content for online platforms.
                </p>

                <button>Read More</button>
            </div>
        </div>

        <div class="section6">
            <div class="left1">
                <img src="https://www.now.net.pk/assets/imgs/section-imgs/expert-uiux-designer.png" alt="" />
            </div>

            <div class="right1">
                <h1>UI/UX Designer</h1>

                <p>
                    Candidate should have strong design skills, wireframing experience,
                    and understanding of user experience design requirements.
                </p>

                <button>Read More</button>
            </div>
        </div>

        <div class="section6">
            <div class="left1">
                <img src="https://www.now.net.pk/assets/imgs/section-imgs/Graphic%20DesignerIllusrator.png" alt="" />
            </div>

            <div class="right1">
                <h1>Graphic Designer</h1>

                <p>
                    We are looking for a highly creative illustrator who can transform
                    concepts into marketable digital artwork and visuals.
                </p>

                <button>Read More</button>
            </div>
        </div>

    </section>
</template>

<script>
export default {
    name: "Career",
};
</script>

<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: sans-serif;
}

body {
    background: #ffffff;
}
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
  font-weight: 600;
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
.section {
    width: 100%;
    background: #f5f5f5;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 120px 8%;
    gap: 50px;
}

.text {
    flex: 1;
}

.text h1 {
    font-size: 70px;
    color: #000;
    margin-bottom: 20px;
}

.text p {
    font-size: 32px;
    max-width: 450px;
    line-height: 1.3;
    color: #333;
}

.section img {
    width: 450px;
    max-width: 100%;
    border-radius: 20px;
    object-fit: cover;
}
    /* SECTION 2 */

    .section2 {
        width: 70%;
        margin: 80px auto;
        text-align: center;
    }

    .section2 p {
        font-size: 28px;
        line-height: 1.5;
        color: #222;
    }

    /* JOB SECTION */

    .jobs {
        width: 100%;
        padding-bottom: 80px;
    }

    .section6 {
        width: 80%;
        margin: 40px auto;
        display: flex;
        align-items: center;
        gap: 40px;
        padding: 35px;
        background: #ffffff;
        border-radius: 20px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
        transition: 0.4s;
    }

    .section6:hover {
        transform: translateY(-5px);
    }

    .left1 {
        flex: 0 0 35%;
    }

    .left1 img {
        width: 100%;
        height: 260px;
        object-fit: cover;
        border-radius: 15px;
    }

    .right1 {
        flex: 1;
    }

    .right1 h1 {
        font-size: 32px;
        margin-bottom: 20px;
        color: #000;
    }

    .right1 p {
        font-size: 17px;
        line-height: 1.7;
        color: #555;
        margin-bottom: 25px;
    }

    .right1 button {
        padding: 14px 35px;
        border: none;
        border-radius: 50px;
        background: #4da63c;
        color: white;
        font-size: 16px;
        cursor: pointer;
        transition: 0.3s;
    }

    .right1 button:hover {
        background: #3b872d;
    }

    /* RESPONSIVE */

    @media (max-width: 992px) {
        .section {
            flex-direction: column;
            text-align: center;
        }

        .text p {
            max-width: 100%;
        }

        .section6 {
            flex-direction: column;
        }

        .left1 {
            width: 100%;
        }

        .left1 img {
            height: auto;
        }

        .section2 {
            width: 90%;
        }
    }

    @media (max-width: 576px) {
        .text h1 {
            font-size: 50px;
        }

        .text p {
            font-size: 24px;
        }

        .section2 p {
            font-size: 20px;
        }

        .right1 h1 {
            font-size: 26px;
        }

        .right1 p {
            font-size: 15px;
        }

        .section6 {
            width: 92%;
            padding: 20px;
        }
    }</style>