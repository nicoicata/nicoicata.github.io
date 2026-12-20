# Portafolio Web — Nicolás Oicata Corredor

Portafolio profesional estático publicado en **[nicoicata.github.io](https://nicoicata.github.io)**.

Diseñado con estética editorial minimalista, arquitectura modular sin dependencias pesadas y foco en 4 casos de estudio de **Ciencia de Datos, Business Intelligence, ETL y Machine Learning aplicado**.

## Estructura

```text
├── index.html                        # Estructura semántica y Open Graph
├── styles/main.css                   # Sistema visual claro/oscuro, responsive Mobile-First
├── data/portfolio.js                 # Datos desacoplados (perfil, proyectos, experiencia)
├── scripts/app.js                    # Filtros, drawer interactivo, Chart.js y menú móvil
├── assets/Nicolas_Oicata_CV_ATS.pdf  # Descarga directa de la hoja de vida actualizada
├── LICENSE
└── README.md
```

## Decisiones de diseño

1. **Separación de datos y presentación:** todo el contenido reside en `data/portfolio.js`, facilitando actualizaciones futuras o una versión bilingüe `ES/EN` sin tocar la interfaz.
2. **Visualización interactiva sin fricción:** los casos de estudio abren un panel lateral con problema, arquitectura, resultados, gráficas en Chart.js y acceso directo a repositorios / demos en vivo.
3. **Rendimiento y confiabilidad:** íconos SVG inline (cero CDNs de íconos externos), menú móvil completo y modo claro/oscuro persistente.

## Licencia

MIT — ver [LICENSE](LICENSE).
