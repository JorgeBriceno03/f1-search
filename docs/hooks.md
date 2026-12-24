# Hooks de React

Durante el desarrollo del frontend se han utilizado diferentes hooks para gestionar el estado y el comportamiento de los componentes.

## useState

Permite almacenar información que puede cambiar durante la ejecución de un componente.

Se utiliza para gestionar:

- El menú de navegación móvil.
- El texto de búsqueda.
- El estado de favoritos.

## useEffect

Permite ejecutar efectos secundarios.

En F1 Search se utiliza para guardar los favoritos en LocalStorage cada vez que cambia su estado.

## useMemo

Permite reutilizar el resultado de un cálculo mientras sus dependencias no cambien.

Se utiliza en las páginas de pilotos y circuitos para calcular los resultados de búsqueda.

Aunque el volumen actual de datos es reducido, se ha utilizado para practicar su funcionamiento.

## useCallback

Permite mantener la referencia de una función entre renderizados.

Se utiliza en FavoritesProvider para la función toggleFavorite.

## useContext

Permite acceder a la información compartida mediante Context API.

Se utiliza para consultar y modificar los favoritos desde diferentes componentes.

## useParams

Es un hook de React Router que permite obtener parámetros dinámicos de la URL.

Se utiliza para identificar el piloto o circuito seleccionado.

## Hook personalizado: useFavorites

Se ha creado un hook personalizado que facilita el acceso a FavoritesContext.

Este hook devuelve:

- favorites: elementos guardados.
- toggleFavorite: función para añadir o eliminar favoritos.
- isFavorite: función para comprobar si un elemento está guardado.

De esta manera se centraliza el acceso al contexto y se evita repetir código.