import React, { useEffect, useState } from 'react'
import ArticleCard from '../../components/articleCard/ArticleCard'
import { getArticleIdentifier } from '../../utils/articleIdentifier'
import { getFavorites, removeFavorite } from '../../utils/favoritesStorage'
import './Favorites.css'

//* Componente de la página de favoritos

const Favorites = () => {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Cargamos los favoritos desde el almacenamiento local al montar el componente.
  useEffect(() => {
    try {
      setFavorites(getFavorites())
    } catch (err) {
      setError(err.message || 'No se pudieron cargar los favoritos.')
    } finally {
      setLoading(false)
    }
  }, [])

  // Función para quitar un artículo de favoritos.
  const handleRemove = (article) => {
    try {
      // Actualizamos la pantalla con el resultado que devuelve localStorage.
      setFavorites(removeFavorite(article))
      setError(null)
    } catch (err) {
      setError(err.message || 'No se pudo quitar el favorito.')
    }
  }

  return (
    <section className="favorites-page">
      <div className="page-header">
        <h2>Mis favoritos</h2>
        <p className="note-header">Noticias guardadas</p>
      </div>

      {loading && <p className="favorites-status" role="status">Cargando favoritos...</p>}
      {error && <p className="error" role="alert">{error}</p>}

      {/* Mensaje cuando no hay favoritos */}
      {!loading && !error && favorites.length === 0 && (
        <p className="favorites-status">Todavía no has guardado noticias.</p>
      )}

      {/* Lista de artículos favoritos */}
      {!error && favorites.length > 0 && (
        <div className="grid">
          {favorites.map((article, index) => (
            <ArticleCard
              key={getArticleIdentifier(article) ?? index}
              article={article}
              onRemove={() => handleRemove(article)}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Favorites
