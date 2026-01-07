
/**
 * Dịch vụ âm thanh sử dụng Web Speech API có sẵn trong trình duyệt.
 * Ưu điểm: Không tốn phí, không giới hạn (Rate Limit), hoạt động offline.
 */

let currentUtterance: SpeechSynthesisUtterance | null = null;

/**
 * Ngắt âm thanh đang phát ngay lập tức
 */
export const stopSpeaking = () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  currentUtterance = null;
};

/**
 * Phát âm thanh bằng giọng đọc hệ thống (vi-VN)
 * Trả về Promise hoàn thành khi giọng đọc kết thúc.
 */
export const speak = (text: string): Promise<void> => {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      console.warn("Trình duyệt không hỗ trợ giọng đọc.");
      resolve();
      return;
    }

    stopSpeaking();

    // Tạo đối tượng giọng đọc mới
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Thiết lập ngôn ngữ Tiếng Việt
    utterance.lang = 'vi-VN';
    
    // Điều chỉnh tốc độ và âm điệu phù hợp với trẻ em
    utterance.rate = 0.9; // Chậm hơn một chút để bé dễ nghe
    utterance.pitch = 1.2; // Cao hơn một chút cho sinh động

    // Tìm giọng đọc nữ tiếng Việt nếu có (thường hay hơn)
    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find(v => v.lang.includes('vi-VN'));
    if (viVoice) {
      utterance.voice = viVoice;
    }

    // Xử lý sự kiện khi kết thúc hoặc lỗi
    utterance.onend = () => {
      currentUtterance = null;
      resolve();
    };

    utterance.onerror = (event) => {
      console.error("Lỗi giọng đọc hệ thống:", event);
      currentUtterance = null;
      resolve();
    };

    currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);

    // Một số trình duyệt (như Chrome trên Android/iOS) thỉnh thoảng bị kẹt speechSynthesis
    // Đây là mẹo để "đánh thức" nó nếu nó không tự phát
    const interval = setInterval(() => {
      if (!window.speechSynthesis.speaking) {
        clearInterval(interval);
      } else {
        window.speechSynthesis.resume();
      }
    }, 500);
  });
};

// Khởi tạo danh sách giọng đọc (cần thiết cho một số trình duyệt)
if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }
}
