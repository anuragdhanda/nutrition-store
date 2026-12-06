import { useEffect } from 'react'
import { SITE } from '@/data/site'

/** Keep the browser title and meta description in sync with each page. */
export function useDocumentTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = `${title} | ${SITE.name}`

    if (description) {
      const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
      if (meta) meta.content = description
    }
  }, [title, description])
}
