# Tanvir Rahman Photography

A website for a wedding and lifestyle photography studio based in Dhaka, Bangladesh. It introduces the photographer and their approach, showcases wedding photos, and gives couples a simple way to get in touch about their wedding.

It's a responsive, multi-page front-end web app with client-side routing. It has no backend, and all content is built into the app.

## Pages

- **Home:** the studio's introduction, a photo gallery, client testimonials, a featured wedding story and calls to action
- **About Me:** the photographer's background, style and values, with a photo grid
- **Contact Me:** planning information and an enquiry form

## Features

- **Responsive design:** separate layouts for phones, tablets and desktops
- **Mobile navigation:** a hamburger menu on small screens
- **Swipeable gallery:** a touch-friendly photo row on phones
- **Enquiry form:** collects the couple's contact details, preferred date, venue and wedding vision, with required-field checks
- **Fast page changes:** moving between pages doesn't trigger a full reload
- **Front-end only:** there's no server or database, so enquiry submissions aren't sent or stored yet

## Tech

- **React 19:** UI components
- **React Router 7:** client-side routing
- **Vite 8:** dev server and production build
- **Tailwind CSS 3:** styling, with PostCSS and Autoprefixer
- **ESLint 9:** linting
- **Netlify:** hosting, with a redirect rule for client-side routes
