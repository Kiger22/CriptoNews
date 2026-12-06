//* Función para obtener la imagen de un artículo.

const getArticleImage = (article) => {

  // Buscamos la primera propiedad que contenga una cadena de texto válida (no vacía ni nula).
  const value = [article?.image, article?.thumbnail]
    .find((candidate) => typeof candidate === 'string' && candidate.trim())

  return value ? value.trim() : null
}

export { getArticleImage }
