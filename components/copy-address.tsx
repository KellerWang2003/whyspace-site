"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

// Something to paste elsewhere, like the connector's address, with Copy beside it.
export function CopyAddress({ value, label = "Copy address", wrap = false }: { value: string; label?: string; wrap?: boolean }) {
  const [copied, setCopied] = useState(false)
  const copy = () =>
    navigator.clipboard?.writeText(value).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  return (
    <div className="mt-6 flex items-center gap-2 rounded-lg border py-1.5 pr-1.5 pl-4">
      <span className={wrap ? "min-w-0 flex-1 py-1.5 type-prose select-all" : "min-w-0 flex-1 truncate type-prose select-all"}>{value}</span>
      <Button variant="ghost" size="icon-sm" aria-label={copied ? "Copied" : label} onClick={copy}>
        {copied ? <Check strokeWidth={1.5} /> : <Copy strokeWidth={1.5} />}
      </Button>
    </div>
  )
}
