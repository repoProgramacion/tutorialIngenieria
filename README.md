# Curso Web de Ingeniería de Software 2026

Aplicación Angular 21 de carácter informativo y académico para la asignatura **Ingeniería de Software**, profesor **Arle Morales Ortiz**. El proyecto funciona como material de apoyo para estudiantes y también como apoyo visual de clase para el docente.

## Alcance actual

- Portada profesional del curso con identidad visual inmersiva y responsive.
- Mapa del curso con **15 temas** enlazados visualmente.
- Desarrollo completo del **Tema 1: Introducción a la Ingeniería de Software**.
- Navegación por niveles tipo presentación, con progreso, animaciones y bloques didácticos.
- Resumen de agenda, resultados de aprendizaje y recursos de aula.
- Plan de clase exportado en [src/documentos/tema-1-plan-clase-2026.dcx](/Users/ArleMorales/Documents/2026/angular/ingenieria/src/documentos/tema-1-plan-clase-2026.dcx).

## Enfoque UX/UI aplicado

- Experiencia tutorial guiada: el tema 1 avanza por niveles y evita saturar al estudiante.
- Jerarquía clara: portada, temario, experiencia principal y soporte docente.
- Diseño responsivo real: escritorio con rail lateral y móvil con apilamiento vertical.
- Estética profesional 2026: gradientes controlados, paneles con translúcidos, tipografía expresiva y microanimaciones con propósito.
- Doble utilidad: cada nivel incluye foco del estudiante y apoyo puntual para el profesor cuando aporta valor.

## Tema 1 implementado

La sección interactiva del tema 1 reorganiza el plan de clase base en 8 niveles:

1. Panorama y relevancia del software en 2026.
2. Definición profesional de software.
3. Características esenciales del software.
4. Diferencia entre programar e ingenierizar.
5. Las 5 actividades marco del proceso.
6. Caso de clase `FoodieQuindio`.
7. Mitos clásicos y mitos 2026.
8. Cierre y síntesis del aprendizaje.

Cada nivel contiene:

- Desarrollo narrativo del contenido.
- Puntos esenciales de la “diapositiva”.
- Lo que debe observar y retener el estudiante.
- Comentarios de gurús de la disciplina.
- Llamados de atención didácticos cuando aplica.

## Ejecutar en desarrollo

```bash
npm install
npm start
```

Luego abre `http://localhost:4200`.

## Build de producción

```bash
npm run build
```

El resultado queda en `dist/ingenieria/browser`.

## Pruebas

```bash
npm test
```

## Despliegue gratis en Netlify

La configuración de Railway fue retirada porque esta aplicación es estática y no necesita contenedor. El repo ahora incluye [`netlify.toml`](/Users/ArleMorales/Documents/2026/angular/ingenieria/netlify.toml), suficiente para desplegar gratis en Netlify con el mismo proyecto `ingenieria`.

### Requisitos

- Cuenta en Netlify.
- Repositorio Git conectado a GitHub, GitLab o Bitbucket.

### Despliegue desde Git

1. Sube este proyecto a un repositorio remoto.
2. En Netlify, crea un sitio nuevo desde Git.
3. Selecciona este repositorio.
4. Netlify leerá automáticamente `netlify.toml`.
5. Cuando termine el build, abre la URL pública generada.

### Ajuste del nombre del sitio

- En `Site configuration > General`, asigna el nombre `ingenieria` si está disponible.
- Si el nombre ya está ocupado, Netlify exigirá una variante.

### Notas de despliegue

- No necesitas backend, base de datos ni contenedor.
- La redirección SPA ya quedó configurada para que Angular resuelva las rutas desde `index.html`.

## Estructura relevante

- [src/app/course/course-page.component.ts](/Users/ArleMorales/Documents/2026/angular/ingenieria/src/app/course/course-page.component.ts): datos del curso, temas y estado de navegación principal.
- [src/app/course/course-page.component.html](/Users/ArleMorales/Documents/2026/angular/ingenieria/src/app/course/course-page.component.html): composición de la experiencia principal.
- [src/app/course/course-page.component.css](/Users/ArleMorales/Documents/2026/angular/ingenieria/src/app/course/course-page.component.css): sistema visual, responsividad y animaciones.
- [src/documentos/plan_clase_ingenieria_software.docx](/Users/ArleMorales/Documents/2026/angular/ingenieria/src/documentos/plan_clase_ingenieria_software.docx): insumo base entregado.
- [src/documentos/tema-1-plan-clase-2026.dcx](/Users/ArleMorales/Documents/2026/angular/ingenieria/src/documentos/tema-1-plan-clase-2026.dcx): versión adaptada para este proyecto web.

## Notas

- No hay persistencia ni backend; es una aplicación 100 % informativa.
- Los temas 2 a 15 están visibles en el mapa del curso y listos para desarrollarse después.
- El contenido está alineado al plan de clase base y contextualizado para 2026.
