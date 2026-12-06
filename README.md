# CryptoNews

Aplicación web para consultar noticias sobre criptomonedas. Permite mostrar datos de muestra o solicitar noticias a una API de RapidAPI, abrir el detalle de una noticia y guardar artículos favoritos en el navegador.

## Requisitos

- Node.js y npm.
- Para probar el modo API: una cuenta de RapidAPI con acceso al endpoint configurado.

## Instalación y ejecución

Desde la carpeta que contiene `package.json`:

```bash
npm install
npm run dev
```

Abre en el navegador la dirección local que muestra Vite en la terminal. El archivo HTML fuente es `index.html`, en la raíz del proyecto.

## Modos de datos

La fuente se selecciona con `VITE_NEWS_SOURCE`. Si no se configura, la aplicación utiliza `sample`.

### Modo de muestra

Es el modo predeterminado y no necesita credenciales. Las noticias están definidas en `src/data/sampleNews.js`. Son datos ilustrativos; las imágenes apuntan a sitios externos y necesitan conexión a Internet.

Para seleccionarlo explícitamente, crea o edita `.env.local` en la raíz:

```env
VITE_NEWS_SOURCE=sample
```

### Modo API

Configura `.env.local` con las credenciales de RapidAPI:

```env
VITE_NEWS_SOURCE=api
VITE_RAPIDAPI_KEY=tu_clave
VITE_RAPIDAPI_HOST=host_de_tu_api
```

La URL es opcional. Se puede definir así:

```env
VITE_RAPIDAPI_URL=https://tu-endpoint
```

También se admite `VITE_RAPIDAPI_DAILY_NEWS_URL`. Si no se proporciona una URL, se utiliza el endpoint predeterminado configurado en `src/api/cryptoApi.js`. La petición añade `base_currency`, `page` y `page_size`.

Reinicia el servidor de desarrollo después de cambiar `.env.local`. Las variables `VITE_*` se incluyen en el código que recibe el navegador; una clave configurada aquí no es secreta. No publiques credenciales reales. Para producción, las llamadas que requieren una clave deben pasar por un servidor.

El subtítulo de Inicio indica la fuente configurada. Si la API falla o faltan credenciales, la página muestra un error; no cambia silenciosamente al modo de muestra.

## Qué puede probar el profesor

1. Ejecutar la aplicación sin configurar RapidAPI y comprobar el indicador del modo de muestra.
2. Usar **Ver más** para cargar la siguiente página de noticias.
3. Abrir una tarjeta con **Leer** y recargar la página de detalle.
4. Guardar un artículo, abrir **Favoritos** y recargar: el artículo debe seguir guardado en ese navegador.
5. Reducir el ancho del navegador para revisar la distribución responsive.
6. Configurar RapidAPI en `.env.local` y reiniciar Vite para probar la fuente externa.

## Navegación

| Dirección | Pantalla |
| --- | --- |
| `/` | Inicio y listado de noticias. |
| `/article?id=...` | Detalle de una noticia. Es el formato que crean los enlaces de las tarjetas. |
| `/article/:id` | Ruta compatible con identificadores incluidos en el camino. |
| `/favorites` | Artículos guardados en el navegador. |

El detalle acepta el identificador desde la query string o desde el parámetro de ruta. Si se abre sin el estado de navegación de la tarjeta, intenta localizar la noticia en la fuente configurada.

## Funcionalidades y conceptos del proyecto

- **React Router:** declara las rutas y permite navegar con enlaces.
- **Estado de React:** Inicio gestiona artículos, carga, errores y paginación; el detalle gestiona la noticia, la imagen y el estado de favorito.
- **Efectos:** `useEffect` carga noticias y favoritos cuando se montan las páginas, y sincroniza el estado del favorito en el detalle.
- **Petición HTTP:** `src/api/cryptoApi.js` realiza la petición a RapidAPI cuando la fuente es `api`; en modo `sample` devuelve datos locales.
- **Favoritos:** se guardan en `localStorage` bajo la clave `criptonews:favorites:v1`. No se sincronizan entre navegadores ni dispositivos.
- **Presentación:** las fechas se muestran en español y en la zona horaria local. Se usan los campos `date` o `createdAt` para la fecha, y `image` o `thumbnail` para la imagen.

## Estructura principal

```text
.
├── index.html
├── public/                 # Logos y recursos estáticos
├── src/
│   ├── api/                # Selección de fuente y petición HTTP
│   ├── components/         # Cabecera, pie, tarjetas y botones
│   ├── data/                # Noticias de muestra
│   ├── pages/              # Inicio, detalle y Favoritos
│   ├── styles/             # Variables y estilos globales
│   ├── utils/              # Identificador, fecha, imagen y almacenamiento
│   ├── App.jsx             # Rutas principales
│   └── main.jsx            # Montaje de React y React Router
├── vite.config.js
└── package.json
```

`dist/` se genera con el build y no contiene archivos fuente. Los logos originales están en `public/`.

## Comandos

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Compilación de producción en dist/
npm run preview  # Previsualización de la compilación
```

El proyecto no tiene actualmente un comando de pruebas automatizadas.

## Aspectos conocidos

- En modo API, el detalle busca el artículo entre los resultados de la primera petición. No hay un endpoint de búsqueda individual, por lo que un artículo que solo aparezca en otra página puede no abrirse directamente.
- La paginación depende del formato que devuelva el endpoint: la aplicación envía parámetros de página y también corta la lista recibida. Si el endpoint ya entrega una página recortada, conviene adaptar ese corte al contrato concreto de la API.
- La clave `VITE_RAPIDAPI_KEY` queda visible en el navegador; no se debe tratar como secreto en una aplicación publicada.
