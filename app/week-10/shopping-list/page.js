import ItemList from "./item-list";
import newItem from "./new-item";
import mealIdeas from "./meal-ideas";
import { useState, useEffect } from "react";
import { getItems, addItems } from "../_services/shopping-list-service";
import { useUserAuth } from "../_utils/auth-context";
import NewItem from "./new-item";

await gitHubSignIn();


export default function Page() {
    const [items, setItems] = useState([]);
    const [selectedItemName, setSelectedItemName] = useState("");
    const { user } = useUserAuth();

    const handleAddItem = async (item) => {
        if (user) {
            const itemId = await addItem(item, user.uid);
            setItems([...items, { id: itemId, ...item }]);
        }

    const handleSelectItem = (itemName) => {
        const newName = itemName
        .split(",") [0]
        .replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g,
        "",)
        .trim();
        setSelectedItemName(newName);
    }  

    const loadItems = async () => {
        if (user) {
            const items = await getItems(user.uid);
            setItems(items);
        }
    }
    
    return (
        <div>
            <h1>Shopping List</h1>
            <ItemList items={items} onSelectItem={handleSelectItem} />
            <MealIdeas ingredient={selectedItemName} />
            <NewItem onAddItem={handleAddItem} />
        </div>
    )
}}