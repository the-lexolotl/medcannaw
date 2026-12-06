import type { Metadata } from 'next'
import Link from 'next/link'
import NewsletterSignup from '@/components/NewsletterSignup'
import { raffleOrganiser } from './raffle-data'

// The MCAW 2026 raffle has closed and been drawn. Prize data is kept in
// ./raffle-data.ts for reference. When a new raffle is planned, restore the full
// page (see git history) and add "Raffle" back to Nav.tsx and Footer.tsx.

export const metadata: Metadata = {
  title: 'Prize Raffle | MCAW',
  description: 'The MCAW 2026 Prize Raffle has closed and all raffles have been drawn. Thank you for supporting MCAW.',
}

export default function RafflePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="section-label">Prize Raffle</div>
          <h1>The 2026 Raffle Has Closed</h1>
          <p className="hero-sub" style={{ marginBottom: 0 }}>
            All raffles were drawn on 8 November 2026. Thank you to everyone who bought a ticket and
            to the businesses who donated prizes. Winners have been contacted directly.
          </p>
        </div>
      </section>

      <div className="seam" />

      <section className="section">
        <div className="container" style={{ maxWidth: '62ch' }}>
          <p>
            Every ticket helped {raffleOrganiser.society} keep supporting patients, during MCAW and
            all year round. If you have a question about the raffle, email{' '}
            <a href={`mailto:${raffleOrganiser.email}`}>{raffleOrganiser.email}</a>.
          </p>
          <Link href="/policies/raffle-terms" className="btn btn-secondary" style={{ marginTop: '1rem' }}>
            Read the raffle terms &amp; conditions
          </Link>
        </div>
      </section>

      <section className="section section--lime-mist">
        <div className="container">
          <NewsletterSignup
            variant="card"
            heading="Hear about future raffles first"
            intro="Newsletter subscribers get programme announcements, patient stories and first access to future MCAW raffles."
          />
        </div>
      </section>

      <section className="raffle-legal" aria-label="Lottery registration">
        <div className="container">
          <p>
            The MCAW 2026 Raffle Programme was six separate Small Society Lotteries (MCAW-01 to MCAW-06)
            promoted by {raffleOrganiser.society} (company no. {raffleOrganiser.companyNumber}),
            registered with {raffleOrganiser.council} under registration number{' '}
            {raffleOrganiser.registration}. Person responsible for the promotion:{' '}
            {raffleOrganiser.responsiblePerson}, {raffleOrganiser.address}.
          </p>
        </div>
      </section>
    </>
  )
}
