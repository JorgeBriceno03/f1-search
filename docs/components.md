# Componentes reutilizables

La aplicación se ha desarrollado utilizando componentes de React con TypeScript. Cada componente tiene una responsabilidad concreta, facilitando la reutilización y el mantenimiento del código.

## Componentes principales

| Componente | Responsabilidad |
|---|---|
| Navbar | Navegación principal y menú responsive. |
| Footer | Información general del proyecto. |
| Hero | Presentación de la página principal. |
| Card | Representación visual de pilotos y circuitos. |
| SearchBar | Búsqueda por nombre. |
| DriverProfile | Información personal del piloto. |
| StatCard | Representación de una estadística. |
| SeasonStats | Estadísticas de la temporada. |
| CareerStats | Estadísticas históricas. |
| FavoriteButton | Añadir o eliminar favoritos. |

## Props y TypeScript

Se utilizan interfaces para definir las propiedades que recibe cada componente.

Por ejemplo, Card recibe el identificador, nombre, imagen opcional, ruta y tipo de elemento.

Esto permite utilizar el mismo componente para representar tanto pilotos como circuitos.

## Composición

La página DriverDetailPage utiliza los componentes DriverProfile, SeasonStats y CareerStats.

A su vez, SeasonStats y CareerStats reutilizan StatCard para representar las estadísticas.

## Diseño responsive

Se utiliza Tailwind CSS para adaptar los componentes a diferentes tamaños de pantalla mediante breakpoints, Flexbox y CSS Grid.

Las tarjetas incorporan efectos hover, transiciones y ampliación de imágenes.