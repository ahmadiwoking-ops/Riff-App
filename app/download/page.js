import PageShell from '../components/PageShell';
import StoreRedirect from '../components/StoreRedirect';
import { APP_STORE_URL, PLAY_STORE_URL } from '../components/app-links';

export const metadata = {
  title: 'Download Riff',
  description: 'Get Riff free on the App Store and Google Play.',
};

const BTN = {
  display: 'inline-block', padding: '14px 26px', borderRadius: 14, fontWeight: 700, fontSize: 16,
  textDecoration: 'none', margin: '8px 10px 8px 0', background: '#1E2740', color: '#E2E8F0', border: '1px solid rgba(255,255,255,0.15)',
};

export default function Download() {
  return (
    <PageShell title="Download Riff" subtitle="GET THE APP">
      <StoreRedirect />
      <p style={{ marginBottom: 16 }}>Riff is free to download on iPhone and Android. Choose your store:</p>
      <div>
        <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" style={BTN}>{'\uD83C\uDF4E'} App Store</a>
        <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" style={BTN}>{'\u25B6'} Google Play</a>
      </div>
    </PageShell>
  );
}
