# Biblioteca Musical — React + Hooks + TheAudioDB

Actividad del curso de Front-End para refactorizar la **Biblioteca Musical** y conectarla a la API pública **[TheAudioDB](https://www.theaudiodb.com/)** usando **React Hooks**, un **custom hook** (`useFetch`) y **React Router**.

La aplicación permite:

- Buscar álbumes reales de un artista.
- Mostrar los resultados en la pantalla principal.
- Navegar al detalle de cada álbum mediante rutas dinámicas.
- Manejar estados de carga, error y reintento.
- Usar peticiones HTTP reales desde una API externa.

---

## 🚀 Tecnologías usadas

- **React 18**
- **React Router DOM**
- **Vite**
- **React Hooks**
  - `useState`
  - `useEffect`
  - `useCallback`
- **Custom Hook:** `useFetch`
- **API pública:** TheAudioDB

---

## 📂 Estructura principal del proyecto

```bash
src/
  App.jsx
  index.jsx
  hooks/
    useFetch.js
  components/
    Header/
    Library/
    SearchBar/
      index.jsx
      styles.css
    SearchResults/
      index.jsx
      styles.css
    SongDetail/
      index.jsx
  data/
🔗 Rutas de la aplicación
La navegación utiliza React Router con dos rutas principales:

/
Página principal que incluye:

SearchBar (formulario controlado)

SearchResults (lista de álbumes que provienen de la API)

Mensajes de:

Carga ("Cargando…")

Error y botón "Reintentar"

"Sin resultados"

Library (lista de favoritos, parte de la estructura del proyecto)

/song/:id
Página de detalles del álbum:

Se lee el parámetro :id usando useParams()

Se consulta la API:
https://theaudiodb.com/api/v1/json/2/album.php?m={idAlbum}

Se muestra:

Título del álbum

Artista

Año

Género

Portada

Descripción en español o inglés

Además incluye un enlace para regresar:



← Volver a la búsqueda
🌐 Endpoints de TheAudioDB usados
🔍 Buscar álbumes de un artista


GET https://theaudiodb.com/api/v1/json/2/searchalbum.php?s={artist}
Ejemplo:



https://theaudiodb.com/api/v1/json/2/searchalbum.php?s=coldplay
📀 Detalles de un álbum por ID


GET https://theaudiodb.com/api/v1/json/2/album.php?m={idAlbum}
Ejemplo:



https://theaudiodb.com/api/v1/json/2/album.php?m=2115888
💡 Nota técnica importante
La API TheAudioDB a veces bloquea peticiones desde localhost por CORS.
Para evitar estos errores, todas las peticiones del hook useFetch pasan por un proxy seguro:


https://api.allorigins.win/raw?url=
Esto permite que:

Tu app funcione correctamente en desarrollo.

Sigas usando TheAudioDB como fuente real de datos.

No veas errores como: Failed to fetch, CORS error, etc.

🧠 Hook personalizado: useFetch
El hook useFetch(url):

Realiza peticiones HTTP a la URL indicada.

Controla automáticamente:

loading

error

data

Permite reintentar la petición con refetch().

Se usa en:

/ para buscar álbumes

/song/:id para cargar los detalles del álbum

🧭 Flujo de la aplicación
El usuario escribe un artista en SearchBar.

App.jsx construye la URL de búsqueda.

useFetch hace la petición a la API.

Mientras carga, se muestra:

“Cargando…”

Si hay error:

Se muestra un mensaje

Se ofrece un botón “Reintentar”

Si obtiene datos:

SearchResults muestra:

Portada del álbum

Nombre del álbum

Nombre del artista

Botón Ver detalles

Al hacer clic en un álbum:

Se navega a /song/:id

Se carga toda la información del álbum desde la API

Se muestran portada, año, género y descripción

🛠️ Cómo ejecutar el proyecto

# Instalar dependencias
npm install

# Ejecutar el servidor de desarrollo
npm run dev
Luego abrir:


http://localhost:5173/
✅ Requisitos de la actividad (todos cumplidos)
 Rutas configuradas con React Router

 Ruta principal /

 Ruta dinámica /song/:id

 Formulario controlado en SearchBar

 Peticiones HTTP con useFetch

 Manejo de estados:

Loading

Error

Refetch

 Resultados reales desde TheAudioDB

 Reemplazo total de datos ficticios

 Enlaces <Link> hacia detalles

 Página de detalles leyendo useParams

 Renderizado condicional correcto

👨‍💻 Desarrollado por
Efraín Aguilar — EfraCode
Frontend Developer & Digital Designer
🎧✨ React • JavaScript • HTML • CSS • APIs • UI/UX

```
