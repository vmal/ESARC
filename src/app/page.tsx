import { type Metadata } from 'next'

import { HomeHero } from '@/components/home/Hero'
import { BuildStory } from '@/components/home/BuildStory'
import { Marquee } from '@/components/home/Marquee'
import { SheetRail } from '@/components/SheetRail'
import { ScrollProgress } from '@/components/home/ScrollProgress'
import { Results } from '@/components/home/Results'
import { Scoper } from '@/components/home/Scoper'
import { Faq } from '@/components/home/Faq'
import { HomeContact } from '@/components/home/HomeContact'
import { HowItWorks } from '@/components/home/HowItWorks'
import { Partners } from '@/components/home/Partners'
import { SelectedWork } from '@/components/home/SelectedWork'
import { ShippedFor } from '@/components/home/ShippedFor'
import { WhatWeBuild } from '@/components/home/WhatWeBuild'
import { isProductionDeploy } from '@/config/site'

// Title, description, Open Graph and Twitter come from the root layout.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SheetRail />
      <HomeHero />
      <Marquee />
      <ShippedFor />
      <WhatWeBuild />
      <BuildStory />
      <SelectedWork />
      <Results />
      <HowItWorks production={isProductionDeploy} />
      <Scoper />
      <Partners />
      <Faq />
      <HomeContact />
    </>
  )
}
