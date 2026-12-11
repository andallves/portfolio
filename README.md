# Andre's Personal Portfolio

## Description
Hello, welcome to my portfolio, here you will find a little about who I am, what I do and what I normally use to do... Feel free to explore and learn more.

Built using:

- Front-end framework: Angular
- CSS framework: SCSS
- Animations: CSS (keyframes, transitions and scroll-driven animations)

<div style="display: inline_block; margin: 0 auto; padding: 120em 20em">
  <img align="center" alt="And-HTML" height="30" width="40" src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" />
  <img align="center" alt="And-CSS" height="30" width="40" src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" />    
  <img align="center" alt="And-Js" height="30" width="40" src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg" />
  <img align="center" alt="And-Sass" height="30" width="40" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sass/sass-original.svg" />
  <img align="center" alt="And-Angular" height="30" width="25" src="https://cdn4.iconfinder.com/data/icons/logos-and-brands/512/21_Angular_logo_logos-48.png" />
  <img align="center" alt="And-Ts" height="30" width="40" src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-plain.svg" />
</div>


## Getting Started

    npm install

First, run the development server:

    ng serve
    # or
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    # or
    bun dev


## Requirements

- Node.js 26 (LTS) or newer, or 24.15+ / 22.22.3+
- Angular CLI 22

## SSR in production

The Node server only answers to hostnames on the allowed list (SSRF protection).
`localhost` is already configured in `angular.json`. In production, provide the site domain:

    NG_ALLOWED_HOSTS=yourdomain.com npm run serve:ssr:portfolio

## Tests

    npm test          # Karma in watch mode
    npm run test:ci   # single run, headless, with coverage

The build fails if coverage drops below 90% (statements, branches, functions and lines).
The report is written to `coverage/portfolio/index.html`.

## Author
Andre Alves Pereira

## Project status
This project is still under development, that is, if you find a bug and want to contribute, you can report the problem found and as soon as possible I will make the necessary corrections, in addition, I am also making some improvements, so in the future the projects may contain new features.

