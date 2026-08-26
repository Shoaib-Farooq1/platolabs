import { ScrollRail } from './components/ScrollRail'
import { SiteHeader } from './components/SiteHeader'
import { Hero } from './sections/Hero'
import { Why } from './sections/Why'
import { HowItWorks } from './sections/HowItWorks'
import { TryIt } from './sections/TryIt'
import { AppDemo } from './sections/AppDemo'
import { Showcase } from './sections/Showcase'
import { Trends } from './sections/Trends'
import { Features } from './sections/Features'
import { Audience } from './sections/Audience'
import { Origin } from './sections/Origin'
import { Waitlist } from './sections/Waitlist'
import { SiteFooter } from './sections/SiteFooter'

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollRail />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Why />
        <HowItWorks />
        <TryIt />
        <AppDemo />
        <Showcase />
        <Trends />
        <Features />
        <Audience />
        <Origin />
        <Waitlist />
      </main>
      <SiteFooter />
    </>
  )
}
