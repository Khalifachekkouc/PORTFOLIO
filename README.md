# Khalifa Chekkouch — Portfolio

Next.js 15 (App Router, static export) · Tailwind CSS · Framer Motion.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Edit content
All text lives in `data/profile.ts` (projects, experience, stack, Q&A, links).
The CV served by the "CV (PDF)" link is `public/Khalifa_Chekkouch_CV.pdf`.

## Deploy (Dokploy / any static host)
`npm run build` → serve `./out` (nginx, Caddy, Vercel, Netlify, GitHub Pages…).

Dockerfile example:
```Dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 80
```
