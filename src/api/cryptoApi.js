import { sampleNews } from '../data/sampleNews'

const NEWS_SOURCE = (import.meta.env.VITE_NEWS_SOURCE || 'sample').toLowerCase()

//* Función para obtener noticias de criptomonedas

const fetchNews = async (page = 1, pageSize = 20) => {

  // Si la fuente de noticias es "sample", 
  // devolvemos las noticias de muestra
  if (NEWS_SOURCE === 'sample') {
    const start = (Number(page) - 1) * Number(pageSize)
    const samplePage = sampleNews.slice(start, start + Number(pageSize))
    return new Promise((resolve) => setTimeout(() => resolve(samplePage), 500))
  }

  // Si la fuente de noticias es "api", 
  // realizamos la solicitud a la API
  if (NEWS_SOURCE !== 'api') {
    // Si la fuente de noticias no es válida, lanza un error
    throw new Error(`Fuente de noticias no válida: "${NEWS_SOURCE}". Usa "sample" o "api".`)
  }

  const KEY = import.meta.env.VITE_RAPIDAPI_KEY
  const HOST = import.meta.env.VITE_RAPIDAPI_HOST

  // Verificamos que las variables de entorno estén configuradas
  if (!KEY || !HOST) {
    throw new Error('Configura VITE_RAPIDAPI_KEY y VITE_RAPIDAPI_HOST para usar la API.')
  }

  //
  const baseUrl = import.meta.env.VITE_RAPIDAPI_URL
    || import.meta.env.VITE_RAPIDAPI_DAILY_NEWS_URL
    || 'https://cryptocurrency-news2.p.rapidapi.com/v1/cryptodaily'
  const separator = baseUrl.includes('?') ? '&' : '?'
  const url = `${baseUrl}${separator}base_currency=USD&page=${page}&page_size=${pageSize}`

  // Realizamos la solicitud a la API
  const res = await fetch(url, {
    headers: {
      'x-rapidapi-key': KEY,
      'x-rapidapi-host': HOST
    }
  })

  // Verificamos si la respuesta es correcta
  if (!res.ok) {
    let bodyText = ''
    try {
      bodyText = await res.text()
    }
    catch {
      bodyText = 'no disponible'
    }

    if (res.status === 403) {
      throw new Error(`403 Forbidden: ${res.statusText} - Respuesta: ${bodyText}`)
    }

    throw new Error(`Error en la API: ${res.status} ${res.statusText} - ${bodyText}`)
  }

  // Parseamos la respuesta JSON
  const data = await res.json()

  // Verificamos si la respuesta contiene un array de noticias
  let list
  if (Array.isArray(data)) list = data
  else if (data && Array.isArray(data.data)) list = data.data
  else if (data && Array.isArray(data.articles)) list = data.articles
  else {
    throw new Error('La API respondió, pero el formato de noticias no es válido.')
  }

  // Calculamos el índice de inicio para la paginación
  const start = (Number(page) - 1) * Number(pageSize)
  return list.slice(start, start + Number(pageSize))
}

export { fetchNews, NEWS_SOURCE }
