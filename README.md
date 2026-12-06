# To-Do List - Optimización, Pruebas y Refactorización

Aplicación frontend desarrollada en **React + Vite**, optimizada en rendimiento, accesibilidad y estructura de código, validada con pruebas funcionales automatizadas.

## Enlaces del proyecto
- **Despliegue en producción (Netlify):** [https://s2-optimizacion-todoapp.netlify.app/](https://s2-optimizacion-todoapp.netlify.app/)
- **Repositorio en GitHub:** [https://github.com/cgomezm91-design/S2-Optimizacion-TodoApp.git](https://github.com/cgomezm91-design/S2-Optimizacion-TodoApp.git)

## Mejoras aplicadas
- **Accesibilidad:** Migración a HTML semántico (`<main>`, `<h1>`, `<form>`, `<button>`, `<ul>`), etiquetas `aria-label`, soporte de teclado y mejora de contraste.
- **Rendimiento:** Eliminación de lecturas redundantes a `localStorage`, reemplazo de `key={index}` por identificadores únicos, eliminación de `setTimeout` y memorización con `React.memo` y `useCallback`.
- **Estructura:** Extracción de la persistencia a un hook personalizado (`src/hooks/useLocalStorage.js`) con manejo de errores (`try/catch`) y validación de entradas vacías.

## Comandos de ejecución
```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Ejecutar pruebas automatizadas con reporte de cobertura
npm run test:coverage