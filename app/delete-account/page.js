import PageShell from '../components/PageShell';

export const metadata = {
  title: 'Delete your account - Riff',
  description: 'How to delete your Riff account and data, what is deleted and what we keep.',
};

const H2 = { fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 600, color: 'var(--text-primary)', marginTop: 40, marginBottom: 12 };
const P = { marginBottom: 16 };
const LI = { marginBottom: 8 };
const UL = { marginBottom: 16, paddingLeft: 22 };
const B = { color: 'var(--text-primary)' };

export default function DeleteAccount() {
  return (
    <PageShell title="Delete your Riff account" subtitle="YOUR DATA">
      <p style={P}>This page explains how to delete your account in the Riff app by Riff Apps Limited, and what happens to your data.</p>

      <h2 style={H2}>Option 1: in the app</h2>
      <ul style={UL}>
        <li style={LI}>Open Riff and go to your <strong style={B}>Profile</strong>, then <strong style={B}>Settings</strong>.</li>
        <li style={LI}>Tap <strong style={B}>Delete account</strong> and confirm.</li>
        <li style={LI}>Your account is deleted straight away and you are signed out.</li>
      </ul>

      <h2 style={H2}>Option 2: by email</h2>
      <p style={P}>If you can no longer use the app, email <a href="mailto:privacy@riff-app.co.uk?subject=Delete%20my%20account">privacy@riff-app.co.uk</a> from the email address on your Riff account, with the subject &ldquo;Delete my account&rdquo;. We will confirm it is you and delete the account within 30 days.</p>

      <h2 style={H2}>Subscriptions</h2>
      <p style={P}>Deleting your account does not cancel a subscription bought through Google Play or the App Store. Cancel it in Google Play (Payments &amp; subscriptions) or in your Apple ID settings first, so you are not charged again.</p>

      <h2 style={H2}>What is deleted</h2>
      <p style={P}>Your profile, your answers to the questions, your connections, messages, voice notes and photos, your Friend Circle memberships, and your AI conversations.</p>

      <h2 style={H2}>What we keep, and for how long</h2>
      <ul style={UL}>
        <li style={LI}><strong style={B}>Purchase and transaction records</strong> that the law requires us to keep for tax and accounting, for up to 6 years.</li>
        <li style={LI}><strong style={B}>Safety reports</strong> and related records, where needed to protect other users or to meet legal obligations, for as long as necessary for that purpose.</li>
        <li style={LI}>Backups are overwritten in their normal cycle, within 30 days.</li>
      </ul>
      <p style={P}>More detail is in our <a href="/privacy-policy">privacy policy</a>.</p>
    </PageShell>
  );
}
