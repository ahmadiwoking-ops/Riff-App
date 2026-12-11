'use client';
// On a phone, go straight to the right store. On a computer, stay on the page.
import { useEffect } from 'react';
import { APP_STORE_URL, PLAY_STORE_URL } from './app-links';

export default function StoreRedirect() {
  useEffect(() => {
    const ua = navigator.userAgent || '';
    if (/android/i.test(ua)) window.location.replace(PLAY_STORE_URL);
    else if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) window.location.replace(APP_STORE_URL);
  }, []);
  return null;
}
