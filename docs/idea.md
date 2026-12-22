# F1 Search - Idea del proyecto

## 1. Descripción del proyecto

F1 Search es una aplicación web que permite consultar información sobre pilotos y circuitos de Fórmula 1 de diferentes temporadas.

La aplicación obtendrá los datos mediante una API externa llamada Jolpica F1 y los mostrará mediante una interfaz sencilla, moderna y adaptable a diferentes dispositivos.

## 2. Problema que intenta resolver

La información sobre pilotos y circuitos de Fórmula 1 se encuentra repartida entre diferentes páginas web.

F1 Search pretende facilitar la consulta de esta información desde una única aplicación, permitiendo buscar y filtrar los datos de manera rápida y sencilla.

## 3. Usuario objetivo

La aplicación está dirigida a aficionados de la Fórmula 1 y personas interesadas en conocer los pilotos y circuitos que forman o han formado parte del campeonato.

## 4. Funcionalidades principales

- Consultar el listado de pilotos.
- Consultar el listado de circuitos.
- Visualizar información detallada de cada piloto.
- Visualizar información detallada de cada circuito.
- Buscar pilotos y circuitos por nombre.
- Filtrar por temporada.
- Navegar entre diferentes páginas.
- Consultar la aplicación desde ordenadores y dispositivos móviles.

## 5. Funcionalidades opcionales

- Añadir pilotos y circuitos a favoritos.
- Almacenar favoritos mediante LocalStorage.
- Filtrar por nacionalidad o país.
- Cambiar entre modo claro y oscuro.
- Añadir fotografías de pilotos e imágenes de circuitos.

## 6. Posibles mejoras futuras

- Consultar las clasificaciones del campeonato.
- Consultar información sobre escuderías.
- Comparar estadísticas entre pilotos.
- Consultar el calendario de carreras.
- Implementar una base de datos y cuentas de usuario.

## 7. Tecnologías utilizadas

### Frontend

- React.
- TypeScript.
- Tailwind CSS.
- Vite.
- React Router.

### Backend

- Node.js.
- Express.
- TypeScript.
- Jolpica F1 API.

### Herramientas de desarrollo

- Git y GitHub para el control de versiones.
- Trello para la organización mediante Kanban.
- Vercel para el despliegue.

## 8. Persistencia de datos

Inicialmente, la aplicación no utilizará una base de datos, ya que la información de pilotos y circuitos se obtendrá directamente de Jolpica F1.

Se contempla utilizar LocalStorage para almacenar favoritos y preferencias del usuario.

La implementación de las operaciones POST, PUT, PATCH y DELETE se definirá durante el desarrollo del backend.

## 9. API externa

Se utilizará Jolpica F1 API como fuente principal de información.

URL base: https://api.jolpi.ca/ergast/f1

Documentación: https://github.com/jolpica/jolpica-f1/tree/main/docs
