import React, { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { fetchNews } from '../../api/cryptoApi'
import { getArticleIdentifier } from '../../utils/articleIdentifier'
import { getArticleImage } from '../../utils/articleImage'
import { getArticleDatePresentation } from '../../utils/articleDate'
import { isFavorite, toggleFavorite } from '../../utils/favoritesStorage'
import Button from '../../components/button/button'
import './Article.css'

//* Componente de detalle de artículo que se carga desde la fuente según el identificador en la búsqueda.

const Article = () => {

  // Obtenemos el identificador del artículo desde la búsqueda o desde la ruta.
  const { id: oldPathId } = useParams()
  const [searchParams] = useSearchParams()
  const id = searchParams.get('id') || oldPathId

  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [saved, setSaved] = useState(false)
  const [favoriteError, setFavoriteError] = useState(null)
  const [imageError, setImageError] = useState(false)

  // Cargamos el artículo según el identificador
  useEffect(() => {
    let active = true

    // Función para cargar el artículo según el identificador.
    const loadArticle = async () => {
      setArticle(null)
      setLoading(true)
      setError(null)
      setSaved(false)
      setFavoriteError(null)
      setImageError(false)

      // Validamos el identificador.
      if (!id || !/^(id|url):/.test(id)) {
        setError('El identificador del artículo no es válido.')
        setLoading(false)
        return
      }

      // Cargamos el artículo desde la fuente.
      try {

        // Buscamos el artículo en la fuente 
        const news = await fetchNews()
        const match = news.find((item) => getArticleIdentifier(item) === id)

        // El artículo no estaba en la fuente 
        if (!match) {
          throw new Error('No se encontró el artículo solicitado. Comprueba el enlace o vuelve al listado.')
        }

        // Encontramos el artículo, pero no tiene imagen.
        if (!getArticleImage(match)) {
          setImageError(true)
        }

        // Encontramos el artículo y tiene imagen.
        if (active) setArticle(match)
      } catch (err) {

        // Evita actualizar el estado si el usuario sale mientras la petición sigue pendiente.
        if (active) setError(err.message || 'No se pudo cargar el artículo.')
      } finally {
        if (active) setLoading(false)
      }
    }
    loadArticle()

    return () => {
      // Evita actualizar el estado si el usuario sale mientras la petición sigue pendiente.
      active = false
    }
  }, [id])

  // Sincronizamos el estado del botón de favorito con el almacenamiento.
  useEffect(() => {
    if (!article) return

    // El almacenamiento devuelve el estado del favorito
    try {
      setSaved(isFavorite(article))
      setFavoriteError(null)
    } catch (err) {
      setFavoriteError(err.message || 'No se pudo leer el estado del favorito.')
    }
  }, [article])

  // Función para alternar el estado de favorito del artículo.
  const handleToggleFavorite = () => {
    try {
      // El almacenamiento devuelve la lista actualizada
      const updatedFavorites = toggleFavorite(article)
      const identifier = getArticleIdentifier(article)
      // Actualizamos el estado del botón según la lista actualizada.
      setSaved(updatedFavorites.some((favorite) => getArticleIdentifier(favorite) === identifier))
      setFavoriteError(null)
    } catch (err) {
      setFavoriteError(err.message || 'No se pudo actualizar el favorito.')
    }
  }

  // Renderizamos el componente según el estado de carga, error o éxito.
  if (loading) return <p className="article-loading" role="status">Cargando artículo...</p>
  if (error) return (
    <div>
      <p className="error" role="alert">{error}</p>
      <Button to="/">Volver</Button>
    </div>
  )
  if (!article) return null

  const imageSource = getArticleImage(article)
  const datePresentation = getArticleDatePresentation(article)

  return (
    <article className="article-detail">
      <h2>{article.title}</h2>
      <time className="meta" dateTime={datePresentation.dateTime}>
        {datePresentation.label}
      </time>
      {imageSource && !imageError && (
        <img
          src={imageSource}
          alt={article.title ? `Imagen de la noticia: ${article.title}` : 'Imagen de la noticia'}
          className="hero"
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
        />
      )}
      {imageSource && imageError && (
        <p className="image-error" role="status">No se pudo cargar la imagen de esta noticia.</p>
      )}
      <p>{article.description || article.summary || article.content || 'Sin contenido detallado en la API.'}</p>

      <div className="actions">
        <Button onClick={handleToggleFavorite} aria-pressed={saved}>
          {saved ? 'Quitar de favoritos' : 'Guardar en favoritos'}
        </Button>
        <Button to="/" className="btn--outline">Volver</Button>
      </div>
      {favoriteError && <p className="error" role="alert">{favoriteError}</p>}
    </article>
  )
}

export default Article;
