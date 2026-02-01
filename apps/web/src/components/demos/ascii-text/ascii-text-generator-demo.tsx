"use client"

import { useEffect, useState } from "react"
import figlet from "figlet"
import ansiShadow from "figlet/importable-fonts/ANSI Shadow.js"
import banner from "figlet/importable-fonts/Banner.js"
import big from "figlet/importable-fonts/Big.js"
import block from "figlet/importable-fonts/Block.js"
import doom from "figlet/importable-fonts/Doom.js"
import slant from "figlet/importable-fonts/Slant.js"
import small from "figlet/importable-fonts/Small.js"
import standard from "figlet/importable-fonts/Standard.js"

import { AsciiText } from "@/components/ui/ascii-text"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const fonts: Record<string, string> = {
  "ANSI Shadow": ansiShadow,
  Standard: standard,
  Block: block,
  Slant: slant,
  Small: small,
  Big: big,
  Banner: banner,
  Doom: doom,
}

// Parse all fonts
Object.entries(fonts).forEach(([name, font]) => {
  figlet.parseFont(name, font)
})

export default function AsciiTextGeneratorDemo() {
  const [input, setInput] = useState("Hello")
  const [font, setFont] = useState("ANSI Shadow")
  const [ascii, setAscii] = useState("")

  useEffect(() => {
    figlet.text(
      input || "Hello",
      { font: font as figlet.Fonts },
      (err, result) => {
        if (err) {
          console.error(err)
          return
        }
        setAscii(result || "")
      }
    )
  }, [input, font])

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type something..."
          className="max-w-xs"
        />
        <Select value={font} onValueChange={(v) => setFont(v as string)}>
          <SelectTrigger className="w-[180px]">
            <SelectValue>Select font</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {Object.keys(fonts).map((fontName) => (
              <SelectItem key={fontName} value={fontName}>
                {fontName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <AsciiText text={ascii} ariaLabel={`${input} in ASCII art`} />
    </div>
  )
}
