# Portafolio — Esteban Chitiva

Portafolio personal de **Esteban Chitiva** — Arquitecto de Software, Full Stack y
consultor de transformación digital. Construido con [Astro](https://astro.build),
estética oscura/tecnológica con fondo animado de red de nodos.

## 🚀 Desarrollo local

```bash
npm install      # instala dependencias (solo la primera vez)
npm run dev      # servidor local en http://localhost:4321
```

Otros comandos:

```bash
npm run build    # genera el sitio estático en /dist
npm run preview  # previsualiza el build de producción
```

## ✏️ Editar el contenido

Todo el texto vive en un solo archivo:

```
src/data/site.ts
```

Ahí cambias nombre, roles, servicios, stack, proyectos, enlaces y métricas.
No necesitas tocar los componentes.

- **Enlaces** (GitHub, correo, LinkedIn): objeto `site`
- **Servicios**: array `services`
- **Tecnologías**: array `stack`
- **Proyectos**: array `projects`
- **Enfoque / diferenciadores**: array `differentiators`

## 📁 Estructura

```
src/
  data/site.ts          → TODO el contenido editable
  layouts/Layout.astro  → HTML base, fuentes, SEO, scroll-reveal
  components/
    BackgroundNodes.astro  → fondo animado (canvas)
    Nav.astro              → navegación
    Hero.astro             → portada + terminal
    Services.astro         → servicios
    Stack.astro            → tecnologías
    Projects.astro         → proyectos
    About.astro            → enfoque
    Contact.astro          → contacto + footer
  pages/index.astro     → ensambla las secciones
public/favicon.svg      → icono
```

## ☁️ Despliegue en Vercel

1. Sube este proyecto a un repo en GitHub (`juan-est-dev`).
2. En [vercel.com](https://vercel.com) → **Add New → Project** → importa el repo.
3. Vercel detecta Astro automáticamente. Deja los valores por defecto y **Deploy**.
4. Cada `git push` vuelve a desplegar solo.

Dominio gratis: `https://<proyecto>.vercel.app`

---

Construido con Astro · desplegado en Vercel.
