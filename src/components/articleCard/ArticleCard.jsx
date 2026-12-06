import React from 'react'
import { createSearchParams, Link } from 'react-router-dom'
import Button from '../button/button'
import { getArticleIdentifier } from '../../utils/articleIdentifier'
import { getArticleDatePresentation } from '../../utils/articleDate'
import './ArticleCard.css'

//* Componente para mostrar una tarjeta de artículo

const ArticleCard = ({ article, onRemove }) => {

  // Estos nombres alternativos ayudan a mostrar datos que vienen de APIs diferentes.
  const title = article.title || article.headline || 'Sin título'
  const datePresentation = getArticleDatePresentation(article)
  const snippet = article.description || article.summary || ''
  const articleId = getArticleIdentifier(article)
  // El parámetro de búsqueda conserva identificadores que incluyen caracteres especiales.
  const articlePath = articleId
    ? `/article?${createSearchParams({ id: articleId }).toString()}`
    : null

  return (
    <article className="card">
      <h3>{title}</h3>
      {/* El atributo dateTime es necesario para que el navegador lo interprete como una fecha. */}
      <time className="meta" dateTime={datePresentation.dateTime}>{datePresentation.label}</time>
      <p className="snippet">{snippet}</p>
      <div className="card-actions">
        {articlePath ? (
          // El parámetro de búsqueda conserva identificadores que incluyen caracteres especiales.
          <Link to={articlePath}>
            Leer
          </Link>
        ) : (
          <span className="disabled-link" aria-disabled="true">Detalle no disponible</span>
        )}

        {/* La tarjeta solo muestra "Quitar" cuando la página le pasa esa acción. */}
        {onRemove && (
          <Button
            onClick={onRemove}
            className="btn--outline"
            aria-label={`Quitar ${title} de favoritos`}>
            Quitar
          </Button>
        )}
      </div>
    </article>
  )
}

export default ArticleCard;
