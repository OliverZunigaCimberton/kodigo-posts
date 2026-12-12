# Kodigo Posts · API JSONPlaceholder con React

Aplicación web hecha con **React** que consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com). Permite explorar usuarios, ver sus publicaciones y crear, editar o eliminar publicaciones.

Proyecto final del Bootcamp **Desarrollador Web Front-End 2** de Kodigo.

- **Demo en producción:** https://kodigo-posts-wdfrt2.netlify.app
- **Repositorio:** https://github.com/OliverZunigaCimberton/kodigo-posts

## Vistas

| Ruta | Vista | Qué hace |
|---|---|---|
| `/` | Inicio | Presentación, resumen de datos y accesos a Usuarios y Publicaciones |
| `/usuarios` | Usuarios | `GET /users`: nombre, correo y empresa; botón para ver las publicaciones de cada uno |
| `/publicaciones` | Publicaciones | `GET /posts` con crear (`POST`), editar (`PUT`) y eliminar (`DELETE`) |
| `/usuarios/:id` | Detalle por usuario | Perfil del usuario y sus publicaciones filtradas, con mensaje si no tiene ninguna |
| `*` | 404 | Página no encontrada |

## Funcionalidades

- CRUD completo de publicaciones con formularios en modal.
- Validaciones con **react-hook-form**: autor obligatorio, título (5–100 caracteres) y contenido (10–500); no se aceptan campos vacíos ni con solo espacios.
- Mensajes claros al crear, editar y eliminar (notificaciones), y cuando no hay datos, no hay resultados o la API falla (con botón para reintentar).
- Confirmación antes de eliminar.
- Búsqueda por texto, filtro por autor y paginación en Publicaciones; búsqueda en Usuarios.
- Estado compartido con Context API: lo que se crea o edita se ve igual en todas las vistas.
- Diseño responsive y accesible (navegación con teclado, `<dialog>` nativo, etiquetas en los formularios).

> **Textos en español:** JSONPlaceholder devuelve los títulos y contenidos de las publicaciones en latín de relleno (*lorem ipsum*). Para que la demo se lea con sentido, la app muestra cada publicación de la API con un texto en español según su `id` (archivo `src/data/postContent.js`); cada usuario tiene un tema: programación, cocina, viajes, productividad, salud, finanzas, fotografía, lectura, jardinería y música. El `id` y el autor de cada publicación siguen viniendo de `GET /posts`, y lo que se crea o edita se envía tal cual a la API.

> **Nota:** JSONPlaceholder es una API de prueba: responde como si guardara los cambios, pero no los guarda. Al recargar la página los datos vuelven a su estado original. Además, siempre devuelve el id 101 al crear; la app asigna ids propios para no repetirlos.

## Tecnologías

- React 19 + Vite
- React Router (`react-router-dom`)
- Axios
- React Hook Form
- Hooks: `useState`, `useEffect`, `useContext`, `useMemo`, `useCallback`, `useRef` y hooks propios (`useUsers`, `usePosts`, `useToast`)
- CSS propio, sin librerías de estilos

## Estructura

```
src/
├── api/          # Llamadas a JSONPlaceholder con axios
├── components/   # Componentes reutilizables (tarjetas, formulario, modal, paginación...)
├── data/       # Textos en español para las publicaciones de la API
├── context/      # Contextos y providers de usuarios, publicaciones y notificaciones
├── hooks/        # Hooks para consumir cada contexto
├── pages/        # Vistas: Inicio, Usuarios, Publicaciones, Detalle y 404
└── utils/        # Funciones de apoyo
```

## Cómo ejecutarlo

```bash
pnpm install
pnpm dev       # servidor de desarrollo
pnpm build     # build de producción en dist/
pnpm lint      # revisión del código con oxlint
```

## Despliegue

El archivo `public/_redirects` hace que Netlify sirva `index.html` en cualquier ruta, así React Router funciona al recargar o al abrir un enlace directo (por ejemplo `/usuarios/3`).
