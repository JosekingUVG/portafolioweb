# Portafolio Web - Arquitectura de Carpeta Física

Arquitectura pensada específicamente para:

* Next.js App Router
* React limpio
* CSS puro global (sin modules)
* Diseño tipo "folder/portafolio físico"
* Escalable para el laboratorio completo

---

# Estructura de carpetas

```text id="1v8x7z"
PORTAFOLIOWEB/
│
├── public/
│   ├── images/
│   │   ├── profile.jpg
│   │   └── projects/
│   │       ├── placeholder.png
│   │       ├── project1.png
│   │       └── project2.png
│   └── favicon.ico
│
├── src/
│   │
│   ├── app/
│   │   ├── layout.js
│   │   ├── page.js              # router principal, redirige a /home
│   │   ├── home/
│   │   │    └── page.jsx
│   │   ├── about/
│   │   │    └── page.jsx
│   │   ├── projects/
│   │   │    └── page.jsx
│   │   ├── contact/
│   │   │    └── page.jsx
│   │   └── playground/
│   │        └── page.jsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── navbar.jsx
│   │   │   └── footer.jsx
│   │   ├── home/
│   │   │   ├── HomePage.jsx
│   │   │   ├── HeroCard.jsx
│   │   │   ├── sticker.jsx
│   │   │   └── badge.jsx
│   │   ├── about/
│   │   │   ├── AboutPage.jsx
│   │   │   ├── PaperSheet.jsx
│   │   │   ├── NoteSection.jsx
│   │   │   └── StickerLabel.jsx
│   │   ├── projects/
│   │   │   ├── ProjectsPage.jsx
│   │   │   ├── ProjectCard.jsx
│   │   │   └── ProjectGrid.jsx
│   │   └── contact/
│   │       ├── ContactPage.jsx
│   │       ├── ContactForm.jsx
│   │       └── ContactStamp.jsx
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   ├── layout/
│   │   │   ├── navbar.css
│   │   │   └── footer.css
│   │   ├── home/
│   │   │   └── home.css
│   │   ├── about/
│   │   │   └── about.css
│   │   ├── projects/
│   │   │   └── projects.css
│   │   └── contact/
│   │       └── contact.css
│   │
│   ├── data/
│   │   ├── projects.js
│   │   ├── technologies.js
│   │   └── profile.js
│   │
│   └── utils/
│       ├── constants.js
│       └── helpers.js
│
├── .gitignore
├── jsconfig.json
├── next.config.mjs
├── package.json
└── README.md
```

---

# Filosofía de esta arquitectura

## `app/`

**SOLO rutas y redirecciones.**

Nada de meter componentes enormes aquí. Solo llaman al componente correspondiente.

```jsx
// src/app/page.js
import { redirect } from "next/navigation";
export default function Home() {
  redirect("/home");
}

// src/app/home/page.jsx
import HomePage from "../../components/home/HomePage";
export default function Home() {
  return <HomePage />;
}
```

---

## `components/`

Separados por contexto:

* `layout/` → Navbar, Footer (reutilizables)
* `home/` → HomePageComponentes específicos
* `about/` → About componentes
* `projects/` → Projects componentes
* `contact/` → Contact componentes

Esto hace el proyecto **MUCHO más mantenible**.

---

## `styles/`

**CSS normal, sin modules.**

Cada sección importa su CSS en `src/app/layout.js`.

Separados igual que componentes:

* `layout/navbar.css`
* `home/home.css`
* `about/about.css`
* `projects/projects.css`
* `contact/contact.css`

NO usamos archivos `.module.css` porque causaría conflictos con selectores puros.

---

## `data/`

Datos estáticos y dinámicos:

```js
// src/data/projects.js
export const projects = [
  {
    id: 1,
    title: "Proyecto X",
    description: "...",
    technologies: ["React", "Node"],
    image: "/images/projects/project1.png",
    github: "...",
    demo: "..."
  }
];
```

---

# Diseño Visual - Metáfora de Carpeta

## HOME - Portada de la carpeta

```
┌─────────────────────────┐
│   [Foto] Jose Rivera    │
│   Expediente técnico    │
│   Desarrollador web     │
├─────────────────────────┤
│ [Sticker] Sobre mí      │
│ [Sticker] Tecnologías   │
│ [Sticker] Links         │
└─────────────────────────┘
```

**Características:**
- Fondo verde oscuro (carpeta)
- Pestañas físicas arriba
- Foto tipo credencial
- Stickers pegados
- Sombras suaves

---

## ABOUT - Hoja de presentación personal

```
┌──────────────────────────────┐
│ SOBRE MÍ                     │
│──────────────────────────────│
│ ┌─────────────┐              │
│ │  Frontend   │ [Sticker]    │
│ │  AI         │              │
│ │  React      │              │
│ └─────────────┘              │
│                              │
│ 📌 Soy estudiante de...      │
│                              │
│ 📌 Intereses:                │
│    • Desarrollo web          │
│    • Machine Learning        │
│                              │
│ 📌 Aprendiendo:              │
│    • TypeScript              │
│    • Databases               │
│                              │
│ [Clip]                       │
└──────────────────────────────┘
```

**Características:**
- Fondo crema/blanco
- Líneas horizontales suaves (papel rayado)
- Stickers laterales (Frontend, Backend, AI)
- Pequeños íconos (📌)
- Esquina doblada
- Clip/grapa decorativo
- Rotación leve

---

## PROJECTS - Galería de expedientes

```
┌──────────────┐ ┌──────────────┐
│ [ IMAGE ]    │ │ [ IMAGE ]    │
│ Proyecto X   │ │ Proyecto Y   │
│ React • Node │ │ Next • API   │
│ Desc...      │ │ Desc...      │
│ [🔗] [📱]    │ │ [🔗] [📱]    │
└──────────────┘ └──────────────┘

┌──────────────┐ ┌──────────────┐
│ [ IMAGE ]    │ │ [ IMAGE ]    │
│ Proyecto Z   │ │ Proyecto W   │
│ Vue • Tauri  │ │ Python       │
│ Desc...      │ │ Desc...      │
│ [🔗] [📱]    │ │ [🔗] [📱]    │
└──────────────┘ └──────────────┘
```

**Características:**
- Fondo verde (interior de carpeta)
- Grid tipo 2x2
- Documentos individuales
- Pin/grapa arriba
- Foto como "impresa"
- Links como sellos
- Sombra suave

---

## CONTACT - Formulario administrativo

```
┌────────────────────────────────┐
│ FORMULARIO DE CONTACTO         │
├────────────────────────────────┤
│                                │
│ Nombre: ____________________    │
│                                │
│ Correo: ____________________    │
│                                │
│ Asunto: ____________________    │
│                                │
│ Mensaje:                       │
│ ______________________________  │
│ ______________________________  │
│ ______________________________  │
│                                │
│ [ENVIAR] [CANCELAR]           │
│                                │
│             [OPEN FOR WORK]     │
│             (en rojo/verde)     │
│                                │
├────────────────────────────────┤
│ GitHub    LinkedIn   Email     │
│ (como sellos)                  │
└────────────────────────────────┘
```

**Características:**
- Fondo crema/blanco
- Líneas tipo máquina de escribir
- Campos delimitados
- Sello "OPEN FOR WORK"
- Links como stickers
- Bordes redondeados mínimos

---

# Paleta de Colores

```
Verde oscuro    → #2F5D50
Verde medio     → #4C7A5A
Verde claro     → #7FA37C
Crema papel     → #F3E9D2
Blanco puro     → #FFFFFF
Negro suave     → #1E1E1E
Gris texto      → #4A4A4A
```

---

# Tipografía

**Familias:**
- Inter (cuerpo)
- Poppins (títulos)
- Monospace (código, formularios)

**NO** fuentes gamer/futuristas.

---

# Animaciones permitidas

Muy sutiles:

- Hover pequeño (levantar 2-4px)
- Tab activa (cambiar color)
- Papel deslizándose
- Stickers rotando ligeramente

**Evitar:**
- Neon
- Glassmorphism
- Gradients exagerados
- Demasiadas transiciones

---

# Lo que SÍ deberías hacer

✅ Sombras suaves
✅ Textura papel
✅ Bordes redondeados mínimos
✅ Colores apagados
✅ Verde oficina
✅ Crema papel
✅ Stickers y etiquetas
✅ Tabs físicas
✅ Rotaciones leves
✅ Capas superpuestas

---

# Lo que NO deberías hacer

❌ Glassmorphism
❌ Neon
❌ Gradients exagerados
❌ Diseño gamer
❌ Demasiado moderno
❌ Demasiadas animaciones

Porque **rompería la metáfora física**.


NO fuentes gamer/futuristas.

---

# Lo que haría YA

## Paso 1

Crear:

```text id="jlwmn0"
styles/layout/navbar.css
```

## Paso 2

Hacer tabs físicas.

## Paso 3

Crear `HeroCard.jsx`.

## Paso 4

Meter:

* nombre
* carrera
* tecnologías
* foto

---

# Honestamente

Tu idea tiene potencial de verse MUY distinta a los típicos portafolios genéricos de estudiantes.

Y eso ya es una ventaja enorme.
