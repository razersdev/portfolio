# Razers — Personal Portfolio

[![Status](https://img.shields.io/badge/status-in%20development-orange)](https://github.com/razersdev/portfolio)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://razersdev.github.io/portfolio/)

A static personal portfolio website showcasing my profile, skills, and projects as a web development student. Built with vanilla HTML, CSS, and JavaScript, enhanced with GSAP and Lenis animations.

**[View live demo](https://razersdev.github.io/portfolio/)**

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Projects](#projects)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Roadmap](#roadmap)
- [Author](#author)

## Overview

Razers Portfolio is a personal site built to introduce myself, document my learning progress in frontend development, and present the projects I have worked on. The focus is on a clean layout, smooth interactions, and straightforward, maintainable code.

## Features

- **Hero** — introduction with a typing effect and page loader.
- **About** — background, approach, and personal details.
- **Skills** — skill overview with animated progress bars.
- **Projects** — timeline-style project showcase.
- **Contact** — email and social links.
- **Motion** — GSAP scroll-triggered reveals, parallax, and Lenis smooth scrolling.

## Tech Stack

| Category | Technologies |
| --- | --- |
| Core | HTML5, CSS3, JavaScript (ES6+) |
| Animation & UX | GSAP 3.12.2, ScrollTrigger, Lenis 1.0.42 |
| Styling & Assets | Font Awesome 6.5.0, Google Fonts (Poppins) |

All libraries are loaded via CDN — no build tools or package installation are required.

## Projects

| Project | Description | Tech |
| --- | --- | --- |
| Kalkulator | Simple web calculator | HTML, CSS, JavaScript |
| Web Keuangan | Responsive personal finance page | HTML, CSS, Responsive Design |
| Portfolio | This portfolio site with smooth animations | HTML, CSS, JavaScript, GSAP |

## Project Structure

```text
portfolio/
├── .github/
│   └── workflows/
│       └── static.yml
├── index.html
├── style.css
├── script.js
├── README.md
└── img/
    ├── favicon.svg
    └── profile.jpg.jpeg
```

## Getting Started

### Prerequisites

- A modern web browser with an internet connection (for CDN assets).
- Optional: Visual Studio Code with the Live Server extension.

### Run Locally

```bash
git clone https://github.com/razersdev/portfolio.git
cd portfolio
```

Then either:

- Open `index.html` directly in your browser, or
- Start a local server:

```bash
python -m http.server 8000
```

and visit `http://localhost:8000`.

### Deployment

Every push to `main` is automatically deployed to GitHub Pages via `.github/workflows/static.yml`.

## Roadmap

- [x] Initial HTML structure and main portfolio sections
- [x] Skills and project showcase
- [x] GSAP animations, scroll effects, and smooth scrolling
- [x] Improve responsive design for mobile devices
- [ ] Finalize interactive buttons and navigation
- [ ] Review animations and overall user experience
- [ ] Add project screenshots and repository links
- [x] Test and deploy the website

## Author

**Razers (Sopwan)** — Karawang, Indonesia

- GitHub: [@razersdev](https://github.com/razersdev)
- Email: sopwankarawang@gmail.com
