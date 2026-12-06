import type { Metadata } from 'next'
import Link from 'next/link'
import PartnerCard from '@/components/PartnerCard'
import NewsletterSignup from '@/components/NewsletterSignup'

export const metadata: Metadata = {
  title: 'Partner With MCAW | MCAW',
  description:
    'Medical Cannabis Awareness Week returns next year. Organisations, clinics, pharmacies, advocacy groups and businesses can get in touch to become a partner.',
}

const PARTNER_ENQUIRY_HREF = '/contact?enquiry=Partnership'

type Partner = {
  name: string
  role: 'Host' | 'Partner'
  description: string
  href?: string
  logo?: string
}

const ways = [
  {
    title: 'Host a session',
    description: 'Run a webinar, panel, workshop, Q&A or in-person meet-up as part of the programme.',
  },
  {
    title: 'Share your expertise',
    description: 'Put forward speakers, clinicians, researchers or patient voices for MCAW events.',
  },
  {
    title: 'Contribute resources',
    description: 'Add guides, videos and tools to the MCAW library for patients, families and professionals.',
  },
  {
    title: 'Support the campaign',
    description: 'Donate prizes, help fund the campaign or offer practical support behind the scenes.',
  },
  {
    title: 'Spread the word',
    description: 'Share MCAW with your community, patients, customers and followers during the week.',
  },
]

const steps = [
  {
    title: 'Get in touch',
    description: 'Send us a partnership enquiry with a little about your organisation and how you’d like to take part.',
  },
  {
    title: 'Talk it through',
    description: 'We’ll get back to you within 3 working days to talk about ideas, timings and what works for you.',
  },
  {
    title: 'Join the campaign',
    description: 'Once confirmed, you’ll be listed on this page and get access to the partner toolkit with logos, templates and brand guidelines.',
  },
]

// Organisations that partnered on MCAW 2026, shown in the thank-you section.
// Each entry becomes a card automatically. For next year, update this list as partners are confirmed.
// Drop a logo into public/images/partners/ and point `logo` at it; until then the
// card falls back to a lettermark so nothing looks broken.
const partners: Partner[] = [
  {
    name: 'Medicinal Cannabis UK',
    role: 'Host',
    description:
      'A patient-led Community Interest Company working to improve outcomes for people prescribed cannabis-based medicines across the UK.',
    href: 'https://mcukcic.co.uk',
    logo: '/images/partners/medicinal-cannabis-uk.png',
  },
  {
    name: 'United Patients Alliance',
    role: 'Host',
    description:
      'A leading patient-led organisation advocating for safe, affordable and dignified access to medical cannabis.',
    href: 'https://www.unitedpatientsalliance.org',
    logo: '/images/partners/united-patients-alliance.png',
  },
  {
    name: 'PatientsCann UK',
    role: 'Host',
    description:
      'A patient-led advocacy group offering free guidance, tools and community support to medical cannabis patients across the UK.',
    href: 'https://patientscann.org.uk',
    // Logo to follow — the card shows a lettermark until it is added.
  },
  {
    name: "Ricky's Vaps",
    role: 'Partner',
    description:
      'A UK retailer supporting MCAW and the wider medical cannabis community.',
    href: 'https://rickysvaps.co.uk',
    logo: '/images/partners/rickys-vaps.png',
  },
  {
    name: 'Cannabis Trades Association',
    role: 'Partner',
    description:
      'A UK trade association representing businesses across the CBD, hemp and medicinal cannabis sectors.',
    href: 'https://www.cannabistrades.org',
    logo: '/images/partners/cannabis-trades-association.png',
  },
  {
    name: 'Medicinal Cannabis Friendly',
    role: 'Partner',
    description:
      'A directory highlighting UK venues and businesses that welcome medical cannabis patients.',
    href: 'https://www.mcfriendly.co.uk',
    logo: '/images/partners/medicinal-cannabis-friendly.png',
  },
  {
    name: 'Review Budz',
    role: 'Partner',
    description:
      'A patient-led app where UK medical cannabis patients share reviews of prescribed flower, compare products and connect with the community.',
    href: 'https://reviewbudz.app',
    logo: '/images/partners/review-budz.png',
  },
  {
    name: 'EthVida',
    role: 'Partner',
    description:
      'A Community Interest Company building resilience in the community, advocating for better medical cannabis practices and educational resources for practitioners and patients.',
    href: 'https://www.ethvida.com',
    logo: '/images/partners/ethvida.png',
  },
]

export default function PartnersPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="section-label">Partners</div>
          <h1>Partner With MCAW</h1>
          <p className="hero-sub">
            Medical Cannabis Awareness Week returns next year, and we&apos;re looking for organisations
            to help shape it. Patient groups, clinics, pharmacies, researchers, charities and
            businesses are all welcome.
          </p>
          <Link href={PARTNER_ENQUIRY_HREF} className="btn btn-primary">
            Become a Partner
          </Link>
        </div>
      </section>

      <div className="seam" />

      <section className="section" aria-labelledby="ways-heading">
        <div className="container">
          <h2 id="ways-heading">Ways to Take Part</h2>
          <p style={{ maxWidth: '60ch' }}>
            MCAW is an open campaign. There&apos;s no single way to be a partner, so tell us what
            you&apos;d like to offer and we&apos;ll work out the best fit together.
          </p>
          <div className="voices-grid">
            {ways.map((way) => (
              <div key={way.title} className="voice-card">
                <h4>{way.title}</h4>
                <p>{way.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--lime-mist" aria-labelledby="how-heading">
        <div className="container">
          <h2 id="how-heading">How It Works</h2>
          <ol className="activity-list">
            {steps.map((step, i) => (
              <li key={step.title} className="activity-item">
                <div className="activity-number" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="activity-body">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--black" aria-labelledby="enquire-heading">
        <div className="container learn-cta-row">
          <div>
            <h2 id="enquire-heading">Ready to Talk?</h2>
            <p style={{ color: '#d8d8d8' }}>
              Send us a partnership enquiry and the team will be in touch. Already a partner?{' '}
              <Link href="/partner-toolkit" style={{ color: 'var(--mcaw-lime)' }}>
                Open the partner toolkit
              </Link>
              .
            </p>
          </div>
          <Link href={PARTNER_ENQUIRY_HREF} className="btn btn-primary">
            Make an Enquiry
          </Link>
        </div>
      </section>

      <section className="section section--cool-grey" aria-labelledby="thanks-heading">
        <div className="container">
          <h2 id="thanks-heading">Thank You to Our 2026 Partners</h2>
          <p style={{ maxWidth: '60ch' }}>
            MCAW 2026 was brought together by these organisations from across the UK medical
            cannabis community.
          </p>
          <div className="partner-grid" style={{ marginTop: '2rem' }}>
            {partners.map((partner) => (
              <PartnerCard key={partner.name} {...partner} />
            ))}
          </div>

          <p style={{ margin: '2.5rem auto 0', maxWidth: '60ch', textAlign: 'center', fontSize: '0.85rem', lineHeight: 1.5 }}>
            <strong>Using the MCAW logo:</strong> the MCAW logo is open for anyone to use in
            support of the campaign. Only the organisations listed on this page are partners
            of MCAW. Any other party using the MCAW logo is not endorsed by the campaign.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <NewsletterSignup
            variant="card"
            heading="Hear when MCAW returns"
            intro="Sign up for programme announcements, patient stories and campaign news, straight to your inbox."
          />
        </div>
      </section>
    </>
  )
}
