# 🏔️ Entre Sierras y Volcanes

Proyecto escolar de geografía: sitio web informativo sobre la formación,
características y relación con el ser humano de las **sierras** y los
**volcanes**.

🌐 Sitio publicado en: https://entsierrasyvolcanes.great-site.net

## 📁 Estructura

```
├── index.html      # Página principal (única)
├── css/
│   └── styles.css  # Estilos del sitio
├── js/
│   └── main.js     # Menú móvil, botón volver arriba, menú activo
└── img/            # Galería (colocar fotos aquí)
```

## ▶️ Cómo verlo localmente

No requiere build ni servidor especial: basta abrir `index.html` en el
navegador, o bien servir la carpeta con cualquier servidor estático:

```bash
# Con Python
python -m http.server 8000

# Con Node (si tienes instalado npx)
npx serve .
```

Luego abre http://localhost:8000

## 🚀 Cómo publicarlo en el hosting

1. Entra al panel de tu hosting (cuenta `if0_43567635`).
2. Sube **el contenido** de este repositorio (index.html, css/, js/, img/)
   dentro de la carpeta `htdocs` del dominio
   `entsierrasyvolcanes.great-site.net`.
3. Guarda y visita el dominio.

## 🛠️ Tecnologías

- HTML5 semántico
- CSS3 (variables, grid, responsive móvil-first)
- JavaScript vanilla (sin dependencias)

## ✍️ Autores

- Arturo Hernandez — [entsierrasyvolcanes.great-site.net](https://entsierrasyvolcanes.great-site.net)
