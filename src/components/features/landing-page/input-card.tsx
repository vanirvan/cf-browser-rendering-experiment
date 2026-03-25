import { Button } from '#/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '#/components/ui/input-group'
import { Label } from '#/components/ui/label'
import { Switch } from '#/components/ui/switch'
import { webScrap } from '#/services/server-functions/features/web-scrap'
import { useWebScrapStore } from '#/services/stores/web-scrap-store'
import { LinkIcon, Loader2Icon } from 'lucide-react'
import { useState } from 'react'

export function InputCard() {
  const [isLoading, setIsloading] = useState(false)
  const [isScreenshot, setIsScreenshot] = useState(false)
  const [isGenerateMarkdown, setIsGenerateMarkdown] = useState(false)

  const [url, setUrl] = useState('')
  const { setData: setWebScrapData } = useWebScrapStore()

  const onScrap = async () => {
    if (!url) return
    setIsloading(true)
    const { data } = await webScrap({
      data: {
        url,
        mode: isScreenshot ? 'screenshot' : 'snapshot',
        generateMarkdown: isGenerateMarkdown,
      },
    })

    setWebScrapData({
      screenshot: data?.screenshot || '',
      metadata: data?.metadata || [],
      markdown: data?.markdown || '',
    })
    setIsloading(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Snapshot Screenshot</CardTitle>
        <CardDescription>
          Simple tool that allows you to take screenshots of web pages.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <InputGroup>
          <InputGroupAddon>
            <LinkIcon />
          </InputGroupAddon>
          <InputGroupInput onChange={(e) => setUrl(e.target.value)} />
        </InputGroup>
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-2">
        <div className="grid grid-cols-3 gap-2 w-max">
          <Label htmlFor="scrapping-mode">Snapshot</Label>
          <Switch
            id="scrapping-mode"
            checked={isScreenshot}
            onCheckedChange={setIsScreenshot}
          />
          <Label htmlFor="scrapping-mode">Screenshot</Label>
          <Label htmlFor="generate-markdown">Generate Markdown</Label>
          <Switch
            id="generate-markdown"
            checked={isGenerateMarkdown}
            onCheckedChange={setIsGenerateMarkdown}
          />
          <Label htmlFor="generate-markdown">Don't Generate Markdown</Label>
        </div>
        <Button onClick={onScrap} className={'flex-1'} disabled={isLoading}>
          {isLoading && <Loader2Icon className="animate-spin" />} Scrap
        </Button>
      </CardFooter>
    </Card>
  )
}
