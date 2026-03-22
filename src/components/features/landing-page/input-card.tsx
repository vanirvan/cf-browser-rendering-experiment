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
import { LinkIcon } from 'lucide-react'
import { useState } from 'react'

export function InputCard() {
  const [isScreenshot, setIsScreenshot] = useState(false)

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
          <InputGroupInput />
        </InputGroup>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Label htmlFor="scrapping-mode">Snapshot</Label>
          <Switch
            id="scrapping-mode"
            checked={isScreenshot}
            onCheckedChange={setIsScreenshot}
          />
          <Label htmlFor="scrapping-mode">Screenshot</Label>
        </div>
        <Button>Scrap</Button>
      </CardFooter>
    </Card>
  )
}
