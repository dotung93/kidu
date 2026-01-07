
import { LetterInfo, MathQuestion, SpellingLevel } from './types';

export const VIETNAMESE_ALPHABET: LetterInfo[] = [
  { char: 'A', word: 'Con cá', image: 'https://picsum.photos/seed/fish/200/200', audioText: 'Chữ A, con cá' },
  { char: 'Ă', word: 'Mặt trăng', image: 'https://picsum.photos/seed/moon/200/200', audioText: 'Chữ Ă, mặt trăng' },
  { char: 'Â', word: 'Cây nấm', image: 'https://picsum.photos/seed/mushroom/200/200', audioText: 'Chữ Â, cây nấm' },
  { char: 'B', word: 'Con bò', image: 'https://picsum.photos/seed/cow/200/200', audioText: 'Chữ B, con bò' },
  { char: 'C', word: 'Con cò', image: 'https://picsum.photos/seed/stork/200/200', audioText: 'Chữ C, con cò' },
  { char: 'D', word: 'Con dê', image: 'https://picsum.photos/seed/goat/200/200', audioText: 'Chữ D, con dê' },
  { char: 'Đ', word: 'Đu đủ', image: 'https://picsum.photos/seed/papaya/200/200', audioText: 'Chữ Đ, đu đủ' },
  { char: 'E', word: 'Con ve', image: 'https://picsum.photos/seed/cicada/200/200', audioText: 'Chữ E, con ve' },
  { char: 'Ê', word: 'Con bê', image: 'https://picsum.photos/seed/calf/200/200', audioText: 'Chữ Ê, con bê' },
  { char: 'G', word: 'Con gà', image: 'https://picsum.photos/seed/chicken/200/200', audioText: 'Chữ G, con gà' },
  { char: 'H', word: 'Hoa hồng', image: 'https://picsum.photos/seed/rose/200/200', audioText: 'Chữ H, hoa hồng' },
  { char: 'I', word: 'Viên bi', image: 'https://picsum.photos/seed/marble/200/200', audioText: 'Chữ I, viên bi' },
  { char: 'K', word: 'Cái kéo', image: 'https://picsum.photos/seed/scissors/200/200', audioText: 'Chữ K, cái kéo' },
  { char: 'L', word: 'Quả lê', image: 'https://picsum.photos/seed/pear/200/200', audioText: 'Chữ L, quả lê' },
  { char: 'M', word: 'Con mèo', image: 'https://picsum.photos/seed/cat/200/200', audioText: 'Chữ M, con mèo' },
  { char: 'N', word: 'Cái nơ', image: 'https://picsum.photos/seed/bow/200/200', audioText: 'Chữ N, cái nơ' },
  { char: 'O', word: 'Con ong', image: 'https://picsum.photos/seed/bee/200/200', audioText: 'Chữ O, con ong' },
  { char: 'Ô', word: 'Cái ô', image: 'https://picsum.photos/seed/umbrella/200/200', audioText: 'Chữ Ô, cái ô' },
  { char: 'Ơ', word: 'Cái nơ', image: 'https://picsum.photos/seed/ribbon/200/200', audioText: 'Chữ Ơ, cái nơ' },
  { char: 'P', word: 'Đèn pin', image: 'https://picsum.photos/seed/flashlight/200/200', audioText: 'Chữ P, đèn pin' },
  { char: 'Q', word: 'Quả quất', image: 'https://picsum.photos/seed/kumquat/200/200', audioText: 'Chữ Q, quả quất' },
  { char: 'R', word: 'Con rùa', image: 'https://picsum.photos/seed/turtle/200/200', audioText: 'Chữ R, con rùa' },
  { char: 'S', word: 'Con sóc', image: 'https://picsum.photos/seed/squirrel/200/200', audioText: 'Chữ S, con sóc' },
  { char: 'T', word: 'Con thỏ', image: 'https://picsum.photos/seed/rabbit/200/200', audioText: 'Chữ T, con thỏ' },
  { char: 'U', word: 'Cái mũ', image: 'https://picsum.photos/seed/hat/200/200', audioText: 'Chữ U, cái mũ' },
  { char: 'Ư', word: 'Con sư tử', image: 'https://picsum.photos/seed/lion/200/200', audioText: 'Chữ Ư, con sư tử' },
  { char: 'V', word: 'Con voi', image: 'https://picsum.photos/seed/elephant/200/200', audioText: 'Chữ V, con voi' },
  { char: 'X', word: 'Xe đạp', image: 'https://picsum.photos/seed/bike/200/200', audioText: 'Chữ X, xe đạp' },
  { char: 'Y', word: 'Cái yếm', image: 'https://picsum.photos/seed/bib/200/200', audioText: 'Chữ Y, cái yếm' },
];

export const MATH_QUESTIONS: MathQuestion[] = [
  // --- ĐẾM SỐ ---
  { id: 'c1', type: 'counting', content: 'Có bao nhiêu bông hoa?', image: '🌸🌸🌸', options: [2, 3, 4, 5], answer: 3, explanation: 'Đúng rồi, có 3 bông hoa!' },
  { id: 'c2', type: 'counting', content: 'Có bao nhiêu chú ong nhỏ?', image: '🐝🐝🐝🐝🐝', options: [4, 5, 6, 7], answer: 5, explanation: 'Có 5 chú ong!' },
  { id: 'c3', type: 'counting', content: 'Đếm số mặt trời nào?', image: '☀️', options: [0, 1, 2, 3], answer: 1, explanation: 'Có 1 mặt trời!' },
  { id: 'c4', type: 'counting', content: 'Mấy chú rùa đang bò?', image: '🐢🐢🐢🐢', options: [3, 4, 5, 2], answer: 4, explanation: 'Có 4 bạn rùa!' },
  { id: 'c5', type: 'counting', content: 'Số kem mát lạnh là mấy?', image: '🍦🍦🍦🍦🍦🍦', options: [5, 6, 7, 8], answer: 6, explanation: 'Có 6 cây kem!' },
  { id: 'c6', type: 'counting', content: 'Bé đếm xem có mấy ngôi sao?', image: '⭐⭐⭐⭐⭐⭐⭐', options: [6, 7, 8, 9], answer: 7, explanation: 'Có 7 ngôi sao!' },
  { id: 'c7', type: 'counting', content: 'Có mấy quả táo đỏ?', image: '🍎🍎', options: [1, 2, 3, 4], answer: 2, explanation: 'Có 2 quả táo!' },
  { id: 'c8', type: 'counting', content: 'Số lượng bạn gấu là bao nhiêu?', image: '🧸🧸🧸', options: [2, 3, 4, 5], answer: 3, explanation: 'Có 3 bạn gấu!' },
  { id: 'c9', type: 'counting', content: 'Đếm số quả bóng bay?', image: '🎈🎈🎈🎈🎈', options: [4, 5, 6, 7], answer: 5, explanation: 'Có 5 quả bóng!' },
  { id: 'c10', type: 'counting', content: 'Mấy chiếc xe đạp xinh?', image: '🚲🚲🚲', options: [2, 3, 4, 1], answer: 3, explanation: 'Có 3 chiếc xe đạp!' },

  // --- HÌNH DẠNG & MÀU SẮC ---
  { id: 'sh1', type: 'logic', content: 'Hình nào là Hình Tam Giác?', options: ['🔺', '🔵', '⬛', '⭐'], answer: '🔺', explanation: 'Hình tam giác đây rồi!' },
  { id: 'sh2', type: 'logic', content: 'Hình nào là Hình Tròn?', options: ['⬛', '🔺', '🔵', '⭐'], answer: '🔵', explanation: 'Hình tròn tròn xoe!' },
  { id: 'sh3', type: 'logic', content: 'Đâu là Hình Vuông?', options: ['🔵', '⬛', '🔺', '💖'], answer: '⬛', explanation: 'Hình vuông có 4 cạnh bằng nhau!' },
  { id: 'sh4', type: 'logic', content: 'Tìm Ngôi Sao màu vàng?', options: ['🌙', '⭐', '☁️', '☀️'], answer: '⭐', explanation: 'Ngôi sao lấp lánh!' },
  { id: 'sh5', type: 'logic', content: 'Đâu là màu Xanh Dương?', options: ['🔴', '🔵', '🟢', '🟡'], answer: '🔵', explanation: 'Màu xanh dương như nước biển!' },

  // --- SO SÁNH ---
  { id: 'cp1', type: 'comparison', content: 'Quả nào TO nhất?', options: ['🍇 Nho', '🍎 Táo', '🍉 Dưa hấu', '🍓 Dâu'], answer: '🍉 Dưa hấu', explanation: 'Dưa hấu to nhất!' },
  { id: 'cp2', type: 'comparison', content: 'Con vật nào CAO nhất?', options: ['🐒 Khỉ', '🦒 Hươu cao cổ', '🐕 Chó', '🐈 Mèo'], answer: '🦒 Hươu cao cổ', explanation: 'Hươu cao cổ cao nhất!' },
  { id: 'cp3', type: 'comparison', content: 'Bên nào NHIỀU bóng hơn?', image: '🎈🎈 vs 🎈🎈🎈', options: ['Trái', 'Phải', 'Bằng'], answer: 'Phải', explanation: 'Bên phải nhiều hơn!' },
  { id: 'cp4', type: 'comparison', content: 'Con vật nào CHẬM nhất?', options: ['🐆 Báo', '🐇 Thỏ', '🐢 Rùa', '🐕 Chó'], answer: '🐢 Rùa', explanation: 'Bạn rùa đi rất chậm!' },
  { id: 'cp5', type: 'comparison', content: 'Số nào LỚN nhất?', options: [2, 8, 5, 3], answer: 8, explanation: 'Số 8 lớn nhất!' },

  // --- PHÉP TÍNH CƠ BẢN ---
  { id: 'a1', type: 'addition', content: '1 cộng 1 bằng mấy?', options: [1, 2, 3, 4], answer: 2, explanation: '1 cộng 1 là 2!' },
  { id: 'a2', type: 'addition', content: '2 thêm 1 là mấy?', options: [2, 3, 4, 5], answer: 3, explanation: '2 thêm 1 là 3!' },
  { id: 'a3', type: 'addition', content: '3 + 2 bằng bao nhiêu?', options: [4, 5, 6, 7], answer: 5, explanation: '3 cộng 2 bằng 5!' },
  { id: 'a4', type: 'addition', content: '5 trừ 1 còn mấy?', options: [3, 4, 5, 6], answer: 4, explanation: '5 trừ 1 còn 4!' },
  { id: 'a5', type: 'addition', content: '4 + 0 bằng mấy?', options: [0, 4, 5, 6], answer: 4, explanation: '4 cộng 0 vẫn bằng 4!' },
  { id: 'a6', type: 'addition', content: 'Bé có 2 cái bánh, bố cho thêm 2 cái, bé có mấy cái?', options: [2, 3, 4, 5], answer: 4, explanation: 'Bé có 4 cái bánh!' },
  { id: 'a7', type: 'addition', content: '1 + 4 = ?', options: [3, 4, 5, 6], answer: 5, explanation: 'Kết quả là 5!' },
  { id: 'a8', type: 'addition', content: '2 + 3 = ?', options: [4, 5, 6, 7], answer: 5, explanation: 'Kết quả là 5!' },

  // --- LOGIC ---
  { id: 'l1', type: 'logic', content: 'Số nào đứng trước số 2?', options: [0, 1, 3, 4], answer: 1, explanation: 'Số 1 đứng trước số 2!' },
  { id: 'l2', type: 'logic', content: 'Số nào nằm giữa 3 và 5?', options: [2, 4, 6, 7], answer: 4, explanation: 'Số 4 nằm giữa 3 và 5!' },
  { id: 'l3', type: 'logic', content: 'Con vật nào biết bay?', options: ['🐶 Chó', '🐱 Mèo', '🐦 Chim', '🐟 Cá'], answer: '🐦 Chim', explanation: 'Bạn chim biết bay!' },
  { id: 'l4', type: 'logic', content: 'Đâu là đồ dùng học tập?', options: ['🍎 Quả táo', '✏️ Bút chì', '🚗 Ô tô', '⚽ Quả bóng'], answer: '✏️ Bút chì', explanation: 'Bút chì để bé học bài!' },
  { id: 'l5', type: 'logic', content: 'Tiếp theo là gì: 🍎 🍌 🍎 ...', options: ['🍎', '🍌', '🍍', '🍉'], answer: '🍌', explanation: 'Quy luật là Táo - Chuối!' },
];

// Note: I will generate the remaining questions dynamically in the UI code to reach "200" variations.
// But I'll double the static spelling levels for richness.

export const SPELLING_LEVELS: SpellingLevel[] = [
  { id: 's1', word: 'CÁ', image: 'https://picsum.photos/seed/fish/200/200', missingIndices: [1], options: ['A', 'O', 'U', 'E'] },
  { id: 's2', word: 'BÒ', image: 'https://picsum.photos/seed/cow/200/200', missingIndices: [0], options: ['B', 'D', 'C', 'G'] },
  { id: 's3', word: 'GÀ', image: 'https://picsum.photos/seed/chicken/200/200', missingIndices: [1], options: ['A', 'Ă', 'Â', 'E'] },
  { id: 's4', word: 'MẸ', image: 'https://picsum.photos/seed/mom/200/200', missingIndices: [0], options: ['M', 'N', 'L', 'H'] },
  { id: 's5', word: 'BA', image: 'https://picsum.photos/seed/dad/200/200', missingIndices: [1], options: ['A', 'I', 'U', 'Y'] },
  { id: 's6', word: 'HỔ', image: 'https://picsum.photos/seed/tiger/200/200', missingIndices: [0], options: ['H', 'K', 'L', 'G'] },
  { id: 's7', word: 'DÊ', image: 'https://picsum.photos/seed/goat/200/200', missingIndices: [1], options: ['Ê', 'E', 'A', 'I'] },
  { id: 's8', word: 'VÊ', image: 'https://picsum.photos/seed/ve/200/200', missingIndices: [0], options: ['V', 'X', 'S', 'R'] },
  { id: 's9', word: 'NƠ', image: 'https://picsum.photos/seed/bow/200/200', missingIndices: [1], options: ['Ơ', 'Ô', 'O', 'U'] },
  { id: 's10', word: 'TÔ', image: 'https://picsum.photos/seed/bowl/200/200', missingIndices: [0], options: ['T', 'Đ', 'D', 'L'] },
  { id: 's11', word: 'NA', image: 'https://picsum.photos/seed/na/200/200', missingIndices: [1], options: ['A', 'Ă', 'E', 'O'] },
  { id: 's12', word: 'XÊ', image: 'https://picsum.photos/seed/xe/200/200', missingIndices: [0], options: ['X', 'S', 'V', 'R'] },
  { id: 's13', word: 'LÊ', image: 'https://picsum.photos/seed/pear2/200/200', missingIndices: [0], options: ['L', 'N', 'M', 'H'] },
  { id: 's14', word: 'CÒ', image: 'https://picsum.photos/seed/stork2/200/200', missingIndices: [1], options: ['O', 'Ô', 'Ơ', 'A'] },
  { id: 's15', word: 'BI', image: 'https://picsum.photos/seed/marble2/200/200', missingIndices: [1], options: ['I', 'Y', 'U', 'A'] },
];
