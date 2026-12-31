/* ==========================================================================
   CẤU HÌNH DUY NHẤT — TOÀN BỘ TƯ LIỆU ẢNH, VIDEO NỀN, ÂM THANH & HỒ SƠ
   ========================================================================== */

const CHAR_CONFIG = {
  mainSiteUrl: "https://vennelwyn-del.github.io/Baoungdoinhau/",               // Liên kết Trang Tổng Hợp (nếu có)
  playUrl: "https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%2215CoReBeGoy_qH_wC7GCQQ-4GkM_sUKtO%22%5D,%22action%22:%22open%22,%22userId%22:%22115575746392317824834%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing",                   // Liên kết Google AI Studio / Phiên chơi
  avatarSourceUrl: "https://tensor.art/images/939620877987778043?post_id=939620866176641590&source_id=v1.QVLndiDCjNrHhNyp15kgIZc18GvoEOWpCvGCKxrTm2g",

  /* Video nền động (tự động phát tắt tiếng, lặp vô tận trên PC / Android / iOS) */
  gateVideoBg: "assets/bg.mp4",   // Video nền riêng cho Cổng vào (Gate Intro)
  mainVideoBg: "assets/bg.mp4",   // Video nền riêng cho Trang chính

  /* Chân dung trung tâm & lớp họa tiết mờ trong khung */
  heroPortrait: "assets/1.png",
  blockBg: "assets/1.png",

  /* Danh sách nhạc nền Đài Tô Giới */
  bgmPlaylist: [
    {
      title: "金桂酿秋",
      artist: "金金金金金",
      url: "assets/audio1.mp3"
    }
  ],

  /* Danh sách nhân vật (chỉ thông tin bề mặt hợp lệ ở lượt mở màn) */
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
      desc: "Hậu duệ thế gia quân chính, thông thạo Pháp văn. Thâm trầm, kín kẽ, giữ lễ chu toàn trong từng chén trà tấm khăn nhưng cánh cổng sắt số 42 suốt hai tháng chưa từng tự mở cho bạn.",
      tags: ["Tuyết tùng & thuốc lá Anh", "Không đeo kính", "Browning M1906"]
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
      desc: "Tuấn nhã, du học y khoa Paris, dùng chuẩn thuật ngữ Tây y và mang đồng hồ quả quýt bạc. Chiều Thứ Năm định kỳ sang bắt mạch, theo dõi huyết áp và điều chỉnh đơn thuốc cho Thiếu phu nhân.",
      tags: ["Cồn sát trùng & tuyết tùng", "Đồng hồ quả quýt bạc", "Tây y Paris"]
    },
    {
      id: "manh",
      group: "lead",
      name: "Mạnh Hạc Niên",
      hanzi: "孟鹤年",
      pronoun: "y",
      role: "30 tuổi · Đặc phái viên Bộ Tài chính Nam Kinh",
      meta: "Ủy viên Giám sát Tài chính Thượng Hải · Có hôn ước tại Nam Kinh",
      img: "assets/3.png",
      desc: "Phong lưu, am hiểu văn đàn Pháp, nụ cười điềm nhiên ẩn đầy toan tính. Đang trực tiếp kiểm toán ngân hàng Hoa thương nhà ngoại bạn và vừa gửi danh thiếp viền mực đen tới cổng số 42.",
      tags: ["Đàn hương khô", "Gậy gỗ mun đầu ngà", "Nhẫn ngọc bích"]
    },
    {
      id: "lau",
      group: "lead",
      name: "Lâu Dã",
      hanzi: "娄野",
      pronoun: "gã",
      role: "25 tuổi · Tay súng vùng xám Bến tàu số 4",
      meta: "Thủy Vận Hội · Biệt danh “Bạch Dạ” (Chưa xuất hiện ở Turn 1)",
      img: "assets/4.png",
      desc: "Kẻ độc hành khét tiếng vùng ranh giới Thủy Vận Hội, sắc lạnh và sống ngoài luật lệ thượng lưu. Mang sẹo mảnh đuôi chân mày trái cùng đồng bạc chữ “Dã”. Tại lượt mở màn bạn hoàn toàn chưa biết mặt gã.",
      tags: ["Thuốc lá cuốn bến tàu", "Găng da hở ngón", "Đồng bạc chữ “Dã”"]
    },
    {
      id: "phan",
      group: "rival",
      name: "Phan Vãn Đường",
      hanzi: "潘晚棠",
      pronoun: "cô ta",
      role: "25 tuổi · Đích nữ gia tộc hai xưởng dệt quân nhu họ Phan",
      meta: "Tây học, thông thạo Pháp văn · Giao thiệp rộng tại Câu lạc bộ Pháp kiều",
      img: "assets/5.png",
      desc: "Đoan trang, lịch thiệp, vốn là người được nhắm cho vị trí Thiếu phu nhân Bùi phủ trước cuộc hôn nhân chính trị của bạn. Luôn mượn tiệc trà xã giao và mục tin Thân Báo để tạo áp lực.",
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
      desc: "Đại diện tiếng nói trưởng bối nhà họ Bùi, thiên vị nhà họ Phan và đặt nặng thể diện thế gia. Thường lấy phép tắc nhà chồng để soi xét con dâu mới, nhưng giữ lễ rất kỹ trước người ngoài.",
      tags: ["Trầm hương nhẹ", "Sườn xám nhung tối", "Trâm phỉ thúy"]
    },
    {
      id: "phung",
      group: "support",
      name: "Phùng Đức Phúc & A Niệm",
      hanzi: "冯·念",
      pronoun: "ông Phùng / A Niệm",
      role: "Quản gia (58t) & Nha hoàn riêng (19t)",
      meta: "Nhân sự nòng cốt trong Dương lâu số 42",
      img: "",
      desc: "Ông Phùng trung thành tuyệt đối với Bùi Trầm Chu, nắm chìa khóa cổng sắt, sổ danh thiếp và điện thoại tiền sảnh tầng 1. Nha hoàn A Niệm hầu cận riêng cho bạn, lanh lợi và kín miệng.",
      tags: ["Sổ danh thiếp", "Điện thoại tầng 1", "Bánh hạt dẻ nóng"]
    },
    {
      id: "phap",
      group: "support",
      name: "Phó quan Khâu & Gia tộc Nhà ngoại",
      hanzi: "法租界",
      pronoun: "Phó quan Khâu",
      role: "Phó quan quân vụ (31t) · Công chứng viên Bernard & Nhà ngoại [HỌ]",
      meta: "Thân tín Bùi phủ · Tòa án Đặc khu & Ngân hàng Hoa thương",
      img: "",
      desc: "Phó quan Khâu Minh Viễn phụ trách đội hộ vệ thường phục và truy vết đường phố. Gia tộc nhà ngoại tự động đồng bộ theo họ đăng ký ở Turn 0 ([HỌ] Vĩnh Khang, Tiêu Thục Trân, [HỌ] Gia Thành).",
      tags: ["Luật Tô giới Pháp", "Câu lạc bộ Pháp kiều", "Ngân hàng Đông Dương"]
    }
  ],

  /* Phục trang, tín vật & hương khí */
  wardrobe: [
    {
      owner: "bui",
      ownerName: "Bùi Trầm Chu",
      title: "Quân Phục Dạ Xám & Măng Tô Đen",
      scent: "Gỗ tuyết tùng khô, thuốc lá Anh & giấy mực",
      img: "assets/7.png",
      desc: "Bốt da quân vụ hoặc âu phục ba mảnh tối màu kèm đồng hồ dây da mặt men trắng. Vết chai mỏng bên đốt ngón trỏ phải; đôi găng da đen được tháo từng ngón khi bước qua ngưỡng cửa."
    },
    {
      owner: "bui",
      ownerName: "Bùi Trầm Chu",
      title: "Hộp Thuốc Lá Anh & Bật Lửa Đồng Cổ",
      scent: "Luôn dập sạch ngoài phòng ngủ & nhà kính",
      img: "assets/8.png",
      desc: "Thuốc lá năm 1932 không có đầu lọc; hắn thường gõ đầu điếu thuốc một lần lên nắp hộp thiếc rồi đặt yên lên mặt bàn không châm."
    },
    {
      owner: "trinh",
      ownerName: "Trịnh Thanh Hoài",
      title: "Vest Ba Mảnh & Đồng Hồ Quả Quýt Bạc",
      scent: "Cồn sát trùng Paris pha tuyết tùng thanh sạch",
      img: "assets/9.png",
      desc: "Cặp da y tế nâu sậm, áo choàng trắng tại Phòng khám số 18. Luôn bấm đóng nắp đồng hồ quả quýt bạc gọn gàng ngay sau khi bắt mạch."
    },
    {
      owner: "manh",
      ownerName: "Mạnh Hạc Niên",
      title: "Vest Tuýt Anh & Gậy Batoong Gỗ Mun",
      scent: "Gỗ đàn hương khô",
      img: "assets/10.png",
      desc: "Vest xám tro hoặc trường bào lụa sẫm, gậy đầu ngà voi và nhẫn ngọc bích trên ngón cái xoay đều lúc cân nhắc nước đi."
    },
    {
      owner: "lau",
      ownerName: "Lâu Dã",
      title: "Măng Tô Đen & Đồng Bạc Khắc Chữ “Dã”",
      scent: "Thuốc lá cuốn bến tàu & hơi ẩm sông Hoàng Phố",
      img: "assets/11.png",
      desc: "Áo cổ cao tối màu, găng da hở ngón và đồng bạc Đại dương khắc vết đao chữ “Dã” lật hai vòng qua đốt tay."
    },
    {
      owner: "nu",
      ownerName: "Phan Vãn Đường & Bùi Tĩnh Lan",
      title: "Sườn Xám Gấm & Ngọc Trai Pháp Kiều",
      scent: "Hoa nhài phấn Pháp (Phan) · Trầm hương (Bùi Tĩnh Lan)",
      img: "assets/12.png",
      desc: "Sườn xám lam tro hoặc nhung tím than, khăn choàng lông thú trắng cùng chuỗi ngọc trai cổ điển cho những buổi trà chiều và dạ tiệc Chủ Nhật."
    }
  ],

  /* Địa bàn Tam Giới (1932) */
  locations: [
    {
      zone: "I · Tô giới Pháp",
      title: "Dương lâu số 42 đường Hà Phi",
      img: "assets/8.png",
      desc: "Nơi cư ngụ của Bùi Trầm Chu và Thiếu phu nhân. Hàng rào sắt có hộ vệ thường phục gác ngày đêm; nhà kính phong lan trắng lắp ống đồng giữ nhiệt bốn mùa cùng buồng kho thông ra cổng phụ."
    },
    {
      zone: "I · Tô giới Pháp",
      title: "Phòng khám số 18 & Câu lạc bộ Pháp kiều",
      img: "assets/2.png",
      desc: "Phòng khám Tây y của bác sĩ Trịnh Thanh Hoài sát vách Hiệu thuốc Pháp, gần Hiệu sách Bách Hoa và Khách sạn Pháp Đô. Câu lạc bộ Pháp kiều đăng cai Đêm tiệc Từ thiện lúc 20:00 Chủ Nhật 06/11."
    },
    {
      zone: "II · Tô giới Công cộng & Cảng Pháp",
      title: "Ngân hàng Đông Dương (Số 29 Bến Thượng Hải)",
      img: "assets/3.png",
      desc: "Hoạt động dưới bảo hộ lãnh sự Pháp — nơi lưu giữ Két sắt tín thác số 19, liền kề tòa soạn Thân Báo, Le Journal de Shanghai và bến tàu hãng Messageries Maritimes."
    },
    {
      zone: "III–IV · Hoa giới & Vùng xám",
      title: "Ngân hàng Nhà ngoại, Bến tàu số 4 & Doanh trại",
      img: "assets/4.png",
      desc: "Hoa giới gồm Ngân hàng Hoa thương nhà ngoại, Văn phòng Kiểm toán Nam Kinh, Xưởng dệt họ Phan và Bến tàu số 4 (Thủy Vận Hội). Ngoài vành đai là Doanh trại Phân khu Cảnh bị Đường thủy."
    }
  ],

  /* Đồ biểu Liên kết bề mặt ở lượt mở màn */
  boardNodes: {
    bui: "assets/1.png",
    trinh: "assets/2.png",
    manh: "assets/3.png",
    lau: "assets/4.png",
    phan: "assets/5.png",
    tinhlan: "assets/6.png",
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
    { from: "phan", to: "user", label: "Giằng co vị thế xã giao", dashed: true },
    { from: "user", to: "french", label: "Chìa khóa Két số 19", dashed: false },
    { from: "staff", to: "bui", label: "Quản gia giữ cổng & sổ", dashed: false },
    { from: "lau", to: "french", label: "Vùng xám Bến tàu số 4", dashed: true }
  ],

  /* Mẫu khẩu khí chuẩn */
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
        context: "Lâu Dã · Đêm mưa Bến tàu số 4"
      },
      {
        line: "“Đồng bạc khắc chữ Dã cô cứ giữ. Tối Chủ Nhật tôi đứng ngoài cổng Câu lạc bộ Pháp kiều, có biến thì đi lối cửa sau.”",
        context: "Lâu Dã · Khi giao kèo đã định"
      }
    ],
    phan: [
      {
        line: "“Thiếu phu nhân ở trong nhà kính lâu ngày, chắc ít nghe chuyện ngoài Hoa giới. Mấy nhà băng nhỏ tháng này đóng cửa liên tiếp, cũng may nhà ngoại có Bùi Phó Tư lệnh đứng sau đỡ cho.”",
        context: "Phan Vãn Đường · Buổi trà chiều cùng Nhị phu nhân"
      }
    ]
  },

  /* Kho Âm Lục (gắn tệp .mp3/.wav/.m4a vào trường url) */
  voices: [
    {
      id: "v-bui-1",
      tag: "BÙI TRẦM CHU · 01",
      title: "Chắn trước danh thiếp Nam Kinh",
      line: "“Chiều nay Mạnh Đặc phái viên gửi danh thiếp tới số 42, tôi bảo ông Phùng cáo bệnh thay em rồi. Nếu thật sự muốn hỏi, cứ coi người bệnh là tôi. Phiền em hôm nay ở yên trong nhà.”",
      url: "assets/v1.mp3"
    },
    {
      id: "v-bui-2",
      tag: "BÙI TRẦM CHU · 02",
      title: "Ranh giới sau khi rạn lớp vỏ",
      line: "“Tàu khách Pháp rời cảng bảy giờ sáng mai, giấy thông hành để trên bàn rồi, cổng cũng không khóa. Ngoài bến gió lớn, nhớ mang theo chiếc khăn choàng... cái em hay bỏ quên trên ghế nhà kính ấy.”",
      url: "assets/v2.mp3"
    },
    {
      id: "v-bui-3",
      tag: "BÙI TRẦM CHU · 03",
      title: "Bánh hạt dẻ",
      line: "“Bánh hạt dẻ trên bàn sắp nguội rồi, em còn định đội mưa đi gặp người bên Nam Kinh sao? Mạnh Hạc Niên không dễ nói chuyện như tôi đâu. Em nghĩ kỹ chưa, trong tay em có thứ y cần không?”",
      url: "assets/v4.mp3"
    },
    {
      id: "v-bui-4",
      tag: "BÙI TRẦM CHU · 04",
      title: "Ghen kín",
      line: "“Bác sĩ Trịnh ra vào ngôi nhà này hai năm, tôi mới thấy lần đầu có người gọi anh ta thân mật đến thế. Thuốc để lại cho tôi. Tối tôi mang lên cho em, không cần nhọc lòng nhớ đến người khác nữa.”",
      url: "assets/v3.mp3"
    }
  ],

  /* Xem trước định dạng các lệnh */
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
• Thời gian tiến tới mạch lạc, giữ nguyên mức quan hệ hiện tại (không tự làm nhân vật mềm lòng).
• Tự dừng lại ngay tại đúng phút có tiếng gõ cửa, điện thoại reo, khách trình danh thiếp hoặc biến cố xảy ra.`,
    tomtat: `Lưu trữ tiến trình dưới dạng thẻ đóng <details> mặc định (tự động xuất mỗi 10 Turn hoặc gõ tay bất cứ lúc nào ở +0 Turn).
Chỉ tổng hợp sự kiện đã thực sự diễn ra, quan hệ bề mặt của các nhân vật đã chạm mặt và chứng từ bạn đã tự mở kiểm tra — không tiết lộ bí mật chưa điều tra.`,
    ooc: `Cú pháp: /ooc [yêu cầu]
• Chấp nhận: đổi chế độ thân mật [1] ↔ [2], chỉnh đại từ hoặc nhịp cảnh, sửa lỗi văn phong, giải đáp bối cảnh công khai 1932.
• Tạm dừng ngay: [OOC: Dừng lại]
• Từ chối: ép yêu tức thì phá vỡ slowburn, buff vượt luật 3 vùng 1932 hoặc mở trước bí mật Ground Truth.`
  }
};