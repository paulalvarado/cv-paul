
import { PortfolioData } from './types';

export const PORTFOLIO_DATA: PortfolioData = {
  name: "PAÚL PÉREZ",
  title: "Senior Full Stack Developer",
  asciiArt: `██████╗  █████╗ ██╗   ██╗██╗         ██████╗ ███████╗██████╗ ███████╗███████╗
██╔══██╗██╔══██╗██║   ██║██║         ██╔══██╗██╔════╝██╔══██╗██╔════╝╚══███╔╝
██████╔╝███████║██║   ██║██║         ██████╔╝█████╗  ██████╔╝█████╗    ███╔╝ 
██╔═══╝ ██╔══██║██║   ██║██║         ██╔═══╝ ██╔══╝  ██╔══██╗██╔══╝   ███╔╝  
██║     ██║  ██║╚██████╔╝███████╗    ██║     ███████╗██║  ██║███████╗███████╗
╚═╝     ╚═╝  ╚═╝ ╚═════╝ ╚══════╝    ╚═╝     ╚══════╝╚═╝  ╚═╝╚══════╝╚══════╝`,
  asciiArtMobile: {
    paul: `██████╗  █████╗ ██╗   ██╗██╗     
██╔══██╗██╔══██╗██║   ██║██║     
██████╔╝███████║██║   ██║██║     
██╔═══╝ ██╔══██║██║   ██║██║     
██║     ██║  ██║╚██████╔╝███████╗
╚═╝     ╚═╝  ╚═╝ ╚═════╝ ╚══════╝`,
    perez: `██████╗ ███████╗██████╗ ███████╗███████╗
██╔══██╗██╔════╝██╔══██╗██╔════╝╚══███╔╝
██████╔╝█████╗  ██████╔╝█████╗    ███╔╝ 
██╔═══╝ ██╔══╝  ██╔══██╗██╔══╝   ███╔╝  
██║     ███████╗██║  ██║███████╗███████╗
╚═╝     ╚══════╝╚═╝  ╚═╝╚══════╝╚══════╝`,
  },
  about: "Desarrollador Full Stack con más de 7 años en Web Informática, donde ingresé como Junior en 2019 y soy Senior desde diciembre de 2023. Construyo sistemas empresariales con PHP (CodeIgniter 4, Laravel) y React con TypeScript, y me especializo en integraciones de negocio: Odoo ERP, facturación electrónica (DTE) ante el Ministerio de Hacienda y cobros con Wompi y Serfinsa, desplegados con Docker, Dokploy y GitHub Actions.",
  experiences: [
    {
      role: "Senior Full Stack Developer",
      company: "Web Informática S.A. de C.V.",
      period: "Diciembre 2023 — Presente",
      highlights: [
        "Desarrollé como responsable principal una plataforma SaaS contable con IA: API en CodeIgniter 4, SPA en React 19 y MySQL, multiempresa y multipaís, con más de 370 pruebas automatizadas (PHPUnit y Vitest) y despliegue con Docker y Dokploy.",
        "Integré OCR con Gemini para leer facturas de compra y registrarlas en Odoo ERP (XML-RPC) con impuestos y retenciones por línea, y la emisión de DTE firmados y transmitidos al Ministerio de Hacienda.",
        "Implementé el cobro recurrente de suscripciones con Wompi: tokenización de tarjetas, cobros programados con idempotencia y bloqueo contra ejecuciones dobles, verificación de firma de webhooks y límite de intentos.",
        "Soy de los primeros a quienes mi jefe asigna las incidencias de producción y resuelvo consultas técnicas del equipo. En NUMO atendí 8 incidentes del cliente (impuestos, OCR y Odoo) y corregí 7, entre ellos la sincronización de proveedores, que tardaba hasta 1 hora y bloqueaba la operación y pasó a segundo plano.",
        "Para otros clientes construí un marketplace de compras y subastas (React, TypeScript y CodeIgniter 4) con pagos por Serfinsa y Google OAuth, y un despliegue con GitHub Actions que corre las pruebas en cada merge, instala en producción con un runner propio y permite revertir a la versión anterior."
      ]
    },
    {
      role: "Junior Developer",
      company: "Web Informática S.A. de C.V.",
      period: "Octubre 2019 — Noviembre 2023",
      highlights: [
        "Ingresé al terminar la certificación de Programador Analista en Lenguaje PHP y ascendí a Senior Full Stack Developer en diciembre de 2023."
      ]
    },
    {
      role: "Full Stack Developer (freelance)",
      company: "English 4 Call Center",
      period: "Agosto 2023 — Junio 2024",
      highlights: [
        "Migré plataformas en CodeIgniter a servicios en Node.js, con endpoints documentados y capas separadas.",
        "Desarrollé interfaces en React y TypeScript a partir de prototipos de Figma, con autenticación JWT e integración de APIs REST de terceros."
      ]
    },
    {
      role: "Web Developer & CMS Specialist (freelance)",
      company: "Freelance",
      period: "2017 — 2019",
      highlights: [
        "Desarrollé sitios corporativos y tiendas en línea con WordPress y WooCommerce (catálogos, checkout y pasarelas de pago).",
        "Construí soluciones de inventario, facturación y reportería con PHP, MySQL y SQL Server para clientes de distintos sectores."
      ]
    }
  ],
  skills: [
    {
      name: "// backend_apis",
      items: ["PHP", "CodeIgniter 3/4", "Laravel", "Node.js (Express)", "APIs REST", "XML-RPC", "Webhooks"]
    },
    {
      name: "// frontend_ui",
      items: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Radix UI", "Zustand", "TanStack Query", "React Hook Form", "Zod", "Inertia", "Astro"]
    },
    {
      name: "// data",
      items: ["MySQL", "PostgreSQL (pgvector)", "SQL Server", "Redis"]
    },
    {
      name: "// devops_cloud",
      items: ["Docker", "Docker Compose", "Dokploy", "GitHub Actions (CI/CD)", "Nginx", "AWS S3", "Google Cloud", "Firebase", "Git"]
    },
    {
      name: "// quality",
      items: ["PHPUnit", "Pest", "Vitest", "ESLint", "Prettier", "Migraciones versionadas"]
    },
    {
      name: "// integrations_ai",
      items: ["Odoo ERP (XML-RPC)", "Facturación electrónica (DTE)", "Wompi", "Serfinsa", "OAuth", "Gemini (OCR, extracción y RAG)"]
    },
    {
      name: "// cms",
      items: ["WordPress", "WooCommerce"]
    }
  ],
  contact: {
    email: "paulperezsv@gmail.com",
    linkedin: "https://www.linkedin.com/in/paul-perez-dev/",
    github: "https://github.com/paulalvarado",
    references: [
      { name: "Ing. Raúl Vigil", position: "Full Stack Developer - Web Informática S. A. de C. V." },
      { name: "Fernando Marinero", position: "Technical Lead - CityLab" },
      { name: "Kevin Arce", position: "AWS Dev Engineer - Telus" }
    ]
  }
};
