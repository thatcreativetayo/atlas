import type { CampusSnapshot } from "@/lib/api";

const DATABASE = "atlas-offline";
const STORE = "campus-snapshots";
const VERSION = 1;

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") return reject(new Error("IndexedDB is unavailable"));
    const request = indexedDB.open(DATABASE, VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "campusSlug" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Could not open offline storage"));
  });
}

export async function saveCampusSnapshot(snapshot: CampusSnapshot) {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(STORE, "readwrite");
    transaction.objectStore(STORE).put(snapshot);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error("Could not save campus data"));
    transaction.onabort = () => reject(transaction.error ?? new Error("Campus data save was interrupted"));
  });
  db.close();
}

export async function readCampusSnapshot(campusSlug: string): Promise<CampusSnapshot | null> {
  const db = await openDatabase();
  const value = await new Promise<CampusSnapshot | null>((resolve, reject) => {
    const request = db.transaction(STORE, "readonly").objectStore(STORE).get(campusSlug);
    request.onsuccess = () => resolve((request.result as CampusSnapshot | undefined) ?? null);
    request.onerror = () => reject(request.error ?? new Error("Could not read saved campus data"));
  });
  db.close();
  return value;
}
