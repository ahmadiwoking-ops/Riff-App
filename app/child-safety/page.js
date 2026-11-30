import PageShell from '../components/PageShell';

export const metadata = {
  title: 'Child Safety Standards - Riff',
  description: 'Riff standards against child sexual abuse and exploitation (CSAE), how to report concerns, and our point of contact.',
};

const H2 = { fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 600, color: 'var(--text-primary)', marginTop: 40, marginBottom: 12 };
const P = { marginBottom: 16 };
const LI = { marginBottom: 8 };
const UL = { marginBottom: 16, paddingLeft: 22 };
const B = { color: 'var(--text-primary)' };

export default function ChildSafety() {
  return (
    <PageShell title="Child Safety Standards" subtitle="SAFETY">
      <p style={P}>Riff is operated by Riff Apps Limited, registered in England and Wales. This page sets out our standards against child sexual abuse and exploitation (CSAE) for the Riff app and website. It applies to everyone who uses Riff.</p>

      <h2 style={H2}>Zero tolerance</h2>
      <ul style={UL}>
        <li style={LI}><strong style={B}>Riff is for adults only.</strong> You must be 18 or over to create an account or use the app. Accounts we believe belong to anyone under 18 are removed.</li>
        <li style={LI}><strong style={B}>Child sexual abuse material (CSAM) is strictly prohibited.</strong> So is any content or behaviour that sexualises, grooms, exploits or endangers a child, including requests for such material and attempts to contact minors.</li>
        <li style={LI}>Breaking these rules leads to <strong style={B}>immediate and permanent removal</strong> of the account and its content, and a report to the authorities.</li>
      </ul>

      <h2 style={H2}>How we prevent harm</h2>
      <ul style={UL}>
        <li style={LI}>Age confirmation at sign-up, and optional ID verification through our verification partner, Veriff.</li>
        <li style={LI}>Conversations start anonymously, with no photos, and photos are only revealed when both people agree.</li>
        <li style={LI}>In-app reporting and blocking on every profile and conversation.</li>
        <li style={LI}>Every report is reviewed by our team, and we aim to act within 24 hours.</li>
      </ul>

      <h2 style={H2}>How to report a concern</h2>
      <ul style={UL}>
        <li style={LI}><strong style={B}>In the app:</strong> use the Report option on the profile or in the conversation.</li>
        <li style={LI}><strong style={B}>By email:</strong> <a href="mailto:admin@riff-app.co.uk">admin@riff-app.co.uk</a> with the subject &ldquo;Child safety&rdquo;.</li>
        <li style={LI}>If a child is in immediate danger, call <strong style={B}>999</strong> (UK) or your local emergency number first.</li>
      </ul>

      <h2 style={H2}>What we do with reports</h2>
      <p style={P}>We remove the content and suspend the account straight away while we investigate. We keep relevant evidence securely and report confirmed or suspected CSAM and child exploitation to the appropriate authorities, including the UK National Crime Agency (CEOP) and the Internet Watch Foundation, and to the National Center for Missing &amp; Exploited Children (NCMEC) where relevant. We cooperate fully with law enforcement; see our <a href="/law-enforcement">law enforcement guidelines</a>.</p>

      <h2 style={H2}>Compliance</h2>
      <p style={P}>Riff complies with applicable child safety laws, including the UK Online Safety Act 2023, and with the child safety policies of Google Play and the Apple App Store.</p>

      <h2 style={H2}>Point of contact</h2>
      <p style={P}>Our designated contact for child safety and CSAM prevention is the Riff safety team at <a href="mailto:admin@riff-app.co.uk">admin@riff-app.co.uk</a>.</p>
    </PageShell>
  );
}
