import { useNavigate } from 'react-router'
import { SectionHead } from '../../components/SectionHead'
import { useTerminal } from '../../hooks/useTerminal'
import { createTerminalExecutor } from './terminal-commands'

const INITIAL_LINES = [
  {
    output:
      'Type “help” to explore. No fake system access — just useful portfolio shortcuts.',
  },
] as const

export function TerminalSection() {
  const navigate = useNavigate()
  const executeCommand = createTerminalExecutor({
    navigateTo: (path) => {
      void navigate(path)
    },
    openExternalUrl: (url) => {
      window.open(url, '_blank', 'noopener,noreferrer')
    },
  })

  const { input, setInput, lines, panelRef, submit, handleKeyDown } =
    useTerminal({
      initialLines: INITIAL_LINES,
      executeCommand,
    })

  return (
    <section className="section terminal-section">
      <SectionHead
        index="06"
        label="DEVELOPER TERMINAL"
        title={
          <>
            A DIRECT LINE
            <br />
            <em>INTO THE WORK.</em>
          </>
        }
      />
      <div className="terminal">
        <div className="terminal-bar">
          <i />
          <i />
          <i />
          <span>minura@portfolio:~</span>
        </div>
        <div ref={panelRef} className="terminal-body" aria-live="polite">
          {lines.map((line, index) => (
            <div className="terminal-line" key={index}>
              {line.cmd && (
                <b>
                  <span>→</span> {line.cmd}
                </b>
              )}
              <p>{line.output}</p>
            </div>
          ))}
          <form onSubmit={submit}>
            <label htmlFor="terminal-input">→</label>
            <input
              id="terminal-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              spellCheck={false}
              aria-label="Terminal command"
            />
          </form>
        </div>
      </div>
    </section>
  )
}
