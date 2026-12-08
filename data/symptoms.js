/**
 * Nhận diện vùng đau từ câu bệnh nhân tự gõ → chuyên khoa.
 * Dùng chung cho server (trang Đặt lịch) và trình duyệt (ô tìm trên trang chủ).
 *
 * - Từ khoá CÓ DẤU (vd "cổ", "gáy") chỉ khớp khi bệnh nhân gõ có dấu,
 *   để "cổ" (cổ, gáy) không bị nhầm với "có".
 * - Từ khoá KHÔNG DẤU khớp cả khi gõ có dấu lẫn không dấu.
 * - Chuyên khoa có tổng độ dài từ khoá khớp lớn nhất sẽ được chọn.
 * Thêm từ khoá mới: chỉ cần thêm vào mảng của chuyên khoa tương ứng.
 */
const keywords = {
  'khop-goi': ['gối', 'dau goi', 'khop goi', 'sun chem', 'day chang', 'day chang cheo', 'banh che', 'xuong banh che', 'khoeo', 'chan chu o', 'tran dich khop goi'],
  'cot-song': ['cổ', 'gáy', 'cổ vai gáy', 'vai gay', 'co vai gay', 'lung', 'dau lung', 'that lung', 'cot song', 'dia dem', 'thoat vi', 'thoat vi dia dem', 'dot song', 'thần kinh tọa', 'than kinh toa', 'cong veo', 'veo cot song', 'tê tay', 'te tay', 'te chan', 'te bi', 'xuong cut', 'gu lung'],
  'khop-hang': ['háng', 'khop hang', 'đau háng', 'chom', 'chom xuong dui', 'mông', 'bẹn', 'đùi'],
  'ban-tay-ban-chan': ['bàn tay', 'ban tay', 'cổ tay', 'co tay', 'ngón tay', 'ngon tay', 'ong co tay', 'te bi ngon tay', 'te ngon tay', 'ngon tay lo xo', 'ngon tay co sung', 'khuỷu', 'khuyu tay', 'bàn chân', 'ban chan', 'cổ chân', 'co chan', 'gót chân', 'got chan', 'gai got', 'cân gan chân', 'can gan chan', 'ngón chân', 'ngon chan', 'ngon chan cai', 'lech ngon chan', 'bong gan co chan', 'lật cổ chân', 'lat co chan'],
  'phuc-hoi-chuc-nang': ['phuc hoi', 'phục hồi chức năng', 'phuc hoi chuc nang', 'tap phuc hoi', 'vat ly tri lieu', 'tri lieu', 'sau mo', 'sau phau thuat', 'thao bot', 'sau bo bot', 'cung khop', 'yeu co', 'teo co', 'tap van dong', 'di lai kho', 'mat thang bang', 'sau tai bien'],
  'khop-vai': ['vai', 'khop vai', 'bả vai', 'gio tay', 'nang tay', 'chop xoay', 'dong cung', 'dong cung khop vai', 'quanh khop vai', 'trat khop vai'],
  'chan-thuong': ['gãy', 'gay xuong', 'gay xuong co tay', 'gay co tay', 'gay xuong co chan', 'gay co chan', 'gãy cổ chân', 'gãy cổ tay', 'gãy ngón', 'gay ngon', 'gay tay', 'gay chan', 'nut xuong', 'ngã', 'te nga', 'tai nan', 'va cham', 'va dap', 'trat khop', 'bong gan', 'bo bot', 'chan thuong', 'sung bam', 'bam tim'],
  'y-hoc-the-thao': ['the thao', 'chay bo', 'da bong', 'bong da', 'gym', 'tap ta', 'cau long', 'tennis', 'pickleball', 'bong ro', 'bong chuyen', 'achilles', 'gan got', 'cang chan', 'cang co', 'chuot rut', 'van dong vien'],
};

// Cụm từ cần bỏ trước khi so khớp (để "cổ tay", "cổ chân" không bị hiểu là cột sống cổ)
const ignore = ['cổ họng'];

const strip = (t) =>
  t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd');

const hasMark = (kw) => strip(kw) !== kw;

function guessSpecialty(text) {
  if (!text) return '';
  let raw = ' ' + String(text).toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ') + ' ';
  ignore.forEach((p) => { raw = raw.split(' ' + p + ' ').join(' '); });
  const plain = strip(raw);
  let best = '';
  let bestScore = 0;
  Object.keys(keywords).forEach((slug) => {
    let score = 0;
    keywords[slug].forEach((kw) => {
      const hay = hasMark(kw) ? raw : plain;
      if (hay.indexOf(' ' + kw + ' ') !== -1) score += kw.length;
    });
    if (score > bestScore) { bestScore = score; best = slug; }
  });
  return best;
}

// Dùng được cả trong Node (require) và trình duyệt (window.BCSymptoms)
if (typeof module !== 'undefined' && module.exports) module.exports = { keywords, ignore, guessSpecialty };
else window.BCSymptoms = { guessSpecialty };
