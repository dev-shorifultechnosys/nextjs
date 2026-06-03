import Link from 'next/link';

export const metadata = {
  title: 'About Quimigrate.AI | Built from Quimigrate',
  description: 'Learn how Quimigrate.AI evolved from Quimigrate into a conversational immigration paperwork assistant.'
};

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About</span>
          <h1>Born inside an immigration practice. Built for everyone outside one.</h1>
          <p className="lead">Quimigrate.AI is the AI surface of Quimigrate — created to make immigration paperwork clearer, faster, and easier to prepare before legal review.</p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container about-story">
          <img src="/assets/illustrations/about.svg" alt="Documents and checklist illustration" />
          <div>
            <span className="eyebrow">Our story</span>
            <h2>From Quimigrate to Quimigrate.AI.</h2>
            <p>Quimigrate began with a simple idea: immigration should feel more transparent. Flat fees, clear guidance, and a better client experience became the foundation.</p>
            <p>Over time, the same intake questions, missing documents, and form-preparation bottlenecks kept appearing. Quimigrate.AI turns that pattern into a product: a conversational layer that helps applicants and law firms move from scattered information to structured packets.</p>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="quote-card">
            <div className="person">
              <div className="avatar">Q</div>
              <div>
                <h3>Founder Note</h3>
                <p>Quimigrate.AI was created by the team behind Quimigrate to solve the intake problems they saw repeatedly in real immigration workflows. The founder vision is simple: make the first step of immigration preparation clearer, calmer, and easier to review. Instead of replacing legal professionals, the product gives applicants and law firms a cleaner way to collect answers, organize documents, and prepare cases for human review.</p>
              </div>
            </div>
            <blockquote>“We built Quimigrate.AI for the person staring at a stack of immigration forms and the legal team trying to turn scattered answers into a clean, reviewable file.”</blockquote>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="split-head">
            <div><span className="eyebrow">Why we built it</span><h2>Immigration work deserves better intake infrastructure.</h2></div>
            <p>The product is not trying to replace professionals. It helps people and firms collect better information, prepare better documents, and reduce avoidable delays.</p>
          </div>
          <div className="cards-3">
            <article className="card"><h3>Plain language first</h3><p>Applicants should understand what they are being asked before they answer.</p></article>
            <article className="card"><h3>Structure for review</h3><p>Every answer should be easier for a team to verify, edit, and export.</p></article>
            <article className="card"><h3>Privacy as default</h3><p>Sensitive immigration data requires careful handling from the first interaction.</p></article>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container solution-panel">
          <div>
            <span className="eyebrow">Product philosophy</span>
            <h2>AI should simplify the work, not make it feel riskier.</h2>
            <p>The best AI products disappear into the workflow. Quimigrate.AI focuses on helpful questions, clean organization, human review points, and calm user experience.</p>
          </div>
          <div className="mini-stack">
            <div className="mini-row"><span className="tick"></span><div><h3>Guide, do not overwhelm</h3><p>Simple prompts and clear next steps.</p></div></div>
            <div className="mini-row"><span className="tick"></span><div><h3>Prepare, do not pretend</h3><p>Designed for form preparation, not unsupervised legal advice.</p></div></div>
            <div className="mini-row"><span className="tick"></span><div><h3>Support review</h3><p>Structured information helps people and professionals move faster.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="split-head">
            <div><span className="eyebrow">Privacy & compliance</span><h2>The boring part we take very seriously.</h2></div>
            <img src="/assets/illustrations/security.svg" alt="Privacy shield illustration" style={{ maxWidth: 280, justifySelf: 'end' }} />
          </div>
          <div className="cards-3">
            <article className="card"><h3>Encrypted handling</h3><p>The product concept supports encrypted data in transit and at rest for sensitive intake information.</p></article>
            <article className="card"><h3>Role-based access</h3><p>Law-firm workflows can separate client submission, paralegal preparation, and attorney review.</p></article>
            <article className="card"><h3>No public model training</h3><p>Private client case data should not be used to train public models. The site copy and setup reflect that policy.</p></article>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="split-head">
            <div><span className="eyebrow">What comes next</span><h2>A secure intake layer for modern immigration teams.</h2></div>
            <p>The roadmap can expand from simple intake into firm dashboards, client portals, CRM integrations, document workflow, and form-specific packets.</p>
          </div>
          <div className="values-grid">
            <article className="card"><h3>More forms</h3><p>Support for additional immigration workflows and evidence categories.</p></article>
            <article className="card"><h3>Firm portals</h3><p>White-label intake experiences for law firms and legal teams.</p></article>
            <article className="card"><h3>Better exports</h3><p>Cleaner summaries for review, signing, and next-step preparation.</p></article>
            <article className="card"><h3>Integrations</h3><p>Future connection points for CRM, case management, and secure file systems.</p></article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel">
            <h2>Want to see how it fits your workflow?</h2>
            <p>Tell us your firm size, monthly caseload, and intake pain points. We will recommend the right onboarding path.</p>
            <div className="hero-actions" style={{ justifyContent: 'center', marginTop: 0 }}>
              <Link className="btn btn-teal" href="/contact">Request firm access →</Link>
              <Link className="btn btn-dark-outline" href="/">Back to home</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
