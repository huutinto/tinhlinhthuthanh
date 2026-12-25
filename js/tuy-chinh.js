// ===== CHỖ DUY NHẤT BẠN CẦN SỬA ĐỂ ĐỔI TÊN, HÌNH VÀ CỠ BẢN ĐỒ =====
// Số bên trái là id nhân vật (1 đến 36). Mỗi dòng kết thúc bằng dấu phẩy.
export const TEN = {
  4: 'Phù Thủy Mưa',
};
// Ảnh đại diện (ava) trên thẻ, khung thông số và bảng tên chiêu. Ảnh vuông, bỏ vào assets/ava rồi ghi đường dẫn.
// Nhân vật nào không ghi thì dùng ảnh chụp model có sẵn.
export const ANH = {
  1: 'assets/ava/01.webp',
  2: 'assets/ava/02.webp',
  4: 'assets/ava/04.webp',
  5: 'assets/ava/05.webp',
  9: 'assets/ava/09.webp',
  10: 'assets/ava/10.webp',
  11: 'assets/ava/11.webp',
  13: 'assets/ava/13.webp',
  15: 'assets/ava/15.webp',
  16: 'assets/ava/16.webp',
  17: 'assets/ava/17.webp',
  18: 'assets/ava/18.webp',
  21: 'assets/ava/21.webp',
  22: 'assets/ava/22.webp',
  24: 'assets/ava/24.webp',
  28: 'assets/ava/28.webp',
  29: 'assets/ava/29.webp',
  33: 'assets/ava/33.webp',
  34: 'assets/ava/34.webp',
};
// Độ rộng bản đồ: Rừng, Ocean, Tiệm bánh. 1 là cỡ gốc, tối đa 1.6
export const CO_BAN_DO = [1.5, 1, 1];

// Nhân vật đánh trên cao: ở bản đồ có bục đá (Rừng) thì bắt buộc đặt trên bục, không đặt dưới đất. Thêm hoặc bớt số id tùy ý.
// 1 Phong Linh, 20 Dạ Điệp, 23 Xuyên Thấu, 24 Cung Thủ
export const BUC_CAO = [1, 20, 23, 24];
// Đứng trên bục thì tầm đánh nhân với số này
export const TAM_BUC = 1.2;
