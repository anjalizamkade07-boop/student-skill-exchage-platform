* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Arial, sans-serif;
}

html {
    scroll-behavior: smooth;
}

body {
    background: #f7f8ff;
    color: #252746;
}

/* Navigation */
header {
    background: #171b3e;
    padding: 20px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: sticky;
    top: 0;
    z-index: 100;
    flex-wrap: wrap;
}

.logo {
    color: white;
    font-size: 27px;
    font-weight: bold;
}

.logo span,
footer span {
    color: #8d82ff;
}

nav a {
    color: white;
    text-decoration: none;
    margin-left: 22px;
    font-size: 15px;
    transition: 0.3s;
}

nav a:hover {
    color: #a99fff;
}

.nav-btn {
    background: #7667f5;
    padding: 11px 20px;
    border-radius: 25px;
}

/* Home */
.hero {
    min-height: 570px;
    padding: 90px 8%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 35px;
    flex-wrap: wrap;
    background: linear-gradient(120deg, #e9eaff, #e5f6ff);
}

.hero-content {
    max-width: 570px;
}

.tagline {
    color: #7667f5;
    font-weight: bold;
    letter-spacing: 2px;
    font-size: 13px;
    margin-bottom: 18px;
}

.hero h1 {
    font-size: 48px;
    line-height: 1.2;
    color: #171b3e;
}

.hero h1 span,
.about h2 span,
.explore h2 span {
    color: #7667f5;
}

.description {
    font-size: 17px;
    line-height: 1.8;
    margin: 22px 0;
    color: #60627c;
}

.main-btn,
.second-btn {
    display: inline-block;
    text-decoration: none;
    padding: 14px 24px;
    border-radius: 8px;
    margin: 8px 8px 0 0;
    transition: 0.3s;
}

.main-btn {
    background: #7667f5;
    color: white;
}

.second-btn {
    border: 2px solid #7667f5;
    color: #7667f5;
}

.main-btn:hover,
.second-btn:hover {
    transform: translateY(-4px);
}

.hero-card {
    background: white;
    padding: 40px 30px;
    border-radius: 25px;
    text-align: center;
    width: 310px;
    box-shadow: 0 15px 40px #343b7920;
}

.circle {
    background: #eeecff;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 48px;
    margin: auto auto 20px;
}

.hero-card h2 {
    color: #171b3e;
    margin-bottom: 12px;
}

.hero-card p {
    color: #777;
    line-height: 1.6;
}

.mini-tags {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 22px;
}

.mini-tags span {
    background: #f0efff;
    padding: 10px;
    border-radius: 8px;
    color: #5145bb;
}

/* About */
.about,
.explore {
    padding: 85px 7%;
    text-align: center;
}

.about {
    background: white;
}

.about h2,
.explore h2 {
    font-size: 36px;
    margin-bottom: 20px;
}

.about-text,
.section-text {
    max-width: 700px;
    margin: auto;
    color: #696b80;
    line-height: 1.8;
}

.about-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
    margin-top: 40px;
}

.about-card {
    padding: 30px 20px;
    background: #f5f4ff;
    border-radius: 15px;
    transition: 0.3s;
}

.about-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 10px 25px #7667f522;
}

.about-card h3 {
    color: #5145bb;
    margin-bottom: 15px;
}

.about-card p {
    color: #696b80;
    line-height: 1.7;
}

/* Explore */
.explore {
    background: #f7f8ff;
}

.skill-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
    margin-top: 40px;
}

.skill-card {
    background: white;
    padding: 30px 22px;
    border-radius: 16px;
    box-shadow: 0 5px 20px #343b7910;
    transition: 0.3s;
    text-align: left;
}

.skill-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 25px #7667f525;
}

.skill-icon {
    font-size: 38px;
    background: #efedff;
    width: 70px;
    height: 70px;
    display: grid;
    place-items: center;
    border-radius: 15px;
    margin-bottom: 20px;
}

.skill-card h3 {
    color: #252746;
    margin-bottom: 12px;
}

.skill-card p {
    color: #77798b;
    line-height: 1.6;
    min-height: 55px;
}

.skill-card a {
    display: inline-block;
    color: #7667f5;
    text-decoration: none;
    font-weight: bold;
    margin-top: 18px;
}

/* Login and Register */
.account {
    padding: 75px 20px;
    background: linear-gradient(120deg, #e9eaff, #e5f6ff);
}

.form-box {
    max-width: 430px;
    margin: auto;
    background: white;
    padding: 35px;
    border-radius: 20px;
    box-shadow: 0 12px 35px #343b791c;
}

.form-icon {
    font-size: 38px;
    text-align: center;
}

.form-box h2 {
    text-align: center;
    color: #171b3e;
    margin: 12px 0;
}

.form-box > p {
    text-align: center;
    color: #77798b;
    margin-bottom: 25px;
}

form label {
    display: block;
    font-weight: 600;
    margin: 15px 0 8px;
}

form input {
    width: 100%;
    padding: 13px;
    border: 1px solid #dedeee;
    border-radius: 8px;
    outline: none;
}

form input:focus {
    border-color: #7667f5;
    box-shadow: 0 0 5px #7667f555;
}

form button {
    width: 100%;
    background: #7667f5;
    color: white;
    border: none;
    padding: 14px;
    border-radius: 8px;
    font-size: 16px;
    font-weight: bold;
    margin-top: 25px;
    cursor: pointer;
    transition: 0.3s;
}

form button:hover {
    background: #5145bb;
}

.form-note {
    font-size: 14px;
    margin-top: 22px;
}

.form-note a {
    color: #7667f5;
    text-decoration: none;
    font-weight: bold;
}

/* Footer */
footer {
    background: #171b3e;
    color: white;
    text-align: center;
    padding: 35px 20px;
}

footer h2 {
    margin-bottom: 12px;
}

footer p {
    margin: 10px;
    color: #d0d0e0;
}

.copyright {
    border-top: 1px solid #45496c;
    padding-top: 18px;
    margin-top: 20px;
    font-size: 13px;
}

/* Responsive Design */
@media (max-width: 800px) {
    header {
        justify-content: center;
        gap: 20px;
    }

    nav {
        text-align: center;
    }

    nav a {
        display: inline-block;
        margin: 8px;
    }

    .hero {
        justify-content: center;
        text-align: center;
    }

    .about-container,
    .skill-container {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 550px) {
    .hero h1 {
        font-size: 34px;
    }

    .about-container,
    .skill-container {
        grid-template-columns: 1fr;
    }

    .hero-card {
        width: 100%;
    }

    .form-box {
        padding: 25px 20px;
    }
}