import ContactForm from '@/components/ContactForm';
import Faq from '@/components/Faq';

export const metadata = {
  title: 'Contact Quimigrate.AI | Law-Firm Intake',
  description: 'Request access to Quimigrate.AI and submit a law-firm intake form.'
};

const faqItems = [
  { question: 'How soon will someone respond?', answer: 'The intended response window is within one business day after the form is connected to email or CRM.' },
  { question: 'Can this connect to our CRM?', answer: 'Yes. The form can connect through Formspree, Netlify Forms, Zapier, HubSpot, or a custom endpoint.' },
  { question: 'Is white-label intake possible?', answer: 'Yes. The site includes white-label portal messaging for firms that want a branded client intake experience.' }
];

export default function ContactPage() {
  return (
    <main>
      <section className="contact-hero">
        <div className="container contact-intro">
          <div>
            <span className="eyebrow">Law-firm intake</span>
            <h1>Let’s see if Quimigrate.AI fits your firm.</h1>
            <p className="lead">A few quick questions. We will match you with the right onboarding flow — pilot, white-label, or full deployment — and follow up within one business day.</p>
          </div>
          <div className="benefit-list">
            <div className="benefit-pill"><span className="tick"></span> Reply within 1 business day</div>
            <div className="benefit-pill"><span className="tick"></span> Pilot pricing for early firms</div>
            <div className="benefit-pill"><span className="tick"></span> Optional white-label client portal</div>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 20 }}>
        <div className="container"><ContactForm /></div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="split-head">
            <div><span className="eyebrow">What happens next</span><h2>A simple path from inquiry to pilot access.</h2></div>
            <p>After submission, the team can review your firm size, caseload, and intake needs before recommending the right starting point.</p>
          </div>
          <div className="timeline">
            <article className="card"><span className="step-num">01</span><h3>Submit intake</h3><p>Share your contact details, firm size, and expected monthly caseload.</p></article>
            <article className="card"><span className="step-num">02</span><h3>Workflow review</h3><p>We identify where AI intake can reduce back-and-forth.</p></article>
            <article className="card"><span className="step-num">03</span><h3>Onboarding path</h3><p>Choose assistant access, firm workflow, or white-label portal discussion.</p></article>
            <article className="card"><span className="step-num">04</span><h3>Pilot launch</h3><p>Start with a controlled workflow before scaling to more cases.</p></article>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="split-head">
            <div><span className="eyebrow">Who should contact us</span><h2>Built for teams that handle immigration intake every month.</h2></div>
            <p>Quimigrate.AI is useful for firms that want cleaner first drafts, better client upload flow, and fewer repeated intake emails.</p>
          </div>
          <div className="cards-3">
            <article className="card"><h3>Solo immigration lawyers</h3><p>Use AI-guided intake to save time while keeping your review process in control.</p></article>
            <article className="card"><h3>Small law firms</h3><p>Create a more consistent intake experience across attorneys, paralegals, and clients.</p></article>
            <article className="card"><h3>High-volume teams</h3><p>Prepare cleaner packets for teams managing repeated case types and monthly caseloads.</p></article>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="split-head">
            <div><span className="eyebrow">Contact FAQ</span><h2>Before you send the form.</h2></div>
            <p>These answers keep expectations clear while the website is ready for future CRM or email integration.</p>
          </div>
          <Faq items={faqItems} />
        </div>
      </section>
    </main>
  );
}
