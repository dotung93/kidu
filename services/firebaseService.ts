
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  query, 
  orderBy, 
  limit, 
  getDocs 
} from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

// CẤU HÌNH FIREBASE
// Bạn cần thay thế các thông tin này bằng thông tin từ Firebase Console của bạn (Project Settings)
// Nếu chưa có, ứng dụng sẽ chạy ở chế độ Offline (LocalStorage)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-app-id",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

let db: any = null;

try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
} catch (e) {
  console.warn("Firebase chưa được cấu hình. Ứng dụng sẽ lưu điểm offline.");
}

export const saveUserProgress = async (name: string, stars: number) => {
  if (!db) {
    localStorage.setItem(`kidu_stars_${name}`, stars.toString());
    return;
  }
  try {
    const userRef = doc(db, 'players', name);
    await setDoc(userRef, {
      name,
      stars,
      lastActive: new Date().toISOString()
    }, { merge: true });
  } catch (e) {
    console.error("Lỗi lưu Firebase:", e);
  }
};

export const getUserProgress = async (name: string) => {
  if (!db) {
    return parseInt(localStorage.getItem(`kidu_stars_${name}`) || '0');
  }
  try {
    const userRef = doc(db, 'players', name);
    const docSnap = await getDoc(userRef);
    if (docSnap.exists()) {
      return docSnap.data().stars;
    }
    return 0;
  } catch (e) {
    return 0;
  }
};

export const getLeaderboard = async () => {
  if (!db) return [];
  try {
    const q = query(collection(db, 'players'), orderBy('stars', 'desc'), limit(5));
    const querySnapshot = await getDocs(q);
    const leaders: any[] = [];
    querySnapshot.forEach((doc) => {
      leaders.push(doc.data());
    });
    return leaders;
  } catch (e) {
    return [];
  }
};
