import { useEffect, useState } from "react";

export default function useIndexedDB(dbName, storeName) {
  const [db, setDb] = useState(null);

  useEffect(() => {
    const request = indexedDB.open(dbName, 1);

    request.onupgradeneeded = (event) => {
      const database = event.target.result;

      if (!database.objectStoreNames.contains(storeName)) {
        const store = database.createObjectStore(storeName, {
          keyPath: "id",
          autoIncrement: true,
        });

        // Example indexes
        store.createIndex("name", "name", { unique: false });
        store.createIndex("qty", "qty", { unique: false });
      }
    };

    request.onsuccess = (event) => {
      setDb(event.target.result);
    };

    request.onerror = () => {
      console.error("Error opening IndexedDB");
    };
  }, [dbName, storeName]);

  // ADD item
  const addItem = (item) =>
    new Promise((resolve, reject) => {
      const tx = db.transaction([storeName], "readwrite");
      const store = tx.objectStore(storeName);
      const request = store.add(item);

      request.onsuccess = () => resolve(true);
      request.onerror = (err) => reject(err);
    });

  // GET ALL items
  const getAll = () =>
    new Promise((resolve, reject) => {
      const tx = db.transaction([storeName], "readonly");
      const store = tx.objectStore(storeName);
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = (err) => reject(err);
    });

  // UPDATE item
  const updateItem = (item) =>
    new Promise((resolve, reject) => {
      const tx = db.transaction([storeName], "readwrite");
      const store = tx.objectStore(storeName);
      const request = store.put(item);

      request.onsuccess = () => resolve(true);
      request.onerror = (err) => reject(err);
    });

  // DELETE item
  const deleteItem = (id) =>
    new Promise((resolve, reject) => {
      const tx = db.transaction([storeName], "readwrite");
      const store = tx.objectStore(storeName);
      const request = store.delete(id);

      request.onsuccess = () => resolve(true);
      request.onerror = (err) => reject(err);
    });

  return { db, addItem, getAll, updateItem, deleteItem };
}
