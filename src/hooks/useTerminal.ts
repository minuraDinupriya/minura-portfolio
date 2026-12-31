import type { FormEvent, KeyboardEvent, ReactNode } from 'react'
import { useLayoutEffect, useRef, useState } from 'react'

export type TerminalLine = {
  readonly cmd?: string
  readonly output: ReactNode
}

type UseTerminalOptions = {
  readonly initialLines: readonly TerminalLine[]
  readonly executeCommand: (command: string) => ReactNode
}

/**
 * Manages terminal input, transcript auto-scroll, and command history
 * navigation while preserving any in-progress draft when browsing history.
 */
export function useTerminal({
  initialLines,
  executeCommand,
}: UseTerminalOptions) {
  const [input, setInput] = useState('')
  const [lines, setLines] = useState<readonly TerminalLine[]>(initialLines)
  const [history, setHistory] = useState<readonly string[]>([])
  const [cursor, setCursor] = useState(0)
  const draft = useRef('')
  const panelRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const element = panelRef.current
    if (element) element.scrollTop = element.scrollHeight
  }, [lines])

  function submit(event: FormEvent) {
    event.preventDefault()
    const command = input.trim().toLowerCase()
    if (!command) return

    if (command === 'clear') {
      setLines([])
    } else {
      const output = executeCommand(command)
      setLines((current) => [...current, { cmd: command, output }])
    }

    setHistory((current) => [...current, command])
    setCursor(history.length + 1)
    draft.current = ''
    setInput('')
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowUp' && cursor > 0) {
      event.preventDefault()
      if (cursor === history.length) draft.current = input
      const previous = cursor - 1
      setCursor(previous)
      setInput(history[previous] ?? '')
    } else if (event.key === 'ArrowDown' && cursor < history.length) {
      event.preventDefault()
      const next = cursor + 1
      setCursor(next)
      setInput(history[next] ?? draft.current)
    }
  }

  return {
    input,
    setInput,
    lines,
    panelRef,
    submit,
    handleKeyDown,
  }
}
