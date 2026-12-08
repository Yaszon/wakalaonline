/* 🔔 rc310: taarifa za simu za Daftari kwenye kivinjari (washirika) — Firebase Cloud Messaging.
   Scope /daftari/ (haigusi /app/sw.js ya app ya mteja). Taarifa yenye `notification` inaonyeshwa na Firebase yenyewe;
   kubonyeza → webpush.fcm_options.link (/daftari/?pt=<tarehe>|<id> → risiti). Mipangilio ya Firebase si siri (ulinzi uko kwenye seva). */
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyD1bRxBINl2adDdGZtOrLF46cd2HF2XB2Q',
  authDomain: 'yaszone.firebaseapp.com',
  projectId: 'yaszone',
  storageBucket: 'yaszone.firebasestorage.app',
  messagingSenderId: '1099345824938',
  appId: '1:1099345824938:web:0f677daf4a60ffae2994d3'
});
firebase.messaging();
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
