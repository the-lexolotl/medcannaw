import Link from 'next/link'
import NewsletterSignup from '@/components/NewsletterSignup'
import CircleField from '@/components/CircleField'

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="section section--black section--decorative">
        <CircleField variant="both" tone="on-dark" />
        <div className="container">
          <span className="eyebrow">Medical Cannabis Awareness Week</span>
          <h1 className="display">Back Next Year.</h1>
          <p style={{ maxWidth: '55ch', fontSize: '1.15rem', color: '#e6e6e6' }}>
            A UK-wide awareness, education and community campaign bringing patients,
            healthcare professionals, organisations and industry together to improve
            understanding of prescribed cannabis-based medicines.
          </p>
          <p style={{ maxWidth: '55ch', fontSize: '1.15rem', color: '#fff', fontWeight: 700 }}>
            MCAW 2026 has finished. Thank you to everyone who took part. We&apos;ll be back next year.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <Link href="/newsletter" className="btn btn-primary">Get Updates</Link>
            <Link href="/learn/resources" className="btn btn-secondary" style={{ borderColor: '#fff', color: '#fff' }}>
              Catch Up on Resources
            </Link>
          </div>
        </div>
      </section>

      <div className="seam" />

      {/* What is MCAW — editorial layout */}
      <section className="section">
        <div className="container">
          <div className="editorial">
            <div className="editorial__label">What is MCAW?</div>
            <div className="editorial__body">
              <p>
                MCAW brings patients, clinicians, researchers and advocacy organisations
                together for a week of education, honest conversation and shared
                experience — challenging stigma and improving understanding of prescribed
                cannabis-based medicines across the UK.
              </p>
              <p style={{ color: 'var(--mid-grey)' }}>
                It's a campaign, not just a website: each year brings a week of panels,
                patient stories, workshops and Q&amp;As, with space for every part of the
                community to take part.
              </p>
              <Link href="/about" className="btn btn-secondary" style={{ marginTop: '0.5rem' }}>
                Read our story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Open campaign statement */}
      <section className="section section--black" aria-labelledby="open-campaign-heading">
        <div className="container">
          <div className="home-feature" style={{ gridTemplateColumns: '1fr', maxWidth: '62ch' }}>
            <div className="home-feature__body">
              <span className="eyebrow">Our statement</span>
              <h2 id="open-campaign-heading" className="home-feature__title">
                MCAW is for everyone.
              </h2>
              <p>
                MCAW is an open campaign — a shared community initiative with a place for
                anyone who wants to contribute positively to the conversation. It isn&apos;t
                about one organisation, one group or one person&apos;s voice.
              </p>
              <Link href="/open-campaign" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
                Read our statement
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Thank you / catch up */}
      <section className="section section--lime-mist section--decorative">
        <CircleField variant="corner-tr" tone="on-light" />
        <div className="container">
          <h2>Thank You for MCAW 2026</h2>
          <p style={{ maxWidth: '60ch' }}>
            Thank you to every patient, host, speaker, partner and supporter who made 1–8 November
            2026 happen. The resources and patient stories shared during the week are still here.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            <Link href="/learn/resources" className="btn btn-primary">Browse resources</Link>
            <Link href="/learn/stories" className="btn btn-secondary">Read patient stories</Link>
          </div>
        </div>
      </section>

      {/* Why MCAW matters */}
      <section className="section">
        <div className="container">
          <h2>Why MCAW Matters</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>Patient Voices</h3>
              <p>Real experiences from people living with prescribed cannabis-based medicines.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>Education</h3>
              <p>Clear, evidence-aware information for patients, families and professionals.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>Community</h3>
              <p>Bringing patients, clinicians and organisations together in one place.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>Access &amp; Awareness</h3>
              <p>Improving understanding of patient access and challenging stigma.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Get involved */}
      <section className="section section--cool-grey" id="get-involved">
        <div className="container">
          <h2>Get Involved</h2>
          <p>Whatever your connection to MCAW, there's a way to take part.</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <Link href="/newsletter" className="btn btn-primary">Get updates</Link>
            <Link href="/get-involved#share" className="btn btn-secondary">Share your story</Link>
            <Link href="/partners" className="btn btn-secondary">Become a partner</Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section">
        <div className="container">
          <NewsletterSignup variant="card" />
        </div>
      </section>
    </>
  )
}