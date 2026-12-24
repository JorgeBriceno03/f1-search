# 🏎️ F1 Search

F1 Search es una aplicación web que permite consultar información sobre pilotos y circuitos de Fórmula 1 mediante una interfaz moderna, responsive e inspirada en el diseño de Netflix, utilizando los colores característicos de la Fórmula 1.

El proyecto se desarrolla como parte del ciclo formativo de Desarrollo de Aplicaciones Web (DAW).

## Estado del proyecto

Actualmente se ha desarrollado la primera fase del proyecto, correspondiente al frontend.

La aplicación utiliza datos simulados (mock data). En la siguiente fase se desarrollará un backend con Node.js y Express para consultar información real mediante la API de Jolpica F1.

## Funcionalidades

- Consulta de pilotos y circuitos.
- Búsqueda por nombre.
- Visualización de información detallada de pilotos.
- Estadísticas de temporada y resumen histórico mediante datos simulados.
- Visualización de información de circuitos.
- Sistema de favoritos para pilotos y circuitos.
- Persistencia de favoritos mediante LocalStorage.
- Navegación entre páginas.
- Diseño responsive.
- Tarjetas interactivas con efectos hover.

## Tecnologías utilizadas

- React
- TypeScript
- Tailwind CSS
- Vite
- React Router
- Context API
- LocalStorage
- Lucide React
- Git y GitHub
- Trello
- Vercel

## Instalación y ejecución

Clonar el repositorio:

```bash
git clone https://github.com/JorgeBriceno03/f1-search
```

Acceder al proyecto:

```bash
cd f1-search
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

Generar la compilación de producción:

```bash
npm run build
```

## Estructura del proyecto

```text
f1-search/
├── public/
│   └── img/
├── docs/
├── src/
│   ├── api/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── vercel.json
└── README.md
```

## Metodología de trabajo

Para la gestión del proyecto se utiliza la metodología Kanban mediante Trello, organizando las tareas en tres columnas:

- Lista de tareas.
- En proceso.
- Hecho.

El control de versiones se realiza mediante Git y GitHub, utilizando ramas para desarrollar las diferentes funcionalidades.

## Documentación

## Documentación

- [Investigación Agile](docs/agile.md)
- [Idea del proyecto](docs/idea.md)
- [Gestión del proyecto](docs/project-management.md)
- [Diseño y arquitectura](docs/design.md)
- [Componentes](docs/components.md)
- [Hooks](docs/hooks.md)

## Próximas mejoras

- Desarrollo del backend con Node.js y Express.
- Integración con la API de Jolpica F1.
- Obtención de fotografías mediante MediaWiki.
- Consulta de estadísticas reales.
- Gestión de peticiones HTTP.
- Gestión de estados de carga y errores de la API.

## Enlaces

- Aplicación desplegada: [URL_DE_VERCEL](f1-search.vercel.app)
- Tablero Kanban: [URL_DE_TRELLO](https://trello.com/b/1u9bzSuT/f1-serach)

## Autor

Jorge Briceño — Desarrollo de Aplicaciones Web.

Proyecto académico no oficial, sin afiliación con la Fórmula 1.
