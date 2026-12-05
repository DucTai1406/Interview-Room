// Quản lý tiến độ làm bài & khóa chống chơi lại trên cùng trình duyệt
// shortcut: lưu trữ phía trình duyệt (localStorage + IndexedDB) không chặn được Tab Ẩn danh hoặc xóa dữ liệu web, cần thêm backend/OAuth nếu muốn khóa theo tài khoản thật.

window.StorageManager = (() => {
  const LS_KEY = "pixel_interview_session_v1";
  const DB_NAME = "PixelInterviewDB";
  const STORE_NAME = "sessions";
  const RECORD_ID = "active_session";

  function openDb() {
    return new Promise((resolve) => {
      if (!window.indexedDB) return resolve(null);
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function readIdb() {
    const db = await openDb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readonly");
        const getReq = tx.objectStore(STORE_NAME).get(RECORD_ID);
        getReq.onsuccess = () => resolve(getReq.result || null);
        getReq.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function writeIdb(session) {
    const db = await openDb();
    if (!db) return;
    try {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(session, RECORD_ID);
    } catch {}
  }

  async function clearIdb() {
    const db = await openDb();
    if (!db) return;
    try {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(RECORD_ID);
    } catch {}
  }

  return {
    async loadSession() {
      let lsData = null;
      try {
        const raw = localStorage.getItem(LS_KEY);
        if (raw) lsData = JSON.parse(raw);
      } catch {}

      const idbData = await readIdb();
      // Ưu tiên bản ghi đã hoàn thành để ngăn người chơi xóa một nửa dữ liệu nhằm chơi lại
      if (idbData && idbData.status === "completed") {
        try {
          localStorage.setItem(LS_KEY, JSON.stringify(idbData));
        } catch {}
        return idbData;
      }
      if (lsData) return lsData;
      if (idbData) {
        try {
          localStorage.setItem(LS_KEY, JSON.stringify(idbData));
        } catch {}
        return idbData;
      }
      return null;
    },

    saveSession(session) {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify(session));
      } catch {}
      writeIdb(session);
    },

    async resetForDev() {
      try {
        localStorage.removeItem(LS_KEY);
      } catch {}
      await clearIdb();
    }
  };
})();
