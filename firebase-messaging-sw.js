// Web background push worker for Firebase Cloud Messaging (FCM).
// When Firebase Web config is passed via query params or populated during deploy,
// initializeApp activates background notification handling.
importScripts("https://www.gstatic.com/firebasejs/11.0.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.0.2/firebase-messaging-compat.js");

const params = new URL(self.location).searchParams;
const apiKey = params.get("apiKey");
const projectId = params.get("projectId");
const messagingSenderId = params.get("messagingSenderId");
const appId = params.get("appId");

if (apiKey && projectId && messagingSenderId && appId) {
  firebase.initializeApp({
    apiKey,
    projectId,
    messagingSenderId,
    appId,
  });

  firebase.messaging();
}
