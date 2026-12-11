'use client';

import { useState } from 'react';
import Image from 'next/image';
import { APP_STORE_URL, PLAY_STORE_URL } from './components/app-links';

const STAGES = [
  { num: '01', title: 'Answer questions', desc: '25 questions across values, goals, perspectives, and communication style. No scrolling profiles — just honest answers.', icon: '💭', color: '#8B5CF6' },
  { num: '02', title: 'Get matched', desc: 'Our algorithm finds people who think like you — not look like you. Every match comes with a compatibility score and a breakdown of why.', icon: '✦', color: '#EC4899' },
  { num: '03', title: 'Riff in text and voice', desc: 'Message and send voice notes from the first moment. No photos, no real names — just personality and shared ideas.', icon: '💬', color: '#F59E0B' },
  { num: '04', title: 'The reveal', desc: 'When you both tap ready, you each take a live selfie and they appear at the same moment. No power imbalance. That photo becomes your profile picture.', icon: '📸', color: '#22D3EE' },
  { num: '05', title: 'Video, or a graceful goodbye', desc: 'If you both want to, unlock video and meet properly. If not, fade — end it with your own message, or let Riff write a gentle goodbye for you.', icon: '📹', color: '#84CC16' },
];

const FEATURES = [
  {
    mode: 'Debate', icon: '◈', color: '#8B5CF6',
    tagline: 'Five specialists. One impartial judge.',
    desc: 'Argue a subject with someone who actually knows it and will concede a point when you earn it — then have a separate judge read the whole thing and score who argued better. Speak your side aloud or type it, in any language.',
    highlights: ['Religion, political philosophy, AI, evidence — or anything, with Vera', 'Scored on engagement, concession, progression, evidence and conduct', 'Speak your argument; they always reply in writing', '50 free debate messages, then 2 credits each'],
  },
  {
    mode: 'Deep Connection', icon: '◎', color: '#22D3EE',
    tagline: 'One person. Meaningful growth.',
    desc: 'Matched with someone who complements your goals and skills. Talk by text and voice, reveal your faces at the same moment, then unlock video. Built for finding mentors, collaborators, and people who genuinely help you grow.',
    highlights: ['Compatibility-based matching on goals and values', 'Voice exchange to test if ideas align', 'Mutual photo reveal — equal and simultaneous', 'Fade gracefully — end a connection kindly, or let Riff write the goodbye'],
  },
  {
    mode: 'Friend Circle', icon: '◍', color: '#84CC16',
    tagline: 'Four people. Shared ambition.',
    desc: 'Matched with 4 like-minded people who share your interests and drive. Group conversations, games, and challenges reveal who you click with — before you ever see a face. Built for building a support network that pushes you forward.',
    highlights: ['Matched on shared topics and complementary strengths', 'Group games that reveal personality and values', 'Circle chat for ideas, support, and accountability', 'Grow together with people on a similar path'],
  },
];

const SAFETY = [
  { icon: '🛡', title: 'ID verified', desc: 'Government ID + live selfie match. Every user is confirmed real.' },
  { icon: '🟢', title: 'Trust score', desc: 'Green, yellow, or red indicator. Cross-references claims against verified data.' },
  { icon: '🤖', title: 'AI companions', desc: 'AI-powered companions keep you engaged while we find your real connections. Fully transparent.' },
  { icon: '⚑', title: 'Real-time safety', desc: '7-layer detection system monitors for harmful behaviour and protects every user.' },
  { icon: '🔐', title: 'Encrypted', desc: 'Photos and voice messages are encrypted in transit and at rest, and never sold or shared.' },
  { icon: '👁', title: 'Liveness detection', desc: 'Photos require in-app capture with blink and head-turn verification. No catfishing.' },
];

const PRICING = [
  {
    tier: 'Riff Single', priceM: '5.99', priceY: '34.99', color: '#EC4899', desc: '1 deep connection',
    features: ['1 Deep Connection', '1 Friend Circle', '\u{1F7E2} Green verification included', 'Voice notes and photo sharing', '5 AI companions included'],
    cta: 'Get started', yearLabel: '/year',
  },
  {
    tier: 'Explorer', priceM: '8.99', priceY: '44.99', color: '#22D3EE', desc: 'More connections', popular: true,
    features: ['2 Deep Connections', '3 Friend Circles', '\u{1F7E2} Green verification included', 'Local circles by county', 'AI Companions included'],
    cta: 'Start exploring', yearLabel: '/year',
  },
  {
    tier: 'Inner Circle', priceM: '9.99', priceY: '79.99', color: '#F59E0B', desc: 'Full experience',
    features: ['Unlimited connections over time', 'Five at a time, so you can go deep', 'Unlimited Friend Circles', '\u{1F7E2} Green verification included', 'Parallel Lives'],
    cta: 'Go all in', yearLabel: '/year',
  },
];

// Rendered on its own row beneath the three plans.
const COMPANION_PLAN = {
  tier: 'AI Companions', priceM: '7.99', priceY: '49.99', color: '#8B5CF6', desc: 'Companions only',
  features: ['25 AI companions', '500 messages a month', 'Debate costs 2 credits a message', 'Voice responses', 'Games and reflective mode', 'Included with Explorer and Inner Circle'],
  cta: 'Start chatting', yearLabel: '/year',
};

const FAQS = [
  { q: 'How is Riff different from other social apps?', a: 'Most social apps show you a profile and ask you to judge in seconds. Riff shows you nothing — you connect through questions, text, and voice before you ever see a face. By the time the photo reveal happens, you already know if you click. It\'s connection first, appearance second.' },
  { q: 'What can I use Riff for?', a: 'Riff has two modes: Deep Connection (for finding a mentor, collaborator, or meaningful 1:1 connection) and Friend Circle (for finding a group of 4 like-minded people). Many users use both simultaneously to build a network of genuine connections.' },
  { q: 'What are AI Companions?', a: 'While we search for your real connections, you can chat with AI companions that help you explore the app and discover what matters to you in a conversation. It\'s fully transparent — you\'ll always know it\'s AI, and it naturally fades when your real connections arrive.' },
  { q: 'How do you prevent catfishing?', a: 'Every user submits a government ID and takes a live selfie with liveness detection (blink and head-turn prompts). Photos in the app require in-app capture and pass reverse image search. Your Trust Score is visible to your connections.' },
  { q: 'What if I don\'t connect with my match after the reveal?', a: 'Both people independently choose \'Continue\' or \'Let it fade.\' If either person chooses to fade, the connection closes gracefully. Neither person knows who made the choice. No blame, no awkwardness.' },
  { q: 'Is my data safe?', a: 'Photos and voice messages are encrypted in transit and at rest. Your verified identity is never shared with other users — they only see your Trust Score colour. We comply with GDPR, California privacy laws, and the EU AI Act.' },
  { q: 'How much does it cost?', a: 'Everyone starts with a 7-day free trial. Riff Single is £5.99/mo or £34.99/year, Explorer £8.99/mo or £44.99/year, and Inner Circle £9.99/mo or £79.99/year. AI Companions on their own are £7.99/mo or £49.99/year, and are included with Explorer and Inner Circle. Riff Single includes 5 companions.' },
];

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function Home() {
  const [mobileNav, setMobileNav] = useState(false);
  const [faqOpen, setFaqOpen] = useState(-1);
  const [billing, setBilling] = useState('monthly');

  const NAV_ITEMS = [
    { label: 'How it works', id: 'how' },
    { label: 'Features', id: 'features' },
    { label: 'Safety', id: 'safety' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'FAQ', id: 'faq' },
  ];

  return (
    <>
      {/* ═══ NAVIGATION ═══ */}
      <nav className="nav">
        <div className="nav-inner">
          <a className="nav-logo" onClick={() => scrollTo('hero')}>
            <Image src="/logo.png" alt="Riff" width={32} height={32} style={{ borderRadius: 8 }} />
            <span className="nav-logo-text">Riff</span>
          </a>
          <div className="nav-links">
            {NAV_ITEMS.map((n) => (
              <button key={n.id} className="nav-link" onClick={() => scrollTo(n.id)}>{n.label}</button>
            ))}
            <a href="/community" className="nav-link" style={{ textDecoration: 'none' }}>Discord</a> <a href="/partners" className="nav-link" style={{ textDecoration: 'none' }}>Partners</a>
            <a href="/download" className="btn-primary" style={{ padding: '10px 24px', fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>Download app</a>
          </div>
          <button className="nav-hamburger" onClick={() => setMobileNav(!mobileNav)}>
            <span /><span /><span />
          </button>
        </div>
        <div className={`nav-mobile ${mobileNav ? 'open' : ''}`}>
          {NAV_ITEMS.map((n) => (
            <button key={n.id} className="nav-link" onClick={() => { scrollTo(n.id); setMobileNav(false); }} style={{ textAlign: 'left', padding: '12px 0' }}>{n.label}</button>
          ))}
          <a href="/community" className="nav-link" onClick={() => setMobileNav(false)} style={{ display: 'block', textAlign: 'left', padding: '12px 0', textDecoration: 'none' }}>Discord</a> <a href="/partners" className="nav-link" onClick={() => setMobileNav(false)} style={{ display: 'block', textAlign: 'left', padding: '12px 0', textDecoration: 'none' }}>Partners</a>
          <a href="/download" onClick={() => setMobileNav(false)} className="btn-primary" style={{ marginTop: 8, width: '100%', padding: 12, textDecoration: 'none', display: 'block', textAlign: 'center', boxSizing: 'border-box' }}>Download app</a>
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section id="hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: 600, height: 600, background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="section" style={{ paddingTop: 100, paddingBottom: 100 }}>
          <div className="hero-grid" style={{ display: 'flex', alignItems: 'center', gap: 60 }}>
            <div style={{ flex: 1 }}>
              <div className="section-label gradient-text">The connection app</div>
              <h1 className="hero-title" style={{ fontFamily: 'var(--font-heading)', fontSize: 52, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-1.5px', marginBottom: 20 }}>
                Understand someone<br /><span className="gradient-text">before you see them.</span>
              </h1>
              <p className="section-sub" style={{ marginBottom: 32 }}>
                Riff connects you through questions, voice, and trust — not photos and profiles. Find mentors, collaborators, and real friendships with people who help you grow.
              </p>
              <div className="hero-btns" style={{ display: 'flex', gap: 12 }}>
                <a href="/try-bot" className="btn-primary" style={{ display: "inline-block", textDecoration: "none" }}>Try Riff Demo Free</a>
                <a href="/bot-connection" className="btn-outline" style={{ display: "inline-block", textDecoration: "none" }}>Meet the AI companions</a>
              </div>
              <div className="hero-stats" style={{ display: 'flex', gap: 24, marginTop: 32 }}>
                {[['25 Questions', 'Deep matching'], ['4-Layer', 'Compatibility score'], ['3-Tier', 'ID verification']].map((s, i) => (
                  <div key={i}>
                    <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-heading)' }}>{s[0]}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>{s[1]}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hide-mobile" style={{ flex: 0.7, display: 'flex', justifyContent: 'center' }}>
              <div className="phone-frame">
                <div className="phone-screen">
                  <div style={{ padding: '16px 16px 10px', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Image src="/logo.png" alt="" width={20} height={20} style={{ borderRadius: 5 }} />
                      <span style={{ fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Riff</span>
                    </div>
                  </div>
                  <div style={{ padding: 12, flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ textAlign: 'center', margin: '8px 0' }}>
                      <span style={{ fontSize: 9, color: 'var(--text-dim)', background: '#1a1f30', padding: '3px 10px', borderRadius: 10 }}>A new riff found</span>
                    </div>
                    <div style={{ alignSelf: 'flex-start', background: 'var(--bg-surface)', padding: '8px 12px', borderRadius: '12px 12px 12px 4px', fontSize: 11, lineHeight: 1.5, maxWidth: '85%', color: '#CBD5E1' }}>
                      hey. your answer about what drives you forward really stayed with me. what made you choose that one?
                    </div>
                    <div style={{ alignSelf: 'flex-end', background: 'var(--cyan)', padding: '8px 12px', borderRadius: '12px 12px 4px 12px', fontSize: 11, lineHeight: 1.5, maxWidth: '85%', color: '#000' }}>
                      I think because when someone just gets your vision without explanation... that&apos;s everything.
                    </div>
                    <div style={{ alignSelf: 'flex-start', background: 'var(--bg-surface)', padding: '8px 12px', borderRadius: '12px 12px 12px 4px', fontSize: 11, lineHeight: 1.5, maxWidth: '85%', color: '#CBD5E1' }}>
                      hmm. yeah. there&apos;s something powerful about meeting someone who sees the same path you do.
                    </div>
                    <div style={{ alignSelf: 'flex-start', background: 'var(--bg-surface)', padding: '8px 12px', borderRadius: '12px 12px 12px 4px', fontSize: 10, lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      sorry that was a lot for a second message lol
                    </div>
                  </div>
                  <div style={{ padding: '8px 12px', borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
                    <div style={{ flex: 1, height: 32, borderRadius: 10, background: 'var(--bg-surface)', border: '1px solid var(--border)' }} />
                    <div style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: '#fff' }}>→</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ DEBATE ═══ */}
      <section id="debate" style={{ background: "linear-gradient(180deg, #050816 0%, #0c0a1f 100%)" }}>
        <div className="section">
          <div style={{ display: "inline-block", padding: "5px 13px", borderRadius: 999, marginBottom: 16, background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.35)", fontSize: 11.5, fontWeight: 700, color: "#F59E0B", letterSpacing: 0.5 }}>NEW</div>
          <h2 className="section-title">Think you can win the argument?</h2>
          <p className="section-sub" style={{ marginBottom: 36, maxWidth: 620 }}>Pick a subject, pick your side, and argue it out with someone who knows the material and will not simply agree with you. Then a separate judge reads every word and says who made the better case.</p>

          <div style={{ display: "flex", gap: 26, flexWrap: "wrap", alignItems: "center" }}>
            <div style={{ flex: "1 1 280px", minWidth: 260 }}>
              {[["Five specialists", "Religion, politics, AI, evidence — and one who will take on anything."], ["Any language", "Argue in whatever you think in. Speak it aloud if you prefer."], ["An impartial judge", "Scores both sides on five things, and will tell you when you won."]].map(function (row) {
                return (
                  <div key={row[0]} style={{ marginBottom: 18 }}>
                    <div style={{ fontSize: 15.5, fontWeight: 700, color: "#F0ECE5", marginBottom: 4 }}>{row[0]}</div>
                    <div style={{ fontSize: 13.5, color: "#8B8B96", lineHeight: 1.65 }}>{row[1]}</div>
                  </div>
                );
              })}
              <a href="/debate" className="btn-primary" style={{ display: "inline-block", marginTop: 8, padding: "13px 26px", borderRadius: 999, textDecoration: "none", fontSize: 14.5 }}>See how Debate works →</a>
            </div>

            <div style={{ flex: "1 1 300px", display: "flex", gap: 14, justifyContent: "center" }}>
              {["/debate/debate-companions.jpg", "/debate/debate-exchange.jpg"].map(function (src, i) {
                return (
                  <div key={src} style={{ flex: 1, maxWidth: 230, borderRadius: 18, overflow: "hidden", border: "1px solid rgba(139,92,246,0.3)", boxShadow: "0 16px 44px rgba(0,0,0,0.6)", transform: i ? "translateY(18px)" : "none" }}>
                    <Image src={src} alt="Debate in Riff" width={640} height={1300} style={{ width: "100%", height: "auto", display: "block" }} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      {/* ═══ HOW IT WORKS ═══ */}
      <section id="how" style={{ background: '#080B14' }}>
        <div className="section">
          <div className="section-label" style={{ color: 'var(--purple)' }}>How Riff works</div>
          <h2 className="section-title">Five stages to a real connection</h2>
          <p className="section-sub" style={{ marginBottom: 48 }}>No scrolling profiles. No judging photos. You earn the reveal through genuine conversation.</p>
          <div>
            {STAGES.map((s, i) => (
              <div key={i} className="stage-row" style={{ display: 'flex', gap: 24, alignItems: 'flex-start', padding: '28px 0', borderTop: i === 0 ? 'none' : '1px solid var(--border)' }}>
                <div style={{ minWidth: 60 }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: 32, fontWeight: 800, color: s.color, opacity: 0.3 }}>{s.num}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    <span style={{ fontSize: 22 }}>{s.icon}</span>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 600 }}>{s.title}</h3>
                  </div>
                  <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 500 }}>{s.desc}</p>
                </div>
                <div className="hide-mobile" style={{ width: 4, height: 60, borderRadius: 2, background: s.color, opacity: 0.4 }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section id="features" style={{ background: 'linear-gradient(180deg, #080B14 0%, #0a0e1a 100%)' }}>
        <div className="section">
          <div className="section-label" style={{ color: 'var(--pink)' }}>Two ways to connect</div>
          <h2 className="section-title">Deep bonds or friend groups. You choose.</h2>
          <p className="section-sub" style={{ marginBottom: 48 }}>Run both modes simultaneously. Find meaningful connections and build real friendships in the same app.</p>
          <div className="grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {FEATURES.map((f, i) => (
              <div key={i} className="glass" style={{ padding: 28, position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: f.color }} />
                <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 700, marginBottom: 4, color: f.color }}>{f.mode}</div>
                <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>{f.tagline}</div>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>{f.desc}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {f.highlights.map((h, hi) => (
                    <div key={hi} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#CBD5E1' }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: f.color, flexShrink: 0 }} />
                      {h}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SAFETY ═══ */}
      <section id="safety" style={{ background: 'var(--bg-primary)' }}>
        <div className="section">
          <div className="section-label" style={{ color: 'var(--green)' }}>Trust and safety</div>
          <h2 className="section-title">No fakes. No filters. No shortcuts.</h2>
          <p className="section-sub" style={{ marginBottom: 48 }}>Every person on Riff is verified. Every conversation is protected. Every connection is earned.</p>
          <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {SAFETY.map((s, i) => (
              <div key={i} className="glass" style={{ padding: 24 }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 16, fontWeight: 600, marginBottom: 6 }}>{s.title}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ AI COMPANIONS ═══ */}
      <section style={{ background: 'linear-gradient(180deg, var(--bg-primary) 0%, #0a0520 50%, var(--bg-primary) 100%)' }}>
        <div className="section" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: 640, margin: '0 auto' }}>
            <div className="section-label" style={{ color: 'var(--amber)' }}>AI Companions</div>
            <h2 className="section-title" style={{ margin: '0 auto 16px' }}>Never alone while you wait</h2>
            <p style={{ fontSize: 17, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32 }}>
              While we search for your ideal connections, you can chat with AI companions to explore the app and discover what matters to you. Fully transparent — you&apos;ll always know — and they fade naturally when the real connections arrive.
            </p>
            <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
              {[
                { label: '25 unique personas', sub: 'Diverse personalities, backgrounds, and communication styles' },
                { label: 'Mentoring and friendship', sub: 'Real conversations that feel like talking to an actual person' },
                { label: 'Always safe', sub: '7-layer safety system detects and handles harmful interactions' },
              ].map((p, i) => (
                <div key={i} className="glass" style={{ padding: '20px 24px', flex: '1 1 180px', maxWidth: 220, textAlign: 'left' }}>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{p.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.5 }}>{p.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ PRICING ═══ */}
      <section id="pricing" style={{ background: 'var(--bg-primary)' }}>
        <div className="section">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label" style={{ color: 'var(--cyan)' }}>Pricing</div>
            <h2 className="section-title" style={{ margin: '0 auto 16px' }}>Plans from £5.99/month. Start free for 7 days.</h2>
            <p style={{ fontSize: 15, color: '#8B8B96', maxWidth: 560, margin: '0 auto 24px', lineHeight: 1.6 }}>Download the app and try a Deep Connection free for 7 days from sign-up — no card needed. After that you can still read your conversations; subscribe to keep messaging.</p>
            <div className="pricing-toggle">
              <button className={billing === 'monthly' ? 'active' : ''} onClick={() => setBilling('monthly')}>Monthly</button>
              <button className={billing === 'yearly' ? 'active' : ''} onClick={() => setBilling('yearly')}>
                Yearly <span style={{ fontSize: 11, color: 'var(--green)', marginLeft: 4 }}>Save up to 58%</span>
              </button>
            </div>
          </div>
          <div className="grid-3 pricing-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {PRICING.map((p, i) => {
              const price = billing === 'monthly' ? p.priceM : p.priceY;
              return (
                <div key={i} className="glass" style={{ padding: 28, position: 'relative', border: p.popular ? '1.5px solid rgba(34,211,238,0.3)' : undefined }}>
                  {p.popular && <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', fontSize: 11, fontWeight: 600, padding: '4px 14px', borderRadius: 20, background: 'var(--gradient)', color: '#fff', whiteSpace: 'nowrap' }}>Most popular</div>}
                  <div style={{ fontSize: 14, fontWeight: 600, color: p.color, marginBottom: 4 }}>{p.tier}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 16 }}>{p.desc}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
                  <div>
                        <>
                          <span style={{ fontFamily: 'var(--font-heading)', fontSize: 40, fontWeight: 800 }}>£{price}</span>
                          <span style={{ fontSize: 14, color: 'var(--text-dim)' }}>{billing === 'yearly' ? (p.yearLabel || '/mo') : '/mo'}</span>
                        </>
                      </div>
                  </div>
                  {billing === 'yearly' && (
                    <div style={{ fontSize: 12, color: 'var(--green)', marginBottom: 8 }}>Billed annually</div>
                  )}
                  <div style={{ height: 1, background: 'var(--border)', margin: '16px 0' }} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
                    {p.features.map((f, fi) => (
                      <div key={fi} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 13, color: '#CBD5E1' }}>
                        <span style={{ color: p.color, fontSize: 14, marginTop: 1 }}>✓</span>
                        {f}
                      </div>
                    ))}
                  </div>
                  <a href="/get-started" className={p.popular ? 'btn-primary' : 'btn-outline'} style={{ width: '100%', padding: 12, fontSize: 13, textDecoration: 'none' }}>{p.cta}</a>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 16 }}>
            <div className="glass" style={{ padding: 28, width: '100%', maxWidth: 360 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: COMPANION_PLAN.color, marginBottom: 4 }}>{COMPANION_PLAN.tier}</div>
              <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 16 }}>{COMPANION_PLAN.desc}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: 40, fontWeight: 800 }}>£{billing === 'monthly' ? COMPANION_PLAN.priceM : COMPANION_PLAN.priceY}</span>
                <span style={{ fontSize: 14, color: 'var(--text-dim)' }}>{billing === 'yearly' ? COMPANION_PLAN.yearLabel : '/mo'}</span>
              </div>
              {billing === 'yearly' && (
                <div style={{ fontSize: 12, color: 'var(--green)', marginBottom: 8 }}>Billed annually</div>
              )}
              <div style={{ height: 1, background: 'var(--border)', margin: '16px 0' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
                {COMPANION_PLAN.features.map((f, fi) => (
                  <div key={fi} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 13, color: '#CBD5E1' }}>
                    <span style={{ color: COMPANION_PLAN.color, fontSize: 14, marginTop: 1 }}>✓</span>
                    {f}
                  </div>
                ))}
              </div>
              <a href="/get-started" className="btn-outline" style={{ width: '100%', padding: 12, fontSize: 13, textDecoration: 'none' }}>{COMPANION_PLAN.cta}</a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section id="faq" style={{ background: '#080B14' }}>
        <div className="section">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label" style={{ color: 'var(--purple)' }}>FAQ</div>
            <h2 className="section-title">Common questions</h2>
          </div>
          <div style={{ maxWidth: 700, margin: '0 auto' }}>
            {FAQS.map((f, i) => (
              <div key={i} className="faq-item" onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}>
                <div className="faq-question">
                  <h3>{f.q}</h3>
                  <div className="faq-toggle" style={{ transform: faqOpen === i ? 'rotate(45deg)' : 'none' }}>+</div>
                </div>
                {faqOpen === i && <div className="faq-answer">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section style={{ background: 'var(--bg-primary)' }}>
        <div className="section" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: 600, margin: '0 auto', padding: '48px 32px', borderRadius: 28, background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(34,211,238,0.08))', border: '1px solid var(--border)' }}>
            <Image src="/logo.png" alt="Riff" width={56} height={56} style={{ borderRadius: 14, marginBottom: 20 }} />
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 32, fontWeight: 700, marginBottom: 12, letterSpacing: '-0.5px' }}>Ready to riff?</h2>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 28 }}>
              Start from £5.99/month. Answer questions. Discover someone who helps you grow.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>🍎 App Store</a> <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block', marginLeft: 10 }}>▶ Google Play</a>
              <button className="btn-primary" style={{ background: 'linear-gradient(135deg, #22D3EE, #3B82F6)' }}>▶ Google Play</button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer style={{ borderTop: '1px solid var(--border)', background: '#030610' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px 32px' }}>
          <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 40 }}>
            <div className="footer-brand">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Image src="/logo.png" alt="Riff" width={28} height={28} style={{ borderRadius: 7 }} />
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 800 }}>Riff</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.7, maxWidth: 280 }}>
                Understand someone before you see them. Real connections through questions, voice, and trust.
              </p>
            </div>
            {[
              { title: 'Product', links: [
                { label: 'How it works', href: '/how-it-works' },
                { label: 'Deep Connection', href: '/deep-connection' },
                { label: 'Friend Circle', href: '/friend-circle' },
                { label: 'AI Companions', href: '/bot-connection' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Safety', href: '/safety' },
                { label: 'Discord community', href: '/community' },
              ]},
              { title: 'Company', links: [
                { label: 'About us', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Careers', href: '/careers' },
                { label: 'Press', href: '/press' },
                { label: 'Contact', href: '/contact' },
              ]},
              { title: 'Legal', links: [
                { label: 'Privacy policy', href: '/privacy-policy' },
                { label: 'Terms of service', href: '/terms-of-service' },
                { label: 'Cookie policy', href: '/cookie-policy' },
                { label: 'GDPR', href: '/gdpr' },
                { label: 'AI transparency', href: '/ai-transparency' },
                { label: 'Acceptable use', href: '/acceptable-use-policy' },
                { label: 'Law enforcement', href: '/law-enforcement' },
                { label: 'Refund policy', href: '/refund-policy' },
              ]},
            ].map((col, i) => (
              <div key={i}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14, color: 'var(--text-secondary)' }}>{col.title}</div>
                {col.links.map((l, li) => (
                  <a key={li} href={l.href} style={{ display: 'block', fontSize: 13, color: 'var(--text-dim)', padding: '5px 0', textDecoration: 'none' }}>{l.label}</a>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ fontSize: 12, color: '#475569' }}>© 2026 Riff. All rights reserved.</div>
            <div style={{ display: 'flex', gap: 16 }}>
              {['Twitter', 'Instagram', 'TikTok', 'LinkedIn'].map((s, i) => (
                <span key={i} style={{ fontSize: 12, color: '#475569', cursor: 'pointer' }}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
