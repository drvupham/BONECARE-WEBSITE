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
  phone: '0909 123 456', // Hotline hiển thị
  phoneRaw: '0909123456', // Hotline dùng cho nút gọi (viết liền, không dấu cách)
  zalo: '0909123456', // Số Zalo nhận lịch hẹn (viết liền)
  email: 'lienhe@bonecare.vn',
  address: '123 Nguyễn Văn Cừ, Phường 2, Quận 5, TP. Hồ Chí Minh',
  mapQuery: '123 Nguyễn Văn Cừ, Quận 5, TP. Hồ Chí Minh', // dùng cho bản đồ Google
  hours: [
    { days: 'Thứ 2 – Thứ 6', time: '07:00 – 20:00' },
    { days: 'Thứ 7', time: '07:00 – 17:00' },
    { days: 'Chủ nhật', time: '07:00 – 12:00' },
  ],
  facebook: 'https://facebook.com/',
  youtube: 'https://youtube.com/',
  tiktok: 'https://tiktok.com/',
  license: 'Giấy phép hoạt động số: 00000/HCM-GPHĐ (mẫu)',
};

// Số liệu nổi bật (mẫu – sửa theo thực tế)
const stats = [
  { value: '15+', label: 'Năm kinh nghiệm điều trị cơ xương khớp' },
  { value: '20.000+', label: 'Lượt bệnh nhân thăm khám' },
  { value: '6', label: 'Chuyên khoa sâu theo từng vùng cơ thể' },
  { value: '98%', label: 'Bệnh nhân hài lòng sau điều trị' },
];

// Dịch vụ thế mạnh (khối “Areas of Expertise”)
const services = [
  {
    icon: 'scan',
    title: 'Khám & chẩn đoán',
    text: 'Bác sĩ chuyên khoa thăm khám trực tiếp, kết hợp X-quang, siêu âm khớp và đo mật độ xương ngay tại phòng khám.',
  },
  {
    icon: 'syringe',
    title: 'Điều trị không phẫu thuật',
    text: 'Phác đồ nội khoa, tiêm nội khớp, tiêm PRP và sóng xung kích, ưu tiên giữ khớp tự nhiên của bạn.',
  },
  {
    icon: 'bone',
    title: 'Tư vấn phẫu thuật',
    text: 'Tư vấn chỉ định nội soi khớp, thay khớp và kết hợp xương; đồng hành trước và sau mổ.',
  },
  {
    icon: 'activity',
    title: 'Phục hồi chức năng',
    text: 'Chương trình tập riêng cho từng người cùng kỹ thuật viên vật lý trị liệu, giúp trở lại vận động sớm.',
  },
];

// 6 chuyên khoa (khối “Markets”)
const specialties = [
  {
    slug: 'khop-hang',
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
      'Vật lý trị liệu, bài tập tăng sức mạnh cơ quanh khớp',
      'Tư vấn và chuẩn bị trước thay khớp háng khi cần',
    ],
  },
  {
    slug: 'khop-goi',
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
      'Vật lý trị liệu, kéo giãn, điện xung',
      'Bài tập ổn định cột sống, chỉnh tư thế làm việc',
      'Phối hợp chuyên khoa khi có chỉ định phẫu thuật',
    ],
  },
  {
    slug: 'chan-thuong',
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
      'Theo dõi liền xương bằng X-quang định kỳ',
      'Phục hồi tầm vận động sau tháo bột',
    ],
  },
  {
    slug: 'ban-tay-ban-chan',
    name: 'Bàn tay – Bàn chân',
    icon: 'foot',
    image: photo('1476480862126-209bfaa8edc8'),
    short: 'Hội chứng ống cổ tay, ngón tay lò xo, viêm cân gan chân.',
    intro:
      'Bàn tay và bàn chân có cấu trúc nhỏ, phức tạp, ảnh hưởng nhiều đến sinh hoạt hằng ngày. Thăm khám kỹ và siêu âm phần mềm giúp phát hiện sớm tổn thương gân, dây thần kinh.',
    conditions: [
      'Hội chứng ống cổ tay',
      'Ngón tay lò xo (ngón tay cò súng)',
      'Viêm gân De Quervain',
      'Viêm cân gan chân, gai gót',
      'Bong gân cổ chân, lệch ngón cái (hallux valgus)',
    ],
    treatments: [
      'Tiêm corticoid tại chỗ dưới hướng dẫn siêu âm',
      'Nẹp chỉnh hình, lót giày chỉnh hình',
      'Sóng xung kích điều trị viêm cân gan chân',
      'Tư vấn tiểu phẫu khi điều trị bảo tồn không hiệu quả',
    ],
  },
  {
    slug: 'y-hoc-the-thao',
    name: 'Y học thể thao',
    icon: 'sport',
    image: photo('1552674605-db6ffd4facb5'),
    short: 'Chấn thương khi chơi bóng đá, chạy bộ, gym, cầu lông.',
    intro:
      'Người chơi thể thao cần được điều trị với mục tiêu rõ ràng: trở lại sân tập an toàn và hạn chế tái chấn thương. Bác sĩ và kỹ thuật viên xây dựng lộ trình quay lại thể thao theo từng giai đoạn.',
    conditions: [
      'Chấn thương dây chằng, sụn chêm khớp gối',
      'Viêm gân Achilles, viêm gân bánh chè',
      'Chấn thương chóp xoay vai',
      'Căng cơ đùi sau, chuột rút tái diễn',
      'Đau cẳng chân do vận động quá tải (shin splints)',
    ],
    treatments: [
      'Đánh giá vận động và nguy cơ tái chấn thương',
      'Tiêm PRP, sóng xung kích cho tổn thương gân',
      'Bài tập phục hồi chuyên biệt theo môn thể thao',
      'Lộ trình quay lại thi đấu có kiểm soát',
    ],
  },
];

// Đội ngũ bác sĩ (mẫu)
const doctors = [
  {
    slug: 'bs-tran-minh-khoa',
    name: 'BS.CKII Trần Minh Khoa',
    role: 'Giám đốc chuyên môn',
    field: 'Chấn thương chỉnh hình',
    years: 18,
    image: photo('1622253692010-333f2da6031d', 700),
    bio: 'Hơn 18 năm điều trị bệnh lý khớp gối, khớp háng và chấn thương thể thao. Trực tiếp xây dựng các phác đồ điều trị bảo tồn tại BONECARE.',
    education: [
      'Bác sĩ Chuyên khoa II Chấn thương chỉnh hình',
      'Tu nghiệp nội soi khớp tại Singapore',
      'Hội viên Hội Chấn thương Chỉnh hình TP.HCM',
    ],
  },
  {
    slug: 'ths-bs-nguyen-thu-ha',
    name: 'ThS.BS Nguyễn Thu Hà',
    role: 'Bác sĩ điều trị',
    field: 'Cơ xương khớp – Loãng xương',
    years: 12,
    image: photo('1559839734-2b71ea197ec2', 700),
    bio: 'Chuyên điều trị loãng xương, gout và các bệnh khớp viêm. Có thế mạnh về siêu âm khớp và tiêm nội khớp dưới hướng dẫn siêu âm.',
    education: [
      'Thạc sĩ Y học chuyên ngành Nội Cơ xương khớp',
      'Chứng chỉ siêu âm cơ xương khớp',
      'Chứng chỉ đo mật độ xương DEXA',
    ],
  },
  {
    slug: 'bs-le-quang-huy',
    name: 'BS.CKI Lê Quang Huy',
    role: 'Bác sĩ điều trị',
    field: 'Phục hồi chức năng – Y học thể thao',
    years: 9,
    image: photo('1612349317150-e413f6a5b16d', 700),
    bio: 'Phụ trách chương trình phục hồi sau chấn thương và sau phẫu thuật, đồng hành cùng nhiều vận động viên phong trào trở lại thi đấu.',
    education: [
      'Bác sĩ Chuyên khoa I Phục hồi chức năng',
      'Chứng chỉ Y học thể thao',
      'Chứng chỉ trị liệu bằng sóng xung kích',
    ],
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
const testimonials = [
  {
    name: 'Cô Lan, 64 tuổi',
    place: 'Quận 10',
    text: 'Đau gối mấy năm, đi nhiều nơi không đỡ. Bác sĩ ở đây giải thích kỹ, tập theo hướng dẫn được 2 tháng là đi chợ lại bình thường.',
  },
  {
    name: 'Anh Tuấn, 32 tuổi',
    place: 'Thủ Đức',
    text: 'Bị đứt dây chằng khi đá bóng. Được tư vấn rõ khi nào cần mổ, khi nào không. Lộ trình tập phục hồi rất bài bản.',
  },
  {
    name: 'Chị Mai, 41 tuổi',
    place: 'Quận 7',
    text: 'Đau cổ vai gáy vì ngồi máy tính. Đặt lịch qua Zalo nhanh, đến là khám ngay, không phải chờ lâu.',
  },
];

// Câu hỏi thường gặp
const faqs = [
  {
    q: 'Tôi có cần đặt lịch trước khi đến khám không?',
    a: 'Nên đặt trước để được xếp giờ, hạn chế chờ đợi. Phòng khám vẫn nhận bệnh nhân đến trực tiếp trong giờ làm việc.',
  },
  {
    q: 'Phòng khám có chụp X-quang, siêu âm tại chỗ không?',
    a: 'Có. BONECARE có X-quang kỹ thuật số, siêu âm cơ xương khớp và máy đo mật độ xương, có kết quả ngay trong buổi khám.',
  },
  {
    q: 'Chi phí một lần khám khoảng bao nhiêu?',
    a: 'Phí khám chuyên khoa từ 200.000đ. Bác sĩ luôn báo trước chi phí xét nghiệm, chẩn đoán hình ảnh và điều trị để bạn chủ động lựa chọn. Xem chi tiết ở trang Bảng giá.',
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
      { name: 'Khám chuyên khoa cơ xương khớp', price: '200.000đ' },
      { name: 'Khám với Bác sĩ Chuyên khoa II', price: '300.000đ' },
      { name: 'Tái khám (trong vòng 14 ngày)', price: '100.000đ' },
    ],
  },
  {
    group: 'Chẩn đoán hình ảnh & xét nghiệm',
    items: [
      { name: 'X-quang kỹ thuật số (1 tư thế)', price: '150.000đ' },
      { name: 'Siêu âm cơ xương khớp (1 vị trí)', price: '250.000đ' },
      { name: 'Đo mật độ xương DEXA (cột sống + cổ xương đùi)', price: '350.000đ' },
      { name: 'Xét nghiệm acid uric máu', price: '80.000đ' },
      { name: 'Bộ xét nghiệm viêm khớp (CRP, RF, Anti-CCP)', price: '650.000đ' },
    ],
  },
  {
    group: 'Thủ thuật & điều trị',
    items: [
      { name: 'Tiêm nội khớp dưới hướng dẫn siêu âm', price: 'từ 500.000đ' },
      { name: 'Tiêm huyết tương giàu tiểu cầu (PRP)', price: 'từ 3.500.000đ/lần' },
      { name: 'Tiêm acid hyaluronic khớp gối', price: 'từ 1.800.000đ/lần' },
      { name: 'Nắn chỉnh, bó bột cẳng tay', price: 'từ 600.000đ' },
      { name: 'Hút dịch khớp gối', price: '400.000đ' },
    ],
  },
  {
    group: 'Phục hồi chức năng',
    items: [
      { name: 'Buổi vật lý trị liệu (45 phút)', price: '250.000đ' },
      { name: 'Sóng xung kích (1 vị trí)', price: '400.000đ/buổi' },
      { name: 'Gói 10 buổi phục hồi sau chấn thương', price: '2.200.000đ' },
    ],
  },
];

// Bài viết kiến thức
const posts = [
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
  hero: photo('1666214280557-f1b5022eb634', 2000),
  about: photo('1519494026892-80bbd2d6fd0d', 1400),
  room: photo('1551076805-e1869033e561', 1400),
  care: photo('1584820927498-cfe5211fd8bf', 1400),
  consult: photo('1581056771107-24ca5f033842', 1400),
  rehab: photo('1571019613454-1cb2f99b2d8b', 1400),
};

// Vấn đề thường gặp cho ô chọn trên trang chủ → dẫn tới chuyên khoa
const concerns = [
  { label: 'Đau khớp gối, khó lên cầu thang', to: 'khop-goi' },
  { label: 'Đau lưng, đau cổ vai gáy', to: 'cot-song' },
  { label: 'Đau háng, khó đi lại', to: 'khop-hang' },
  { label: 'Chấn thương, nghi gãy xương', to: 'chan-thuong' },
  { label: 'Tê tay, đau gót chân', to: 'ban-tay-ban-chan' },
  { label: 'Chấn thương khi chơi thể thao', to: 'y-hoc-the-thao' },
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
