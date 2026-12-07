// Single Source of Truth · Living Portfolio & Swiss Editorial A4 CVs (ES / EN)
window.PERFIL = {
  nombre: 'Juan Holguín',
  ciudad: { es: 'Medellín, Colombia (UTC-5)', en: 'Medellín, Colombia (UTC-5)' },
  email: 'jholguinx@gmail.com',
  telefono: '',
  github: 'github.com/jfelipeholguin',
  liveUrl: 'jfelipeholguin.github.io',

  titulares: {
    es: {
      ti: 'Creador de Experiencias (CE) · Desarrollo de Software & Automatización',
      servicio: 'Creador de Experiencias (CE) · Servicio al Cliente & Venta Cruzada'
    },
    en: {
      ti: 'Customer Experience Creator (CE) · Software Development & Automation',
      servicio: 'Customer Experience Creator (CE) · Service & Inside Sales'
    }
  },

  resumen: {
    es: {
      ti: 'Creador de Experiencias (CE) en Emtelco (cuenta Tigo Colombia) con 2 semestres de Desarrollo de Software en CESDE. Combino la atención directa de clientes Hogar y Móvil bajo indicadores de calidad con la creación de herramientas web y automatizaciones prácticas en Python, JavaScript y SQL.',
      servicio: 'Creador de Experiencias (CE) en la cuenta Tigo (Emtelco), canal telefónico para servicios Hogar (internet, TV, telefonía) y Móvil (planes, datos, facturación). Enfocado en resolución en primer contacto, gestión trazable de PQR/radicados en Genesys y cierre consultivo de venta cruzada.'
    },
    en: {
      ti: 'Customer Experience Creator (CE) at Emtelco (Tigo Colombia account) with 2 semesters of Software Development at CESDE. I combine direct Home & Mobile customer operations under strict quality metrics with practical web tooling and automation in Python, JavaScript, and SQL.',
      servicio: 'Customer Experience Creator (CE) on the Tigo account (Emtelco), handling inbound Home (internet, TV, voice) and Mobile (plans, data, billing) inquiries. Focused on first-contact resolution, accurate Genesys PQR/ticket tracking, and consultative cross-selling.'
    }
  },

  experiencia: [
    {
      id: 'emtelco',
      tag: 'ACT',
      past: false,
      cargo: {
        es: 'Creador de Experiencias (CE) · Cuenta Tigo',
        en: 'Customer Experience Creator (CE) · Tigo Account'
      },
      empresa: 'Emtelco S.A.S.',
      periodo: { es: 'Mar 2026 – Actual', en: 'Mar 2026 – Present' },
      tags: {
        es: ['Hogar & Móvil', 'Genesys · PQR', 'Venta cruzada', 'App Captura (JS/SQLite)'],
        en: ['Home & Mobile', 'Genesys · PQR', 'Cross-selling', 'Captura App (JS/SQLite)']
      },
      bullets: {
        es: {
          ti: [
            'Atención telefónica a clientes Hogar y Móvil de Tigo: gestión de solicitudes, facturación, traslados, cambios de plan y PQR en Genesys.',
            'Asesoría comercial y cierre de venta cruzada (mejora de planes hogar y servicios móviles) cumpliendo metas de calidad y tiempos de atención.',
            'Construí por iniciativa propia una herramienta web en JavaScript + SQLite (Captura Tigo) para clasificar automáticamente datos de llamada y reducir errores de registro.'
          ],
          servicio: [
            'Atención integral en línea Hogar y Móvil: solución de requerimientos, facturación, cambios de plan, traslados y retención.',
            'Venta cruzada constante (upgrades de velocidad hogar, planes pospago y servicios adicionales) durante la llamada de servicio.',
            'Registro preciso de interacciones, radicados y PQR en Genesys cumpliendo indicadores de TMO, calidad y satisfacción.'
          ]
        },
        en: {
          ti: [
            'Deliver inbound customer experience for Tigo Home & Mobile accounts: handling billing, service relocations, plan changes, and PQR tracking in Genesys.',
            'Drive consultative cross-selling (broadband upgrades and mobile plans) while meeting quality and handle-time benchmarks.',
            'Built a standalone JavaScript + SQLite web tool (Captura Tigo) to auto-classify call details and eliminate manual logging errors.'
          ],
          servicio: [
            'Handle inbound Home & Mobile customer inquiries covering billing, plan upgrades, service relocations, and retention.',
            'Drive consistent cross-selling revenue embedded within customer service interactions.',
            'Maintain accurate ticket hygiene and PQR documentation in Genesys under strict quality and CSAT benchmarks.'
          ]
        }
      }
    },
    {
      id: 'jagy',
      tag: '2025',
      past: true,
      cargo: {
        es: 'Operario de Producción',
        en: 'Production Operator'
      },
      empresa: 'Jagy Cap',
      periodo: { es: '2025 · 5 meses', en: '2025 · 5 months' },
      tags: {
        es: ['Control de calidad', 'Metas de producción'],
        en: ['Quality control', 'Production targets']
      },
      bullets: {
        es: {
          ti: ['Cumplimiento de estándares operativos, control de calidad por lote y metas diarias de producción.'],
          servicio: ['Cumplimiento de estándares operativos, control de calidad y metas diarias de turno.']
        },
        en: {
          ti: ['Executed standardized production workflows, batch quality checks, and daily operational targets.'],
          servicio: ['Executed standardized production workflows, quality checks, and daily shift targets.']
        }
      }
    }
  ],

  educacion: [
    {
      id: 'cesde-comercial',
      tag: 'ENE',
      past: false,
      titulo: {
        es: 'Técnico Laboral en Asesoría Comercial y de Servicio',
        en: 'Technical Certificate in Commercial Advisory & Customer Service'
      },
      lugar: 'CESDE',
      periodo: { es: 'Certificación: Ene 2027', en: 'Expected: Jan 2027' }
    },
    {
      id: 'cesde-sw',
      tag: '2SEM',
      past: false,
      titulo: {
        es: 'Desarrollo de Software (2 semestres cursados)',
        en: 'Software Development (2 semesters completed)'
      },
      lugar: 'CESDE',
      periodo: { es: 'Lógica, Python, SQL & Web', en: 'Logic, Python, SQL & Web' }
    }
  ],

  habilidades: {
    es: {
      ti: [
        'JavaScript · HTML5 · CSS3', 'Python 3', 'SQL (SQLite, PostgreSQL)',
        'Linux (Ubuntu)', 'Git & GitHub', 'Genesys & CRM',
        'Experiencia al Cliente (CE)', 'Venta Cruzada & PQR'
      ],
      servicio: [
        'Genesys & CRM', 'Atención Hogar y Móvil', 'Venta Cruzada Consultiva',
        'Gestión de PQR y Radicados', 'Indicadores TMO, FCR y CSAT',
        'Comunicación Asertiva', 'Ofimática & Herramientas Digitales'
      ]
    },
    en: {
      ti: [
        'JavaScript · HTML5 · CSS3', 'Python 3', 'SQL (SQLite, PostgreSQL)',
        'Linux (Ubuntu)', 'Git & GitHub', 'Genesys & CRM',
        'Customer Experience (CE)', 'Cross-Selling & PQR'
      ],
      servicio: [
        'Genesys & Telecom CRMs', 'Home & Mobile Service', 'Consultative Cross-Selling',
        'PQR & Ticket Management', 'SLA, AHT & CSAT Metrics',
        'Clear Communication', 'Spreadsheets & Digital Tooling'
      ]
    }
  },

  idiomas: {
    es: 'Español nativo · Inglés básico (en formación)',
    en: 'Spanish (Native) · English (Basic, in active training)'
  },

  proyectos: [
    {
      id: 'captura-tigo',
      nombre: 'Captura Tigo',
      sub: { es: 'JS · Python · SQLite · Clasificador de llamadas', en: 'JS · Python · SQLite · Call Data Parser' },
      stack: ['JavaScript', 'Python', 'SQLite'],
      desc: {
        es: 'Herramienta web para capturar y clasificar automáticamente datos de una llamada (UUID, cédula, teléfonos, plan, dirección y radicado) con guardado local.',
        en: 'Web tool to capture and auto-classify customer call details (UUID, national ID, phone numbers, plan, address, ticket ID) with local persistence.'
      }
    },
    {
      id: 'dns-blocker',
      nombre: 'DNS Blocker',
      sub: { es: 'Python · systemd · DNS-over-TLS', en: 'Python · systemd · DNS-over-TLS' },
      stack: ['Python', 'systemd', 'DNS-over-TLS'],
      desc: {
        es: 'Bloqueo DNS con NextDNS sobre TLS en systemd-resolved, con modo enfoque bloqueado y servicio vigilante de sistema.',
        en: 'DNS filtering with NextDNS over TLS on systemd-resolved, featuring a locked focus mode and system watchdog service.'
      }
    },
    {
      id: 'animus-kit',
      nombre: 'Animus UI Kit',
      sub: { es: 'Tokens CSS · Inspector data-cid · Validador', en: 'CSS Tokens · data-cid Inspector · Linter' },
      stack: ['Node CLI', 'CSS Tokens', 'DOM'],
      desc: {
        es: 'Librería de tokens editoriales, inspector de componentes data-cid y validador automático de reglas UI.',
        en: 'Editorial design tokens library, data-cid component inspector, and automated UI rules validator.'
      }
    },
    {
      id: 'project-hub',
      nombre: 'Project Hub',
      sub: { es: 'Python HTTP · SQLite WAL · Cloudflare Tunnel', en: 'Python HTTP · SQLite WAL · Cloudflare Tunnel' },
      stack: ['Python', 'SQLite WAL', 'Cloudflare'],
      desc: {
        es: 'Manejador local de proyectos con servidor HTTP en Python, SQLite en modo WAL, respaldos y túnel Cloudflare.',
        en: 'Local project manager with Python HTTP server, SQLite WAL persistence, backups, and Cloudflare Tunnel access.'
      }
    },
    {
      id: 'mi-ruta',
      nombre: 'Mi Ruta & App Killer',
      sub: { es: 'PostgreSQL · Sync Offline · Android ADB', en: 'PostgreSQL · Offline Sync · Android ADB' },
      stack: ['PostgreSQL', 'Python', 'ADB'],
      desc: {
        es: 'App de finanzas personales con PostgreSQL y sincronización offline, junto a herramientas de gestión Android vía ADB.',
        en: 'Personal finance app backed by PostgreSQL with offline sync, alongside Android management tools via ADB.'
      }
    }
  ]
};
