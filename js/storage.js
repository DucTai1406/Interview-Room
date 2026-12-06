// Không lưu lịch sử phiên phỏng vấn để người chơi có thể làm lại nhiều lần
// Đồng thời dọn sạch dữ liệu cũ nếu trình duyệt từng lưu phiên trước đây.

window.StorageManager = (() => {
  const LS_KEY = "pixel_interview_session_v1";
  const DB_NAME = "PixelInterviewDB";

  function clearOldData() {
    try {
      localStorage.removeItem(LS_KEY);
    } catch {}
    try {
      if (window.indexedDB) {
        indexedDB.deleteDatabase(DB_NAME);
      }
    } catch {}
  }

  return {
    async loadSession() {
      clearOldData();
      return null;
    },
    saveSession() {},
    async resetForDev() {
      clearOldData();
    }
  };
})();
