# 🏔️ Entre Sierras y Volcanes

Sitio web oficial de la planilla estudiantil **Entre Sierras y Volcanes** de
**AEEP-UACh**, periodo **2026-2027**.

> “Sierras que nos dan raíces, volcanes que nos dan fuerza”

🌐 Dominio: https://entresierrasyvolcanes.great-site.net/index.html?i=1#inicio

📸 Instagram oficial: [@entre.sierras.y.volcanes](https://www.instagram.com/entre.sierras.y.volcanes/)

---

## 📁 Estructura del proyecto

```
├── index.html                 # Página principal
├── css/
│   └── styles.css             # Diseño completo (colores, tarjetas, responsive)
├── js/
│   └── main.js                # Menú móvil, navegación activa, animaciones
├── assets/
│   └── img/
│       ├── logo-oficial.png  # Logotipo oficial de la planilla (círculo, fondo transparente)
│       └── equipo/            # Fotos del equipo (8 archivos)
│           ├── xitlally-suarez.svg
│           ├── mauro-cervantes.svg
│           ├── gabriela-cortes.svg
│           ├── johana-rojas.svg
│           ├── fabian-sanchez.svg
│           ├── alejandra-dominguez.svg
│           ├── frida-olmos.svg
│           └── david-barrientos.svg
├── robots.txt                 # Permite la indexación del sitio
├── README.md
└── .gitignore
```

---

## 👥 Equipo

| Cargo | Nombre | Carrera | Instagram |
|---|---|---|---|
| Presidenta | Xitlally Suarez | Fitotecnia | [@xit_Suarez](https://www.instagram.com/xit_Suarez/) |
| Vicepresidente | Mauro Cervantes | [@J_bal64](https://www.instagram.com/j_bal64/) |
| Secretaria General | Gabriela Cortes | DICEA | [@gabyy__cortes10](https://www.instagram.com/gabyy__cortes10/) |
| Tesorera | Johana Rojas | Zootecnia | [@johana.rjs15](https://www.instagram.com/johana.rjs15/) |
| Secretario de Deportes | Fabián Sánchez | Fitotecnia | [@fabian_sz_](https://www.instagram.com/fabian_sz_/) |
| Secretaria de Cultura | Alejandra Dominguez | Preparatoria Agrícola | [@dominguezz.al](https://www.instagram.com/dominguezz.al/) |
| Secretaria Académica | Frida Olmos | Fitotecnia | [@frida.olm](https://www.instagram.com/frida.olm/) |
| Secretario de Difusión y Medios | David Barrientos | Horticultura | [@by_d_a_v_i_d](https://www.instagram.com/by_d_a_v_i_d/) |


> **Nota:** en el cartel de la planilla aparecen posibles cuentas para Mauro
> (`J_bal64`) y David (`by_d_a_v_i_d`). No se incluyeron como enlaces porque
> están pendientes de verificar. Cuando se confirmen, actualizar el HTML.

---

## 🖼️ Cómo reemplazar las fotos provisionales

Las imágenes actuales son marcadores con iniciales. Para usar las fotos reales:

1. Guarda cada foto cuadrada (recomendado **800 × 800 px**, formato `.jpg` o `.webp`).
2. Nombra los archivos igual que los actuales, por ejemplo:
   `assets/img/equipo/xitlally-suarez.jpg`
3. En `index.html`, busca la tarjeta de esa persona y cambia la extensión:

```html
<!-- Antes -->
<img src="assets/img/equipo/xitlally-suarez.svg" alt="Fotografía de Xitlally Suarez" ...>

<!-- Después -->
<img src="assets/img/equipo/xitlally-suarez.jpg" alt="Fotografía de Xitlally Suarez" ...>
```

También puedes reemplazar `assets/img/logo.svg` por el logotipo oficial en PNG,
manteniendo el mismo nombre y ruta (o actualizando el `src` en el HTML).

---

## 🎨 Paleta de colores

| Uso | Color | Código |
|---|---|---|
| Fondo general | Azul claro | `#e9f3fb` |
| Títulos | Azul marino | `#0b2a4f` |
| Botones y detalles | Azul turquesa | `#12a9b8` |
| Tarjetas y contraste | Blanco | `#ffffff` |

Los colores se controlan desde las variables CSS en `css/styles.css` (`:root`).

---

## ▶️ Ver el sitio localmente

No requiere compilación. Opciones:

```bash
# Abrir directamente
start index.html

# O servir con Python
python -m http.server 8000
# http://localhost:8000
```

---

## 🚀 Publicar en el hosting gratuito

1. Entra al panel de tu hosting (cuenta `if0_43567635`).
2. Abre el **Administrador de archivos** y entra a la carpeta `htdocs`
   del dominio `entsierrasyvolcanes.great-site.net`.
3. Sube **todo el contenido** de este repositorio:
   `index.html`, `css/`, `js/`, `assets/` y `robots.txt`.
4. Verifica que la estructura quede así:

```
htdocs/
├── index.html
├── css/styles.css
├── js/main.js
└── assets/img/...
```

5. Visita https://entsierrasyvolcanes.great-site.net

> 💡 Si tu hosting lo permite, también puedes subir un archivo `.zip` con todo
> el contenido y descomprimirlo directamente dentro de `htdocs`.

---

## 🛠️ Tecnologías

- HTML5 semántico y accesible
- CSS3 (variables, grid, flexbox, responsive)
- JavaScript vanilla (sin librerías)
- Google Fonts: Montserrat + Inter

---

## ✅ Pendientes recomendados

- [ ] Reemplazar las 8 fotos provisionales por las fotografías reales.
- [ ] Verificar y agregar los Instagram de Mauro y David.
- [x] Sustituir el logotipo vectorial por el logotipo oficial (logo-oficial.png, 800x800, fondo transparente).
- [x] Enlazar la cuenta oficial de Instagram de la planilla.
