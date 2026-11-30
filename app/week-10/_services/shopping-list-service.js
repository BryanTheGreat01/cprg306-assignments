import { db } from "../utils/firebase";
import { collection, getDocs, addDoc, query} from "firebase/firestore";

export const getItems = async (userId) => {
    const items = [];

    const snapshot = await getDocs(query(collection(db, "shopping-list")));
    const userItems = snapshot.docs.filter((doc) => doc.data().userId === userId);
    userItems.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
        });
    
        return items;

    }

export const addItem = async (item, userId) => {
    const newItem = {
        ...item,
        userId: userId,
    };
    await addDoc(collection(db, "shopping-list"), newItem);
    return docRef.id;
}

