import { create } from 'zustand'

interface WebScrapStore {
  data: {
    screenshot: string
    metadata: { key: string; value: string }[]
    markdown: string
  }
  setData: (data: {
    screenshot: string
    metadata: { key: string; value: string }[]
    markdown: string
  }) => void
}

export const useWebScrapStore = create<WebScrapStore>((set) => ({
  data: {
    screenshot: '',
    metadata: [],
    markdown: '',
  },
  setData: (data) =>
    set({
      data: {
        ...data,
        metadata: data.metadata.map((item) => ({
          key: item.key,
          value: item.value,
        })),
      },
    }),
}))
