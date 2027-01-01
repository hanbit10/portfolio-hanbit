# Hanbit Chang — Developer Portfolio

Personal portfolio showcasing my background in software engineering, frontend development, system integration and automation.

## About this project

This repository contains the Angular version of my portfolio. It presents my professional profile, technical skills, selected projects and contact information.

## Technology stack

- Angular 17, TypeScript and RxJS
- HTML and SCSS
- Angular Router and standalone components
- PHP / PHPMailer contact integration
- Git and npm

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/components/` | Profile, skills, portfolio, navigation and contact components |
| `src/app/page/` | Main page, legal notice and privacy policy |
| `src/app/service/` | Application services |
| `src/app/sendMail.php` | Server-side contact integration |

## Local development

```bash
git clone https://github.com/hanbit10/portfolio-hanbit.git
cd portfolio-hanbit
npm ci
npm start
```

Open `http://localhost:4200/`. The PHP contact endpoint requires a compatible PHP server and its own configuration; do not commit credentials.

```bash
npm run build
npm test
```

## Author

**Hanbit Chang** — B.Sc. Computer Science, RWTH Aachen University

[GitHub](https://github.com/hanbit10) · [LinkedIn](https://www.linkedin.com/in/hanbit-chang/)
