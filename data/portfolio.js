/* Datos desacoplados del portafolio — preparado para futura internacionalización (ES/EN). */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Nicolás Oicata Corredor",
    shortName: "Nicolás Oicata",
    monogram: "NO",
    role: "Científico de Datos | Analista de Datos & Business Intelligence",
    location: "Bogotá D.C., Colombia",
    availability: "Disponible · Híbrido, Remoto o Presencial",
    email: "nicolasoc8@gmail.com",
    linkedin: "https://www.linkedin.com/in/nicolas-oicata-corredor/",
    github: "https://github.com/nicoicata",
    cvUrl: "./assets/Nicolas_Oicata_CV_ATS.pdf",
    biDemoUrl: "https://nicoicata.github.io/bi-multiarea-etl-dashboard/",
    heroTitle: "Convierto datos complejos en decisiones claras y pipelines que ahorran tiempo.",
    heroSubtitle:
      "Egresado de Ciencia de Datos (Universidad Externado de Colombia, pensum culminado y tesis aprobada). Construyo soluciones de Business Intelligence, automatización ETL, Machine Learning aplicado e Inferencia Causal con impacto medible.",
    aboutLead:
      "Combino rigor estadístico y criterio de negocio para transformar fuentes dispersas en modelos analíticos, conciliaciones confiables y tableros ejecutivos.",
    aboutBody: [
      "Durante mi formación y experiencia profesional he liderado implementaciones reales de punta a punta: desde la depuración de bases operativas y construcción de pipelines ETL en Python, hasta la puesta en producción de modelos de segmentación K-Means/RFM y tableros gerenciales en Power BI y Chart.js.",
      "Mi trabajo de grado en Inferencia Causal y Causal Deep Learning (tesis aprobada) refleja cómo abordo los problemas: con validación empírica estricta, pruebas de refutación, sensibilidad formal y código reproducible."
    ]
  },

  kpis: [
    {
      value: "-67%",
      label: "Tiempo de ejecución ETL",
      detail: "De 3 h a 1 h diaria en Homecenter (+200 campañas/mes)"
    },
    {
      value: "5–6 h",
      label: "Ahorro por cierre mensual",
      detail: "Pipeline BI multiárea con conciliaciones automáticas"
    },
    {
      value: "~3.000",
      label: "Clientas segmentadas (ML)",
      detail: "Clustering K-Means sobre variables RFM en 4 perfiles"
    },
    {
      value: "19.741",
      label: "Nacimientos evaluados",
      detail: "Tesis en Inferencia Causal & Deep Learning (6 países DHS)"
    }
  ],

  skills: [
    {
      category: "Lenguajes & Datos",
      subtitle: "Análisis, modelado y consultas relacionales",
      items: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-Learn",
        "PyTorch",
        "Statsmodels",
        "OpenPyXL",
        "SQL",
        "PostgreSQL",
        "MySQL",
        "SQL Server",
        "SQLite",
        "R",
        "DAX",
        "Power Query",
        "Google Apps Script"
      ]
    },
    {
      category: "Business Intelligence & ETL",
      subtitle: "Ingeniería analítica y calidad de datos",
      items: [
        "Power BI",
        "Modelado Dimensional",
        "Esquema Estrella",
        "Pipelines ETL",
        "Parquet",
        "JSON Schema",
        "Conciliación de Datos",
        "Calidad del Dato",
        "unittest / pytest",
        "Git & GitHub",
        "GitHub Pages",
        "Excel Avanzado"
      ]
    },
    {
      category: "Data Science & ML",
      subtitle: "Modelado predictivo, causal y optimización",
      items: [
        "Clustering (K-Means)",
        "Segmentación RFM",
        "Inferencia Causal",
        "TARNet / Dragonnet",
        "CEVAE (Pyro)",
        "NOTEARS",
        "Reinforcement Learning",
        "Q-Learning / MDP",
        "Series de Tiempo",
        "EDA & Storytelling"
      ]
    }
  ],

  categories: [
    { id: "all", label: "Todos" },
    { id: "ds", label: "Data Science & ML" },
    { id: "bi", label: "BI & ETL" },
    { id: "auto", label: "Automatización & SQL" }
  ],

  projects: [
    {
      id: "tesis-causal-dl",
      cat: "ds",
      catLabel: "Data Science & Inferencia Causal",
      badge: "Tesis aprobada",
      title: "Inferencia Causal y Causal Deep Learning en Mortalidad Infantil",
      shortDesc:
        "Evaluación rigurosa de 8 intervenciones de salud pública sobre 19.741 nacimientos en 6 países de América Latina (DHS) comparando econometría clásica, redes neuronales y modelos generativos latentes.",
      signals: [
        "WLS agrupado (Victora), IPW, PSM, NOTEARS, TARNet/Dragonnet y CEVAE",
        "Validación con pruebas de placebo, sensibilidad (E-values, RV) y banco semisintético",
        "Código reproducible + generador de datos sintéticos sin microdatos DHS"
      ],
      stack: ["Python", "PyTorch", "Pyro", "Statsmodels", "Parquet"],
      repoUrl: "https://github.com/nicoicata/causal-deep-learning-child-mortality",
      demoUrl: null,
      year: "2026",
      context: "Trabajo de grado (coautoría) · Universidad Externado de Colombia",
      problem:
        "Medir el impacto causal de intervenciones de salud pública a partir de datos observacionales de encuestas (DHS 1986–1989) exige controlar confusión socioeconómica, dependencias entre hermanos de la misma madre y diferencias estructurales entre países sin caer en correlaciones espurias.",
      architecture:
        "Pipeline modular en Python que armoniza 6 encuestas Births Recode en Parquet, aplica un conjunto de ajuste específico por intervención bajo la jerarquía de Victora et al. (1997) con errores agrupados por conglomerado país–PSU, y contrasta tres familias de estimadores: WLS/IPW/PSM, redes Multi-Head TARNet y Dragonnet (10 semillas en PyTorch) y CEVAE de Pyro.",
      results:
        "El espaciamiento reproductivo (≥24 meses) y la educación materna emergen como las palancas con mayor efecto estimado (+50,45 y +35,06 vidas por 1.000 nacimientos en WLS corregido del Bloque B). La batería de refutación y el banco semisintético demuestran que ningún estimador domina en todos los escenarios y exponen con transparencia las limitaciones frente a confusión no observada.",
      chart: {
        type: "bar",
        title: "Vidas salvadas estimadas por 1.000 nacimientos (WLS ajustado — Bloque B)",
        caption: "Fuente: resultados agregados de la tesis (N = 19.741 nacimientos · 6 países DHS · errores agrupados por país_v001). Datos sin registros individuales.",
        labels: [
          "Espaciamiento ≥24 m",
          "Educación materna",
          "Antitetánica",
          "Alfabetización",
          "Control prenatal",
          "Atención del parto",
          "Agua potable",
          "Saneamiento / inodoro"
        ],
        values: [50.45, 35.06, 24.41, 20.77, 16.76, 16.35, 5.76, -0.83],
        unit: " vidas / 1.000"
      }
    },
    {
      id: "bi-multiarea-etl",
      cat: "bi",
      catLabel: "BI & Ingeniería ETL",
      badge: "Demo en vivo",
      title: "Pipeline ETL & BI Multiárea con Dashboard Ejecutivo",
      shortDesc:
        "Sistema modular en Python que consolida caja, nómina, inventario y cuentas por pagar de 3 unidades de negocio con conciliaciones automáticas, contrato JSON Schema v1.9 y tablero interactivo.",
      signals: [
        "Ahorro real de 5 a 6 horas en cada cierre mensual financiero",
        "Doble vista financiera (caja vs. devengado) y punto de equilibrio automático",
        "Demo interactiva desplegada en GitHub Pages con datos 100% sintéticos"
      ],
      stack: ["Python", "Pandas", "OpenPyXL", "JSON Schema", "Chart.js"],
      repoUrl: "https://github.com/nicoicata/bi-multiarea-etl-dashboard",
      demoUrl: "https://nicoicata.github.io/bi-multiarea-etl-dashboard/",
      year: "2026",
      context: "Caso aplicado de BI · Versión pública 100% sanitizada (Studio Aura)",
      problem:
        "Consolidar manualmente el P&L de tres unidades de negocio (tratamientos, servicios y retail) a partir de archivos Excel diarios generaba horas de trabajo operativo, riesgo de descuadres silenciosos y poca visibilidad sobre la utilidad real de cada línea.",
      architecture:
        "Pipeline desacoplado en módulos Python (ingesta estandarizada, modelo P&L, motor de auditoría y generador de payload) validado estrictamente contra un contrato JSON Schema Draft 2020-12. Toda lógica de negocio vive en Python; la capa web en HTML/Chart.js únicamente consume y renderiza el JSON.",
      results:
        "Eliminó tareas repetitivas de consolidación ahorrando 5–6 horas por cierre mensual y permitiendo detectar diferencias entre caja, nómina e inventario de forma automática. La versión pública incluye pruebas unitarias de contrato y un tablero interactivo alimentado con datos 100% sintéticos.",
      chart: {
        type: "line",
        title: "Evolución mensual de ventas — Demo sintética Studio Aura (M COP)",
        caption: "Nota: cifras 100% sintéticas publicadas para demostración del tablero BI (sin datos reales financieros ni de clientes).",
        labels: ["Jul 2026", "Ago 2026", "Sep 2026", "Oct 2026", "Nov 2026"],
        values: [23.9, 25.7, 28.2, 26.8, 32.5],
        unit: " M COP"
      }
    },
    {
      id: "rl-p2p-arbitrage",
      cat: "ds",
      catLabel: "Data Science & RL",
      badge: "Cuantitativo",
      title: "Agente de Reinforcement Learning para Arbitraje Algorítmico P2P",
      shortDesc:
        "Optimización estocástica de políticas de cotización en mercados P2P (BTC/USDT) modelada como un Proceso de Decisión de Markov (MDP), resolviendo con Value Iteration y Q-Learning.",
      signals: [
        "Formulación matemática MDP con invariancia de escala y función de recompensa",
        "Transición desde programación dinámica (Bellman) a Q-Learning libre de modelo",
        "Exploración/explotación adaptativa (ε-greedy) y análisis de convergencia"
      ],
      stack: ["Python", "NumPy", "Pandas", "Matplotlib", "MDP / Q-Learning"],
      repoUrl: "https://github.com/nicoicata/rl-p2p-arbitrage-agent",
      demoUrl: null,
      year: "2025 – 2026",
      context: "Finanzas Descentralizadas IV · Universidad Externado de Colombia",
      problem:
        "Definir márgenes óptimos de compra/venta en libros de órdenes P2P implica un balance constante entre capturar spread y evitar riesgo de inventario o falta de ejecución bajo volatilidad.",
      architecture:
        "Primero se formula el entorno como un MDP discreto y se calcula la política óptima exacta mediante la Ecuación de Bellman (Value Iteration). Posteriormente se elimina el supuesto de conocer la dinámica de transición implementando Q-Learning tabular con política ε-greedy adaptativa.",
      results:
        "Demuestra de forma reproducible cómo una política aprendida por refuerzo se aproxima a la frontera teórica de Bellman y adapta los spreads frente a cambios en la probabilidad de ejecución.",
      chart: {
        type: "line",
        title: "Perfil conceptual de convergencia: Q-Learning vs. óptimo Bellman",
        caption: "Curva ilustrativa del comportamiento de convergencia del esquema MDP → Q-Learning documentado en el notebook del repositorio.",
        labels: ["Ep. 0", "Ep. 200", "Ep. 500", "Ep. 1.000", "Ep. 2.000", "Ep. 3.500", "Ep. 5.000"],
        values: [18, 42, 64, 78, 89, 94, 96],
        unit: "% del óptimo Bellman"
      }
    },
    {
      id: "crm-sqlite-auto",
      cat: "auto",
      catLabel: "Automatización & SQL",
      badge: "Fail-closed",
      title: "Motor CLI de Automatización CRM con SQLite",
      shortDesc:
        "Sistema modular en Python y SQLite para ingesta idempotente (SHA1), normalización estricta E.164, filtros declarativos SQL y guardas duras de opt-out y cooldown.",
      signals: [
        "Importación idempotente Excel → SQLite con huella SHA1 (cero duplicados)",
        "Guardas obligatorias de opt-out y cooldown inyectadas directamente en SQL",
        "Modo simulación por defecto, bitácora append-only y pruebas automatizadas"
      ],
      stack: ["Python", "SQLite", "SQL", "PyYAML", "Playwright"],
      repoUrl: "https://github.com/nicoicata/crm-sqlite-automation",
      demoUrl: null,
      year: "2026",
      context: "Ingeniería de datos operativa · Versión pública con generador sintético",
      problem:
        "Ejecutar campañas de reactivación desde hojas Excel sin validación ni trazabilidad provoca teléfonos mal formateados, envíos duplicados y falta de control sobre usuarios dados de baja.",
      architecture:
        "CLI con arquitectura fail-closed: normalizador estricto E.164 (+57), esquema SQLite normalizado con vistas derivadas (ultimo_envio, total_envios_90d), motor declarativo que traduce reglas YAML a SQL parametrizado, commit por mensaje, circuit breaker ante 3 fallos y bitácora JSONL append-only.",
      results:
        "Permite reimportar históricos completos sin duplicar contactos ni visitas y garantiza cumplimiento de reglas de contacto antes de tocar cualquier canal externo. Incluye generador de Excel sintético y suite unittest en verde.",
      pipeline: [
        { step: "01", title: "Ingesta Excel", desc: "Lectura validada y esquema requerido" },
        { step: "02", title: "Calidad & E.164", desc: "Normalización estricta + huella SHA1" },
        { step: "03", title: "SQLite + Vistas", desc: "Estado derivado sin desincronización" },
        { step: "04", title: "Filtros SQL", desc: "Guardas duras opt_out y cooldown" },
        { step: "05", title: "Simulación", desc: "Dry-run por defecto + log JSONL" }
      ]
    }
  ],

  experience: [
    {
      company: "Jheison Hair Lab",
      role: "Analista de Datos & Business Intelligence",
      period: "Ago. 2025 – Presente",
      location: "Bogotá D.C. · Híbrido",
      highlights: [
        {
          tag: "ML · K-Means & RFM",
          text: "Desarrolló e implementó un modelo de clustering K-Means sobre variables RFM (recencia, frecuencia y valor) en Python (Scikit-Learn) para segmentar ~3.000 clientas en 4 perfiles estratégicos (VIP, alto ticket, recurrentes de flujo y en riesgo), focalizando fidelización y reactivación comercial."
        },
        {
          tag: "BI Multiárea · Python",
          text: "Construyó un pipeline ETL modular en Python (Pandas, OpenPyXL, JSON Schema) con pruebas unitarias automatizadas para consolidar caja, nómina, inventario y cuentas por pagar de 3 unidades de negocio con conciliaciones automáticas y tablero ejecutivo, ahorrando de 5 a 6 horas por cierre mensual."
        },
        {
          tag: "Power BI & EDA",
          text: "Desarrolló tableros interactivos en Power BI (DAX, Power Query) para KPIs financieros y de productividad, reduciendo en un 60% el tiempo de análisis gerencial, y ejecutó EDA de patrones semanales cuyos incentivos en días valle incrementaron en un 15% la asistencia."
        },
        {
          tag: "CRM & Calidad del Dato",
          text: "Depuró y estandarizó una base operativa de 3.229 visitas (2.381 clientas únicas) con 0 incidencias de calidad mediante pipelines en Python, SQLite y Google Apps Script (cumplimiento Ley 1581), automatizando audiencias SQL, alertas de cumpleaños y campañas vía WhatsApp."
        }
      ]
    },
    {
      company: "Homecenter (Sodimac Corona)",
      role: "Practicante – Gerencia de Marketing / Automatización",
      period: "Feb. 2026 – Ago. 2026",
      location: "Bogotá D.C. · Híbrido",
      highlights: [
        {
          tag: "ETL · Python",
          text: "Programó desde cero un pipeline de extracción, transformación y carga en Python para consolidar métricas publicitarias, reduciendo el tiempo de ejecución de 3 horas a 1 hora diaria (ahorro del 67%)."
        },
        {
          tag: "Calidad de Datos",
          text: "Eliminó el 100% de los errores manuales de cálculo y validación de esquemas, garantizando precisión y trazabilidad en el reporte consolidado de más de 200 campañas de marketing mensuales."
        },
        {
          tag: "SQL Avanzado",
          text: "Optimizó queries avanzadas con subconsultas, agrupamientos y joins eficientes para el procesamiento ágil de grandes volúmenes de registros en bases de datos relacionales."
        },
        {
          tag: "Integración",
          text: "Estandarizó la conexión entre plataformas de pauta digital y repositorios internos, reduciendo la intervención manual y garantizando datos oportunos para decisiones gerenciales."
        }
      ]
    }
  ],

  education: {
    institution: "Universidad Externado de Colombia",
    degree: "Pregrado en Ciencia de Datos",
    status: "Egresado · Tesis aprobada (pendiente ceremonia de grado)",
    period: "2023 – 2026",
    location: "Bogotá D.C., Colombia",
    details: [
      "Pensum culminado y trabajo de grado aprobado en Inferencia Causal y Causal Deep Learning sobre 19.741 nacimientos en seis países de América Latina.",
      "Énfasis en Business Intelligence, Machine Learning, Inferencia Estadística, Modelado Relacional y Series de Tiempo.",
      "Grupo de Investigación en Aprendizaje por Refuerzo (2024 – 2026): modelado de políticas óptimas y agentes inteligentes para decisiones cuantitativas en mercados financieros."
    ],
    languages: [
      { name: "Español", level: "Nativo" },
      { name: "Inglés", level: "B2 · Intermedio Avanzado" },
      { name: "Italiano", level: "A2 · Básico" }
    ]
  }
};
