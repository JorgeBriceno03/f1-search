# Diseño y arquitectura — F1 Search

## 1. Objetivo del diseño

F1 Search es una aplicación web que permite consultar información sobre pilotos y circuitos de Fórmula 1 de forma sencilla, visual e intuitiva.

Se busca desarrollar una aplicación modular, responsive y fácil de mantener, separando las responsabilidades de cada componente y facilitando la futura integración con un backend.

## 2. Diseño visual

El diseño está inspirado en la interfaz de Netflix, utilizando una temática oscura combinada con los colores característicos de la Fórmula 1.

### Paleta de colores

| Color | Código hexadecimal | Uso |
|---|---|---|
| Rojo | #E10600 | Botones, elementos destacados y favoritos. |
| Negro | #141414 | Fondo principal. |
| Negro oscuro | #000000 | Elementos de contraste. |
| Gris oscuro | #222222 | Tarjetas y contenedores. |
| Blanco | #FFFFFF | Textos. |

### Características visuales

- Diseño responsive para ordenadores, tablets y móviles.
- Tarjetas visuales para pilotos y circuitos.
- Efectos hover y transiciones.
- Imágenes predeterminadas cuando no existe una fotografía disponible.
- Barra de navegación responsive.
- Iconos interactivos para gestionar favoritos.
- Distribución de elementos mediante Flexbox y CSS Grid.

## 3. Arquitectura de la aplicación

La aplicación se divide en dos partes: frontend y backend.

### Frontend

El frontend se desarrolla utilizando React, TypeScript, Tailwind CSS y Vite.

Sus responsabilidades son:

- Mostrar la información al usuario.
- Gestionar la navegación.
- Gestionar las interacciones del usuario.
- Filtrar pilotos y circuitos por nombre.
- Gestionar los favoritos.
- Consumir los datos del backend cuando esté disponible.

Actualmente, el frontend utiliza datos simulados almacenados en archivos TypeScript.

### Backend

En la siguiente fase se desarrollará un backend utilizando Node.js y Express.

El backend será responsable de consultar la API externa de Jolpica F1, procesar los datos y devolver al frontend únicamente la información necesaria.

También se plantea utilizar MediaWiki para obtener fotografías de pilotos y circuitos.

El backend seguirá una arquitectura por capas:

- **Routes:** definición de los endpoints.
- **Controllers:** gestión de peticiones y respuestas HTTP.
- **Services:** lógica de negocio y comunicación con APIs externas.
- **Config:** configuración general de la aplicación.

## 4. Diagrama de arquitectura

### Arquitectura actual

```text
Usuario
   │
   ▼
Frontend React + TypeScript
   │
   ├── Componentes y páginas
   │
   ├── Datos simulados (Mock Data)
   │
   └── Context API
           │
           ▼
       LocalStorage
```

### Arquitectura prevista

```text
Usuario
   │
   ▼
Frontend React + TypeScript
   │
   ├── Context API ── LocalStorage
   │
   ▼
Cliente API tipado (Fetch)
   │
   ▼
Backend Node.js + Express
   │
   ▼
Routes
   │
   ▼
Controllers
   │
   ▼
Services
   │
   ├── API Jolpica F1
   │
   └── API MediaWiki
```

## 5. Estructura del frontend

```text
src/
├── api/
├── components/
├── context/
├── data/
├── hooks/
├── pages/
├── types/
├── utils/
├── App.tsx
├── main.tsx
└── index.css
```

| Directorio | Responsabilidad |
|---|---|
| api | Futuras peticiones al backend. |
| components | Componentes reutilizables de la interfaz. |
| context | Gestión del estado global. |
| data | Datos simulados utilizados durante el desarrollo. |
| hooks | Hooks personalizados. |
| pages | Páginas principales de la aplicación. |
| types | Interfaces y tipos de TypeScript. |
| utils | Funciones auxiliares. |

## 6. Diseño de páginas

### Página de inicio

Presenta la aplicación mediante un componente Hero y muestra una selección de pilotos y circuitos.

Permite acceder a las diferentes secciones de la aplicación.

### Página de pilotos

Muestra un listado de pilotos mediante tarjetas reutilizables.

Incluye un buscador que permite filtrar los resultados por nombre.

Cada tarjeta permite acceder a los detalles del piloto o añadirlo a favoritos.

### Página de detalles del piloto

Muestra información personal del piloto:

- Nombre.
- Nacionalidad.
- Fecha de nacimiento.
- Número.
- Fotografía.

También muestra estadísticas de la temporada y un resumen de su trayectoria profesional cuando existen datos disponibles.

Las estadísticas actuales son simuladas y serán sustituidas por información real durante la integración con el backend.

### Página de circuitos

Muestra un listado de circuitos de Fórmula 1 mediante tarjetas.

Permite buscar circuitos por nombre, consultar sus detalles y añadirlos a favoritos.

### Página de detalles del circuito

Muestra la información disponible del circuito:

- Nombre.
- País.
- Localidad.
- Fotografía.

### Página de favoritos

Permite consultar los pilotos y circuitos que el usuario ha guardado como favoritos.

Los elementos se organizan en dos secciones independientes.

### Página 404

Se muestra cuando el usuario intenta acceder a una ruta inexistente o a un elemento que no se encuentra disponible.

## 7. Diseño de componentes

Se utilizan componentes reutilizables para evitar la duplicación de código y facilitar el mantenimiento.

| Componente | Responsabilidad |
|---|---|
| Navbar | Navegación principal. |
| Footer | Información general de la aplicación. |
| Hero | Presentación de la página de inicio. |
| Card | Representación de pilotos y circuitos. |
| SearchBar | Búsqueda por nombre. |
| DriverProfile | Información personal del piloto. |
| StatCard | Representación individual de estadísticas. |
| SeasonStats | Estadísticas de la temporada. |
| CareerStats | Estadísticas históricas. |
| FavoriteButton | Gestión de favoritos. |

El componente Card se reutiliza en las páginas de inicio, pilotos, circuitos y favoritos.

Los componentes SeasonStats y CareerStats reutilizan StatCard para mostrar las diferentes estadísticas.

## 8. Modelos de datos

Se utilizan interfaces de TypeScript para definir la estructura de los datos.

### Driver

```typescript
interface Driver {
    id: string;
    name: string;
    nationality: string;
    dateOfBirth: string;
    number?: string;
    image?: string;
}
```

### Circuit

```typescript
interface Circuit {
    id: string;
    name: string;
    country: string;
    locality: string;
    image?: string;
}
```

### Favorite

```typescript
interface Favorite {
    id: string;
    type: "driver" | "circuit";
}
```

### DriverStats

```typescript
interface SeasonStats {
    season: number;
    position: number;
    points: number;
    wins: number;
    podiums: number;
    poles: number;
    races: number;
}

interface CareerStats {
    championships: number;
    wins: number;
    podiums: number;
    poles: number;
    points: number;
    races: number;
}

interface DriverStats {
    driverId: string;
    season: SeasonStats;
    career: CareerStats;
}
```

Estas interfaces permiten mantener un contrato de datos definido y reducir los errores durante el desarrollo.

## 9. Gestión del estado

La aplicación utiliza diferentes mecanismos para gestionar el estado.

### Estado local

Se utiliza useState para gestionar información específica de un componente o página, como:

- Texto del buscador.
- Estado del menú de navegación móvil.

### Estado derivado

Se utiliza useMemo para calcular los resultados de búsqueda a partir de los datos disponibles y del texto introducido por el usuario.

### Estado global

Se utiliza Context API para compartir los favoritos entre las diferentes páginas y componentes.

Esto permite añadir o eliminar un favorito desde cualquier sección y mantener sincronizada la interfaz.

## 10. Persistencia de datos

Actualmente no se utiliza una base de datos.

Los favoritos se almacenan mediante LocalStorage, permitiendo conservarlos después de recargar o cerrar la aplicación.

Únicamente se almacena el identificador y el tipo de cada favorito, evitando duplicar la información completa de pilotos y circuitos.

En la siguiente fase, los datos de Fórmula 1 procederán del backend, mientras que los favoritos continuarán gestionándose localmente.

## 11. Diseño previsto de la API REST

El backend proporcionará una API REST que actuará como intermediario entre el frontend y las APIs externas.

### Endpoints previstos

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/drivers | Obtener pilotos. |
| GET | /api/drivers/:id | Obtener información de un piloto. |
| GET | /api/drivers/:id/stats | Obtener estadísticas de un piloto. |
| GET | /api/circuits | Obtener circuitos. |
| GET | /api/circuits/:id | Obtener información de un circuito. |

Estos endpoints corresponden a las funcionalidades de consulta previstas.

Las operaciones POST, PUT, PATCH y DELETE se definirán durante el desarrollo del backend, teniendo en cuenta los requisitos del proyecto y la necesidad de incorporar operaciones de escritura.

### Formato de intercambio

La comunicación entre frontend y backend se realizará mediante HTTP utilizando JSON como formato de intercambio.

Ejemplo de respuesta prevista:

```json
{
    "id": "alonso",
    "name": "Fernando Alonso",
    "nationality": "Spanish",
    "dateOfBirth": "1981-07-29",
    "number": "14"
}
```

## 12. APIs externas

### Jolpica F1

Se utilizará para obtener información relacionada con:

- Pilotos.
- Circuitos.
- Temporadas.
- Resultados.
- Clasificaciones.
- Estadísticas.

URL base:

https://api.jolpi.ca/ergast/f1

### MediaWiki

Se plantea utilizar la API de MediaWiki para obtener fotografías relacionadas con los pilotos y circuitos.

Cuando no exista una fotografía disponible, se utilizarán las imágenes predeterminadas de la aplicación.

## 13. Distribución de los datos

| Información | Origen actual | Origen previsto |
|---|---|---|
| Pilotos | Mock Data | Backend y Jolpica F1 |
| Circuitos | Mock Data | Backend y Jolpica F1 |
| Estadísticas | Mock Data | Backend y Jolpica F1 |
| Fotografías | Archivos locales | MediaWiki e imágenes locales |
| Favoritos | LocalStorage | LocalStorage |
| Texto de búsqueda | Estado local | Estado local |

Una vez integrado el backend, este será la fuente principal de información de Fórmula 1, evitando mantener datos duplicados en el frontend.

## 14. Decisiones de diseño

Durante el desarrollo se han tomado las siguientes decisiones:

- Desarrollar primero el frontend utilizando datos simulados.
- Utilizar TypeScript para definir los modelos de datos.
- Crear componentes reutilizables.
- Utilizar una interfaz oscura inspirada en Netflix.
- Limitar la búsqueda al nombre de pilotos y circuitos.
- Utilizar Context API para compartir los favoritos.
- Utilizar LocalStorage para la persistencia de favoritos.
- Separar el frontend del backend.
- Utilizar una arquitectura por capas en el futuro backend.
- Evitar inicialmente la incorporación de una base de datos.

Estas decisiones permiten mantener el proyecto sencillo y facilitar su ampliación progresiva.

## 15. Estado actual del proyecto

En esta primera fase se ha desarrollado el frontend, incluyendo la interfaz visual, navegación, búsqueda, páginas de detalles y sistema de favoritos.

La siguiente fase estará centrada en el desarrollo del backend, la integración con APIs externas, la gestión de peticiones HTTP y la sustitución de los datos simulados por información real.