import { db } from "../_utils/firebase";
import { collection, getDocs, addDoc, query } from "firebase/firestore";

export async function getItems(userId) {
  const snapshot = await getDocs(query(collection(db, "users", userId, "items")));
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function addItem(userId, item) {
  const docRef = await addDoc(collection(db, "users", userId, "items"), item);
  return docRef.id;
}

