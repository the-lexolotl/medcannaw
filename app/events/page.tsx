import type { Metadata } from 'next'
import Link from 'next/link'
import NewsletterSignup from '@/components/NewsletterSignup'

// MCAW 2026 has finished, so the programme is switched off.
// The 2026 events are kept in ./events-data.ts for reference. When next year's
// programme is ready, restore the day-by-day listing (see git history for the
// previous version of this page) and add "Programme" back to Nav.tsx and Footer.tsx.

export const metadata: Metadata = {
  title: 'Programme | MCAW',
  description:
    'Medical Cannabis Awareness Week 2026 has finished. Thank you to everyone who took part. The next programme will be announced here.',
}

const nextSteps = [
  {
    title: 'Catch up on resources',
    description: 'Guides, downloads and videos shared by MCAW partners.',
    href: '/learn/resources',
    label: 'Browse resources',
  },
  {
    title: 'Read patient stories',
    description: 'Real experiences of prescribed cannabis-based medicines, in people’s own words.',
    href: '/learn/stories',
    label: 'Read stories',
  },
  {
    title: 'Host a session next year',
    description: 'MCAW is an open campaign. If your organisation would like to be part of the next programme, get in touch.',
    href: '/partners',
    label: 'Become a partner',
  },
]

export default function EventsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="section-label">Programme</div>
          <h1>MCAW 2026 Has Finished</h1>
          <p className="hero-sub" style={{ marginBottom: 0 }}>
            Thank you to everyone who hosted, spoke, joined and shared during{' '}
            <strong style={{ color: 'var(--mcaw-white)' }}>1–8 November 2026.</strong> The programme
            for next year&apos;s MCAW will appear here once it&apos;s confirmed.
          </p>
        </div>
      </section>

      <div className="seam" />

      <section className="section">
        <div className="container">
          <h2>While You Wait</h2>
          <div className="voices-grid">
            {nextSteps.map((step) => (
              <div key={step.title} className="voice-card">
                <h4>{step.title}</h4>
                <p>{step.description}</p>
                <Link href={step.href} className="involved-row__link" style={{ display: 'inline-block', marginTop: '0.75rem' }}>
                  {step.label} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--lime-mist">
        <div className="container">
          <NewsletterSignup
            variant="card"
            heading="Be first to hear about MCAW next year"
            intro="Sign up for programme announcements, patient stories and campaign news, straight to your inbox."
          />
        </div>
      </section>
    </>
  )
}
