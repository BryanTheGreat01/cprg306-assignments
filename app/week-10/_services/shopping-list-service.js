import { db } from "../_utils/firebase";
import { collection, getDocs, query, addDoc } from "firebase/firestore";

export const getItems = async (userId) => {
  const items = [];
  try {
    const snapshot = await getDocs(
      query(collection(db, "users", userId, "items")),
    );
    snapshot.forEach((item) => {
      items.push({ id: item.id, ...item.data() });
    });
  } catch (error) {
    console.error("Error fetching items:", error);
    throw error;
  }
  return items;
};

export const addItem = async (userId, item) => {
  try {
    const docRef = await addDoc(collection(db, "users", userId, "items"), item);
    return docRef.id;
  } catch (error) {
    console.error("Error adding item:", error);
    throw error;
  }
};
