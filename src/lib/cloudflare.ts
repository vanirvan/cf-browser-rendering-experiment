import Cloudflare from 'cloudflare'
import { env } from 'cloudflare:workers'

const client = new Cloudflare({
  apiToken: env.CLOUDFLARE_API_KEY,
})

export const browser = client.browserRendering

export const snapshot = (
  params: Omit<Parameters<typeof browser.snapshot.create>[0], 'account_id'>,
) =>
  browser.snapshot.create({
    account_id: env.CLOUDFLARE_ACCOUNT_ID,
    gotoOptions: {
      waitUntil: 'networkidle0',
    },
    ...params,
  })

export const screenshot = (
  params: Omit<Parameters<typeof browser.screenshot.create>[0], 'account_id'>,
) =>
  browser.screenshot.create({
    account_id: env.CLOUDFLARE_ACCOUNT_ID,
    gotoOptions: {
      waitUntil: 'networkidle0',
    },
    ...params,
  })

export const markdown = (
  params: Omit<Parameters<typeof browser.markdown.create>[0], 'account_id'>,
) =>
  browser.markdown.create({
    account_id: env.CLOUDFLARE_ACCOUNT_ID,
    ...params,
  })

export const scrape = (
  params: Omit<Parameters<typeof browser.scrape.create>[0], 'account_id'>,
) =>
  browser.scrape.create({
    account_id: env.CLOUDFLARE_ACCOUNT_ID,
    ...params,
  })
