# JacobBananal.dev

Modern developer portfolio built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

Showcasing backend-focused engineering projects, system design thinking, and modern UI architecture.

---

## 🌐 Live Site

🔗 https://jacobbananal-dev.vercel.app

---

## 🖥 Preview

### Desktop

![Desktop Preview](/public/readme/hero-desktop.png)

### Mobile

![Mobile Preview](/public/readme/hero-mobile.png)

---

## 🧱 Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React
- Vercel Deployment
- Semantic Versioning

---

## ✨ Key Features

- Modern responsive UI
- Dynamic project routing (`/projects/[slug]`)
- Custom `CodeWindow` component
- Modular architecture
- Clean component separation
- Production deployment pipeline via Vercel
- Versioned releases

---

## 📂 Project Structure


app/
components/
lib/
public/


### `app/`
Routing and page structure (App Router)

### `components/`
Reusable UI components (Navbar, Footer, CodeWindow, Sections)

### `lib/`
Project data and configuration

### `public/`
Static assets and preview images

---

## 🚀 Development

Install [GNU Guix](https://guix.gnu.org/) and ensure its daemon is running.
The pinned Guix channel supplies Node.js, npm, Bash, and certificates without
installing them globally. From the project root, enter the development shell:

```bash
./scripts/shell.sh
```

For an isolated container with network access (required for npm), use:

```bash
./scripts/shell.sh --container
```

The container can write to the project directory. The regular shell inherits
your host environment. Inside either shell, install the project dependencies
locally in `node_modules` and start the development server:

```bash
npm ci
npm run dev
```

Visit http://localhost:3000. Run `exit` to leave the shell.

📦 Deployment

Automatically deployed on push to main via Vercel.

Production branch: main
Development branch: develop

🔢 Versioning

This project follows Semantic Versioning:

MAJOR → Breaking changes

MINOR → Feature additions

PATCH → Improvements & fixes

Current Version: 1.1.1

👨‍💻 Author

Jacob Bananal
Backend & Cloud Engineer

GitHub: https://github.com/JacobBananalDev

LinkedIn: https://www.linkedin.com/in/jacob-bananal-76a418217/

📜 License

Personal portfolio project. Not open-source licensed for reuse.