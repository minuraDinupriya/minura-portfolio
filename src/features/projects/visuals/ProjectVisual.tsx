import type { ComponentType } from 'react'
import type { ProjectSlug } from '../../../content/projects'
import { FocusPilotVisual } from './FocusPilotVisual'
import { LostFoundVisual } from './LostFoundVisual'
import { LumoSenseVisual } from './LumoSenseVisual'
import { TradeSphereVisual } from './TradeSphereVisual'
import { WasanthaHardwareVisual } from './WasanthaHardwareVisual'

const projectVisualRegistry: Readonly<Record<ProjectSlug, ComponentType>> = {
  tradesphere: TradeSphereVisual,
  'smart-lost-and-found-sl': LostFoundVisual,
  focuspilot: FocusPilotVisual,
  lumosense: LumoSenseVisual,
  'wasantha-hardware': WasanthaHardwareVisual,
}

export function ProjectVisual({ slug }: { readonly slug: ProjectSlug }) {
  const Visual = projectVisualRegistry[slug]
  return <Visual />
}
