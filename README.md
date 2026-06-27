# Global New Tech — Willfils

A modern, responsive corporate website for **Global New Tech (Willfils)**, built with React 19, Vite, and Tailwind CSS v4. The site serves as a dynamic business hub showcasing the company's technology services, including AI/ML solutions, managed SOC, security services, and DevOps consulting.

## 🚀 Tech Stack

| Technology    | Purpose                        |
|---------------|--------------------------------|
| **React 19**  | UI framework                   |
| **Vite 8**    | Build tool & dev server        |
| **Tailwind CSS 4** | Utility-first styling     |
| **React Router 7** | Client-side routing       |
| **TanStack React Query 5** | Server state management |
| **Axios**     | HTTP client for API requests   |
| **Swiper**    | Interactive sliders/carousels  |
| **react-fast-marquee** | Scrolling text animations |
| **react-icons**  | Icon library               |
| **react-spinners** | Loading indicators        |
| **react-toastify** | Toast notifications      |

## ✨ Features

- **Dynamic CMS-driven content** — All pages (Home, Services, About, Blog, etc.) fetch content from a headless CMS API.
- **Service pages** — Dedicated pages for AI-powered solutions, DevOps consulting, security services, and managed SOC.
- **Blog** — Paginated blog posts with dynamic content from the CMS.
- **Partner page** — Partner/affiliate information.
- **Responsive design** — Fully responsive layout optimized for all screen sizes.
- **Contact form** — Integrated contact form for inquiries.
- **Smooth navigation** — Mobile hamburger menu with animated transitions, scroll-aware sticky navbar.
- **Toast notifications** — User feedback via react-toastify.
- **Image carousels & marquees** — Engaging visual elements powered by Swiper and react-fast-marquee.

## 📁 Project Structure

```
willfils_frontend/
├── public/
│   ├── _redirects          # Netlify SPA routing rules
│   └── ...
├── src/
│   ├── Components/
│   │   └── Common/          # Reusable UI components (Button, Card, Slider, etc.)
│   ├── Hooks/
│   │   ├── api/             # CMS and auth API hooks
│   │   ├── useApi.js
│   │   ├── useAxiosPublic.jsx
│   │   └── useLocalStorage.js
│   ├── Layout/
│   │   └── MainLayout.jsx   # App shell layout
│   ├── lib/
│   │   └── localStorage.js  # localStorage utility functions
│   ├── Pages/
│   │   ├── home/            # Home page with sub-components
│   │   ├── About/
│   │   ├── Blog/
│   │   ├── Contact/
│   │   ├── Partner/
│   │   ├── Service/         # Service overview
│   │   ├── AIPoweredService/
│   │   ├── DevOpsConsultingService/
│   │   ├── SecurityService/
│   │   └── SOCService/
│   ├── Provider/
│   │   └── AuthProvider.jsx # Authentication context
│   ├── Routes/
│   │   └── Router.jsx       # Application routes
│   ├── Shared/
│   │   ├── Container.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   └── SVG/             # Inline SVG components
│   ├── index.css            # Global styles & Tailwind config
│   └── main.jsx             # Application entry point
├── .env                     # Environment variables
├── vite.config.js
├── eslint.config.js
└── package.json
```

## 🛠️ Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** (or pnpm / yarn / bun)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd willfils_frontend

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the project root with the following variables:

```env
VITE_IMAGE_BASE_URL=<base-url-for-cms-images>
VITE_API_BASE_URL=<cms-api-base-url>
```

### Development

```bash
npm run dev
```

The development server will start at `http://localhost:5173`.

### Build

```bash
npm run build
```

Produces a production build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## 🌐 Routes

| Route                       | Page                     |
|-----------------------------|--------------------------|
| `/`                         | Home                     |
| `/service`                  | Services Overview        |
| `/service/ai-powered`       | AI/ML Solutions          |
| `/service/devops-consulting`| DevOps Consulting        |
| `/service/security`         | Security Services        |
| `/service/soc`              | Managed SOC Service      |
| `/about`                    | About Us                 |
| `/blogs`                    | Blog                     |
| `/contact`                  | Contact Us               |
| `/partner`                  | Partners                 |

## 🚢 Deployment

The project includes a `public/_redirects` file for **Netlify** SPA routing:

```
/*    /index.html   200
```

This ensures all routes are served via `index.html` on Netlify deployments.

## 📄 License

This project is private and proprietary.
