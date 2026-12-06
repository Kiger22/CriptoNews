//* Función que genera un identificador único para un artículo de noticias.

const getArticleIdentifier = (article) => {

  // El prefijo indica de dónde sale el identificador y evita confundir un id con una URL.
  if (article?.id !== undefined && article?.id !== null && String(article.id).trim()) {
    return `id:${String(article.id).trim()}`
  }

  // Algunas noticias no tienen id; su URL permite enlazarlas y compararlas igualmente.
  if (typeof article?.url === 'string' && article.url.trim()) {
    return `url:${article.url.trim()}`
  }

  return null
}

export { getArticleIdentifier }
