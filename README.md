# Ruta Familiar: Las Terrenas, Cabrera y Costa Norte (2026)

Guía y mapa interactivo estático para el viaje familiar del **11 al 13 de diciembre de 2026** (Santo Domingo Este → Las Terrenas → Cabrera / Río San Juan → regreso vía Nagua).

## Características
- **Mapa interactivo con Leaflet** y selector de capas (Mapa Vial, Topográfico, Satélite y OpenStreetMap).
- **25 puntos de interés** organizados por día y categoría, con horarios, costos estimados, opciones de comida y notas familiares.
- **Semáforo vial para Hyundai Elantra 2020** (Excelente, Precaución, Evitar en carro) y resumen de peajes ida y vuelta (**RD$1,800**).
- **Accesos directos a Google Maps y Waze** desde cada marcador.
- **Diseño responsivo** optimizado para consulta desde el celular en ruta.

## Estructura del proyecto
```text
├── index.html        # Punto de entrada (GitHub Pages)
├── css/
│   └── styles.css    # Estilos personalizados (pines, popups y scrollbars)
└── js/
    ├── data.js       # Datos del viaje, peajes, consejos y rutas
    ├── map.js        # Configuración de Leaflet, marcadores y polilíneas
    ├── ui.js         # Renderizado de tarjetas, modal y vista móvil
    └── app.js        # Estado, filtros, búsqueda y eventos
```

## Despliegue en GitHub Pages
1. Sube el repositorio a GitHub.
2. Ve a **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Guarda y abre la URL generada por GitHub Pages.
