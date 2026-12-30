import { doc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { getApp } from 'firebase/app';
import { db } from '../firebase';

const VAPID_KEY = import.meta.env.VITE_FIREBASE_VAPID_KEY || '';

export function isPushConfigurato() {
  return Boolean(
    VAPID_KEY &&
    typeof window !== 'undefined' &&
    'Notification' in window &&
    'serviceWorker' in navigator
  );
}

export async function attivaNotifichePush(utenteId) {
  if (!isPushConfigurato() || !utenteId) {
    return { ok: false, motivo: 'not_configured' };
  }

  const permesso = await Notification.requestPermission();
  if (permesso !== 'granted') {
    return { ok: false, motivo: 'denied' };
  }

  const { getMessaging, getToken, isSupported } = await import('firebase/messaging');
  const supported = await isSupported();
  if (!supported) {
    return { ok: false, motivo: 'unsupported' };
  }

  const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
  const messaging = getMessaging(getApp());
  const token = await getToken(messaging, {
    vapidKey: VAPID_KEY,
    serviceWorkerRegistration: registration
  });

  if (!token) {
    return { ok: false, motivo: 'no_token' };
  }

  await updateDoc(doc(db, 'utenti', utenteId), {
    fcm_tokens: arrayUnion(token)
  });

  localStorage.setItem('cnl_fcm_token', token);
  return { ok: true, token };
}

export async function disattivaNotifichePush(utenteId) {
  const token = localStorage.getItem('cnl_fcm_token');
  if (utenteId && token) {
    await updateDoc(doc(db, 'utenti', utenteId), {
      fcm_tokens: arrayRemove(token)
    });
  }
  localStorage.removeItem('cnl_fcm_token');
  return { ok: true };
}
