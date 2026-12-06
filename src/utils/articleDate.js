//* Función para obtener la presentación de la fecha de un artículo.

const getArticleDatePresentation = (article) => {
  const value = article?.date || article?.createdAt
  // Si no hay valor de fecha
  if (typeof value !== 'string' || !value.trim()) {
    return { label: 'Fecha no disponible', dateTime: undefined }
  }

  const date = new Date(value)
  // Si la fecha no es válida
  if (Number.isNaN(date.getTime())) {
    return { label: 'Fecha no disponible', dateTime: undefined }
  }

  // Formateamos la fecha y la hora según la configuración regional española.
  const dateLabel = new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date)
  const timeLabel = new Intl.DateTimeFormat('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).format(date)

  return {
    label: `${dateLabel} a las ${timeLabel}`,
    dateTime: date.toISOString()
  }
}

export { getArticleDatePresentation }
