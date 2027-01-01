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

Razers Portfolio is a personal site built to introduce myself, document my learning progress, and present the projects I have worked on — from web applications and backend systems to an AI desktop assistant. The focus is on a clean layout, smooth interactions, and straightforward, maintainable code.

## Features

- **Hero** — introduction with a typing effect and page loader.
- **About** — background, approach, and personal details.
- **Skills** — skill overview with animated progress bars.
- **Projects** — timeline-style project showcase with a scroll-driven progress line, tech tags, and repository links.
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

| Project | Description | Tech | Repository |
| --- | --- | --- | --- |
| Razers AI | Personal AI assistant desktop app with conversation context, persistent memory, and streaming responses | React, Vite, Electron, FastAPI, SQLite, OpenAI | [API-AI](https://github.com/razersdev/API-AI) |
| ApartRent | Apartment rental management system with role-based access, billing, Midtrans payments, and PDF reports | PHP 8, PDO, MySQL, Midtrans, DOMPDF | [Apartrent](https://github.com/razersdev/Apartrent) |
| SentiNel | Security intelligence platform for Linux servers (foundation phase) | Linux, Security, Log Analysis | [SentiNel](https://github.com/razersdev/SentiNel) |
| OneMoney | Personal project — details coming soon | — | — |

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
- [x] Add project repository links
- [ ] Add project screenshots
- [x] Test and deploy the website

## Author

**Razers (Sopwan)** — Karawang, Indonesia

- GitHub: [@razersdev](https://github.com/razersdev)
- Email: sopwankarawang@gmail.com
