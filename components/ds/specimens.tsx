"use client"
// Live specimens of the site's interactive components for /design-system: each one works, so you can try it.
import { useState } from "react"
import { ChevronDown, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const TEAM_SIZES = [
  { value: "1-10", label: "1 to 10 people" },
  { value: "11-50", label: "11 to 50 people" },
  { value: "51+", label: "More than 50" },
]

/** The request a demo form's fields, with their label above. */
export function FormFields() {
  return (
    <div className="grid max-w-md gap-5">
      <div className="grid gap-2">
        <Label htmlFor="ds-email">Work email</Label>
        <Input id="ds-email" type="email" placeholder="you@company.com" />
      </div>
      <div className="grid gap-2">
        <Label>Team size</Label>
        <Select items={TEAM_SIZES}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Choose one" />
          </SelectTrigger>
          <SelectContent>
            {TEAM_SIZES.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="ds-note">What would you like to see?</Label>
        <Textarea id="ds-note" rows={3} />
      </div>
    </div>
  )
}

export function InputStates() {
  return (
    <div className="grid max-w-md gap-3">
      <Input placeholder="Empty" />
      <Input defaultValue="Filled" />
      <Input defaultValue="Not an email" aria-invalid />
      <Input placeholder="Disabled" disabled />
    </div>
  )
}

export function Choices() {
  const [on, setOn] = useState(true)
  return (
    <div className="flex flex-col gap-4">
      <Label className="flex items-center gap-2.5">
        <Checkbox defaultChecked />
        Send me product news
      </Label>
      <Label className="flex items-center gap-2.5">
        <Checkbox />
        I agree to the terms
      </Label>
      <Label className="flex items-center gap-2.5">
        <Switch checked={on} onCheckedChange={setOn} />
        Yearly billing
      </Label>
    </div>
  )
}

export function TabsSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <Tabs defaultValue="mac">
        <TabsList>
          <TabsTrigger value="mac">macOS</TabsTrigger>
          <TabsTrigger value="windows">Windows</TabsTrigger>
          <TabsTrigger value="web">Web</TabsTrigger>
        </TabsList>
        <TabsContent value="mac" className="type-body text-muted-foreground">
          One app for Apple silicon and Intel.
        </TabsContent>
        <TabsContent value="windows" className="type-body text-muted-foreground">
          Windows 10 and later.
        </TabsContent>
        <TabsContent value="web" className="type-body text-muted-foreground">
          Open Whyspace in your browser.
        </TabsContent>
      </Tabs>
      <Tabs defaultValue="all">
        <TabsList variant="line">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="product">Product</TabsTrigger>
          <TabsTrigger value="design">Design</TabsTrigger>
          <TabsTrigger value="remote">Remote teams</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}

export function MenuSpecimen() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="lg" />}>
        Product
        <ChevronDown strokeWidth={1.5} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuItem>Your Bobbin</DropdownMenuItem>
        <DropdownMenuItem>Projects</DropdownMenuItem>
        <DropdownMenuItem>Decisions</DropdownMenuItem>
        <DropdownMenuItem>AI tools</DropdownMenuItem>
        <DropdownMenuItem>Download</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function TooltipSpecimen() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="What's a credit?" />}>
          <Info strokeWidth={1.5} />
        </TooltipTrigger>
        <TooltipContent>One credit is one cent of AI.</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function DialogSpecimen() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" size="lg" />}>Watch the video</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>See Whyspace in two minutes</DialogTitle>
          <DialogDescription>A short tour of decisions, projects and your Bobbin.</DialogDescription>
        </DialogHeader>
        <div className="aspect-video rounded-xl bg-layer" />
        <DialogFooter>
          <Button size="lg">Download</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
