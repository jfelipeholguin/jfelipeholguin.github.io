// Single Source of Truth · Living Portfolio & Swiss Editorial A4 CVs (ES / EN)
window.PERFIL = {
  nombre: 'Juan Holguín',
  ciudad: { es: 'Medellín, Colombia (UTC-5)', en: 'Medellín, Colombia (UTC-5 / EST)' },
  email: 'jholguinx@gmail.com',
  telefono: '',
  github: 'github.com/jfelipeholguin',
  liveUrl: 'jfelipeholguin.github.io',

  ui: {
    es: {
      locationShort: 'Medellín',
      available: 'Disponible',
      heroRole: 'Support & Systems Engineer',
      heroSub: 'Linux Ubuntu 24.04 · Python · SQL · DNS/TLS · Operación Tigo N1',
      metricSystems: '5 Sistemas',
      badgeSystems: 'En producción local',
      metricOps: 'Tigo · Emtelco',
      badgeOps: 'Soporte N1 & Ventas',
      btnTest: 'Probar',
      tabHome: 'Inicio',
      tabCraft: 'Craft',
      tabNotes: 'Notas & CV',
      cmdPlaceholder: 'Escribe un comando o busca un sistema…',
      menuInspect: 'Inspeccionar UI (data-cid)',
      menuTheme: 'Cambiar tema',
      menuLang: 'Switch to English (EN)',
      menuExport: 'Exportar Dossier IA (.md)',
      menuCvTi: 'CV Soporte TI & Sistemas (A4)',
      menuCvSac: 'CV Servicio & Ventas (A4)',
      copiedEmail: 'Correo copiado',
      cvCardTiTitle: 'CV Soporte TI & Sistemas',
      cvCardTiSub: 'Support Engineer · NOC/N1 · Auxiliar TI · Linux & SQL (ES / EN)',
      cvCardSacTitle: 'CV Atención Digital & Ventas',
      cvCardSacSub: 'Telecomunicaciones · Chat Remoto · PQR & Venta Cruzada',
      openPdf: 'Abrir A4',
      sepWriting: 'NOTAS DE INGENIERÍA (/WRITING)',
      sepUses: 'ENTORNO REAL DE OPERACIÓN (/USES)',
      sepActive: 'PRESENTE & HITOS ACTIVOS',
      sepPast: 'HISTORIAL CERRADO'
    },
    en: {
      locationShort: 'Medellín · EST',
      available: 'Available',
      heroRole: 'Technical Support & Systems',
      heroSub: 'Ubuntu 24.04 · Python · PostgreSQL/SQLite · DNS-over-TLS · Telecom N1',
      metricSystems: '5 Systems',
      badgeSystems: 'Live in browser',
      metricOps: 'Tigo · Emtelco',
      badgeOps: 'Tier-1 ISP Support',
      btnTest: 'Launch',
      tabHome: 'Index',
      tabCraft: 'Craft',
      tabNotes: 'Notes & CV',
      cmdPlaceholder: 'Type a command or jump to a live demo…',
      menuInspect: 'Inspect UI (data-cid)',
      menuTheme: 'Toggle theme',
      menuLang: 'Cambiar a Español (ES)',
      menuExport: 'Export AI Dossier (.md)',
      menuCvTi: 'Technical Support & Systems CV (A4)',
      menuCvSac: 'Customer Support & Sales CV (A4)',
      copiedEmail: 'Email copied',
      cvCardTiTitle: 'Technical Support & Infra CV',
      cvCardTiSub: 'Support Engineer · Tier 1/2 · Linux, DNS, SQL & Scripting (EN / ES)',
      cvCardSacTitle: 'Customer Operations & Sales CV',
      cvCardSacSub: 'ISP Support · Digital Chat · SLA & Cross-selling',
      openPdf: 'Open A4',
      sepWriting: 'ENGINEERING NOTES (/WRITING)',
      sepUses: 'PRODUCTION ENVIRONMENT (/USES)',
      sepActive: 'CURRENT & ACTIVE MILESTONES',
      sepPast: 'PAST ARCHIVE'
    }
  },

  titulares: {
    es: {
      ti: 'Soporte Técnico N1/N2 · Automatización Linux · SQL & Redes',
      servicio: 'Asesor Comercial y de Soporte N1 · Telecomunicaciones (Tigo)'
    },
    en: {
      ti: 'Technical Support Engineer (Tier 1/2) · Linux, SQL, DNS & Automation',
      servicio: 'Customer Support & Inside Sales Specialist · Telecom (ISP)'
    }
  },

  resumen: {
    es: {
      ti: 'Especialista de soporte N1 en telecomunicaciones (cuenta Tigo en Emtelco) con formación en Desarrollo de Software (CESDE). Combino atención de incidentes reales de conectividad bajo SLA estricto con ingeniería práctica sobre Ubuntu Linux 24.04 LTS: construyo clasificadores heurísticos para Genesys (<1 ms), demonios systemd con DNS-over-TLS inmutable, servidores Python 24/7 con SQLite WAL / PostgreSQL y túneles Cloudflare Zero-Trust.',
      servicio: 'Asesor comercial y de soporte en la cuenta Tigo (Emtelco) para servicios Hogar (fibra/HFC, Wi-Fi, TV) y Móvil (planes, datos, facturación). Enfocado en resolución en primer contacto (FCR), trazabilidad impecable de PQR/radicados en Genesys y cierre consultivo de venta cruzada, respaldado por formación técnica en CESDE.'
    },
    en: {
      ti: 'Tier-1 Telecom Support Specialist (Tigo account at Emtelco) with Software Development training (CESDE) in Medellín (UTC-5). I bridge high-volume customer incident triage under strict SLAs with hands-on systems engineering on Ubuntu 24.04 LTS—building <1 ms heuristic call parsers, dual-daemon systemd DNS-over-TLS guards, 24/7 Python + SQLite WAL / PostgreSQL services, Cloudflare Tunnels, and deterministic UI governance kits.',
      servicio: 'Customer Support and Inside Sales Specialist on the Tigo telecom account (Emtelco), handling Home Fiber/HFC, Wi-Fi, TV, and Mobile billing/data inquiries. Proven track record in First-Contact Resolution (FCR), structured Genesys CRM ticketing, PQR escalation, and consultative cross-selling.'
    }
  },

  experiencia: [
    {
      id: 'emtelco',
      tag: 'ACT',
      past: false,
      cargo: {
        es: 'Asesor de Soporte N1, Servicio y Venta Cruzada · Cuenta Tigo',
        en: 'Tier-1 Technical Support & Sales Advisor · Tigo ISP Account'
      },
      empresa: 'Emtelco S.A.S.',
      periodo: { es: 'Mar 2026 – Actual', en: 'Mar 2026 – Present' },
      bullets: {
        es: {
          ti: [
            'Diagnóstico técnico de primer nivel en servicios Hogar (fibra/HFC, Wi-Fi, ONT/módem, TV) y Móvil, ejecutando pruebas guiadas de conectividad y escalamiento documentado a Nivel 2.',
            'Gestión integral de tickets, radicados, traslados y PQR sobre Genesys Cloud y CRM de telecomunicaciones cumpliendo indicadores ANS (SLA), TMO y FCR.',
            'Diseñé por iniciativa propia un motor heurístico en JavaScript + SQLite (Captura Tigo) capaz de estructurar en <1 ms UUIDs, cédulas, líneas y radicados para eliminar errores manuales.'
          ],
          servicio: [
            'Atención multicanal telefónica para clientes Hogar y Móvil: soporte de red, facturación, cambios de plan, traslados y retención.',
            'Cierre constante de venta cruzada (upgrades de velocidad hogar, planes pospago y servicios adicionales) durante llamadas de servicio.',
            'Tipificación exacta de radicados y PQR en Genesys Cloud manteniendo altos estándares de calidad y empatía.'
          ]
        },
        en: {
          ti: [
            'Deliver Tier-1 troubleshooting for Home ISP (Fiber/HFC, Wi-Fi, ONT/modem, IPTV) and Mobile services, isolating connectivity faults and escalating structured repro notes to Tier-2 NOC.',
            'Manage high-volume incident tickets, service relocations, and PQR workflows in Genesys Cloud & telecom CRMs within strict SLA, AHT, and FCR targets.',
            'Engineered a standalone <1 ms heuristic parser (JavaScript + SQLite) to auto-classify raw Genesys UUIDs, national IDs, phone lines, and ticket IDs from clipboard dumps.'
          ],
          servicio: [
            'Handle inbound Home & Mobile customer inquiries covering connectivity troubleshooting, billing, plan upgrades, and service relocations.',
            'Drive consistent cross-selling revenue (broadband speed upgrades and mobile postpaid plans) embedded within support interactions.',
            'Maintain rigorous ticket hygiene and PQR documentation in Genesys Cloud under strict quality and CSAT benchmarks.'
          ]
        }
      }
    },
    {
      id: 'jagy',
      tag: '2025',
      past: true,
      cargo: {
        es: 'Operario de Producción y Control Operativo',
        en: 'Operations & Quality Control Associate'
      },
      empresa: 'Jagy Cap',
      periodo: { es: '2025 · 5 meses', en: '2025 · 5 months' },
      bullets: {
        es: {
          ti: ['Cumplimiento estricto de estándares operativos de planta, trazabilidad por lote y metas diarias de calidad.'],
          servicio: ['Cumplimiento estricto de estándares operativos, control de calidad y metas diarias de turno.']
        },
        en: {
          ti: ['Executed standardized production workflows, batch quality verification, and daily operational targets.'],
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
        en: 'Technical Certificate in Commercial Advisory & Customer Operations'
      },
      lugar: 'CESDE · Medellín',
      periodo: { es: 'Certificación: Ene 2027', en: 'Expected: Jan 2027' }
    },
    {
      id: 'cesde-sw',
      tag: '2SEM',
      past: false,
      titulo: {
        es: 'Técnico en Desarrollo de Software (2 semestres aprobados)',
        en: 'Software Development Program (2 semesters completed)'
      },
      lugar: 'CESDE · Medellín',
      periodo: { es: ' Lógica, Python, SQL & Web', en: 'Logic, Python, SQL & Web' }
    }
  ],

  habilidades: {
    es: {
      ti: [
        'Linux Ubuntu 24.04 LTS (CLI, bash)', 'systemd & journalctl', 'Redes: IPv4, DNS, DNS-over-TLS',
        'Python 3 (HTTP servers, daemons)', 'PostgreSQL & SQLite (WAL)', 'JavaScript ES6+ · HTML5 · CSS3',
        'Cloudflare Tunnel, Workers & D1', 'Android SDK · ADB · Device Owner MDM',
        'Git & GitHub CLI', 'Genesys Cloud · Soporte N1 · ANS/SLA'
      ],
      servicio: [
        'Genesys Cloud & CRM Telecom', 'Diagnóstico N1 Hogar (Fibra, Wi-Fi, TV)', 'Soporte Móvil & Facturación',
        'Venta Cruzada Consultiva', 'Gestión de PQR y Radicados', 'Indicadores TMO, FCR y CSAT',
        'Redacción y Ortografía Impecable', 'Excel, Ofimática y Automatización IA'
      ]
    },
    en: {
      ti: [
        'Ubuntu Linux 24.04 LTS (bash, CLI)', 'systemd Daemons & journalctl', 'Networking: DNS, DoT, HTTP/TLS',
        'Python 3 (HTTP APIs, Watchdogs)', 'PostgreSQL & SQLite (WAL mode)', 'JavaScript ES6+ · React/Next.js',
        'Cloudflare Tunnels, Workers & Pages', 'Android ADB & DevicePolicyManager',
        'Git & GitHub Workflows', 'Genesys Cloud · Tier-1 Triage · SLAs'
      ],
      servicio: [
        'Genesys Cloud & Telecom CRMs', 'Tier-1 ISP Troubleshooting', 'Billing & Account Reconciliation',
        'Consultative Cross-Selling', 'PQR & Escalation Management', 'SLA, AHT & FCR Metrics',
        'Clear Written Communication', 'Spreadsheets & AI Workflow Tooling'
      ]
    }
  },

  idiomas: {
    es: 'Español nativo · Inglés técnico A2 (lectura fluida de logs/documentación; conversación B1 en progreso)',
    en: 'Spanish (Native) · English (Technical reading/docs fluent; A2/B1 spoken in active daily training)'
  },

  proyectos: [
    {
      id: 'captura-tigo',
      nombre: 'Captura Tigo N1',
      sub: { es: 'JS · Python · SQLite · Heurística <1 ms', en: 'JS · Python · SQLite · <1 ms Call Parser' },
      badge: { es: 'Craft vivo', en: 'Live Craft' },
      badgeTone: 'green',
      demoTab: 'captura',
      stack: ['JavaScript', 'Python', 'SQLite'],
      desc: {
        es: 'Motor heurístico sin dependencias que clasifica en <1 ms volcados crudos de llamadas Genesys (UUID, cédula, múltiples celulares, plan Tigo, dirección y radicado) con persistencia local.',
        en: 'Zero-dependency heuristic parser classifying raw Genesys telecom call dumps (UUID, national ID, phone lines, ISP plan, address, ticket ID) in <1 ms with local SQLite persistence.'
      }
    },
    {
      id: 'dns-blocker',
      nombre: 'DNS Guard DoT',
      sub: { es: 'Python · systemd · DNS-over-TLS · 0444', en: 'Python · systemd · DNS-over-TLS · Self-healing' },
      badge: { es: 'Craft vivo', en: 'Live Craft' },
      badgeTone: 'green',
      demoTab: 'dns',
      stack: ['Python', 'systemd', 'DNS-over-TLS'],
      desc: {
        es: 'Separación de privilegios en Linux (servicio usuario + demonio root) que fuerza DNS-over-TLS en systemd-resolved con estado inmutable 0444 y auto-reparación en 0.8 s ante sabotaje.',
        en: 'Privilege-separated Linux daemon pair enforcing NextDNS over TLS via systemd-resolved, backed by root 0444 lock state and sub-second self-healing against config tampering.'
      }
    },
    {
      id: 'animus-kit',
      nombre: 'Animus UI Kit & Linter',
      sub: { es: 'SKILL.md · AST Linter · Inspector data-cid', en: 'Agentic UI Governance · AST Linter · data-cid' },
      badge: { es: 'Craft vivo', en: 'Live Craft' },
      badgeTone: 'green',
      demoTab: 'taste',
      stack: ['Node CLI', 'CSS Tokens', 'DOM Inspector'],
      desc: {
        es: 'Sistema de diseño determinista para agentes IA ("Agents with Taste"): tokens editoriales, puente de inspección quirúrgica data-cid y validador automático verify-ui.js.',
        en: 'Deterministic design governance for AI coding agents ("Agents with Taste"): editorial tokens, surgical data-cid DOM coordinate bridge, and automated verify-ui.js linter.'
      }
    },
    {
      id: 'project-hub',
      nombre: 'Project Hub 24/7',
      sub: { es: 'Python HTTP · SQLite WAL · Cloudflare Tunnel', en: 'Python HTTP · SQLite WAL · Cloudflare Tunnel' },
      badge: { es: 'Consola', en: 'Console' },
      badgeTone: 'blue',
      demoTab: 'infra',
      stack: ['Python', 'SQLite WAL', 'Cloudflare'],
      desc: {
        es: 'Servidor multi-hilo en Python con SQLite en modo WAL, respaldos automáticos, supervisor watchdog con auto-reinicio y exposición Zero-Trust vía cloudflared.',
        en: 'Multi-threaded Python HTTP hub backed by SQLite WAL, automated rotating backups, self-restarting watchdog daemon, and outbound Cloudflare Zero-Trust tunnel.'
      }
    },
    {
      id: 'mi-ruta',
      nombre: 'Mi Ruta Postgres & MDM',
      sub: { es: 'PostgreSQL · Sync Offline · Android MDM', en: 'PostgreSQL · Offline Sync · Android MDM' },
      badge: { es: 'Consola', en: 'Console' },
      badgeTone: 'blue',
      demoTab: 'infra',
      stack: ['PostgreSQL', 'Node Tests', 'Android ADB'],
      desc: {
        es: 'Motor relacional en PostgreSQL con sincronización offline LAN/Android verificada por contratos Node, complementado con herramientas Android Device Owner vía ADB.',
        en: 'PostgreSQL single-source engine with conflict-free offline sync and zero-dependency Node contract tests, paired with Android Device Owner MDM policies via ADB.'
      }
    }
  ],

  writing: [
    {
      id: 'note-genesys',
      date: '2026 · 01',
      title: {
        es: 'Triaje N1 en <1 ms: eliminando errores de tipificación en llamadas de telecomunicaciones',
        en: 'Sub-millisecond N1 Triage: Eliminating CRM Typo Drift in Live Telecom Calls'
      },
      body: {
        es: 'Problema: En una llamada real de soporte ISP, el agente recibe UUID de Genesys, cédula, 2 teléfonos, dirección y radicado en segundos; alternar entre 6 campos rompe el ritmo y genera reprocesos. Diseño: Un único input sin pérdida de foco que evalúa cada línea contra una cascada determinista de expresiones regulares (UUID v4 → Email → Celular 10d prefijo 3 → Keywords Plan/Dirección → CC 6-10d → Alfanumérico Radicado) con reconciliación localStorage + SQLite. Resultado: Clasificación en <1 ms y notas de escalamiento N2 limpias en 1 clic.',
        en: 'Problem: During live ISP support calls, agents juggle Genesys UUIDs, national IDs, multiple callback lines, addresses, and ticket IDs across slow tabs. Architecture: A single focus-locked input running a deterministic regex waterfall (UUID → Email → 10-digit mobile → Plan/Address tokens → National ID → Alphanumeric ticket) with dual localStorage + SQLite persistence. Result: <1 ms parsing latency and standardized Tier-2 escalation notes.'
      }
    },
    {
      id: 'note-dns',
      date: '2026 · 02',
      title: {
        es: 'DNS-over-TLS a prueba de sabotaje en Linux con separación de privilegios systemd',
        en: 'Tamper-Resistant DNS-over-TLS on Linux via Dual-Daemon systemd Privilege Separation'
      },
      body: {
        es: 'Problema: Los bloqueadores por navegador o /etc/hosts se desactivan con un clic o sufren fugas DNS. Diseño: Dividí la arquitectura en dos servicios: una UI sin privilegios (systemd --user) y un guardián root (dns-blocker-guard.service) dueño de /var/lib/dns-blocker/state.json (modo 0444) y /etc/systemd/resolved.conf.d/nextdns.conf (DNSOverTLS=yes, Domains=~.). Si el archivo es borrado durante una ventana activa, el guardián detecta la discrepancia y regenera el túnel TLS en <1 s.',
        en: 'Problem: Browser extensions and /etc/hosts rules are trivially bypassed and leak plaintext DNS. Architecture: Split privilege across an unprivileged user UI service (systemd --user) and a root watchdog (dns-blocker-guard.service) owning an immutable 0444 state file and systemd-resolved DoT drop-in (Domains=~.). Any unauthorized deletion triggers automatic config regeneration and resolver reload in <1 s.'
      }
    },
    {
      id: 'note-taste',
      date: '2026 · 03',
      title: {
        es: 'Agents with Taste: gobernando código generado por IA con SKILL.md, data-cid y validación AST',
        en: 'Agents with Taste: Governing AI-Generated UIs with SKILL.md, data-cid, and AST Linting'
      },
      body: {
        es: 'Problema: Los agentes de código tienden a producir interfaces saturadas de emojis, títulos redundantes y estilos inconsistentes. Diseño: Empaqueté mis reglas editoriales en Animus Kit: tokens CSS estrictos, numeración de componentes en vivo (inspector-cid.js que copia "data-cid · N elementos" al portapapeles para edición quirúrgica humano↔agente) y un linter Node (verify-ui.js) que bloquea cualquier entrega con violaciones estructurales.',
        en: 'Problem: Coding agents default to visual clutter—decorative emojis, redundant headings, and inconsistent spacing. Architecture: Built Animus Kit: strict CSS design tokens, a live DOM coordinate bridge (inspector-cid.js copying "data-cid · N elements" on click for surgical human-to-agent edits), and an automated Node validator (verify-ui.js) enforcing zero-slop constraints before deployment.'
      }
    }
  ],

  uses: [
    { k: 'OS & Kernel', v: 'Ubuntu 24.04.4 LTS · Linux 6.17 x86_64' },
    { k: 'Hardware', v: 'Huawei MateBook D14 · Core i3-10110U · NVMe' },
    { k: 'Daemons & Net', v: 'systemd · NextDNS DoT · Cloudflare Tunnel' },
    { k: 'Data & Code', v: 'PostgreSQL · SQLite WAL · Python 3 · Node' },
    { k: 'Agentic Stack', v: 'Animus Kit CLI (akit) · GitHub CLI · Linear MCP' }
  ]
};
