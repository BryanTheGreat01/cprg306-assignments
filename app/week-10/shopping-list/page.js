"use client";
import ItemList from "./item-list";
import NewItem from "./new-item";
import MealIdeas from "./meal-ideas";
import { getItems, addItem } from "../_services/shopping-list-service";
import { useState, useEffect } from "react";
import { useUserAuth } from "../_utils/auth-context";
import Link from "next/link";

export default function Page() {
  const [items, setItems] = useState([]);
  const [selectedItemName, setSelectedItemName] = useState(null);

  const { user } = useUserAuth();

  const handleAddItem = async (newItem) => {
    const item = {
      name: newItem.name,
      quantity: newItem.quantity,
      category: newItem.category,
    };

    try {
      item.id = await addItem(user.uid, {
        name: item.name,
        quantity: item.quantity,
        category: item.category,
      });
      setItems((prevItems) => [...prevItems, item]);
    } catch (error) {
      console.error("Error adding item:", error);
    }
  };

  const loadItems = async () => {
    try {
      if (user) {
        const items = await getItems(user.uid);
        setItems(items.map((item) => ({ ...item })));
      }
    } catch (error) {
      console.error("Error loading items:", error);
    }
  };

  const handleItemSelect = (itemName) => {
    if (!itemName) {
      setSelectedItemName(null);
    } else {
      const formattedItemName = itemName
        .replace(
          /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g,
          "",
        )
        .split(",")[0]
        .trim();
      setSelectedItemName(formattedItemName);
    }
  };

  useEffect(() => {
    loadItems();
  }, [user]);

  if (!user) {
    return (
      <main className="mx-auto flex flex-row gap-6 bg-gray-100 p-6">
        <div className="bg-white rounded p-6 flex flex-col items-center gap-4 shadow-sm">
          <h1 className="text-black text-2xl font-bold">
            You are not signed in
          </h1>
          <p className="text-gray-600">
            You must be signed in to view this page.
          </p>
          <Link
            href="/week-10"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Go to Sign In
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex flex-row gap-6 bg-gray-100 p-6">
      <div className="bg-white rounded p-3 flex flex-col gap-6 shadow-sm">
        <h1 className="text-black  text-2xl font-bold">
          Shopping List + Meal Ideas
        </h1>
        <NewItem onAddItem={handleAddItem} />
        <ItemList items={items} onItemSelect={handleItemSelect} />
      </div>
      <div className="bg-white rounded p-3 flex flex-col w-96 shadow-sm">
        {selectedItemName == null ? (
          <>
            <p className="text-black text-xl font-bold ">
              Meal Ideas &#40;Select an item&#41;
            </p>
            <p className="text-gray-600">Choose an item to see ideas.</p>
          </>
        ) : (
          <MealIdeas ingredient={selectedItemName} />
        )}
      </div>
    </main>
  );
}
