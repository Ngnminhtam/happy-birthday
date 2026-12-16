// Bạn có thể chỉnh sửa tên, lời chúc và danh sách ảnh tại đây!
export const birthdayConfig = {
  recipientName: 'Thảo Nguyên',
  shortTitle: 'Happy 22nd Birthday!',
  birthdayBadge: '✨ 16/12 • Tuổi 22 ✨',
  letterTitle: 'Gửi Thảo Nguyên nhân ngày đặc biệt 💌',
  letterParagraphs: [
    'Chúc em 1 ngày sinh nhật thật hạnh phúc và ý nghĩa! Bước sang tuổi 22 rực rỡ, anh chúc Thảo Nguyên luôn giữ được nụ cười tươi tắn, thật nhiều sức khỏe và lúc nào cũng bình an.',
    'Năm cuối ngành Dược chắc hẳn có nhiều bận rộn, sắp tới lại chuẩn bị bước vào kỳ thực tập nữa. Mong em luôn giữ vững tinh thần, thật tự tin, gặp nhiều người hướng dẫn nhiệt tình và hoàn thành xuất sắc chặng đường sắp tới nhé!',
  ],
  signature: 'Minh Tâm',
  // Thêm ảnh vào thư mục public/photos/ rồi khai báo tại đây:
  photos: [
    {
      id: 1,
      type: 'image',
      src: `${import.meta.env.BASE_URL}photos/photo-1.jpg`,
      caption: 'Tuổi 22 thật rạng rỡ nhé ✨',
      date: '16 / 12 / 2026',
    },
    {
      id: 2,
      type: 'note',
      emoji: '💊',
      title: 'Dược sĩ tương lai',
      caption: 'Chúc em kỳ thực tập sắp tới thật suôn sẻ, học hỏi được thật nhiều và tốt nghiệp rực rỡ nha!',
      date: 'Năm cuối ngành Dược',
      bg: 'linear-gradient(135deg, #ffe5ec 0%, #fff0f5 100%)',
    },
    {
      id: 3,
      type: 'note',
      emoji: '🧋',
      title: 'Phiếu nạp năng lượng',
      caption: 'Hôm nào thực tập mệt quá thì nhắn anh, khao em một ly trà sữa giải stress liền nhé!',
      date: 'Quà tặng bí mật',
      bg: 'linear-gradient(135deg, #fff1e6 0%, #ffe8d6 100%)',
    },
  ],
};
