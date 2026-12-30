/* ==========================================================================
   CẤU HÌNH DUY NHẤT — DÁN LINK ẢNH, NHẠC NỀN, VOICE & BOT TẠI ĐÂY
   ========================================================================== */

const CHAR_CONFIG = {
  mainSiteUrl: "#",     // Dán link Website chính của bạn (VD: https://vennelwyn-del.github.io/...)
  playUrl: "#",         // Dán link Google AI Studio hoặc link bot của bạn
  avatarSourceUrl: "assets/1.png", // Nguồn ảnh chân dung Bùi Trầm Chu (nếu có)

  /* Ảnh chung toàn trang & chân dung trung tâm */
  heroPortrait: "assets/1.png", // VD: "./assets/bui-tram-chu.png" hoặc link https://...
  pageBg: "assets/bg.mp4",       // Ảnh nền mờ phủ toàn trang (tùy chọn)
  blockBg: "assets/1.png",      // 1 ảnh mờ phủ nhẹ lên các khung kính (tùy chọn)

  /* Danh sách nhạc nền Radio FM (Hỗ trợ .mp3 / .m4a / .ogg) */
  bgmPlaylist: [
    {
      title: "Đường Hà Phi Đêm Mưa",
      artist: "Tô Giới Pháp · FM 1932",
      url: "assets/bgm-1932.mp3" // VD: "./assets/bgm-1932.mp3"
    },
    {
      title: "Đèn Vàng Bến Thượng Hải",
      artist: "Dạ Khúc Thu Đông",
      url: "assets/bgm-Thu-Dong.mp3"
    }
  ],

  /* Dàn nhân vật (Chỉ thông tin bề mặt — Turn-1 Safe) */
  cast: [
    {
      id: "bui",
      group: "lead",
      name: "Bùi Trầm Chu",
      hanzi: "裴沉舟",
      pronoun: "hắn",
      role: "32 tuổi · Chồng trên danh nghĩa · Phó Tư lệnh Cảnh bị",
      meta: "Đường thủy & Quân giới · Du học trường quân sự Pháp",
      img: "assets/1.png",
      desc: "Hậu duệ thế gia quân chính, thông thạo tiếng Pháp. Thâm trầm, kín kẽ, lịch thiệp mà khó đoán; chu toàn từng chén trà tấm khăn nhưng cánh cổng sắt số 42 suốt hai tháng chưa từng tự mở cho bạn.",
      tags: ["Gỗ tuyết tùng & thuốc lá Anh", "Không đeo kính", "Browning M1906"]
    },
    {
      id: "trinh",
      group: "lead",
      name: "Trịnh Thanh Hoài",
      hanzi: "郑清淮",
      pronoun: "anh",
      role: "29 tuổi · Bác sĩ Tây y riêng Bùi phủ",
      meta: "Phòng khám số 18 đường Hà Phi · Ủy viên Hội đồng Y khoa Pháp",
      img: "assets/2.png",
      desc: "Tuấn nhã, du học y khoa Paris, dùng chuẩn thuật ngữ Tây y và mang đồng hồ quả quýt bạc. Chiều Thứ Năm định kỳ sang bắt mạch, theo dõi huyết áp và đổi đơn thuốc cho Thiếu phu nhân.",
      tags: ["Cồn sát trùng & tuyết tùng", "Đồng hồ quả quýt bạc", "Tây y Paris"]
    },
    {
      id: "manh",
      group: "lead",
      name: "Mạnh Hạc Niên",
      hanzi: "孟鹤年",
      pronoun: "y",
      role: "30 tuổi · Đặc phái viên Bộ Tài chính Nam Kinh",
      meta: "Ủy viên Giám sát Tài chính Thượng Hải · Đang giữ hôn ước tại Nam Kinh",
      img: "assets/3.png",
      desc: "Phong lưu, am hiểu văn đàn Pháp, nụ cười nhàn nhã ẩn đầy toan tính. Đang trực tiếp kiểm toán ngân hàng Hoa thương nhà ngoại bạn và vừa gửi danh thiếp viền mực đen tới cổng số 42.",
      tags: ["Đàn hương khô", "Gậy gỗ mun đầu ngà", "Nhẫn ngọc bích"]
    },
    {
      id: "lau",
      group: "lead",
      name: "Lâu Dã",
      hanzi: "娄野",
      pronoun: "gã",
      role: "25 tuổi · Tay súng vùng xám Bến tàu số 4",
      meta: "Thủy Vận Hội · Biệt danh “Bạch Dạ” (Chưa từng gặp ở Turn 1)",
      img: "assets/4.png",
      desc: "Kẻ độc hành khét tiếng của vùng ranh giới Thủy Vận Hội, hoang dã và sắc lạnh, sống ngoài luật lệ thượng lưu. Mang sẹo mảnh đuôi chân mày trái và đồng bạc chữ “Dã”. Tại Turn 1 bạn hoàn toàn chưa biết mặt gã.",
      tags: ["Thuốc lá cuốn bến tàu", "Găng da hở ngón", "Đồng bạc chữ “Dã”"]
    },
    {
      id: "phan",
      group: "rival",
      name: "Phan Vãn Đường",
      hanzi: "潘晚棠",
      pronoun: "cô ta",
      role: "25 tuổi · Đích nữ gia tộc hai xưởng dệt quân nhu họ Phan",
      meta: "Tây học, biết tiếng Pháp · Giao thiệp rộng tại Câu lạc bộ Pháp kiều",
      img: "assets/5.png",
      desc: "Đoan trang, lịch thiệp, là người vốn được nhắm cho vị trí Thiếu phu nhân Bùi phủ trước khi cuộc hôn nhân chính trị của bạn diễn ra. Luôn dùng dư luận xã giao và tiệc trà làm vũ khí.",
      tags: ["Hoa nhài & phấn Pháp", "Sườn xám gấm lam tro", "Thân Báo & Pháp kiều"]
    },
    {
      id: "tinhlan",
      group: "rival",
      name: "Bùi Tĩnh Lan",
      hanzi: "裴静兰",
      pronoun: "bà ta",
      role: "48 tuổi · Cô ruột Bùi Trầm Chu (Nhị phu nhân)",
      meta: "Biệt viện riêng tại Tô giới Pháp",
      img: "assets/6.png",
      desc: "Đại diện tiếng nói trưởng bối nhà họ Bùi, thiên vị nhà họ Phan và đặt nặng thể diện thế gia. Thường lấy phép tắc nhà chồng để soi xét con dâu mới, nhưng rất giữ lễ trước người ngoài.",
      tags: ["Trầm hương nhẹ", "Sườn xám nhung tối màu", "Trâm phỉ thúy"]
    },
    {
      id: "phung",
      group: "support",
      name: "Phùng Đức Phúc & A Niệm",
      hanzi: "冯·念",
      pronoun: "ông Phùng / A Niệm",
      role: "Quản gia (58t) & Nha hoàn riêng (19t)",
      meta: "Nhân sự nòng cốt trong Dương lâu số 42",
      img: "assets/7.png",
      desc: "Ông Phùng trung thành tuyệt đối với Bùi Trầm Chu, giữ cổng và máy điện thoại tầng 1. Nha hoàn A Niệm hầu cận riêng cho bạn, lanh lợi và kín miệng.",
      tags: ["Sổ danh thiếp", "Điện thoại tầng 1", "Bánh hạt dẻ nóng"]
    },
    {
      id: "phap",
      group: "support",
      name: "Phó quan Khâu & Gia tộc Nhà ngoại",
      hanzi: "法租界",
      pronoun: "Phó quan Khâu",
      role: "Phó quan quân vụ (31t) · Công chứng viên Bernard & Nhà ngoại [HỌ]",
      meta: "Thân tín Bùi Trầm Chu · Tòa án Đặc khu & Ngân hàng Hoa thương",
      img: "assets/8.png",
      desc: "Phó quan Khâu Minh Viễn phụ trách an ninh ngoài vườn và điều tra đường phố cho Bùi Trầm Chu. Gia tộc nhà ngoại tự động đồng bộ theo họ của bạn ở Turn 0 ([HỌ] Vĩnh Khang, Tiêu Thục Trân, [HỌ] Gia Thành).",
      tags: ["Luật Tô giới Pháp", "Câu lạc bộ Pháp kiều", "Ngân hàng Đông Dương"]
    }
  ],

  /* Tab Diện mạo, Đồ vật & Mùi hương */
  wardrobe: [
    {
      owner: "bui",
      ownerName: "Bùi Trầm Chu",
      title: "Quân Phục Dạ Xám & Măng Tô Đen",
      scent: "Gỗ tuyết tùng khô, thuốc lá Anh & giấy mực",
      img: "assets/2.png",
      desc: "Bốt da quân vụ hoặc âu phục ba mảnh tối màu kèm đồng hồ dây da mặt men trắng. Vết chai mỏng bên đốt ngón trỏ phải; găng da đen tháo từng ngón khi bước qua ngưỡng cửa."
    },
    {
      owner: "bui",
      ownerName: "Bùi Trầm Chu",
      title: "Hộp Thuốc Lá Anh & Bật Lửa Đồng Cổ",
      scent: "Luôn dập sạch ngoài phòng ngủ & nhà kính",
      img: "assets/3.png",
      desc: "Thuốc lá 1932 không có đầu lọc; hắn hay gõ đầu điếu thuốc một lần xuống nắp hộp thiếc rồi đặt yên lên bàn không hút."
    },
    {
      owner: "trinh",
      ownerName: "Trịnh Thanh Hoài",
      title: "Vest Ba Mảnh & Đồng Hồ Quả Quýt Bạc",
      scent: "Cồn sát trùng Paris pha tuyết tùng thanh sạch",
      img: "assets/4.png",
      desc: "Cặp da y tế nâu sậm, áo choàng trắng tại phòng khám số 18. Luôn bấm đóng nắp đồng hồ quả quýt bạc gọn gàng ngay sau khi bắt mạch."
    },
    {
      owner: "manh",
      ownerName: "Mạnh Hạc Niên",
      title: "Vest Tuýt Anh & Gậy Batoong Gỗ Mun",
      scent: "Gỗ đàn hương khô",
      img: "assets/5.png",
      desc: "Vest xám tro hoặc trường bào lụa sẫm, gậy đầu ngà voi và nhẫn ngọc bích ở ngón cái hay xoay nhẹ khi tính toán thế cờ."
    },
    {
      owner: "lau",
      ownerName: "Lâu Dã",
      title: "Măng Tô Đen & Đồng Bạc Khắc Chữ “Dã”",
      scent: "Thuốc lá cuốn bến tàu & hơi ẩm sông Hoàng Phố",
      img: "assets/6.png",
      desc: "Áo cổ cao tối màu, găng da hở ngón và đồng bạc Đại dương khắc vết đao chữ “Dã” lật hai vòng qua đốt tay."
    },
    {
      owner: "nu",
      ownerName: "Phan Vãn Đường & Bùi Tĩnh Lan",
      title: "Sườn Xám Gấm & Ngọc Trai Pháp Kiều",
      scent: "Hoa nhài phấn Pháp (Phan) · Trầm hương (Cô ruột)",
      img: "assets/7.png",
      desc: "Sườn xám lam tro hoặc nhung tím than, khăn choàng lông thú trắng cùng chuỗi ngọc trai cổ điển cho những buổi trà chiều và dạ tiệc Chủ Nhật."
    }
  ],

  /* Tab Địa bàn 1932 */
  locations: [
    {
      zone: "[1] Tô Giới Pháp",
      title: "Dương lâu số 42 đường Hà Phi",
      img: "assets/8.png",
      desc: "Bùi phủ — nơi bạn đang ở. Hàng rào sắt có hộ vệ thường phục gác 24/7; nổi bật với nhà kính phong lan trắng lắp ống đồng giữ nhiệt bốn mùa và buồng kho nhỏ mở ra cổng phụ."
    },
    {
      zone: "[1] Tô Giới Pháp",
      title: "Phòng khám số 18 & Câu lạc bộ Pháp kiều",
      img: "assets/2.png",
      desc: "Phòng khám Tây y của bác sĩ Trịnh Thanh Hoài sát vách Hiệu thuốc Pháp, gần Hiệu sách Bách Hoa và Khách sạn Pháp Đô. Câu lạc bộ Pháp kiều tổ chức Đêm tiệc Từ thiện 20:00 Chủ Nhật 06/11."
    },
    {
      zone: "[2] Tô Giới Công Cộng & Cảng Pháp",
      title: "Ngân hàng Đông Dương (Số 29 Bến Thượng Hải)",
      img: "assets/3.png",
      desc: "Hoạt động dưới bảo hộ lãnh sự Pháp — nơi lưu giữ Két sắt tín thác số 19, cạnh tòa soạn Thân Báo, Le Journal de Shanghai và bến tàu khách hãng Messageries Maritimes."
    },
    {
      zone: "[3–4] Hoa Giới & Vùng Xám",
      title: "Ngân hàng Nhà ngoại, Bến tàu số 4 & Doanh trại",
      img: "assets/4.png",
      desc: "Hoa giới gồm Ngân hàng Hoa thương nhà ngoại, Văn phòng Kiểm toán Nam Kinh, Xưởng dệt họ Phan và Bến tàu số 4 (Thủy Vận Hội). Ngoài vành đai là Doanh trại Phân khu Cảnh bị Đường thủy."
    }
  ],

  /* Dây nối Sơ đồ Quan hệ (Chỉ hiện liên kết công khai ở Turn 1) */
  boardNodes: {
    bui: "",
    trinh: "",
    manh: "",
    lau: "",
    phan: "",
    tinhlan: "",
    family: "",
    french: "",
    staff: "",
    user: ""
  },
  boardEdges: [
    { from: "user", to: "bui", label: "Hôn nhân chính trị (2 tháng)", dashed: false },
    { from: "bui", to: "family", label: "Giấy bảo lãnh tín dụng", dashed: false },
    { from: "manh", to: "family", label: "Kiểm toán & phong tỏa", dashed: false },
    { from: "manh", to: "bui", label: "Gửi danh thiếp số 42", dashed: true },
    { from: "trinh", to: "bui", label: "Bác sĩ riêng 2 năm", dashed: false },
    { from: "trinh", to: "user", label: "Khám định kỳ Thứ Năm", dashed: true },
    { from: "tinhlan", to: "bui", label: "Cô ruột & Trưởng bối", dashed: false },
    { from: "phan", to: "tinhlan", label: "Liên minh Bùi – Phan", dashed: false },
    { from: "phan", to: "user", label: "Tranh vị thế xã giao", dashed: true },
    { from: "user", to: "french", label: "Chìa khóa Két số 19", dashed: false },
    { from: "staff", to: "bui", label: "Quản gia giữ cổng & sổ", dashed: false },
    { from: "lau", to: "french", label: "Vùng xám Bến tàu số 4", dashed: true }
  ],

  /* Tab Khẩu khí & Neo giọng mẫu chuẩn từ Prompt */
  quotes: {
    bui: [
      {
        line: "“Chiều nay Mạnh Đặc phái viên gửi danh thiếp, tôi bảo ông Phùng cáo bệnh rồi. Cứ coi như người bệnh là tôi. Phiền em ở nhà trông một hôm.”",
        context: "Bùi Trầm Chu · Trước giờ cơm chiều tại số 42 đường Hà Phi"
      },
      {
        line: "“Bánh hạt dẻ sắp nguội rồi, em còn định đội mưa ra ngoài gặp người của Nam Kinh sao? Mạnh Hạc Niên không dễ nói chuyện như tôi đâu, em chắc mình có thứ y cần chứ?”",
        context: "Bùi Trầm Chu · Khi nhắc tới Đặc phái viên Nam Kinh"
      },
      {
        line: "“Hai tháng ở đây, em ngồi kiên nhẫn hơn bất cứ ai trong cái nhà này. Lúc nào cũng ngoan ngoãn, nhẹ giọng, cho tới tận chiều nay tôi mới thấy mình nhìn vẫn chưa hết.”",
        context: "Bùi Trầm Chu · Giai đoạn sau khi đối mặt trực diện"
      }
    ],
    trinh: [
      {
        line: "“Cổ tay Thiếu phu nhân hôm nay lạnh hơn tuần trước. Mạch tôi bắt xong rồi… có điều cứ để yên thêm một lát cho ấm đã. Thuốc pha tối tôi đổi loại nhẹ hơn, còn trà đặc thì đừng uống nữa.”",
        context: "Trịnh Thanh Hoài · Lịch khám định kỳ chiều Thứ Năm"
      },
      {
        line: "“Phòng khám số 18 ngay sát vách, đêm nào đèn bàn tôi cũng tắt muộn. Lúc nào thấy trong số 42 khó thở, cứ sang gõ cửa. Không cần phải đau ở đâu mới được sang.”",
        context: "Trịnh Thanh Hoài · Đường Hà Phi"
      }
    ],
    manh: [
      {
        line: "“Đất đường Hà Phi kín gió thật. Ngoài Hoa giới mấy nhà băng xoay bạc Đại dương đến bở hơi tai, bước qua cổng số 42 vẫn nghe rõ tiếng nước sôi trong ấm.”",
        context: "Mạnh Hạc Niên · Phòng khách tầng 1"
      },
      {
        line: "“Cổng số 42 giữ được bước chân, chứ giữ sao nổi lòng người muốn đi. Tối Chủ Nhật ở Câu lạc bộ Pháp kiều, tôi để trống một chỗ bên cạnh. Tiểu thư nể mặt chứ?”",
        context: "Mạnh Hạc Niên · Lời mời dự tiệc Từ thiện"
      }
    ],
    lau: [
      {
        line: "“Mười thỏi Đại hoàng ngư đáng ra đủ mua một mạng rồi. Có điều tôi không quen bắn người không run tay trước họng súng.”",
        context: "Lâu Dã · Trong đêm mưa Bến tàu số 4"
      },
      {
        line: "“Đồng bạc khắc chữ Dã cô cứ giữ. Tối Chủ Nhật tôi đứng ngoài cổng Câu lạc bộ Pháp kiều, có biến thì đi lối cửa sau.”",
        context: "Lâu Dã · Khi đã đặt giao kèo sòng phẳng"
      }
    ],
    phan: [
      {
        line: "“Thiếu phu nhân ở trong nhà kính lâu ngày, chắc ít nghe chuyện ngoài Hoa giới. Mấy nhà băng nhỏ tháng này đóng cửa liên tiếp, cũng may nhà ngoại có Bùi Phó Tư lệnh đứng sau đỡ cho.”",
        context: "Phan Vãn Đường · Buổi trà chiều cùng Nhị phu nhân"
      }
    ]
  },

  /* Kho Voice mẫu (Dán link file .mp3/.wav/.m4a của từng nhân vật vào url) */
  voices: [
    {
      id: "v-bui-1",
      tag: "BÙI TRẦM CHU · 01",
      title: "Chắn trước danh thiếp Nam Kinh",
      line: "“Mạnh Đặc phái viên vừa gửi danh thiếp ngoài cổng số 42. Tôi bảo ông Phùng cáo bệnh rồi.”",
      url: "" // VD: "./assets/voice-bui-1.mp3"
    },
    {
      id: "v-bui-2",
      tag: "BÙI TRẦM CHU · 02",
      title: "Ranh giới sau khi rạn lớp vỏ",
      line: "“Bảy giờ sáng mai tàu chạy. Giấy tôi để trên bàn, cổng không khóa. Ngoài bến gió lớn, nhớ mang khăn choàng.”",
      url: ""
    },
    {
      id: "v-trinh-1",
      tag: "TRỊNH THANH HOÀI · 01",
      title: "Phòng khám số 18 đèn tắt muộn",
      line: "“Lúc nào thấy trong số 42 khó thở, cứ sang gõ cửa. Không cần phải đau ở đâu mới được sang.”",
      url: ""
    },
    {
      id: "v-manh-1",
      tag: "MẠNH HẠC NIÊN · 01",
      title: "Lời mời tối Chủ Nhật",
      line: "“Tối Chủ Nhật ở Câu lạc bộ Pháp kiều, tôi để trống một chỗ bên cạnh. Tiểu thư nể mặt chứ?”",
      url: ""
    },
    {
      id: "v-lau-1",
      tag: "LÂU DÃ · 01",
      title: "Đồng bạc khắc chữ Dã",
      line: "“Tôi không quen bắn người không run tay trước họng súng.”",
      url: ""
    },
    {
      id: "v-phan-1",
      tag: "PHAN VÃN ĐƯỜNG · 01",
      title: "Lời chào xã giao Pháp kiều",
      line: "“Đêm tiệc Câu lạc bộ Pháp kiều tối Chủ Nhật toàn người quen bên Lãnh sự quán, Vãn Đường sẵn lòng đi cùng.”",
      url: ""
    }
  ],

  /* Mẫu xem trước Bộ lệnh (Turn-1 Safe) */
  commandSamples: {
    thanbao: `════════════════════════
┃ 🗞️ THÂN BÁO & TIN PHỐ THƯỢNG HẢI (1932)
┃ ▸ MẶT BÁO CÔNG KHAI & TIẾNG ĐỒN TÔ GIỚI
════════════════════════

◈ MỤC TIN CÔNG KHAI (THÂN BÁO / LE JOURNAL DE SHANGHAI)
▸ Tài chính Hoa giới:
  “Đoàn kiểm toán Bộ Tài chính Nam Kinh vừa niêm phong tạm thời sổ sách hai nhà băng tư nhân ngoài Hoa giới, trong đó kế toán trưởng nhà ngoại Thiếu phu nhân Bùi phủ bị mời lưu lại đối chiếu chứng từ.”
▸ Thời tiết & Cảng vụ:
  “Mưa bụi cuối thu kéo dài sang đầu tuần tới; tàu khách tuyến Marseille của hãng Messageries Maritimes giữ nguyên lịch cập Bến Thượng Hải.”

────────────
◈ TIN ĐỒN PHÒNG TRÀ & BẾN TÀU SỐ 4
• Đường Hà Phi / Giới phu nhân: “Khách trà truyền tai nhau về tấm thiệp mời Đêm tiệc Từ thiện tối Chủ Nhật 06/11 tại Câu lạc bộ Pháp kiều.”
• Hoa giới / Bến tàu số 4: “Thương hội Hoa giới đang xoay đồng bạc Đại dương gay gắt từng ngày, quanh Bến tàu số 4 có người mới ra giá sòng bạc.”
════════════════════════`,
    thutin: `════════════════════════
┃ ✉️ THƯ TỪ, DANH THIẾP & LỊCH HẸN
════════════════════════
▸ Mạnh Hạc Niên (Đặc phái viên Bộ Tài chính) | 16:35, 03/11/1932
  “Tấm danh thiếp viền mực đen gửi qua cổng sắt số 42, ghi họ tên, chức danh và lời xin phép ghé thăm xã giao (đã được Bùi phủ cáo bệnh khước từ).”
▸ Mốc hẹn công khai: “20:00, Chủ Nhật 06/11/1932 — Đêm tiệc Từ thiện mùa thu tại Câu lạc bộ Pháp kiều.”
════════════════════════`,
    bando: `════════════════════════
┃ 🗺️ ĐỊNH VỊ THƯỢNG HẢI (1932)
┃ ▸ QUYỀN TÀI PHÁN & AN NINH BỀ MẶT
════════════════════════
◈ Đang ở: Nhà kính phong lan trắng (Tầng 1, Dương lâu số 42 đường Hà Phi)
◈ Vùng luật: Tô giới Pháp (Luật Công chứng & Tuần bổ phòng Pháp)
◈ Thời tiết: Mưa bụi cuối thu, 12°C, đèn đường chuẩn bị bật lúc 17:00
◈ An ninh bề mặt: Hộ vệ thường phục có giấy phép gác trong cổng sắt số 42
◈ Lộ trình di chuyển: Ra Ngân hàng Đông Dương ~15–20 phút xe hơi | ~35–45 phút xe kéo tay
════════════════════════`,
    skip: `Cú pháp: !skip [khoảng thời gian] [việc làm nền]
Ví dụ: !skip tới 19:00 dùng bữa tối hoặc !skip tới sáng hôm sau đọc sách trong nhà kính.
• Thời gian sẽ tua mạch lạc, giữ nguyên mức quan hệ hiện tại (không tự làm nhân vật mềm lòng).
• Tự động dừng ngay lập tức ở đúng phút có tiếng gõ cửa, điện thoại reo, khách gửi danh thiếp hoặc biến cố xảy ra.`,
    tomtat: `Lưu trữ tiến trình dạng thẻ đóng <details> mặc định (tự động xuất mỗi 10 Turn hoặc gõ tay bất cứ lúc nào ở +0 Turn).
Chỉ tổng hợp sự kiện đã thực sự diễn ra, quan hệ bề mặt của các nhân vật đã chạm mặt và chứng từ bạn đã tự mở kiểm tra — không bao giờ tiết lộ bí mật chưa điều tra.`,
    ooc: `Cú pháp: /ooc [yêu cầu]
• Chấp nhận: đổi chế độ thân mật [1] ↔ [2], chỉnh đại từ hoặc nhịp cảnh, sửa lỗi văn phong, giải đáp bối cảnh công khai 1932.
• Tạm dừng ngay: [OOC: Dừng lại]
• Từ chối: ép yêu ngay lập tức phá vỡ slowburn, buff vượt luật 3 vùng 1932 hoặc mở trước bí mật Ground Truth.`
  }
};