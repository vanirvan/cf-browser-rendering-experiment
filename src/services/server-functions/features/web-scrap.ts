import { scrape } from '#/lib/cloudflare'
import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

const webScrapSchema = z.object({
  url: z.url(),
  mode: z.enum(['snapshot', 'screenshot']),
  generateMarkdown: z.boolean(),
})

export const webScrap = createServerFn({ method: 'POST' })
  .inputValidator(webScrapSchema)
  .handler(async ({ data }) => {
    const { url, mode, generateMarkdown } = data

    try {
      let markdownResult: string = ''
      let screenshotResult: string = '' // base64 image without the `data:image/png;base64,` use this prefix to display the image
      let medatadataResult: { key: string; value: string }[] = []

      // if (generateMarkdown) {
      //   markdownResult = await markdown({
      //     url,
      //   })
      // }

      // const snapshotResult = await snapshot({
      //   url,
      // })

      // screenshotResult = snapshotResult.screenshot

      // if (mode === 'snapshot') {
      //   medatadataResult = getMetadataFromHTML(snapshotResult.content)
      // }

      // const ss = await screenshot({
      //   url,
      //   screenshotOptions: {
      //     type: 'webp',
      //     quality: 60,
      //   },
      // })

      const scrapeResult = await scrape({
        url,
        elements: [
          { selector: 'title' },
          { selector: "meta[name='description']" },
          { selector: "meta[property='og:title']" },
          { selector: "meta[property='og:description']" },
          { selector: "meta[name='twitter:title']" },
          { selector: "meta[name='twitter:description']" },
          { selector: "meta[property='og:image']" },
          { selector: "meta[name='twitter:image']" },
        ],
      })

      console.log(scrapeResult.map((sr) => sr.results))

      return {
        status: 'success',
        data: {
          screenshot: screenshotResult,
          metadata: medatadataResult,
          markdown: markdownResult,
        },
      }
    } catch (e) {
      console.error(e)

      return {
        status: 'error',
      }
    }
  })

function getMetadataFromHTML(html: string) {
  const metaRegex = /<meta[^>]+>/g
  let match
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i)
  const title = titleMatch ? titleMatch[1] : ''

  const tags: Record<string, string> = {
    description: '',
    'og:title': '',
    'og:description': '',
    'twitter:title': '',
    'twitter:description': '',
    'og:image': '',
    'twitter:image': '',
  }

  while ((match = metaRegex.exec(html)) !== null) {
    const tag = match[0]
    const nameMatch = tag.match(/(?:name|property)=["']([^"']+)["']/i)
    const contentMatch = tag.match(/content=["']([^"']+)["']/i)

    if (nameMatch && contentMatch) {
      const name = nameMatch[1]
      if (name in tags && !tags[name]) {
        tags[name] = contentMatch[1]
      }
    }
  }

  return [
    { key: 'title', value: title },
    { key: 'description', value: tags['description'] },
    { key: 'og:title', value: tags['og:title'] },
    { key: 'og:description', value: tags['og:description'] },
    { key: 'twitter:title', value: tags['twitter:title'] },
    { key: 'twitter:description', value: tags['twitter:description'] },
    { key: 'og:image', value: tags['og:image'] },
    { key: 'twitter:image', value: tags['twitter:image'] },
  ]
}
