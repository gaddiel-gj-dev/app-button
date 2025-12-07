# app-button

Aplicación de prueba para demostrar el funcionamiento de un botón personalizado creado con Lit.

## Descripción

Esta aplicación sirve como demo para probar el componente `@g-components/lit-button`, un botón personalizado desarrollado con Lit. Implementa tres variantes del botón (primary, secondary, danger) y muestra interactividad al detectar clicks.

## Tecnologías

- [Lit](https://lit.dev/) - Framework para crear componentes web
- [Vite](https://vitejs.dev/) - Build tool y dev server
- [@g-components/lit-button](https://www.npmjs.com/package/@g-components/lit-button) - Componente de botón personalizado

## Instalación

```bash
npm install
```

## Uso

### Desarrollo

Ejecuta el servidor de desarrollo:

```bash
npm run dev
```

### Build

Compila el proyecto para producción:

```bash
npm run build
```

### Preview

Previsualiza la build de producción:

```bash
npm run preview
```

## Estructura del Proyecto

```
app-button/
├── src/
│   ├── my-element.js    # Componente principal
│   ├── index.css        # Estilos globales
│   └── assets/          # Recursos estáticos
├── public/              # Archivos públicos
├── index.html           # Punto de entrada HTML
└── package.json         # Dependencias y scripts
```

## Licencia

Private
