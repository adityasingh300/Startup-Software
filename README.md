# 🚀 Startup Software — Next.js Startup & SaaS Website Template

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-13-000000?style=for-the-badge&logo=nextdotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/React-18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/>
  <img src="https://img.shields.io/badge/TypeScript-5-007ACC?style=for-the-badge&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vitest-tested-6E9F18?style=for-the-badge&logo=vitest&logoColor=white"/>
  <img src="https://img.shields.io/badge/License-MIT-brightgreen?style=for-the-badge"/>
</p>

<p align="center">
  <strong>Startup Software</strong> is a free, open-source, premium-quality website template built with <strong>Next.js 13</strong> and <strong>Tailwind CSS</strong>. It comes packed with everything you need to launch a stunning startup, SaaS, or business website — all essential sections, components, and beautifully designed pages included.
</p>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎨 **Modern Design** | High-quality, clean, visually appealing design crafted for Startups and SaaS businesses. |
| 🌗 **Dark & Light Mode** | Seamless switching between dark and light themes via `next-themes`. |
| ⚡ **Next.js 13** | App Router, Server Components, `@next/font`, optimal performance and SEO. |
| 💅 **Tailwind CSS 3** | Utility-first styling — extremely easy to customise. |
| 🛡️ **TypeScript 5** | 100% TypeScript for type safety and better DX (typed event handlers, strict props). |
| 📱 **Fully Responsive** | Looks great on mobile, tablet, and desktop. |
| ✅ **Validated Forms** | Contact and Newsletter forms ship with client-side validation, loading states, and success feedback. |
| 📸 **Sticky Header** | Smart sticky navigation with scroll listener cleanup and mobile hamburger menu. |
| 🧪 **Vitest Tests** | Pure-logic unit tests for form validation — zero DOM dependencies, runs in seconds. |

---

## 🏗️ Architecture

```
startup-software/
├── app/                    # Next.js 13 App Router
│   ├── layout.tsx          # Root layout (Header, Footer, Providers)
│   ├── page.tsx            # Home page (all sections)
│   ├── about/page.tsx
│   ├── blog/page.tsx
│   ├── contact/page.tsx
│   ├── signin/page.tsx
│   └── signup/page.tsx
├── components/
│   ├── Header/             # Sticky nav, hamburger menu, theme toggler
│   ├── Hero/               # Hero banner with animated SVG background
│   ├── Features/           # Feature cards grid
│   ├── About/              # Two-section About (image + text)
│   ├── Pricing/            # Monthly / yearly toggle + pricing cards
│   ├── Blog/               # Blog listing + single post card
│   ├── Contact/            # Validated contact form + newsletter box ✅
│   ├── Testimonials/       # Customer quotes
│   ├── Video/              # Video embed section
│   ├── Brands/             # Partner logo strip
│   ├── Footer/             # Links, socials, copyright
│   └── Common/             # ScrollUp, SectionTitle, Breadcrumb
├── types/                  # TypeScript interfaces (Blog, Brand, Feature…)
├── styles/index.css        # Global CSS + Tailwind base
├── __tests__/
│   └── validation.test.ts  # Vitest unit tests ✅
├── .env.example            # Environment variable template
├── vitest.config.ts
└── tailwind.config.js
```

---

## 📥 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm, pnpm, or yarn

### 1 — Clone

```bash
git clone https://github.com/adityasingh300/Startup-Software.git
cd Startup-Software
```

### 2 — Install dependencies

```bash
npm install
# or
pnpm install
```

### 3 — Configure environment (optional)

```bash
cp .env.example .env.local
# Edit .env.local with your API keys if needed
```

### 4 — Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5 — Run tests

```bash
npm test
```

### 6 — Build for production

```bash
npm run build
npm start
```

---

## 🧩 Key Upgrades (v1.0.0)

- **Contact form** — added controlled inputs, real-time inline validation, loading state, success message, ARIA `aria-describedby` for screen readers.
- **Newsletter form** — added controlled inputs, email format validation, personalised success message.
- **Header** — fixed `useEffect` missing cleanup (`removeEventListener`), typed `handleSubmenu(index: number)`.
- **Hero section** — updated CTAs to point to this repository.
- **Footer** — updated copyright to Aditya Kumar 2026.
- **TypeScript** — eliminated all implicit `any` occurrences in components.
- **Vitest** — added pure-logic unit test suite (email regex, contact/newsletter validation).

---

## 🗂️ My Other Projects

| Project | Description |
|---|---|
| [AI YouTube Assistant](https://github.com/adityasingh300/AI-YouTube-Assistant) | Chat with any YouTube video using RAG |
| [AI Research Assistant](https://github.com/adityasingh300/AI-Research-Assistant) | Multi-document RAG research tool |
| [DocChatAI](https://github.com/adityasingh300/DocChatAI) | Chat with PDFs, Word docs, and more |
| [ElectroRec AI](https://github.com/adityasingh300/Ecommerce-Recommender) | AI product recommendations for e-commerce |
| [ShopSense AI](https://github.com/adityasingh300/Ecommerce-product-recommendation-system) | Personalised shopping recommendations |
| [Chatter](https://github.com/adityasingh300/chatter) | Real-time full-stack chat application |
| [Airline Booking System](https://github.com/adityasingh300/Airline_Booking_Reservation_System) | Microservices airline reservation backend |

---

## 👨‍💻 Author

<table>
  <tr>
    <td align="center" width="140">
      <strong>Aditya Kumar</strong><br/>
      <sub>Full-Stack & AI/ML Engineer</sub>
    </td>
    <td>
      <ul>
        <li>🎓 B.Tech Computer Science</li>
        <li>🤖 Passionate about AI, ML and scalable web systems</li>
        <li>🛠️ Experienced with Python, TypeScript, React, Next.js, FastAPI, Spring Boot</li>
        <li>☁️ Cloud-native enthusiast — Docker, Kubernetes, GCP</li>
        <li>🔬 Interested in LLMs, RAG pipelines, and recommendation systems</li>
      </ul>
      <p>
        <a href="https://www.linkedin.com/in/aditya-kumar6/">
          <img src="https://img.shields.io/badge/LinkedIn-aditya--kumar6-0A66C2?style=flat-square&logo=linkedin&logoColor=white"/>
        </a>
        &nbsp;
        <a href="https://github.com/adityasingh300">
          <img src="https://img.shields.io/badge/GitHub-adityasingh300-181717?style=flat-square&logo=github&logoColor=white"/>
        </a>
      </p>
    </td>
  </tr>
</table>

---

## 📄 License

```
MIT License

Copyright (c) 2026 Aditya Kumar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<p align="center">Made with ❤️ in India &nbsp;|&nbsp; <a href="https://www.linkedin.com/in/aditya-kumar6/">Connect on LinkedIn</a></p>
