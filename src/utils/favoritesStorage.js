import { getArticleIdentifier } from './articleIdentifier'

// La versión permite cambiar el formato guardado en el futuro sin mezclar datos antiguos.
const STORAGE_KEY = 'criptonews:favorites:v1'

//* Funciones para guardar y recuperar los favoritos del almacenamiento local del navegador.

// Recuperamos los favoritos del almacenamiento local del navegador.
const getFavorites = () => {
  const stored = window.localStorage.getItem(STORAGE_KEY)

  // Si no hay favoritos guardados, devolvemos un array vacío.
  if (!stored) return []

  // JSON.parse puede fallar si el usuario o el navegador dejaron datos incompletos.
  let favorites
  try {
    favorites = JSON.parse(stored)
  } catch {
    throw new Error('Los favoritos guardados no se pueden leer. Borra los datos dañados del almacenamiento local.')
  }

  // Validamos los datos antes de usarlos para evitar que un favorito roto rompa la pantalla.
  if (!Array.isArray(favorites) || favorites.some((article) => !getArticleIdentifier(article))) {
    throw new Error('Los favoritos guardados tienen un formato no válido.')
  }

  return favorites
}

// Guardamos los favoritos en el almacenamiento local del navegador.
const saveFavorites = (favorites) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
}

// Función para alternar el estado de favorito de un artículo.
const toggleFavorite = (article) => {
  const identifier = getArticleIdentifier(article)

  // Si el artículo no tiene un identificador estable, no podemos guardarlo como favorito.
  if (!identifier) {
    throw new Error('No se puede guardar este artículo porque no tiene un identificador estable.')
  }

  // Recuperamos los favoritos actuales del almacenamiento local.
  const favorites = getFavorites()

  // El mismo botón sirve para guardar y para quitar, según si el artículo ya existe.
  const exists = favorites.some((favorite) => getArticleIdentifier(favorite) === identifier)
  const updatedFavorites = exists
    ? favorites.filter((favorite) => getArticleIdentifier(favorite) !== identifier)
    : [...favorites, article]

  // Guardamos los favoritos actualizados en el almacenamiento local.
  saveFavorites(updatedFavorites)
  return updatedFavorites
}

// Función para quitar un artículo de los favoritos.
const removeFavorite = (article) => {
  const identifier = getArticleIdentifier(article)

  // Si el artículo no tiene un identificador estable, no podemos quitarlo de los favoritos.
  if (!identifier) {
    throw new Error('No se puede quitar este artículo porque no tiene un identificador estable.')
  }

  // Recuperamos los favoritos actuales del almacenamiento local.
  const favorites = getFavorites()

  // Filtramos los favoritos para quitar el artículo especificado.
  const updatedFavorites = favorites.filter((favorite) => getArticleIdentifier(favorite) !== identifier)

  // Guardamos los favoritos actualizados en el almacenamiento local.
  saveFavorites(updatedFavorites)
  return updatedFavorites
}

// Función para comprobar si un artículo está en los favoritos.
const isFavorite = (article) => {
  const identifier = getArticleIdentifier(article)

  // Si el artículo no tiene un identificador estable, no podemos considerarlo como favorito.
  if (!identifier) {
    return false
  }

  // Recuperamos los favoritos actuales del almacenamiento local y comprobamos si el artículo está entre ellos.
  return getFavorites().some((favorite) => getArticleIdentifier(favorite) === identifier)
}

export { getFavorites, isFavorite, removeFavorite, toggleFavorite }
