import React from 'react';
import { useEffect, useState, useCallback } from 'react';
import './Home.css';
import ArticleCard from '../../components/articleCard/ArticleCard';
import { fetchNews, NEWS_SOURCE } from '../../api/cryptoApi';
import Button from '../../components/button/button'

//* Componente de la página de inicio

const Home = () => {

  // El texto ayuda a saber si estamos viendo datos de ejemplo o datos de la API.
  const sourceDescription = NEWS_SOURCE === 'sample'
    ? 'Modo de muestra: datos simulados, sin consulta a la API.'
    : NEWS_SOURCE === 'api'
      ? 'Fuente configurada: API pública (RapidAPI).'
      : `Fuente no válida: ${NEWS_SOURCE}.`

  const [articles, setArticles] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [page, setPage] = useState(1)
  const [pageSize] = useState(6)
  const [hasMore, setHasMore] = useState(true)

  // Cargamos una página de noticias desde la API o desde los datos de ejemplo.
  const loadPage = useCallback(async (pageToLoad = 1, append = false) => {
    setLoading(true)
    setError(null)

    try {
      const data = await fetchNews(pageToLoad, pageSize)

      // Si append es true, agregamos los nuevos artículos al final de la lista existente.
      if (append) {
        setArticles((prev) => [...prev, ...data])
      }
      // Si append es false, reemplazamos la lista de artículos con los nuevos datos. 
      else {
        setArticles(data)
      }

      // Actualizamos la fecha de la última actualización y el número de página actual.
      setLastUpdated(new Date().toLocaleString())
      setPage(pageToLoad)
      // Una página incompleta indica que ya no hay más resultados que pedir.
      setHasMore(Array.isArray(data) ? data.length >= pageSize : false)
    } catch (err) {
      setError(err.message || 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }, [pageSize])

  // Cargamos la primera página de noticias al montar el componente.
  useEffect(() => {
    let mounted = true
    if (mounted) loadPage(1, false)
    return () => { mounted = false }
  }, [loadPage])

  return (
    <section className="home-page">

      <div className="page-header">
        <h2>Últimas noticias</h2>
        <p className="note-header">{sourceDescription}</p>
      </div>

      {loading && <p className="home-loading" role="status">Cargando noticias...</p>}
      {error && <p className="error" role="alert">{error}</p>}

      <div className="grid">
        {articles.length === 0 && !loading && !error && <p className="home-empty">No hay noticias para mostrar.</p>}
        {articles.map((a, idx) => (
          <ArticleCard key={a.id ?? a.url ?? idx} article={a} />
        ))}
      </div>

      {lastUpdated && <p className="hint">Última actualización: {lastUpdated}</p>}

      <div className="center">
        <Button onClick={() => loadPage(1, false)} disabled={loading}>{loading ? 'Cargando...' : 'Actualizar'}</Button>
        {hasMore && (
          <Button onClick={() => loadPage(page + 1, true)} disabled={loading} style={{ marginLeft: 12 }}>
            {loading ? 'Cargando...' : 'Ver más'}
          </Button>
        )}
      </div>
    </section>
  )
};

export default Home;