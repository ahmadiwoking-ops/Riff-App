'use client';
// Partner application form. Sends to the Riff backend, which saves it and emails the team.
import { useEffect, useRef, useState } from 'react';
import { API_URL } from './community-config';

const FIELD = {
  width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.35)',
  background: 'rgba(255,255,255,0.12)', color: '#fff', fontSize: 16, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
};
const LABEL = { display: 'block', fontSize: 14, fontWeight: 600, margin: '14px 0 6px', color: '#fff' };
const SIZES = ['Under 1,000', '1,000 to 10,000', '10,000 to 100,000', 'Over 100,000', 'In person / events'];
const EMPTY = { name: '', email: '', platform: '', audience: '', message: '', adult: false, website: '' };

export default function PartnerForm() {
  const opened = useRef(Date.now());
  const [enabled, setEnabled] = useState(null);
  const [f, setF] = useState(EMPTY);
  const [state, setState] = useState({ busy: false, sent: false, error: '' });

  useEffect(() => {
    fetch(API_URL + '/api/partners/status')
      .then((r) => (r.ok ? r.json() : { enabled: false }))
      .then((d) => setEnabled(!!d.enabled))
      .catch(() => setEnabled(false));
  }, []);

  if (enabled === null) return <p style={{ padding: 20, color: '#fff' }}>Loading{'\u2026'}</p>;
  if (enabled === false) {
    return (
      <div style={{ padding: 20, color: '#fff', lineHeight: 1.6 }}>
        Applications are opening shortly. In the meantime, email{' '}
        <a href="mailto:admin@riff-app.co.uk?subject=Riff%20partners" style={{ color: '#fff', textDecoration: 'underline' }}>admin@riff-app.co.uk</a>
        {' '}with the subject {'\u201C'}Partners{'\u201D'} and tell us a little about you.
      </div>
    );
  }

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  async function send(e) {
    e.preventDefault();
    setState({ busy: true, sent: false, error: '' });
    try {
      const r = await fetch(API_URL + '/api/partners/apply', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, openedMs: Date.now() - opened.current }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Something went wrong. Please try again.');
      setState({ busy: false, sent: true, error: '' });
      setF(EMPTY);
    } catch (err) {
      setState({ busy: false, sent: false, error: err.message });
    }
  }

  if (state.sent) {
    return <div style={{ padding: 20, color: '#fff', fontSize: 17, lineHeight: 1.6 }}>Thank you! We have your application and will reply by email.</div>;
  }

  return (
    <form onSubmit={send} style={{ padding: 20 }}>
      <label style={LABEL} htmlFor="p-name">Your name</label>
      <input id="p-name" style={FIELD} value={f.name} onChange={set('name')} maxLength={60} required />
      <label style={LABEL} htmlFor="p-email">Email</label>
      <input id="p-email" type="email" style={FIELD} value={f.email} onChange={set('email')} maxLength={120} required />
      <label style={LABEL} htmlFor="p-platform">Where would you share Riff?</label>
      <input id="p-platform" style={FIELD} value={f.platform} onChange={set('platform')} maxLength={200} placeholder="e.g. Instagram @yourname, a Discord server, monthly socials in Leeds" required />
      <label style={LABEL} htmlFor="p-audience">Audience size</label>
      <select id="p-audience" style={FIELD} value={f.audience} onChange={set('audience')} required>
        <option value="" disabled>Choose one</option>
        {SIZES.map((s) => <option key={s} value={s} style={{ color: '#000' }}>{s}</option>)}
      </select>
      <label style={LABEL} htmlFor="p-message">How would you promote Riff?</label>
      <textarea id="p-message" style={{ ...FIELD, minHeight: 110, resize: 'vertical' }} value={f.message} onChange={set('message')} maxLength={1500} required />
      <input type="text" name="website" value={f.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} />
      <label style={{ ...LABEL, display: 'flex', gap: 10, alignItems: 'center', fontWeight: 500 }}>
        <input type="checkbox" checked={f.adult} onChange={set('adult')} required /> I am 18 or over
      </label>
      {state.error ? <p style={{ color: '#FFE4E6', background: 'rgba(0,0,0,0.25)', padding: 10, borderRadius: 10, marginTop: 12 }}>{state.error}</p> : null}
      <button type="submit" disabled={state.busy} style={{ marginTop: 16, width: '100%', padding: 14, borderRadius: 999, border: 'none', background: '#fff', color: '#5B21B6', fontWeight: 800, fontSize: 16, cursor: state.busy ? 'default' : 'pointer' }}>
        {state.busy ? 'Sending\u2026' : 'Send application'}
      </button>
    </form>
  );
}
