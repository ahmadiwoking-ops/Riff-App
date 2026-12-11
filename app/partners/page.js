import PageShell from '../components/PageShell';
import PartnerForm from '../components/PartnerForm';

export const metadata = {
  title: 'Partners - Riff',
  description: 'Bring people to Riff and earn commission. Apply to the Riff partner programme for creators, community organisers and event hosts.',
};

const H2 = { fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 600, color: 'var(--text-primary)', marginTop: 40, marginBottom: 12 };
const P = { marginBottom: 16 };
const LI = { marginBottom: 8 };
const UL = { marginBottom: 16, paddingLeft: 22 };
const B = { color: 'var(--text-primary)' };
const BUTTON = { display: 'inline-block', background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)', color: '#fff', fontWeight: 700, fontSize: 17, padding: '14px 26px', borderRadius: 999, textDecoration: 'none', margin: '8px 0 8px' };
const STEP = { display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 16 };
const NUM = { flex: '0 0 32px', height: 32, borderRadius: 16, background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', color: '#fff', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' };

const STEPS = [
  ['Apply', 'Fill in the short form below. We read every application.'],
  ['Get approved', 'We reply by email, agree your commission rate and payment terms with you, and answer any questions.'],
  ['Get your code', 'You receive your own referral code, plus images and words you can use.'],
  ['Share it', 'People enter your code when they create their Riff account in the app.'],
  ['Earn', 'You earn commission when people who joined with your code choose a paid plan.'],
];

export default function Partners() {
  return (
    <PageShell title="Grow with Riff" subtitle="PARTNERS" accent="#EC4899">
      <p style={P}>Riff helps people understand each other before they see each other: real conversation first, then the reveal. If you have an audience or a community who would love that, we would like to work with you.</p>
      <p style={P}>Our partner programme rewards collaborators who bring new people to Riff. You get your own referral code, and you earn commission when the people who sign up with it choose a paid plan.</p>
      <a href="#apply" style={BUTTON}>Apply to partner &rarr;</a>

      <h2 style={H2}>Who it is for</h2>
      <ul style={UL}>
        <li style={LI}><strong style={B}>Creators</strong> on Instagram, TikTok, YouTube, X or podcasts who talk about friendship, dating, debate or personal growth.</li>
        <li style={LI}><strong style={B}>Community organisers</strong> running clubs, societies, Discord servers or local groups.</li>
        <li style={LI}><strong style={B}>Event hosts</strong> putting on socials, debate nights or meet-ups.</li>
        <li style={LI}><strong style={B}>Coaches and writers</strong> whose audience is looking for deeper connection.</li>
      </ul>

      <h2 style={H2}>How it works</h2>
      {STEPS.map(([t, d], i) => (
        <div key={t} style={STEP}>
          <div style={NUM}>{i + 1}</div>
          <div><strong style={B}>{t}.</strong> {d}</div>
        </div>
      ))}

      <h2 style={H2}>Commission</h2>
      <p style={P}>Commission is paid on the subscriptions of people who join with your code. Rates depend on your audience and how you work with us, so we agree them with each partner individually before you start.</p>

      <h2 style={H2}>What we ask of partners</h2>
      <ul style={UL}>
        <li style={LI}>Be honest about Riff. No made-up claims, fake reviews or spam.</li>
        <li style={LI}>Label your posts clearly as ads or affiliate content, in line with UK advertising rules (ASA and CMA guidance).</li>
        <li style={LI}>Riff is for adults, so only promote it to audiences aged 18 and over.</li>
        <li style={LI}>Follow the rules of the platforms you post on, and our community guidelines.</li>
      </ul>

      <h2 style={H2} id="apply">Apply</h2>
      <p style={P}>Tell us a little about you and how you would share Riff. It takes about two minutes.</p>
      <div style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)', color: '#fff', borderRadius: 20, padding: 4, marginBottom: 16 }}>
        <PartnerForm />
      </div>
      <p style={{ ...P, fontSize: 14 }}>Prefer email? Write to <a href="mailto:admin@riff-app.co.uk?subject=Riff%20partners">admin@riff-app.co.uk</a> with the subject &ldquo;Partners&rdquo;.</p>
    </PageShell>
  );
}
