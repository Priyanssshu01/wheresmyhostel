/**
 * Optional Firebase cloud sync service.
 * Dynamically loads Firebase SDK only when credentials are configured,
 * keeping initial page loads ultra-fast for GitHub Pages and static hosting.
 */

const appId = import.meta.env.VITE_APP_ID || 'wheresmyhostel-prod';

function resolveFirebaseConfig() {
  const envConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
  };

  if (envConfig.apiKey && envConfig.projectId) {
    return envConfig;
  }

  if (typeof __firebase_config !== 'undefined' && __firebase_config) {
    try {
      return JSON.parse(__firebase_config);
    } catch {
      return null;
    }
  }

  return null;
}

let cachedClients = null;

async function getFirebaseClients() {
  if (cachedClients) return cachedClients;

  const config = resolveFirebaseConfig();
  if (!config) return null;

  try {
    const [{ initializeApp }, authMod, firestoreMod] = await Promise.all([
      import('firebase/app'),
      import('firebase/auth'),
      import('firebase/firestore'),
    ]);

    const app = initializeApp(config);
    const auth = authMod.getAuth(app);
    const db = firestoreMod.getFirestore(app);

    cachedClients = {
      auth,
      db,
      authMod,
      firestoreMod,
    };
    return cachedClients;
  } catch (err) {
    console.warn('Firebase initialization skipped; using local persistence.', err);
    return null;
  }
}

export async function subscribeToCloudData({ onHostels, onFeedbacks }) {
  const clients = await getFirebaseClients();
  if (!clients) return () => {};

  const { auth, db, authMod, firestoreMod } = clients;
  let unsubHostels = () => {};
  let unsubFeedbacks = () => {};

  try {
    if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
      await authMod.signInWithCustomToken(auth, __initial_auth_token);
    } else {
      await authMod.signInAnonymously(auth);
    }

    const hostelsRef = firestoreMod.collection(
      db,
      'artifacts',
      appId,
      'public',
      'data',
      'hostels'
    );
    unsubHostels = firestoreMod.onSnapshot(hostelsRef, (snap) => {
      if (!snap.empty && onHostels) {
        onHostels(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      }
    });

    const feedbackRef = firestoreMod.collection(
      db,
      'artifacts',
      appId,
      'public',
      'data',
      'feedbacks'
    );
    unsubFeedbacks = firestoreMod.onSnapshot(feedbackRef, (snap) => {
      if (!snap.empty && onFeedbacks) {
        onFeedbacks(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      }
    });
  } catch (err) {
    console.warn('Cloud sync fallback active:', err);
  }

  return () => {
    unsubHostels();
    unsubFeedbacks();
  };
}

export async function addCloudRecord(collectionName, payload) {
  const clients = await getFirebaseClients();
  if (!clients) return;

  try {
    const { db, firestoreMod } = clients;
    await firestoreMod.addDoc(
      firestoreMod.collection(db, 'artifacts', appId, 'public', 'data', collectionName),
      payload
    );
  } catch (err) {
    console.warn(`Cloud add skipped (${collectionName}):`, err);
  }
}

export async function setCloudRecord(collectionName, docId, payload) {
  const clients = await getFirebaseClients();
  if (!clients) return;

  try {
    const { db, firestoreMod } = clients;
    await firestoreMod.setDoc(
      firestoreMod.doc(db, 'artifacts', appId, 'public', 'data', collectionName, docId),
      payload
    );
  } catch (err) {
    console.warn(`Cloud save skipped (${collectionName}/${docId}):`, err);
  }
}
