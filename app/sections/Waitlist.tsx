'use client'

import { useState } from 'react'

export function Waitlist() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', location: '', subject: '', message: '' })

  // ── DO NOT MODIFY ───────────────────────────────────────────────────────────
  // Posts to the Google Apps Script endpoint backing the waitlist sheet.
  // The endpoint URL, request shape and field names must stay exactly as-is.
  const handleSubmit = async () => {
    if (!form.email) return
    try {
      await fetch('https://script.google.com/macros/s/AKfycbyJAay4Xb_ObRyPegKXy_U_NaXQA61YqM96yOVSR06JNSv5KOr3dxlMhPQm2sdig0I0Sw/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
    } catch (e) {
      console.error(e)
    }
    setSubmitted(true)
  }
  // ── END DO NOT MODIFY ───────────────────────────────────────────────────────

  return (
    <section className="section hairline" id="waitlist">
      <div className="shell-narrow">
        <div className="center-block">
          <span className="eyebrow">Early access</span>
          <h2 className="section-head">Join the PL1 waitlist</h2>
          <p className="lede">
            Working with physiotherapists, clinics, sports and performance teams ahead of launch.
          </p>
        </div>

        {submitted ? (
          <div className="form-success">
            <span className="success-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m4 12.5 5.5 5.5L20 7" />
              </svg>
            </span>
            <h3>You&apos;re on the list</h3>
            <p className="prose">We&apos;ll be in touch when PL1 is ready for early access.</p>
          </div>
        ) : (
          <div className="card form-card">
            <div className="field-grid">
              <div className="field">
                <label htmlFor="wl-name">Name</label>
                <input id="wl-name" name="name" autoComplete="name" placeholder="Kyle Smith" value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="field">
                <label htmlFor="wl-email">Email *</label>
                <input id="wl-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>

            <div className="field-grid">
              <div className="field">
                <label htmlFor="wl-location">Location</label>
                <input id="wl-location" name="location" placeholder="City / Country" value={form.location}
                  onChange={e => setForm({ ...form, location: e.target.value })} />
              </div>
              <div className="field">
                <label htmlFor="wl-subject">Who you are</label>
                <input id="wl-subject" name="subject" placeholder="Clinician / Investor / Researcher" value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })} />
              </div>
            </div>

            <div className="field">
              <label htmlFor="wl-message">Tell us about yourself</label>
              <textarea id="wl-message" name="message"
                placeholder="Briefly describe your setting and how movement analytics could help you"
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })} />
            </div>

            <div className="form-actions">
              <button onClick={handleSubmit} className="btn btn-primary">
                Submit
              </button>
              <p className="form-note">Email is the only required field.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
