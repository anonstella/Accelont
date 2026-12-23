// const INDEXED_DB = "";
const DB_VERSION = 1;
const DB_NAME = "ACCELERONT_DB";
const STORE_NAME = "ACCELERONT_TRACKS";

// This entire thing is kinda fried lol.

export function openDatabase() {
  // Promise has 3 states: pending, passed, failed (according to what I understand)
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION); // opens a new database

    // upgrades the database accordingly I think idk
    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };

    // these 2 handle status of the database upon opening
    request.onsuccess = () => {
      resolve(request.result);
      //   console.log("database resolved.");
    };

    request.onerror = () => {
      reject(request.error);
    };

    request.onblocked = () => {
      console.log("Database upgrade lcoked.");
    };
  });
}

export async function saveTrack(track) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite"); // sets the database to read-write mode
    const store = transaction.objectStore(STORE_NAME); // finds the table array I think

    store.put(track); // "puts" the track into the store

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

// C&P from saveTrack, but changed some stuffs
export async function getAllTracks() {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly"); // sets the database to read-write mode
    const store = transaction.objectStore(STORE_NAME); // finds the table array I think
    const request = store.getAll();

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error);
    };

    // Arrow function to close the database
    transaction.oncomplete = () => {
      db.close();
    };

    transaction.onerror = () => {
      reject(transaction.error);
    };

    transaction.onabort = () => {
      reject(transaction.error);
    };
  });
}

// also C&P from saveTrack, but changed some stuffs
export async function deleteTrack(trackId) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite"); // sets the database to read-write mode
    const store = transaction.objectStore(STORE_NAME); // finds the table array I think

    store.delete(trackId); // "removes" the track from the store

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

// at this point you already know what I will say
export async function getTrack(trackId) {
  // Gets individual track
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(trackId);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);

    transaction.oncomplete = () => db.close();
    transaction.onerror = () => db.close();
  });
}
