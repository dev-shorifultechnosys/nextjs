import Link from 'next/link';
import Faq from '@/components/Faq';

const faqItems = [
  { question: 'Is Quimigrate.AI legal advice?', answer: 'No. It is designed as a guided preparation and intake tool. Legal review should happen with a qualified attorney when needed.' },
  { question: 'Can law firms use this for client intake?', answer: 'Yes. The contact page is built as a law-firm intake form for pilot access, onboarding, and workflow discussion.' },
  { question: 'Can the illustrations be replaced later?', answer: 'Yes. All visuals are saved as simple assets, so real product screenshots can replace them when the app is ready.' }
];

const IconChat = () => <svg viewBox="0 0 24 24" fill="none"><path d="M5 5h14v10H8l-3 3V5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M9 9h6M9 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
const IconDoc = () => <svg viewBox="0 0 24 24" fill="none"><path d="M7 3h7l4 4v14H7V3z" stroke="currentColor" strokeWidth="2"/><path d="M14 3v5h5M9 13h6M9 17h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
const IconCheck = () => <svg viewBox="0 0 24 24" fill="none"><path d="M20 7L10 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IconFirm = () => <svg viewBox="0 0 24 24" fill="none"><path d="M4 21V6l8-3 8 3v15M9 21v-7h6v7M8 9h1M12 9h1M16 9h1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IconSpark = () => <svg viewBox="0 0 24 24" fill="none"><path d="M12 3l1.9 5.2L19 10l-5.1 1.8L12 17l-1.9-5.2L5 10l5.1-1.8L12 3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" stroke="currentColor" strokeWidth="1.8"/></svg>;
const IconLock = () => <svg viewBox="0 0 24 24" fill="none"><rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M8 10V7a4 4 0 018 0v3" stroke="currentColor" strokeWidth="2"/></svg>;

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-badge"><i></i> A Quimigrate company · private beta</div>
            <h1>Immigration paperwork, handled by <span className="text-gradient">conversation.</span></h1>
            <p className="lead">Quimigrate.AI guides individuals and law firms through immigration form preparation step by step — gathering the right answers, flagging the right documents, and producing file-ready packets faster.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/contact">Request access →</Link>
              <a className="btn btn-ghost" href="#law-firms">For law firms →</a>
            </div>
            <div className="hero-stats">
              <div className="stat"><strong>10×</strong><span>Faster intake</span></div>
              <div className="stat"><strong>50+</strong><span>Workflow templates</span></div>
              <div className="stat"><strong>100%</strong><span>Privacy first</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <img src="/assets/illustrations/hero-interface.svg" alt="Minimal chatbot and document interface illustration" />
          </div>
        </div>
      </section>

      <section className="logo-strip">
        <div className="container">
          <div className="strip-card">
            <div className="strip-item">Conversational intake</div>
            <div className="strip-item">Document checklists</div>
            <div className="strip-item">Attorney-ready packets</div>
            <div className="strip-item">Privacy-first flow</div>
            <div className="strip-item">Law-firm friendly</div>
          </div>
        </div>
      </section>

      <section className="section-tight problem">
        <div className="container">
          <div className="split-head">
            <div><span className="eyebrow">The problem</span><h2>Immigration forms are still too slow, too manual, and too easy to get wrong.</h2></div>
            <p>Applicants are asked for the same information again and again. Law firms spend valuable time chasing missing answers, missing documents, and incomplete client intake forms.</p>
          </div>
          <div className="cards-3">
            <article className="card problem-card"><span className="problem-number">01</span><h3>Dense PDFs confuse applicants</h3><p>People often understand their story, but not the form language, evidence requirements, or sequence of questions.</p></article>
            <article className="card problem-card"><span className="problem-number">02</span><h3>Law-firm intake gets repetitive</h3><p>Teams spend hours converting emails, notes, and uploads into structured case data.</p></article>
            <article className="card problem-card"><span className="problem-number">03</span><h3>Missing fields slow every case</h3><p>One unclear answer can create follow-up loops, delays, and avoidable back-and-forth.</p></article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container solution-panel">
          <div>
            <span className="eyebrow">The solution</span>
            <h2>A guided AI intake layer for immigration paperwork.</h2>
            <p>Quimigrate.AI turns complex intake into plain-language conversation. The assistant asks relevant questions, organizes answers, and helps create structured packets that are easier to review.</p>
            <Link className="btn btn-teal" href="/contact">Request firm access →</Link>
          </div>
          <div className="mini-stack">
            <div className="mini-row"><span className="tick"></span><div><h3>Ask the right questions</h3><p>Dynamic prompts adapt to the case type and answer quality.</p></div></div>
            <div className="mini-row"><span className="tick"></span><div><h3>Organize the evidence</h3><p>Applicants receive clear checklists instead of vague upload requests.</p></div></div>
            <div className="mini-row"><span className="tick"></span><div><h3>Prepare for review</h3><p>Law firms receive cleaner intake summaries and packet-ready structure.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section-tight" id="law-firms">
        <div className="container">
          <div className="split-head">
            <div><span className="eyebrow">Built for two workflows</span><h2>One assistant. Two high-value use cases.</h2></div>
            <p>Whether someone is filing for themselves or your firm needs a faster intake layer, Quimigrate.AI keeps the same calm, structured experience.</p>
          </div>
          <div className="cards-2">
            <article className="card"><div className="icon-box"><IconDoc /></div><h3>For individuals</h3><p>Skip confusing PDFs. The assistant asks plain-English questions, translates answers into structured form data, and shows what documents to prepare next.</p><ul className="list-clean"><li>Step-by-step interview flow</li><li>Document checklist generator</li><li>Plain-language explanations</li></ul></article>
            <article className="card dark"><div className="icon-box"><IconFirm /></div><h3>For law firms</h3><p>Offload first-draft intake to AI. Your team reviews polished, structured packets instead of chasing missing fields across emails and PDFs.</p><ul className="list-clean"><li>White-label client portal</li><li>Case dashboard and export</li><li>Secure attorney review queue</li></ul><Link className="btn btn-teal" href="/contact">Request firm access →</Link></article>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="split-head"><div><span className="eyebrow">Features</span><h2>Everything needed to turn intake into a clean packet.</h2></div><p>Minimal on the surface. Structured underneath. The product is designed so real screenshots can replace these visuals later without changing the layout.</p></div>
          <div className="feature-grid">
            <article className="card"><div className="icon-box"><IconChat /></div><h3>Conversational intake</h3><p>Case questions feel like a guided conversation, not a government form.</p></article>
            <article className="card"><div className="icon-box"><IconSpark /></div><h3>Smart form logic</h3><p>Prompts adjust around family, employment, travel, status, and case details.</p></article>
            <article className="card"><div className="icon-box"><IconCheck /></div><h3>Evidence checklists</h3><p>Applicants understand what to upload and why it matters.</p></article>
            <article className="card"><div className="icon-box"><IconDoc /></div><h3>Packet summaries</h3><p>Answers are organized into clean summaries for review and next steps.</p></article>
            <article className="card"><div className="icon-box"><IconFirm /></div><h3>Firm workflow</h3><p>Support intake queues, client follow-up, and white-label deployments.</p></article>
            <article className="card"><div className="icon-box"><IconLock /></div><h3>Secure handling</h3><p>Built with privacy-aware workflows and data protection in mind.</p></article>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="split-head"><div><span className="eyebrow">How it works</span><h2>From first question to file-ready packet in four quiet steps.</h2></div><p>The flow stays simple for the applicant while creating more useful structure for the legal or operations team reviewing the case.</p></div>
          <div className="cards-4 process-steps">
            <article className="card"><span className="step-num">01</span><h3>Tell us your case</h3><p>Answer conversational questions about your situation and goals.</p></article>
            <article className="card"><span className="step-num">02</span><h3>AI organizes answers</h3><p>Information is grouped into structured form-ready sections.</p></article>
            <article className="card"><span className="step-num">03</span><h3>Upload documents</h3><p>Receive a clear checklist for supporting evidence and identity files.</p></article>
            <article className="card"><span className="step-num">04</span><h3>Review and file</h3><p>Download a packet or send it into a law-firm review workflow.</p></article>
          </div>
        </div>
      </section>

      <section className="section"><div className="container preview-wrap"><div className="chat-preview"><div className="chat-top"><i></i> Quimigrate.AI assistant</div><div className="chat-body"><div className="bubble">Which immigration form are you preparing today?</div><div className="bubble user">I need help with a family-based application.</div><div className="bubble">Great. I’ll ask a few questions and build a checklist as we go.</div><div className="upload-row"><span className="tick"></span> 4 documents ready · 2 still needed</div></div></div><div><span className="eyebrow">Interface preview</span><h2>Designed to feel simple now and screenshot-ready later.</h2><p>The current website uses lightweight SVG-style interface placeholders. Once the app is ready, you can replace this area with real dashboard screenshots without rebuilding the page.</p><ul className="list-clean"><li>Clean chatbot UI direction</li><li>Document and checklist visuals</li><li>Flexible screenshot placeholders</li></ul></div></div></section>

      <section className="section-tight"><div className="container security-band"><img src="/assets/illustrations/security.svg" alt="Security shield illustration" /><div><span className="eyebrow">Privacy & compliance</span><h2>Your information stays yours.</h2><p>Client data should never feel casual. The platform concept supports encryption, role-based access, controlled review workflows, and a strict no-training policy for private client case data.</p></div></div></section>

      <section className="section-tight"><div className="container"><div className="split-head"><div><span className="eyebrow">FAQ</span><h2>Questions before you launch the assistant?</h2></div><p>Short answers for applicants, law firms, and teams reviewing the micro-site before connecting the live product.</p></div><Faq items={faqItems} /></div></section>

      <section className="section"><div className="container"><div className="cta-panel"><h2>Ready to stop wrestling with PDFs?</h2><p>Join the private beta. Be among the first to prepare immigration paperwork through conversational AI built around real intake workflows.</p><div className="hero-actions" style={{ justifyContent: 'center', marginTop: 0 }}><Link className="btn btn-teal" href="/contact">Request access →</Link><Link className="btn btn-dark-outline" href="/contact">Talk to our team</Link></div></div></div></section>
    </main>
  );
}
