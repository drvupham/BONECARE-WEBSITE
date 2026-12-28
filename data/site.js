/**
 * ============================================================
 *  CẤU HÌNH NỘI DUNG WEBSITE BONECARE
 *  Mọi thông tin hiển thị trên web nằm trong file này.
 *  ⚠️ Đây là NỘI DUNG MẪU: hãy thay địa chỉ, số điện thoại,
 *  số Zalo, tên bác sĩ, số liệu và bảng giá bằng thông tin thật
 *  trước khi đưa website lên mạng.
 * ============================================================
 */

// Ảnh Unsplash (miễn phí bản quyền). Thay bằng ảnh thật: đặt file vào
// public/img/ rồi ghi đường dẫn dạng "/img/ten-anh.jpg" thay cho photo(...)
const photo = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

const clinic = {
  name: 'BONECARE',
  fullName: 'Phòng khám Chuyên khoa Cơ Xương Khớp BONECARE',
  slogan: 'Chẩn đoán đúng – Điều trị trúng – Hồi phục bền vững',
  phone: '0768 261 261', // Hotline hiển thị
  phoneRaw: '0768261261', // Hotline dùng cho nút gọi (viết liền, không dấu cách)
  zalo: '0768261261', // Số Zalo nhận lịch hẹn (viết liền)
  email: '', // để trống = ẩn
  address: '999A Tỉnh lộ 43, Phường Tam Bình, TP. Hồ Chí Minh',
  mapQuery: '999A Tỉnh lộ 43, Tam Bình, Thủ Đức, TP. Hồ Chí Minh', // dùng cho bản đồ Google
  hours: [
    { days: 'Thứ 2 – Thứ 6', time: '16:30 – 20:00' },
    { days: 'Thứ 7', time: '07:30 – 11:30' },
    { days: 'Chủ nhật', time: 'Nghỉ' },
  ],
  facebook: 'https://www.facebook.com/ThsBsPhamThanhVu', // để trống = ẩn
  youtube: '', // để trống = ẩn
  tiktok: 'https://www.tiktok.com/@drvupham2', // để trống = ẩn
  license: '', // để trống = ẩn
  years: '10+', // số năm kinh nghiệm
};

// Số liệu nổi bật (mẫu – sửa theo thực tế)
// Để mảng rỗng [] thì khối số liệu bị ẩn. Chỉ ghi số thật.
const stats = [];

// Dịch vụ thế mạnh (khối “Areas of Expertise”)
const services = [
  {
    icon: 'svcDiagnose',
    art: '/img/dich-vu/kham-chan-doan-dong.webp', // ảnh động
    artStatic: '/img/dich-vu/kham-chan-doan.webp', // ảnh tĩnh cho người tắt hiệu ứng chuyển động
    title: 'Khám & chẩn đoán',
    text: 'Bác sĩ chấn thương chỉnh hình thăm khám trực tiếp, kết hợp siêu âm cơ xương khớp ngay tại phòng khám.',
  },
  {
    icon: 'svcInject',
    art: '/img/dich-vu/dieu-tri-khong-phau-thuat-dong.webp', // ảnh động
    artStatic: '/img/dich-vu/dieu-tri-khong-phau-thuat.webp', // ảnh tĩnh cho người tắt hiệu ứng chuyển động
    title: 'Điều trị không phẫu thuật',
    text: 'Phác đồ nội khoa, tiêm nội khớp, tiêm PRP, nắn chỉnh và bó bột; ưu tiên giữ khớp tự nhiên của bạn.',
  },
  {
    icon: 'svcSurgeryConsult',
    art: '/img/dich-vu/dieu-tri-phau-thuat-dong.webp', // ảnh động
    artStatic: '/img/dich-vu/dieu-tri-phau-thuat.webp', // ảnh tĩnh cho người tắt hiệu ứng chuyển động
    title: 'Điều trị phẫu thuật',
    text: 'Phẫu thuật khi có chỉ định: nội soi khớp, thay khớp, kết hợp xương; theo dõi và hướng dẫn phục hồi sau mổ.',
  },
  {
    icon: 'svcRehab',
    art: '/img/dich-vu/tap-phuc-hoi-dong.webp', // ảnh động
    artStatic: '/img/dich-vu/tap-phuc-hoi.webp', // ảnh tĩnh cho người tắt hiệu ứng chuyển động
    title: 'Hướng dẫn tập phục hồi',
    text: 'Bác sĩ hướng dẫn bài tập tại nhà phù hợp từng người và theo dõi tiến triển qua Zalo, giúp trở lại vận động sớm.',
  },
];

// Các chuyên khoa (khối “Markets”)
const specialties = [
  {
    slug: 'khop-hang',
    art: '/img/chuyen-khoa/khop-hang.webp', // ảnh minh hoạ Gemini (thay icon trong vòng tròn)
    name: 'Khớp háng',
    icon: 'hip',
    image: photo('1486218119243-13883505764c'),
    short: 'Thoái hóa, hoại tử chỏm xương đùi, đau vùng háng khi đi lại.',
    intro:
      'Khớp háng chịu toàn bộ sức nặng cơ thể mỗi bước đi. Khi khớp háng tổn thương, việc đi lại, ngồi xổm hay lên xuống cầu thang đều trở nên khó khăn. BONECARE đánh giá chính xác mức độ tổn thương để chọn hướng điều trị phù hợp với tuổi và nhu cầu vận động của từng người.',
    conditions: [
      'Thoái hóa khớp háng',
      'Hoại tử vô mạch chỏm xương đùi',
      'Viêm bao hoạt dịch, viêm điểm bám gân vùng háng',
      'Hội chứng va chạm đùi – ổ cối',
      'Đau háng sau chấn thương, sau té ngã ở người lớn tuổi',
    ],
    treatments: [
      'Thuốc giảm đau, chống viêm theo phác đồ',
      'Tiêm nội khớp dưới hướng dẫn siêu âm',
      'Hướng dẫn bài tập tại nhà tăng sức mạnh cơ quanh khớp',
      'Tư vấn và chuẩn bị trước thay khớp háng khi cần',
    ],
  },
  {
    slug: 'khop-goi',
    art: '/img/chuyen-khoa/khop-goi.webp',
    name: 'Khớp gối',
    icon: 'knee',
    image: photo('1538805060514-97d9cc17730c'),
    short: 'Thoái hóa khớp gối, tổn thương sụn chêm, dây chằng.',
    intro:
      'Đau gối là lý do đi khám cơ xương khớp thường gặp nhất, từ người trẻ chơi thể thao đến người lớn tuổi bị thoái hóa. Chẩn đoán đúng nguyên nhân giúp tránh điều trị kéo dài không hiệu quả.',
    conditions: [
      'Thoái hóa khớp gối',
      'Rách sụn chêm',
      'Đứt dây chằng chéo trước, chéo sau',
      'Viêm gân bánh chè, hội chứng đau bánh chè đùi',
      'Tràn dịch khớp gối',
    ],
    treatments: [
      'Tiêm acid hyaluronic, tiêm PRP',
      'Nẹp, băng hỗ trợ và hướng dẫn giảm tải',
      'Chương trình phục hồi sau chấn thương, sau mổ',
      'Tư vấn nội soi khớp, thay khớp gối',
    ],
  },
  {
    slug: 'cot-song',
    art: '/img/chuyen-khoa/cot-song.webp',
    name: 'Cột sống',
    icon: 'spine',
    image: photo('1544367567-0f2fcb009e0b'),
    short: 'Thoát vị đĩa đệm, đau cổ vai gáy, đau thắt lưng.',
    intro:
      'Đau cột sống ảnh hưởng trực tiếp đến công việc và giấc ngủ. Phần lớn trường hợp đau cổ, đau lưng có thể cải thiện tốt mà không cần mổ nếu được chẩn đoán đúng và tập luyện đúng cách.',
    conditions: [
      'Thoát vị đĩa đệm cột sống cổ, thắt lưng',
      'Thoái hóa cột sống, hẹp ống sống',
      'Đau cổ vai gáy, đau thắt lưng cơ học',
      'Cong vẹo cột sống',
      'Xẹp đốt sống do loãng xương',
    ],
    treatments: [
      'Điều trị nội khoa, giảm đau đa mô thức',
      'Hướng dẫn bài tập giãn cơ, tư thế đúng tại nhà',
      'Bài tập ổn định cột sống, chỉnh tư thế làm việc',
      'Phối hợp chuyên khoa khi có chỉ định phẫu thuật',
    ],
  },
  {
    slug: 'chan-thuong',
    art: '/img/chuyen-khoa/chan-thuong.webp',
    name: 'Chấn thương – Gãy xương',
    icon: 'crutch',
    image: photo('1517649763962-0c623066013b'),
    short: 'Gãy xương, trật khớp, bong gân sau tai nạn, té ngã.',
    intro:
      'Xử trí đúng ngay từ đầu quyết định khả năng liền xương và chức năng về sau. BONECARE tiếp nhận các chấn thương thường gặp, nắn chỉnh, bó bột, và theo dõi đến khi lành hẳn.',
    conditions: [
      'Gãy xương kín vùng chi trên, chi dưới',
      'Trật khớp vai, khuỷu, ngón tay',
      'Bong gân, căng cơ, rách cơ',
      'Chậm liền xương, can lệch',
      'Đau kéo dài sau chấn thương',
    ],
    treatments: [
      'Nắn chỉnh, bó bột, nẹp cố định',
      'Thay băng, cắt chỉ, chăm sóc vết thương',
      'Hẹn tái khám theo dõi liền xương',
      'Phục hồi tầm vận động sau tháo bột',
    ],
  },
  {
    slug: 'khop-vai',
    art: '/img/chuyen-khoa/khop-vai.webp',
    name: 'Khớp vai',
    icon: 'shoulder',
    image: photo('1541534741688-6078c6bfb5c5'),
    short: 'Đau vai, viêm quanh khớp vai, rách chóp xoay, trật khớp vai.',
    intro:
      'Khớp vai có tầm vận động lớn nhất cơ thể nhưng cũng dễ tổn thương. Đau vai khiến việc giơ tay, mặc áo, chải tóc hay ngủ nghiêng trở nên khó khăn. Thăm khám kết hợp siêu âm giúp xác định đúng tổn thương gân, bao khớp để điều trị trúng đích.',
    conditions: [
      'Viêm quanh khớp vai, đông cứng khớp vai',
      'Viêm gân, rách chóp xoay',
      'Hội chứng chạm vai (bắt chẹn dưới mỏm cùng vai)',
      'Viêm gân nhị đầu, viêm túi hoạt dịch dưới mỏm cùng vai',
      'Trật khớp vai, trật khớp cùng đòn sau chấn thương',
    ],
    treatments: [
      'Siêu âm khớp vai ngay trong buổi khám',
      'Tiêm tại chỗ, tiêm nội khớp vai; tiêm PRP cho tổn thương gân',
      'Nắn trật khớp vai, cố định bằng đai, nẹp',
      'Hướng dẫn bài tập phục hồi tầm vận động tại nhà',
      'Tư vấn chỉ định phẫu thuật nội soi khớp vai khi cần',
    ],
  },
  {
    slug: 'ban-tay-ban-chan',
    art: '/img/chuyen-khoa/ban-tay-ban-chan.webp',
    name: 'Bàn tay – Bàn chân',
    icon: 'foot',
    image: photo('1476480862126-209bfaa8edc8'),
    short: 'Hội chứng ống cổ tay, ngón tay lò xo, viêm cân gan chân, bong gân cổ chân.',
    intro:
      'Bàn tay và bàn chân có cấu trúc nhỏ, phức tạp, ảnh hưởng trực tiếp đến cầm nắm và đi lại hằng ngày. Thăm khám kỹ kết hợp siêu âm phần mềm giúp phát hiện sớm tổn thương gân, dây thần kinh và dây chằng để điều trị kịp thời.',
    conditions: [
      'Hội chứng ống cổ tay (tê bì ngón tay)',
      'Ngón tay lò xo (ngón tay cò súng)',
      'Viêm gân De Quervain (đau cổ tay phía ngón cái)',
      'Viêm cân gan chân, gai gót',
      'Bong gân cổ chân, lệch ngón chân cái (hallux valgus)',
    ],
    treatments: [
      'Siêu âm gân, thần kinh ngay trong buổi khám',
      'Tiêm tại chỗ dưới hướng dẫn siêu âm',
      'Nẹp chỉnh hình, lót giày chỉnh hình',
      'Bài tập và vật lý trị liệu cho cổ tay, cổ chân',
      'Tư vấn tiểu phẫu khi điều trị bảo tồn không hiệu quả',
    ],
  },
  {
    slug: 'y-hoc-the-thao',
    art: '/img/chuyen-khoa/y-hoc-the-thao.webp',
    name: 'Y học thể thao',
    icon: 'sport',
    image: photo('1552674605-db6ffd4facb5'),
    short: 'Chấn thương khi chơi bóng đá, chạy bộ, gym, cầu lông.',
    intro:
      'Người chơi thể thao cần được điều trị với mục tiêu rõ ràng: trở lại sân tập an toàn và hạn chế tái chấn thương. Bác sĩ xây dựng lộ trình quay lại thể thao theo từng giai đoạn.',
    conditions: [
      'Chấn thương dây chằng, sụn chêm khớp gối',
      'Viêm gân Achilles, viêm gân bánh chè',
      'Chấn thương chóp xoay vai',
      'Căng cơ đùi sau, chuột rút tái diễn',
      'Đau cẳng chân do vận động quá tải (shin splints)',
    ],
    treatments: [
      'Đánh giá vận động và nguy cơ tái chấn thương',
      'Tiêm PRP cho tổn thương gân',
      'Bài tập phục hồi chuyên biệt theo môn thể thao',
      'Lộ trình quay lại thi đấu có kiểm soát',
    ],
  },
  {
    slug: 'phuc-hoi-chuc-nang',
    art: '/img/chuyen-khoa/phuc-hoi-chuc-nang.webp',
    name: 'Phục hồi chức năng',
    icon: 'rehab',
    image: photo('1571019613454-1cb2f99b2d8b'),
    short: 'Tập phục hồi sau chấn thương, sau mổ, đau mạn tính và thoái hóa khớp.',
    intro:
      'Phục hồi chức năng giúp lấy lại tầm vận động, sức mạnh cơ và khả năng sinh hoạt sau chấn thương hay phẫu thuật. Mỗi người có chương trình tập riêng theo mục tiêu, được theo dõi tiến triển qua từng buổi.',
    conditions: [
      'Cứng khớp, yếu cơ sau bó bột, sau gãy xương',
      'Phục hồi sau mổ dây chằng, thay khớp, nội soi khớp',
      'Đau cổ vai gáy, đau lưng mạn tính',
      'Thoái hóa khớp gối, khớp háng cần tập duy trì',
      'Mất thăng bằng, nguy cơ té ngã ở người lớn tuổi',
    ],
    treatments: [
      'Đánh giá tầm vận động, sức cơ, dáng đi',
      'Bài tập trị liệu cá nhân hóa cùng kỹ thuật viên',
      'Vật lý trị liệu: điện xung, siêu âm trị liệu, nhiệt trị liệu',
      'Sóng xung kích cho tổn thương gân mạn tính',
      'Hướng dẫn bài tập tại nhà, theo dõi qua Zalo',
    ],
  },
];

// Đội ngũ bác sĩ (mẫu)
const doctors = [
  {
    slug: 'ths-bs-pham-thanh-vu',
    name: 'ThS.BS Phạm Thanh Vủ',
    role: 'Bác sĩ phụ trách chuyên môn',
    field: 'Chấn thương chỉnh hình',
    years: '10+',
    image: '/img/bac-si-pham-thanh-vu.jpg', // để trống thì hiện khung logo
    bio: 'Hơn 10 năm làm việc trong lĩnh vực chấn thương chỉnh hình, cơ xương khớp. Trực tiếp thăm khám, điều trị và theo dõi bệnh nhân tại BONECARE.',
    education: ['Chuyên ngành Chấn thương chỉnh hình'],
  },
];

// Quy trình khám
const process = [
  { title: 'Đặt lịch', text: 'Đặt lịch qua website, Zalo hoặc hotline. Nhân viên xác nhận giờ khám trong 15 phút.' },
  { title: 'Thăm khám', text: 'Bác sĩ hỏi bệnh, khám lâm sàng và chỉ định cận lâm sàng thật sự cần thiết.' },
  { title: 'Chẩn đoán & tư vấn', text: 'Giải thích rõ tình trạng, các lựa chọn điều trị và chi phí trước khi thực hiện.' },
  { title: 'Điều trị & theo dõi', text: 'Thực hiện điều trị, hẹn tái khám và nhắc lịch tập qua Zalo đến khi hồi phục.' },
];

// Cảm nhận bệnh nhân (mẫu)
// Chỉ đăng cảm nhận thật, đã được bệnh nhân đồng ý. Mảng rỗng = ẩn.
const testimonials = [];

// Câu hỏi thường gặp
const faqs = [
  {
    q: 'Tôi có cần đặt lịch trước khi đến khám không?',
    a: 'Nên đặt trước để được xếp giờ, hạn chế chờ đợi. Phòng khám làm việc chiều tối thứ 2 – thứ 6 (16:30 – 20:00) và sáng thứ 7 (7:30 – 11:30), nghỉ chủ nhật.',
  },
  {
    q: 'Phòng khám có siêu âm tại chỗ không?',
    a: 'Có. BONECARE có máy siêu âm cơ xương khớp, bác sĩ siêu âm và đọc kết quả ngay trong buổi khám. Nếu cần chụp X-quang hoặc MRI, bác sĩ sẽ hướng dẫn nơi chụp phù hợp.',
  },
  {
    q: 'Chi phí một lần khám khoảng bao nhiêu?',
    a: 'Vui lòng gọi hotline hoặc nhắn Zalo để được báo phí khám. Bác sĩ luôn báo trước chi phí siêu âm, thủ thuật và điều trị để bạn chủ động lựa chọn. Xem chi tiết ở trang Bảng giá.',
  },
  {
    q: 'Tôi cần mang theo gì khi đi khám?',
    a: 'Căn cước công dân, các phim X-quang, MRI, kết quả xét nghiệm và đơn thuốc cũ (nếu có). Nên mặc quần áo rộng để thuận tiện khám khớp.',
  },
  {
    q: 'Đau xương khớp có phải lúc nào cũng phải mổ không?',
    a: 'Không. Đa số bệnh lý cơ xương khớp được điều trị hiệu quả bằng thuốc, tiêm và tập phục hồi. Phẫu thuật chỉ đặt ra khi điều trị bảo tồn không còn hiệu quả hoặc có chỉ định rõ ràng.',
  },
];

// Bảng giá (giá tham khảo – mẫu)
const pricing = [
  {
    group: 'Khám bệnh',
    items: [
      { name: 'Khám chuyên khoa chấn thương chỉnh hình, cơ xương khớp', price: 'Liên hệ' },
      { name: 'Tái khám', price: 'Liên hệ' },
    ],
  },
  {
    group: 'Chẩn đoán',
    items: [{ name: 'Siêu âm cơ xương khớp', price: 'Liên hệ' }],
  },
  {
    group: 'Thủ thuật & điều trị',
    items: [
      { name: 'Tiêm nội khớp, tiêm tại chỗ', price: 'Liên hệ' },
      { name: 'Tiêm huyết tương giàu tiểu cầu (PRP)', price: 'Liên hệ' },
      { name: 'Tiêm dịch khớp nhân tạo (acid hyaluronic)', price: 'Liên hệ' },
      { name: 'Điều trị loãng xương', price: 'Liên hệ' },
      { name: 'Điều trị hội chứng ống cổ tay, ngón tay lò xo', price: 'Liên hệ' },
      { name: 'Nắn chỉnh, bó bột, nẹp cố định', price: 'Liên hệ' },
      { name: 'Hút dịch khớp', price: 'Liên hệ' },
      { name: 'Thay băng, chăm sóc vết thương', price: 'Liên hệ' },
    ],
  },
  {
    group: 'Tư vấn',
    items: [
      { name: 'Hướng dẫn bài tập phục hồi tại nhà', price: 'Liên hệ' },
      { name: 'Tư vấn chỉ định phẫu thuật', price: 'Liên hệ' },
    ],
  },
];

// Bài viết kiến thức
const posts = [
  // Bài của ThS.BS Phạm Thanh Vủ: "Sau tiêm viêm gân khớp vai có đau không?" (Gemini soát dấu hiệu văn AI 3 vòng)
  {
    "slug": "sau-tiem-viem-gan-khop-vai-co-dau-khong",
    "specialty": "khop-vai",
    "title": "Sau tiêm viêm gân khớp vai có đau không?",
    "category": "Khớp vai",
    "author": "ThS.BS Phạm Thanh Vủ",
    "date": "2026-12-28",
    "readTime": 6,
    "image": "/img/bai-viet/sau-tiem-vai-bac-si-sieu-am.webp",
    "imageAlt": "ThS.BS Phạm Thanh Vủ siêu âm khớp vai cho người bệnh tại phòng khám",
    "excerpt": "Khoảng một phần ba số người đau tăng lên sau tiêm vai, thường chừng 4 ngày là qua. Cách chườm lạnh, vận động nhẹ và những dấu hiệu cần quay lại khám ngay.",
    "body": [
      {
        "img": {
          "src": "/img/bai-viet/sau-tiem-vai-bac-si-sieu-am.webp",
          "alt": "ThS.BS Phạm Thanh Vủ siêu âm khớp vai cho người bệnh tại phòng khám",
          "w": 1200,
          "h": 630
        }
      },
      {
        "p": [
          "Người bệnh đau vai được chỉ định tiêm thường hỏi tôi một câu trước khi đồng ý: tiêm xong có đau không. Câu trả lời là có thể có, khoảng một phần ba số người sẽ đau tăng lên trong vài ngày đầu, sau đó tự giảm. Biết trước điều này thì tối hôm đó vai có nhức hơn, bạn cũng đỡ lo và biết cách xử lí."
        ]
      },
      {
        "h": "Viêm gân khớp vai và mũi tiêm",
        "p": [
          "Gân hay bị viêm nhất ở vai là gân cơ trên gai. Gân này chui qua một khe hẹp dưới mỏm cùng vai rồi bám vào đầu trên xương cánh tay, phía trên nó có một túi hoạt dịch mỏng giúp gân trượt êm. Khi gân và túi hoạt dịch viêm dày lên, khe này càng chật hơn; vậy nên người bệnh đau khi giơ tay cao, chải tóc, với đồ trên kệ; ban đêm nằm nghiêng bên vai đó càng đau."
        ]
      },
      {
        "img": {
          "src": "/img/bai-viet/sau-tiem-vai-gan-tren-gai.webp",
          "alt": "Khớp vai phải nhìn từ trước: gân cơ trên gai viêm đỏ ở chỗ bám, túi hoạt dịch sưng nằm dưới mỏm cùng vai",
          "w": 1200,
          "h": 675,
          "caption": "Hình 1. Khớp vai phải nhìn từ trước. Phần màu xanh là túi hoạt dịch bị sưng dưới mỏm cùng vai; vùng đỏ là gân cơ trên gai viêm ở chỗ bám vào xương cánh tay."
        }
      },
      {
        "p": [
          "Thuốc tiêm thường là corticoid pha với thuốc tê, bơm vào túi hoạt dịch phía trên gân, tránh tiêm thẳng vào trong gân. Tôi tiêm dưới hướng dẫn siêu âm để thấy được đầu kim và chỗ thuốc lan ra."
        ]
      },
      {
        "h": "Vì sao tiêm xong lại đau hơn",
        "p": [
          "Trong vài giờ đầu vai thường nhẹ hẳn nhờ thuốc tê. Khi thuốc tê hết tác dụng, cơn đau cũ trở lại, trong khi corticoid cần thêm vài ngày mới có tác dụng rõ. Một số người còn bị phản ứng viêm thoáng qua tại chỗ tiêm, có lẽ do các tinh thể corticoid kích thích mô quanh gân; lúc này vai nhức hơn cả trước khi tiêm.",
          "Fawi và cộng sự (2017) theo dõi 116 người được tiêm corticoid vào vai, ghi nhận 41 người (35,3%) có đợt đau tăng sau tiêm, kéo dài trung bình 3,9 ngày [1]. Người có đau tăng hay không thì kết quả điều trị về sau cũng như nhau. Vậy nên vai nhức vài ngày sau tiêm là chuyện khá thường gặp, bạn đừng vội lo mũi tiêm không ăn thuốc."
        ]
      },
      {
        "h": "Làm gì khi vai đau sau tiêm",
        "p": [
          {
            "b": "Chườm lạnh.",
            "t": "Bọc túi đá trong khăn, đắp lên vai khoảng 15 phút, ngày 3 - 4 lần trong 1 - 2 ngày đầu. Đừng chườm nóng, xoa dầu nóng hay xoa bóp mạnh lên chỗ vừa tiêm."
          },
          {
            "b": "Cho vai nghỉ việc nặng, nhưng vẫn cử động.",
            "t": "Trong vài ngày đầu, bạn tránh xách nặng, tránh với tay quá đầu và tạm ngưng chơi cầu lông, tập tạ. Các việc nhẹ như ăn uống, thay đồ, đánh máy thì làm bình thường. Có thể cúi người, thả lỏng cánh tay rồi đung đưa nhẹ như quả lắc vài phút mỗi lần, vì để vai bất động lâu ngày dễ bị cứng khớp."
          }
        ]
      },
      {
        "img": {
          "src": "/img/bai-viet/sau-tiem-vai-cham-soc.webp",
          "alt": "Chăm sóc sau tiêm vai phải: chườm lạnh lên vai và cúi người đung đưa nhẹ cánh tay",
          "w": 1200,
          "h": 675,
          "caption": "Hình 2. Chăm sóc sau tiêm vai phải: chườm lạnh qua khăn (trái), cúi người thả lỏng và đung đưa nhẹ cánh tay như quả lắc (phải)."
        }
      },
      {
        "p": [
          {
            "b": "Nếu cần uống thuốc giảm đau,",
            "t": "paracetamol đúng liều thường là đủ. Nếu bạn có bệnh gan, bệnh dạ dày hay đang uống thuốc chống đông thì hỏi bác sĩ trước khi uống thêm bất kì thuốc nào."
          }
        ]
      },
      {
        "h": "Tác dụng giảm đau được bao lâu",
        "p": [
          "Theo tổng hợp 13 thử nghiệm trên 1.013 người bệnh đau gân chóp xoay của Cook và cộng sự (2018), corticoid giảm đau tốt hơn tiêm thuốc tê đơn thuần trong khoảng 8 tuần đầu; sau 8 tuần thì không còn thấy khác biệt [2]. Một phân tích gộp khác năm 2017 cho kết quả dè dặt hơn: mức giảm đau nhỏ, chỉ rõ ở khoảng tuần thứ 4 đến tuần thứ 8, tiêm nhiều lần cũng không hơn tiêm một lần [3]. Vậy nên tôi xem mũi tiêm là cách giảm đau để người bệnh tập được vai. Nên tranh thủ khoảng 8 tuần đó để tập mạnh nhóm cơ quanh vai theo hướng dẫn; hết đau rồi lại đi làm nặng như cũ thì vai rất dễ đau lại."
        ]
      },
      {
        "h": "Khi nào cần quay lại khám ngay",
        "p": [
          "Đau do phản ứng sau tiêm giảm dần từng ngày. Nếu quá 4 - 5 ngày mà vai vẫn đau tăng, hoặc vai sưng nóng đỏ, chảy dịch ở chỗ tiêm, sốt, ớn lạnh thì phải nghĩ tới nhiễm trùng, dù hiếm gặp, và cần đi khám ngay trong ngày. Tự nhiên không nhấc nổi cánh tay lên cũng cần khám lại sớm để kiểm tra xem gân có bị rách không.",
          "Người bị đái tháo đường cần chú ý thêm đường huyết. Choudhry và cộng sự (2016) tổng hợp 7 nghiên cứu; cả 7 đều ghi nhận đường huyết tăng sau tiêm corticoid vào khớp, thường trong 1 - 3 ngày đầu, nên khuyên người bệnh theo dõi đường huyết tới một tuần [4]. Bạn nên báo cho bác sĩ biết mình có đái tháo đường trước khi tiêm."
        ]
      },
      {
        "h": "Điều cần nhớ",
        "p": [
          "Vai nhức thêm mấy hôm sau tiêm rồi dịu dần thì bạn cứ ở nhà chườm lạnh, đừng ráng làm nặng. Còn đau mỗi ngày một tăng, sốt hay vai sưng đỏ thì đừng chờ, bạn hãy quay lại nơi đã tiêm hoặc đến cơ sở y tế gần nhất. Hết đau rồi vẫn nên tập vai cho đều, vì mũi tiêm chỉ giúp được một thời gian."
        ]
      }
    ],
    "clinicBox": true,
    "refs": [
      {
        "before": "Fawi HMT, Hossain M, Matthews TJW. ",
        "title": "The incidence of flare reaction and short-term outcome following steroid injection in the shoulder",
        "href": "https://doi.org/10.1177/1758573217693808",
        "after": ". Shoulder Elbow. 2017;9(3):188-194."
      },
      {
        "before": "Cook T, Minns Lowe C, Maybury M, Lewis JS. ",
        "title": "Are corticosteroid injections more beneficial than anaesthetic injections alone in the management of rotator cuff-related shoulder pain? A systematic review",
        "href": "https://doi.org/10.1136/bjsports-2016-097444",
        "after": ". Br J Sports Med. 2018;52(8):497-504."
      },
      {
        "before": "Mohamadi A, Chan JJ, Claessen FM, Ring D, Chen NC. ",
        "title": "Corticosteroid injections give small and transient pain relief in rotator cuff tendinosis: a meta-analysis",
        "href": "https://doi.org/10.1007/s11999-016-5002-1",
        "after": ". Clin Orthop Relat Res. 2017;475(1):232-243."
      },
      {
        "before": "Choudhry MN, Malik RA, Charalambous CP. ",
        "title": "Blood glucose levels following intra-articular steroid injections in patients with diabetes: a systematic review",
        "href": "https://doi.org/10.2106/JBJS.RVW.O.00029",
        "after": ". JBJS Rev. 2016;4(3):e5."
      }
    ]
  },
  // Bài của ThS.BS Phạm Thanh Vủ: "Đau lưng bên trái là bị gì?" (Gemini soát dấu hiệu văn AI 3 vòng)
  {
    "slug": "dau-lung-ben-trai-la-bi-gi",
    "specialty": "cot-song",
    "title": "Đau lưng bên trái là bị gì?",
    "category": "Cột sống",
    "author": "ThS.BS Phạm Thanh Vủ",
    "date": "2026-12-20",
    "readTime": 6,
    "image": "/img/bai-viet/dau-lung-trai-bac-si-doc-phim.webp",
    "imageAlt": "ThS.BS Phạm Thanh Vủ đọc phim X quang cột sống thắt lưng của người bệnh tại phòng khám",
    "excerpt": "Đau lưng lệch về bên trái sau làm nặng phần lớn là do căng cơ cạnh cột sống. Nếu đau kèm sốt, tiểu buốt hay tê yếu chân thì nên đi khám sớm.",
    "body": [
      {
        "img": {
          "src": "/img/bai-viet/dau-lung-trai-bac-si-doc-phim.webp",
          "alt": "ThS.BS Phạm Thanh Vủ đọc phim X quang cột sống thắt lưng của người bệnh tại phòng khám",
          "w": 1200,
          "h": 630
        }
      },
      {
        "p": [
          "Tuần trước tôi khám cho một bệnh nhân còn trẻ, đau thắt lưng lệch hẳn sang trái sau mấy ngày làm việc nặng. Em tự ra tiệm mua thuốc giảm đau uống gần một tuần mà không bớt. Cúi xuống xỏ dép hay trở mình lúc ngủ cũng nhói. Phim X quang cột sống thắt lưng có hình ảnh thoái hoá. Em hỏi tôi hai điều: đau một bên trái như vậy là bị gì, mới chừng này tuổi sao đã thoái hoá."
        ]
      },
      {
        "h": "Đau lưng bên trái thường do đâu",
        "p": [
          "Phần lớn các trường hợp đau thắt lưng không tìm ra một tổn thương cụ thể để gọi tên. Y văn gọi đây là đau thắt lưng không đặc hiệu, gặp ở khoảng 9 trên 10 người đau lưng [1]. Ở người trẻ, đau xuất hiện sau khi bê vác hay vặn người đột ngột thường là do căng giãn cơ và dây chằng cạnh cột sống. Lúc bê vật nặng mà lưng còng xuống, người lại xoay về một phía, lực dồn vào khối cơ bên đó nhiều hơn, nên đau hay lệch hẳn một bên."
        ]
      },
      {
        "img": {
          "src": "/img/bai-viet/dau-lung-trai-viec-nang.webp",
          "alt": "Ba việc nặng hay gây đau lưng bên trái: cúi lưng bê bao gạo, bưng thùng vặn người, nâng bình nước lên kệ cao",
          "w": 1200,
          "h": 675,
          "caption": "Hình 1. Ba việc nặng hay gây đau lưng: cúi lưng bê bao gạo (trái), bưng thùng mà vặn người (giữa), nâng bình nước lên kệ cao (phải). Vùng màu đỏ là khối cơ thắt lưng bên trái bị căng."
        }
      },
      {
        "p": [
          "Ngoài căng cơ, đau lưng bên trái còn hay gặp do thoát vị đĩa đệm chèn vào rễ thần kinh bên trái. Khi đó cơn đau thường lan xuống mông, mặt sau đùi, có người tê tới tận bàn chân. Khớp nhỏ phía sau cột sống (khớp liên mấu) bị thoái hoá cũng gây đau một bên, đau tăng khi ngửa lưng hay đứng lâu. Đau vùng hông lưng trái còn có thể không liên quan gì tới cột sống: sỏi thận hoặc viêm đài bể thận bên trái cũng đau đúng chỗ này. Kiểu đau này không đổi khi thay tư thế, có thể kèm sốt, tiểu buốt hay tiểu ra máu."
        ]
      },
      {
        "h": "Người trẻ đã thoái hoá cột sống",
        "p": [
          "Nhiều bạn trẻ cầm kết quả X quang thấy chữ \"thoái hoá\" là lo, nhưng hình ảnh này ở tuổi hai mươi, ba mươi gặp khá nhiều. Brinjikji và cộng sự (2015) tổng hợp phim chụp của hơn 3.000 người hoàn toàn không đau lưng, thấy khoảng 37% người 20 tuổi đã có hình ảnh thoái hoá đĩa đệm. Đến tuổi 30, con số này là 52% [2]. Tức là hình ảnh thoái hoá có thể đã nằm sẵn ở đó từ lâu, chưa hẳn là thủ phạm của cơn đau lần này.",
          "Quay lại bệnh nhân tôi khám tuần trước: đau lệch một bên ngay sau mấy ngày làm nặng là kiểu rất hay gặp của căng cơ cạnh cột sống. Nền thoái hoá làm cột sống chịu lực kém hơn nên đau kéo dài và dễ tái lại. Thuốc tự mua thường không đủ liều hoặc không đúng loại, đã vậy em còn ráng đi làm nặng tiếp, nên uống cả tuần không bớt."
        ]
      },
      {
        "h": "Làm gì ở nhà",
        "p": [
          {
            "b": "Tạm ngưng việc nặng, nhưng đừng nằm im một chỗ.",
            "t": "Nằm nghỉ hoàn toàn nhiều ngày làm cơ lưng yếu đi và lâu khỏi hơn. Trong 1 - 2 tuần đầu, bạn vẫn đi lại và làm việc nhẹ trong mức chịu được, chỉ tránh bê vác và cúi gập người."
          },
          "Bạn có thể đắp túi ấm lên vùng lưng đau khoảng 15 - 20 phút, ngày vài lần. Cách này đơn giản mà dễ làm, Hội Bác sĩ Hoa Kỳ cũng khuyến cáo chườm nóng cho đau thắt lưng cấp [3].",
          "Lúc cần bê đồ dưới đất, hạ người xuống bằng gối và hông, lưng giữ thẳng, ôm vật sát bụng rồi đứng lên bằng sức chân. Muốn quay sang hướng khác thì bước chân xoay theo, đừng vặn ngang lưng. Vật quá nặng thì chia nhỏ ra hoặc nhờ người khiêng phụ."
        ]
      },
      {
        "img": {
          "src": "/img/bai-viet/dau-lung-trai-nang-vat-dung.webp",
          "alt": "Tư thế nâng thùng hàng đúng: ngồi xuống bằng gối và hông, lưng thẳng, ôm thùng sát người",
          "w": 1200,
          "h": 675,
          "caption": "Hình 2. Nâng vật đúng tư thế: hạ người bằng gối và hông, lưng thẳng, ôm vật sát người (trái) rồi đứng lên bằng sức chân (phải)."
        }
      },
      {
        "p": [
          {
            "b": "Về thuốc,",
            "t": "trong đợt cấp bác sĩ có thể kê thuốc kháng viêm hoặc thuốc giãn cơ [3]. Đừng tự mua thuốc không rõ nhãn mác hay thuốc gia truyền uống kéo dài, vì những thuốc này hay bị trộn corticoid: giảm đau nhanh nhưng hại dạ dày, hại xương và tuyến thượng thận về sau."
          }
        ]
      },
      {
        "h": "Khi nào cần đi khám",
        "p": [
          "Hãy đi khám ngay nếu đau lưng sau té ngã, hoặc đau kèm sốt, tiểu buốt, tiểu ra máu. Đau lan xuống chân kèm tê yếu chân, tê vùng mông, bí tiểu hay tiểu không tự chủ là dấu hiệu thần kinh bị chèn ép nặng, cần đi cấp cứu ngay. Còn nếu đau cả khi nằm nghỉ, đau về đêm, sụt cân không rõ lí do, hay đã nghỉ việc nặng và tự chăm sóc 2 - 4 tuần mà không đỡ thì nên đặt lịch khám."
        ]
      },
      {
        "h": "Bác sĩ điều trị như thế nào",
        "p": [
          "Khi khám, bác sĩ ấn tìm điểm đau, cho bạn cúi ngửa, nghiêng xoay lưng, rồi kiểm tra sức cơ và cảm giác hai chân để biết đau từ cơ, từ đĩa đệm hay từ thận. Phim X quang giúp xem trục cột sống và mức độ thoái hoá; nếu nghi thoát vị đĩa đệm chèn rễ thần kinh, bác sĩ sẽ cho chụp cộng hưởng từ (MRI). Đau do căng cơ thường cải thiện sau vài tuần dùng thuốc theo đơn kết hợp vật lí trị liệu. Hết đau rồi vẫn nên tập đều cơ lưng và cơ bụng, vì cơ khoẻ thì cột sống đỡ phải gánh, ít bị đau lại."
        ]
      },
      {
        "h": "Điều cần nhớ",
        "p": [
          "Đau lưng lệch một bên sau khi khuân vác phần lớn là căng cơ, ít khi nguy hiểm nếu chịu khó nghỉ việc nặng và chăm sóc đúng cách. Thấy tờ kết quả X quang ghi \"thoái hoá\" ở tuổi hai mươi, ba mươi cũng đừng quá lo. Còn nếu đau kèm sốt, tiểu bất thường, tê yếu chân, hoặc tự chăm sóc vài tuần vẫn không đỡ, bạn nên đi khám sớm để bác sĩ tìm đúng nguyên nhân."
        ]
      }
    ],
    "clinicBox": true,
    "refs": [
      {
        "before": "Maher C, Underwood M, Buchbinder R. ",
        "title": "Non-specific low back pain",
        "href": "https://doi.org/10.1016/S0140-6736(16)30970-9",
        "after": ". Lancet. 2017;389(10070):736-747."
      },
      {
        "before": "Brinjikji W, Luetmer PH, Comstock B, và cộng sự. ",
        "title": "Systematic literature review of imaging features of spinal degeneration in asymptomatic populations",
        "href": "https://doi.org/10.3174/ajnr.A4173",
        "after": ". AJNR Am J Neuroradiol. 2015;36(4):811-816."
      },
      {
        "before": "Qaseem A, Wilt TJ, McLean RM, Forciea MA. ",
        "title": "Noninvasive treatments for acute, subacute, and chronic low back pain: a clinical practice guideline from the American College of Physicians",
        "href": "https://doi.org/10.7326/M16-2367",
        "after": ". Ann Intern Med. 2017;166(7):514-530."
      }
    ]
  },
  // Bài của ThS.BS Phạm Thanh Vủ (từ tài liệu Claude "Thoái hoá khớp gối: đừng ngồi xổm!")
  {
    "slug": "thoai-hoa-khop-goi-dung-ngoi-xom",
    "specialty": "khop-goi",
    "title": "Thoái hoá khớp gối: đừng ngồi xổm!",
    "category": "Khớp gối",
    "author": "ThS.BS Phạm Thanh Vủ",
    "date": "2026-12-12",
    "readTime": 6,
    "image": "/img/bai-viet/ngoi-xom-bac-si-doc-phim.webp",
    "imageAlt": "ThS.BS Phạm Thanh Vủ đọc phim X quang khớp gối của người bệnh tại phòng khám",
    "excerpt": "Ngồi xổm làm khớp gối gập hết cỡ và đè mạnh lên lớp sụn đã mòn; người bị thoái hoá khớp gối bỏ được tư thế này là gối bớt đau rõ.",
    "body": [
      {
        "img": {
          "src": "/img/bai-viet/ngoi-xom-bac-si-doc-phim.webp",
          "alt": "ThS.BS Phạm Thanh Vủ đọc phim X quang khớp gối của người bệnh tại phòng khám",
          "w": 1200,
          "h": 630
        }
      },
      {
        "p": [
          "Ngồi xổm giặt đồ, làm cá, nhặt rau hay nhổ cỏ là chuyện hằng ngày của nhiều người, nhất là các cô chú lớn tuổi. Nhiều người đi khám vì đau gối nhưng không biết chính tư thế quen thuộc này làm gối đau thêm mỗi ngày. Khi xem phim X quang thấy khớp gối đã thoái hoá, lời dặn đầu tiên tôi dành cho người bệnh là bỏ ngồi xổm. Bỏ ngồi xổm không làm sụn mọc lại, nhưng giúp gối bớt đau khi ngồi xuống, đứng lên và giữ phần sụn còn lại được lâu hơn."
        ]
      },
      {
        "h": "Thoái hoá khớp gối là gì",
        "p": [
          "Hai đầu xương ở khớp gối được bọc một lớp sụn trơn láng; giữa hai đầu xương còn có sụn chêm làm đệm, giúp gối co duỗi êm. Thoái hoá khớp gối là khi lớp sụn này mòn dần theo tuổi tác, cân nặng và thói quen sinh hoạt. Khe khớp hẹp lại, xương mọc gai, gối đau, cứng và kêu lục cục khi cử động."
        ]
      },
      {
        "img": {
          "src": "/img/bai-viet/ngoi-xom-khop-goi-gap-sau.webp",
          "alt": "Khớp gối khi đứng thẳng và khi gập sâu, vùng sụn chịu ép tô đỏ",
          "w": 1200,
          "h": 675,
          "caption": "Hình 1. Khớp gối khi đứng thẳng (trái) và khi gập sâu (phải); vùng màu đỏ là nơi sụn bị ép mạnh nhất. Khi ngồi xổm, gối còn gập sâu hơn hình này."
        }
      },
      {
        "h": "Vì sao không nên ngồi xổm",
        "p": [
          "Khi ngồi xổm, gối gập gần hết cỡ; sức nặng cơ thể dồn vào phần sau của sụn chêm và vùng sụn sau xương bánh chè, đúng những chỗ thường đã mòn ở người thoái hoá. Vì vậy, nhiều người thấy đau nhói khi ngồi xuống và phải vịn mới đứng dậy được.",
          "Điều này cũng được ghi nhận qua nghiên cứu. Ở Bắc Kinh, nơi ngồi xổm là thói quen hằng ngày, người lớn tuổi từng ngồi xổm nhiều giờ mỗi ngày lúc còn trẻ bị thoái hoá khớp gối nhiều hơn rõ rệt [1]. Ngồi xổm không phải là nguyên nhân duy nhất, nhưng là thói quen ta sửa được."
        ]
      },
      {
        "h": "Làm gì ở nhà",
        "p": [
          {
            "b": "Đổi tư thế làm việc.",
            "t": "Ngồi ghế nhựa thấp khi giặt đồ, làm cá; kê thau, kê bàn lên cao để không phải cúi sát đất; dùng bồn cầu ngồi, hoặc ghế kê nếu nhà còn bồn cầu xổm. Khi nhặt đồ dưới đất, cúi bằng lưng hông với gối hơi chùng, vịn bàn ghế khi đứng dậy."
          },
          {
            "b": "Tập cho cơ đùi khoẻ.",
            "t": "Cơ đùi khoẻ thì gối đỡ bị đè. Các hiệp hội chuyên ngành trên thế giới đều xem tập luyện là điều trị chính, cùng với hiểu đúng về bệnh và giảm cân [2]. Bài dễ nhất là ngồi ghế, duỗi thẳng một chân, giữ 5 giây rồi hạ xuống; làm 10 lần mỗi bên, ngày 2 - 3 lần. Đi bộ đường bằng, đạp xe tại chỗ cũng tốt; nên hạn chế leo dốc, leo cầu thang nhiều khi gối đang đau."
          }
        ]
      },
      {
        "img": {
          "src": "/img/bai-viet/ngoi-xom-bai-tap-duoi-goi.webp",
          "alt": "Bài tập ngồi ghế duỗi thẳng gối",
          "w": 1200,
          "h": 675,
          "caption": "Hình 2. Bài tập ngồi ghế duỗi thẳng gối: lưng thẳng, duỗi một chân ngang mặt sàn, giữ 5 giây rồi hạ xuống."
        }
      },
      {
        "p": [
          {
            "b": "Giảm cân nếu đang dư cân.",
            "t": "Mỗi 1 kg giảm được thì gối nhẹ đi khoảng 4 kg ở mỗi bước chân [3]. Một ngày đi vài nghìn bước, phần lực bớt đi cộng lại là rất lớn."
          },
          {
            "b": "Dùng thuốc đúng cách.",
            "t": "Có thể dùng thuốc kháng viêm dạng bôi khi đau [2]. Không nên tự mua thuốc uống dùng lâu ngày, nhất là thuốc không rõ nguồn gốc, vì có thể bị trộn corticoid gây hại về lâu dài."
          }
        ]
      },
      {
        "h": "Khi nào cần đi khám",
        "p": [
          "Đi khám ngay nếu gối sưng nóng đỏ kèm sốt, đau sau té ngã không đi được, hoặc gối bị kẹt cứng, khuỵu xuống đột ngột. Đặt lịch khám sớm nếu đau cả khi nằm nghỉ, đau về đêm, chân cong dần, hoặc đã bỏ ngồi xổm và tập đều 4 - 6 tuần mà vẫn không đỡ."
        ]
      },
      {
        "h": "Bác sĩ điều trị như thế nào",
        "p": [
          "Cách điều trị tuỳ mức độ thoái hoá trên phim X quang và mức độ đau. Phần lớn người bệnh chỉ cần tập luyện, giảm cân và dùng thuốc theo chỉ định. Khi đau kéo dài dù đã làm đủ những việc trên, bác sĩ có thể tiêm thuốc vào khớp gối. Nếu khớp đã hư nặng, đi lại rất khó dù đã điều trị lâu, phẫu thuật chỉnh trục chân hoặc thay khớp gối sẽ được bàn kĩ với người bệnh và gia đình. Chọn cách nào còn tuỳ tuổi, sức khoẻ và nhu cầu đi lại của từng người."
        ]
      },
      {
        "h": "Điều cần nhớ",
        "p": [
          "Ngồi ghế thấp thay cho ngồi xổm, tập cơ đùi mỗi ngày và giữ cân nặng vừa phải là ba việc người bệnh tự làm được để gối bớt đau. Khi có dấu hiệu bất thường hoặc đau mãi không đỡ, người bệnh nên đi khám để biết đúng mức độ bệnh và cách điều trị phù hợp."
        ]
      }
    ],
    "clinicBox": true,
    "refs": [
      {
        "before": "Zhang Y, Hunter DJ, Nevitt MC, và cộng sự. ",
        "title": "Association of squatting with increased prevalence of radiographic tibiofemoral knee osteoarthritis: the Beijing Osteoarthritis Study",
        "href": "https://doi.org/10.1002/art.20127",
        "after": ". Arthritis Rheum. 2004;50(4):1187-1192."
      },
      {
        "before": "Bannuru RR, Osani MC, Vaysbrot EE, và cộng sự. ",
        "title": "OARSI guidelines for the non-surgical management of knee, hip, and polyarticular osteoarthritis",
        "href": "https://pubmed.ncbi.nlm.nih.gov/31278997/",
        "after": ". Osteoarthritis Cartilage. 2019;27(11):1578-1589."
      },
      {
        "before": "Messier SP, Gutekunst DJ, Davis C, DeVita P. ",
        "title": "Weight loss reduces knee-joint loads in overweight and obese older adults with knee osteoarthritis",
        "href": "https://pubmed.ncbi.nlm.nih.gov/15986358/",
        "after": ". Arthritis Rheum. 2005;52(7):2026-2032."
      }
    ]
  },
  {
    slug: 'thoai-hoa-khop-goi-dau-hieu-som',
    specialty: 'khop-goi',
    title: 'Thoái hóa khớp gối: dấu hiệu sớm và khi nào cần đi khám',
    category: 'Khớp gối',
    date: '2026-11-20',
    readTime: 6,
    image: photo('1538805060514-97d9cc17730c'),
    excerpt: 'Cứng khớp buổi sáng, đau khi lên cầu thang, tiếng lục khục trong gối là những dấu hiệu bạn không nên bỏ qua.',
    body: [
      { h: 'Thoái hóa khớp gối là gì?', p: ['Thoái hóa khớp gối là tình trạng lớp sụn bao phủ đầu xương bị mòn dần theo thời gian. Khi sụn mỏng đi, hai đầu xương cọ xát nhiều hơn, gây đau, viêm và hạn chế vận động. Bệnh gặp nhiều ở người trên 50 tuổi, người thừa cân và người từng chấn thương gối.'] },
      { h: 'Những dấu hiệu sớm', p: ['Cứng khớp vào buổi sáng, thường dưới 30 phút. Đau tăng khi đi bộ lâu, lên xuống cầu thang hoặc ngồi xổm. Có tiếng lục khục khi co duỗi gối. Ở giai đoạn muộn hơn có thể thấy gối sưng, biến dạng chân chữ O.'] },
      { h: 'Khi nào cần đi khám?', p: ['Bạn nên đi khám khi đau gối kéo dài trên 2 tuần, đau cả khi nghỉ ngơi, gối sưng nóng hoặc đau ảnh hưởng đến sinh hoạt. Khám sớm giúp bác sĩ đánh giá giai đoạn bệnh bằng X-quang và siêu âm, từ đó chọn cách điều trị phù hợp.'] },
      { h: 'Điều trị như thế nào?', p: ['Ở giai đoạn sớm và trung bình, giảm cân, tập mạnh cơ đùi và dùng thuốc đúng chỉ định mang lại hiệu quả rõ rệt. Tiêm nội khớp có thể được cân nhắc với từng trường hợp. Thay khớp gối chỉ đặt ra khi thoái hóa nặng và các biện pháp khác không còn hiệu quả.'] },
    ],
  },
  {
    slug: 'dau-that-lung-dan-van-phong',
    specialty: 'cot-song',
    title: 'Đau thắt lưng ở dân văn phòng: nguyên nhân và cách phòng',
    category: 'Cột sống',
    date: '2026-11-08',
    readTime: 5,
    image: photo('1541534741688-6078c6bfb5c5'),
    excerpt: 'Ngồi lâu sai tư thế là thủ phạm hàng đầu. Vài thay đổi nhỏ trong ngày làm việc giúp giảm đáng kể nguy cơ đau lưng.',
    body: [
      { h: 'Vì sao dân văn phòng hay đau lưng?', p: ['Ngồi liên tục nhiều giờ khiến nhóm cơ lưng và cơ bụng yếu dần, đĩa đệm cột sống thắt lưng chịu áp lực lớn hơn so với khi đứng. Màn hình đặt quá thấp, ghế không đỡ lưng và ít vận động là những yếu tố cộng dồn.'] },
      { h: 'Dấu hiệu cảnh báo cần đi khám ngay', p: ['Đau lan xuống mông, chân kèm tê bì. Yếu chân, đi lại khó. Rối loạn tiểu tiện. Đau kèm sốt hoặc sụt cân không rõ lý do. Đây là những dấu hiệu cần được bác sĩ thăm khám sớm.'] },
      { h: 'Cách phòng ngừa đơn giản', p: ['Đứng dậy đi lại 3–5 phút sau mỗi 45 phút ngồi. Chỉnh màn hình ngang tầm mắt, hai bàn chân đặt phẳng trên sàn. Tập các bài tăng sức mạnh cơ lõi 3 buổi mỗi tuần. Giữ cân nặng hợp lý.'] },
    ],
  },
  {
    slug: 'loang-xuong-sau-man-kinh',
    specialty: 'khop-hang',
    title: 'Loãng xương sau mãn kinh: tầm soát bằng đo mật độ xương',
    category: 'Loãng xương',
    date: '2026-10-25',
    readTime: 5,
    image: photo('1584820927498-cfe5211fd8bf'),
    excerpt: 'Loãng xương thường không có triệu chứng cho đến khi gãy xương. Đo mật độ xương là cách phát hiện sớm đơn giản và nhanh.',
    body: [
      { h: 'Căn bệnh “thầm lặng”', p: ['Sau mãn kinh, lượng estrogen giảm khiến xương mất khoáng nhanh hơn. Nhiều người chỉ phát hiện loãng xương khi đã gãy cổ xương đùi, gãy đầu dưới xương quay hoặc xẹp đốt sống sau một cú ngã nhẹ.'] },
      { h: 'Ai nên đo mật độ xương?', p: ['Phụ nữ trên 65 tuổi và nam giới trên 70 tuổi. Phụ nữ sau mãn kinh có yếu tố nguy cơ: gầy, hút thuốc, dùng corticoid kéo dài, gia đình có người gãy cổ xương đùi. Người đã từng gãy xương do chấn thương nhẹ.'] },
      { h: 'Đo mật độ xương có đau không?', p: ['Không. Phương pháp DEXA chỉ mất khoảng 10–15 phút, liều tia rất thấp. Kết quả T-score giúp bác sĩ chẩn đoán và quyết định có cần điều trị thuốc hay không.'] },
    ],
  },
  {
    slug: 'dut-day-chang-cheo-truoc',
    specialty: 'y-hoc-the-thao',
    title: 'Đứt dây chằng chéo trước: không phải ai cũng cần mổ',
    category: 'Y học thể thao',
    date: '2026-10-12',
    readTime: 7,
    image: photo('1571772996211-2f02c9727629'),
    excerpt: 'Quyết định mổ hay không phụ thuộc vào tuổi, mức độ vận động và độ vững của khớp gối, không chỉ dựa vào phim MRI.',
    body: [
      { h: 'Dây chằng chéo trước làm gì?', p: ['Dây chằng chéo trước giữ cho xương chày không trượt ra trước so với xương đùi, đặc biệt quan trọng khi xoay người, đổi hướng đột ngột trong bóng đá, bóng rổ, cầu lông.'] },
      { h: 'Khi nào nên cân nhắc phẫu thuật?', p: ['Người trẻ muốn quay lại các môn thể thao có xoay vặn, gối lỏng lẻo gây trật khớp nhiều lần, hoặc kèm rách sụn chêm cần xử lý. Ngược lại, người ít chơi thể thao có thể điều trị bảo tồn bằng tập luyện và vẫn sinh hoạt bình thường.'] },
      { h: 'Vai trò của phục hồi chức năng', p: ['Dù mổ hay không mổ, phục hồi chức năng là bắt buộc. Chương trình tập đúng giúp lấy lại tầm vận động, sức mạnh cơ đùi và khả năng giữ thăng bằng, giảm nguy cơ chấn thương lại.'] },
    ],
  },
  {
    slug: 'gout-che-do-an',
    specialty: 'ban-tay-ban-chan',
    title: 'Gout: chế độ ăn và những hiểu lầm thường gặp',
    category: 'Bệnh khớp',
    date: '2026-09-30',
    readTime: 5,
    image: photo('1498837167922-ddd27525d352'),
    excerpt: 'Kiêng ăn đúng cách hỗ trợ điều trị, nhưng kiêng khem quá mức không thay thế được thuốc hạ acid uric.',
    body: [
      { h: 'Gout không chỉ do ăn uống', p: ['Acid uric trong máu đến phần lớn từ quá trình chuyển hóa của cơ thể. Chế độ ăn chỉ đóng góp một phần. Vì vậy người bệnh gout cần được theo dõi acid uric và điều trị thuốc khi có chỉ định.'] },
      { h: 'Nên hạn chế', p: ['Bia rượu, nội tạng động vật, hải sản có vỏ, thịt đỏ, nước ngọt có đường fructose. Uống đủ 2 lít nước mỗi ngày giúp thận đào thải acid uric tốt hơn.'] },
      { h: 'Hiểu lầm thường gặp', p: ['Ngừng thuốc khi hết đau là sai lầm phổ biến khiến cơn gout tái phát và tạo hạt tophi. Hãy tái khám định kỳ để bác sĩ điều chỉnh liều.'] },
    ],
  },
  {
    slug: 'tiem-prp-co-xuong-khop',
    specialty: 'khop-goi',
    title: 'Tiêm PRP trong điều trị cơ xương khớp: hiệu quả đến đâu?',
    category: 'Điều trị',
    date: '2026-09-15',
    readTime: 6,
    image: photo('1579684385127-1ef15d508118'),
    excerpt: 'PRP dùng chính máu của người bệnh để hỗ trợ lành tổn thương gân, sụn. Phương pháp này phù hợp với ai?',
    body: [
      { h: 'PRP là gì?', p: ['PRP (huyết tương giàu tiểu cầu) được tách từ máu của chính người bệnh, chứa nồng độ cao các yếu tố tăng trưởng. Khi tiêm vào vùng tổn thương, PRP hỗ trợ quá trình sửa chữa mô.'] },
      { h: 'PRP phù hợp với ai?', p: ['Thoái hóa khớp gối giai đoạn nhẹ đến trung bình, viêm gân mạn tính như viêm gân bánh chè, viêm điểm bám gân khuỷu tay, viêm cân gan chân. Hiệu quả khác nhau giữa từng người và cần kết hợp tập luyện.'] },
      { h: 'Những điều cần biết', p: ['Tiêm PRP cần thực hiện trong điều kiện vô khuẩn, tốt nhất dưới hướng dẫn siêu âm. Bác sĩ sẽ đánh giá cụ thể và trao đổi kỳ vọng thực tế trước khi chỉ định.'] },
    ],
  },
];

// Ảnh dùng chung
const images = {
  hero: '/img/hero-bac-si.jpg', // ảnh bìa đầu trang chủ + ảnh chia sẻ mạng xã hội
  about: photo('1519494026892-80bbd2d6fd0d', 1400),
  room: photo('1551076805-e1869033e561', 1400),
  care: photo('1584820927498-cfe5211fd8bf', 1400),
  consult: '/img/bac-si-doc-phim-cot-song.webp', // ThS.BS Phạm Thanh Vủ đọc phim X quang tại phòng khám
  rehab: photo('1571019613454-1cb2f99b2d8b', 1400),
};

// Vấn đề thường gặp cho ô chọn trên trang chủ → dẫn tới chuyên khoa
const concerns = [
  { label: 'Đau khớp gối, khó lên cầu thang', to: 'khop-goi' },
  { label: 'Đau lưng, đau cổ vai gáy', to: 'cot-song' },
  { label: 'Đau háng, khó đi lại', to: 'khop-hang' },
  { label: 'Chấn thương, nghi gãy xương', to: 'chan-thuong' },
  { label: 'Đau vai, khó giơ tay', to: 'khop-vai' },
  { label: 'Tê tay, đau cổ tay, đau gót chân', to: 'ban-tay-ban-chan' },
  { label: 'Chấn thương khi chơi thể thao', to: 'y-hoc-the-thao' },
  { label: 'Cần tập phục hồi sau chấn thương, sau mổ', to: 'phuc-hoi-chuc-nang' },
];

module.exports = {
  clinic,
  stats,
  services,
  specialties,
  doctors,
  process,
  testimonials,
  faqs,
  pricing,
  posts,
  images,
  concerns,
};
