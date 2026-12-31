import type { ReactNode } from 'react'

type SectionHeadProps = {
  readonly index: string
  readonly label: string
  readonly title: ReactNode
  readonly copy?: string
}

export function SectionHead({ index, label, title, copy }: SectionHeadProps) {
  return (
    <div className="section-head reveal">
      <div className="section-kicker">
        <span>{index}</span> / {label}
      </div>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}
