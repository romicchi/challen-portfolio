# Challen Uykieng's portfolio

My personal website, with my projects, experience and contact details.

**Live site:** [challen-uykieng.web.app](https://challen-uykieng.web.app)

## Built with

- Expo and Expo Router, exported as a static website
- React Native Web and TypeScript
- Firebase Hosting

## Features

- A page for each project, generated from one data file
- Dark and light themes
- Layouts for phones and desktops

## Run it locally

You need Node.js.

```
npm install
npm start
```

## Deploy

The first time only:

```
npm install -g firebase-tools
firebase login
firebase use --add
```

Then, after every change:

```
npm run deploy
```

## Where things are

- Projects, jobs and skills: `src/data/site.ts`
- Pages: `src/app`
- Shared components: `src/components`
- Images and resume: `public`
- Colors: the top of `src/app/+html.tsx`
