export interface WikipediaSummary {
  pageid: number
  title: string
  extract?: string
  content_urls?: {
    desktop?: {
      page?: string
    }
  }
  thumbnail?: {
    source?: string
  }
}

export async function buscarResumoWikipedia(
  titulo: string,
  signal?: AbortSignal,
): Promise<WikipediaSummary> {
  const url = `https://pt.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(titulo)}`
  const resposta = await fetch(url, { signal })

  if (!resposta.ok) {
    throw new Error(`Wikipedia respondeu com HTTP ${resposta.status}.`)
  }

  return (await resposta.json()) as WikipediaSummary
}
