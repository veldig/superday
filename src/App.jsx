import './index.css'

// ── Layout ────────────────────────────────────────────────────────────────────
import Nav              from './components/Nav'
import Footer           from './components/Footer'

// ── Page sections — in scroll order per DESIGN_BRIEF §7 ──────────────────────
import Hero             from './components/Hero'           // §2  — dark, full viewport
import LongevitySection from './components/LongevitySection' // §4  — white, 2×2 product grid
import LabsBanner       from './components/LabsBanner'     // §5  — dark, free labs stat
import ComingSoonGrid   from './components/ComingSoonGrid' // §6  — white, 2×2 teaser cards
import SupplementsTeaser from './components/SupplementsTeaser' // §7 — white, editorial 2-col
import MealPrepTeaser   from './components/MealPrepTeaser' // §8  — white, MEDVi-style imagery

// ── Modal — fixed overlay, no scroll position ─────────────────────────────────
import Questionnaire    from './components/Questionnaire'  // §3  — full-screen, z-200

// ── Hooks ─────────────────────────────────────────────────────────────────────
import { useModal }     from './hooks/useModal'

// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  const { isOpen, open, close } = useModal()

  return (
    <>
      {/* ── §1 Sticky Nav — fixed, z-50, transparent → black on scroll ── */}
      <Nav onGetStarted={open} />

      {/* ── Page body ──────────────────────────────────────────────────── */}
      <main>
        {/* §2  Hero — dark + grain, 100vh, staggered fade-up on load */}
        <Hero onBeginAssessment={open} />

        {/* §4  Longevity Products — white, 2×2 card grid, scroll-triggered */}
        <LongevitySection onSubscribe={open} />

        {/* §5  Free Labs Banner — dark + grain, dual-rule signature anim */}
        <LabsBanner onGetStarted={open} />

        {/* §6  Coming Soon Grid — white section, dark cards, email capture */}
        <ComingSoonGrid />

        {/* §7  Supplements Teaser — minimal 2-col editorial, opposing rules */}
        <SupplementsTeaser onJoinWaitlist={open} />

        {/* §8  Meal Prep Teaser — MEDVi-style food imagery + feature list */}
        <MealPrepTeaser onJoinWaitlist={open} />
      </main>

      {/* ── §9  Footer — full black + grain, logo, legal, links ─────────── */}
      <Footer />

      {/* ── §3  Questionnaire — fixed overlay modal, not in scroll flow ─── */}
      <Questionnaire isOpen={isOpen} onClose={close} />
    </>
  )
}
