'use client';

import { useState } from 'react';

const initial = { name: '', email: '', phone: '', firmSize: '', caseload: '', message: '' };

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const setField = (name, value) => setValues((current) => ({ ...current, [name]: value }));

  const validate = () => {
    const nextErrors = {};
    if (values.name.trim().length < 2) nextErrors.name = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) nextErrors.email = true;
    if (values.phone.trim().length < 7) nextErrors.phone = true;
    if (!values.firmSize) nextErrors.firmSize = true;
    if (!values.caseload || Number(values.caseload) <= 0) nextErrors.caseload = true;
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = (event) => {
    event.preventDefault();
    setSuccess(false);
    if (!validate()) return;
    console.log('Quimigrate.AI intake submission:', values);
    setSuccess(true);
    setValues(initial);
  };

  const fieldClass = (name, extra = '') => `field ${extra} ${errors[name] ? 'error' : ''}`.trim();

  return (
    <form className="form-card" onSubmit={submit} noValidate>
      <div className="form-grid">
        <div className={fieldClass('name')}>
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" placeholder="Jordan Rivera" value={values.name} onChange={(e) => setField('name', e.target.value)} />
          <small className="error-text">Please enter your name.</small>
        </div>
        <div className={fieldClass('email')}>
          <label htmlFor="email">Work email</label>
          <input id="email" name="email" type="email" placeholder="you@firm.com" value={values.email} onChange={(e) => setField('email', e.target.value)} />
          <small className="error-text">Please enter a valid email.</small>
        </div>
        <div className={fieldClass('phone')}>
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" placeholder="(555) 123-4567" value={values.phone} onChange={(e) => setField('phone', e.target.value)} />
          <small className="error-text">Please enter a phone number.</small>
        </div>
        <div className={fieldClass('firmSize')}>
          <label htmlFor="firmSize">Firm size</label>
          <select id="firmSize" name="firmSize" value={values.firmSize} onChange={(e) => setField('firmSize', e.target.value)}>
            <option value="">Select...</option>
            <option>Solo</option>
            <option>Small</option>
            <option>Medium</option>
            <option>Large</option>
          </select>
          <small className="error-text">Please select a firm size.</small>
        </div>
        <div className={fieldClass('caseload', 'full')}>
          <label htmlFor="caseload">Expected monthly caseload</label>
          <input id="caseload" name="caseload" type="number" min="1" placeholder="e.g. 25" value={values.caseload} onChange={(e) => setField('caseload', e.target.value)} />
          <small className="error-text">Please enter an expected monthly caseload.</small>
        </div>
        <div className="field full">
          <label htmlFor="message">Anything else? <span style={{ color: '#73858a', fontWeight: 650 }}>(optional)</span></label>
          <textarea id="message" name="message" placeholder="Practice areas, current workflow, what you would like Quimigrate.AI to handle..." value={values.message} onChange={(e) => setField('message', e.target.value)} />
        </div>
      </div>
      <button className="btn btn-primary" type="submit" style={{ width: '100%', marginTop: 24 }}>Request firm access →</button>
      <p className="form-note">By submitting, you agree to be contacted by the Quimigrate team. We never share your information.</p>
      <div className={`success-box ${success ? 'show' : ''}`} role="status">
        Thank you — your intake request is ready. Connect this form to Netlify Forms, Formspree, HubSpot, Zapier, or your CRM endpoint to receive live submissions.
      </div>
    </form>
  );
}
