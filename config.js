const admin = require('firebase-admin');

// Initialize Firebase Admin SDK
// Note: You need to download your service account key from Firebase Console
// and place it in the project root as 'serviceAccountKey.json'
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

module.exports = { db };
