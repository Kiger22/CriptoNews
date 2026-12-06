//* Noticias de muestra para el desarrollo
const SAMPLE = [
  {
    id: 1,
    title: 'Bitcoin sube un 5% en 24 horas tras datos positivos de inflación',
    description:
      'El precio de Bitcoin superó los 68.000 USD luego de que se publicaran datos de inflación en EE.UU. por debajo de lo esperado, impulsando el apetito por activos de riesgo.',
    content:
      'Analistas señalan que la desaceleración de la inflación podría retrasar nuevas subidas de tasas por parte de la Reserva Federal, beneficiando a Bitcoin y al mercado crypto en general.',
    date: new Date().toISOString(),
    source: 'CryptoNews',
    url: 'https://example.com/noticias/bitcoin-sube-5',
    category: 'Bitcoin',
    tags: ['bitcoin', 'mercados', 'inflación', 'trading'],
    impact: 'alto'
  },
  {
    id: 2,
    title: 'Ethereum anuncia una nueva actualización enfocada en escalabilidad',
    description:
      'Los desarrolladores principales de Ethereum confirmaron una próxima actualización que reducirá las comisiones y mejorará el rendimiento de la red.',
    content:
      'La actualización incluye mejoras en los rollup y optimizaciones a nivel de consenso, lo que podría beneficiar a aplicaciones DeFi y NFT.',
    date: new Date().toISOString(),
    source: 'Ethereum Foundation',
    url: 'https://example.com/noticias/ethereum-actualizacion',
    category: 'Ethereum',
    tags: ['Ethereum', 'Devi', 'actualizaciones', 'blockchain'],
    impact: 'medio'
  },
  {
    id: 3,
    title: 'Solana experimenta congestión temporal tras alto volumen de transacciones',
    description:
      'La red Solana sufrió breves retrasos debido a un aumento repentino en la actividad de usuarios y bots.',
    content:
      'El equipo de Solana indicó que el problema fue mitigado rápidamente y que se están implementando mejoras para evitar situaciones similares.',
    date: new Date().toISOString(),
    source: 'Solana Status',
    url: 'https://example.com/noticias/solana-congestion',
    category: 'Altcoins',
    tags: ['solana', 'red', 'transacciones'],
    impact: 'bajo'
  },
  {
    id: 4,
    title: 'Reguladores europeos avanzan en nuevas normas para stablecoins',
    description:
      'La Unión Europea continúa definiendo el marco regulador para las stablecoins bajo la ley MiCA.',
    content:
      'Las nuevas reglas buscan proteger a los consumidores y garantizar la estabilidad financiera sin frenar la innovación en el sector crypto.',
    date: new Date().toISOString(),
    source: 'Reuters',
    url: 'https://example.com/noticias/regulacion-stablecoins-ue',
    category: 'Regulación',
    tags: ['regulación', 'stablecoins', 'ue', 'mica'],
    impact: 'alto'
  },
  {
    id: 5,
    title: 'Ethereum avanza un 3% tras aumento de actividad en contratos inteligentes',
    description:
      'ETH se acerca a los 3.600 USD impulsado por un incremento en el uso de aplicaciones DeFi y NFTs durante la última semana.',
    content:
      'Expertos destacan que el crecimiento sostenido de la red refuerza la narrativa de Ethereum como infraestructura clave del ecosistema blockchain.',
    date: new Date().toISOString(),
    source: 'CryptoTimes',
    url: 'https://example.com/noticias/ethereum-avanza-3',
    category: 'Ethereum',
    tags: ['Ethereum', 'Devi', 'smart contracts', 'blockchain'],
    impact: 'medio'
  },
  {
    id: 6,
    title: 'Solana se dispara un 8% tras rumores de nuevos acuerdos institucionales',
    description:
      'El token SOL lideró las ganancias del mercado luego de que circularan rumores sobre posibles integraciones con grandes plataformas fintech.',
    content:
      'Aunque no hay confirmación oficial, el mercado reaccionó con fuerza ante la posibilidad de una mayor adopción institucional.',
    date: new Date().toISOString(),
    source: 'BlockInsider',
    url: 'https://example.com/noticias/solana-sube-8',
    category: 'Altcoins',
    tags: ['solana', 'altcoins', 'institucional', 'mercados'],
    impact: 'alto'
  },
  {
    id: 7,
    title: 'La SEC vuelve a retrasar decisión sobre ETF de Bitcoin al contado',
    description:
      'El regulador estadounidense aplazó nuevamente su veredicto sobre varios ETF spot de Bitcoin, citando la necesidad de más análisis.',
    content:
      'El mercado reaccionó con ligera volatilidad, aunque los analistas consideran que el retraso no cambia la tendencia a medio plazo.',
    date: new Date().toISOString(),
    source: 'RegCrypto',
    url: 'https://example.com/noticias/sec-retrasa-etf-bitcoin',
    category: 'Regulación',
    tags: ['sec', 'etf', 'bitcoin', 'regulación'],
    impact: 'medio'
  },
  {
    id: 8,
    title: 'Dogecoin sube un 6% tras nuevo guiño de Elon Musk en redes sociales',
    description:
      'DOGE repuntó con fuerza después de que Elon Musk publicara un meme relacionado con la criptomoneda.',
    content:
      'A pesar de la falta de fundamentos sólidos, Dogecoin sigue mostrando una alta sensibilidad a la actividad en redes sociales.',
    date: new Date().toISOString(),
    source: 'MemeMarkets',
    url: 'https://example.com/noticias/dogecoin-sube-6',
    category: 'Memecoins',
    tags: ['dogecoin', 'elon musk', 'Memecoins', 'volatilidad'],
    impact: 'bajo'
  }
]

const IMAGES = {
  1: 'https://images.moneycontrol.com/static-mcnews/2026/08/20260818035649_Bitcoin-price-on-Aug-18.png',
  2: 'https://img.capital.com/imgs/articles/1920x1140x0/compressed_image_911.webp',
  3: 'https://img.bgstatic.com/multiLang/image/social/33e510840e426483447b5b635ef16c541737267741465.png',
  4: 'https://statics.forbesargentina.com/2024/12/67745b2af223d.jpeg',
  5: 'https://miro.medium.com/v2/resize%3Afit%3A1400/1%2ACiZdZoKBpDzhfyS7kf038A.png',
  6: 'https://www.bitcoininsider.org/sites/default/files/editorial/2026/09/solana-etfs-record-week.webp',
  7: 'https://www.coindesk.com/_next/image?q=75&url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fs3y3vcno%2Fproduction%2F1935a9d7017ae5fa586eef00efd7b6db62031de3-1440x1080.jpg%3Fauto%3Dformat&w=3840',
  8: 'https://media.assettype.com/analyticsinsight/2026-01-08/ldqfvb8i/Screenshot-2026-01-08-154002.jpg?auto=format%2Ccompress&enlarge=true&fit=max&h=675&w=1200'
}

// Agrega la propiedad "image" a cada noticia de muestra
const sampleNews = SAMPLE.map((article) => ({
  ...article,
  image: IMAGES[article.id] || null
}))

export { sampleNews }
