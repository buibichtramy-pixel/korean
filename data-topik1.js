,
    // ==========================================
    // BÀI 4: ĐỒ VẬT & VỊ TRÍ KHÔNG GIAN
    // ==========================================
    {
      id: 't1-l4',
      number: 4,
      title: 'Đồ vật & Vị trí không gian',
      krTitle: '사물과 위치',
      description: 'Cách gọi tên đồ vật xung quanh, hỏi đáp sự tồn tại với 있어요/없어요 và mô tả vị trí không gian.',
      vocabulary: [
        { id: 't1l4-v1', kr: '책상', romaja: 'chaek-sang', vi: 'Bàn học / Bàn làm việc', exampleKr: '방에 책상이 있어요.', exampleVi: 'Trong phòng có cái bàn học.' },
        { id: 't1l4-v2', kr: '의자', romaja: 'ui-ja', vi: 'Cái ghế', exampleKr: '의자가 책상 앞에 있어요.', exampleVi: 'Cái ghế ở phía trước bàn học.' },
        { id: 't1l4-v3', kr: '침대', romaja: 'chim-dae', vi: 'Giường ngủ', exampleKr: '침대가 아주 편해요.', exampleVi: 'Chiếc giường rất thoải mái.' },
        { id: 't1l4-v4', kr: '가방', romaja: 'ga-bang', vi: 'Cặp sách / Túi xách', exampleKr: '가방 안에 책이 있어요.', exampleVi: 'Trong cặp có quyển sách.' },
        { id: 't1l4-v5', kr: '책', romaja: 'chaek', vi: 'Quyển sách', exampleKr: '이거는 한국어 책이에요.', exampleVi: 'Đây là sách tiếng Hàn.' },
        { id: 't1l4-v6', kr: '공책', romaja: 'gong-chaek', vi: 'Quyển vở', exampleKr: '공책에 이름을 써요.', exampleVi: 'Tôi viết tên vào quyển vở.' },
        { id: 't1l4-v7', kr: '연필', romaja: 'yeon-pil', vi: 'Bút chì', exampleKr: '필통에 연필이 없어요.', exampleVi: 'Trong hộp bút không có bút chì.' },
        { id: 't1l4-v8', kr: '컴퓨터', romaja: 'keom-pyu-teo', vi: 'Máy vi tính', exampleKr: '책상 위에 컴퓨터가 있어요.', exampleVi: 'Trên bàn có máy vi tính.' },
        { id: 't1l4-v9', kr: '시계', romaja: 'si-gye', vi: 'Đồng hồ', exampleKr: '벽에 시계가 있어요.', exampleVi: 'Trên tường có chiếc đồng hồ.' },
        { id: 't1l4-v10', kr: '우산', romaja: 'u-san', vi: 'Cái ô / Dù', exampleKr: '문 옆에 우산이 있어요.', exampleVi: 'Bên cạnh cửa có cái ô.' },
        { id: 't1l4-v11', kr: '안경', romaja: 'an-gyeong', vi: 'Kính mắt', exampleKr: '안경이 어디에 있어요?', exampleVi: 'Kính mắt ở đâu vậy?' },
        { id: 't1l4-v12', kr: '열쇠', romaja: 'yeol-soe', vi: 'Chìa khóa', exampleKr: '가방 안에 열쇠가 있어요.', exampleVi: 'Chìa khóa ở bên trong túi xách.' },
        { id: 't1l4-v13', kr: '위', romaja: 'wi', vi: 'Phía trên', exampleKr: '식탁 위에 사과가 있어요.', exampleVi: 'Trên bàn ăn có quả táo.' },
        { id: 't1l4-v14', kr: '아래', romaja: 'a-rae', vi: 'Phía dưới', exampleKr: '책상 아래에 가방이 있어요.', exampleVi: 'Dưới gầm bàn có chiếc cặp.' },
        { id: 't1l4-v15', kr: '앞', romaja: 'ap', vi: 'Phía trước', exampleKr: '학교 앞에 서점이 있어요.', exampleVi: 'Trước trường học có hiệu sách.' },
        { id: 't1l4-v16', kr: '뒤', romaja: 'dwi', vi: 'Phía sau', exampleKr: '집 뒤에 공원이 있어요.', exampleVi: 'Phía sau nhà có công viên.' },
        { id: 't1l4-v17', kr: '안', romaja: 'an', vi: 'Bên trong', exampleKr: '교실 안에 학생들이 있어요.', exampleVi: 'Bên trong lớp học có các học sinh.' },
        { id: 't1l4-v18', kr: '밖', romaja: 'bak', vi: 'Bên ngoài', exampleKr: '건물 밖에 친구가 있어요.', exampleVi: 'Bạn tôi đang ở bên ngoài tòa nhà.' },
        { id: 't1l4-v19', kr: '옆', romaja: 'yeop', vi: 'Bên cạnh', exampleKr: '은행 옆에 우체국이 있어요.', exampleVi: 'Bên cạnh ngân hàng có bưu điện.' },
        { id: 't1l4-v20', kr: '사이', romaja: 'sa-i', vi: 'Ở giữa (hai vật)', exampleKr: '약국이 은행하고 병원 사이에 있어요.', exampleVi: 'Hiệu thuốc nằm giữa ngân hàng và bệnh viện.' }
      ],
      grammar: [
        {
          structure: '이거 / 그거 / 저거 + 은/는 + N + 이에요/예요',
          meaning: 'Cái này / Cái đó / Cái kia là...',
          conjugation: '• 이거 (cái này - gần người nói) → 이것은 / 이건\n• 그거 (cái đó - gần người nghe) → 그것은 / 그건\n• 저거 (cái kia - xa cả hai) → 저것은 / 저건\n• Danh từ CÓ Batchim + 이에요 (책이에요); KHÔNG có Batchim + 예요 (의자예요).',
          note: '이에요/예요 là dạng lịch sự thân mật của 입니다/입니까, dùng rất tự nhiên khi hỏi đáp tên đồ vật hằng ngày.',
          examples: [
            { kr: '이거는 한국어 사전이에요.', romaja: 'i-geo-neun han-gu-geo sa-jeo-ni-e-yo.', vi: 'Cái này là từ điển tiếng Hàn.' },
            { kr: '그거는 제 우산이에요.', romaja: 'geu-geo-neun je u-sa-ni-e-yo.', vi: 'Cái đó là ô của tôi.' },
            { kr: '저거는 뭐예요?', romaja: 'jeo-geo-neun mwo-ye-yo?', vi: 'Cái đằng kia là cái gì vậy?' }
          ]
        },
        {
          structure: 'Danh từ + 이/가 있어요 / 없어요',
          meaning: 'Có / Không có (sở hữu đồ vật hoặc sự tồn tại)',
          conjugation: '• Danh từ CÓ Batchim + 이 있어요 / 없어요 (가방이 있어요)\n• Danh từ KHÔNG có Batchim + 가 있어요 / 없어요 (의자가 없어요)',
          note: 'Cấu trúc này vừa diễn tả quyền sở hữu ("Tôi có chiếc ô"), vừa diễn tả sự tồn tại ở một nơi chốn ("Trong phòng có cái bàn").',
          examples: [
            { kr: '한국어 책이 있어요?', romaja: 'han-gu-geo chae-gi it-seo-yo?', vi: 'Bạn có sách tiếng Hàn không?' },
            { kr: '아니요, 한국어 책이 없어요.', romaja: 'a-ni-yo, han-gu-geo chae-gi eop-seo-yo.', vi: 'Không, tôi không có sách tiếng Hàn.' },
            { kr: '방에 텔레비전이 없어요.', romaja: 'bang-e tel-le-bi-jeo-ni eop-seo-yo.', vi: 'Trong phòng không có tivi.' }
          ]
        },
        {
          structure: 'N1 + 위치(위/아래/앞/뒤/안/옆)에 + N2 + 이/가 있어요',
          meaning: 'Ở trên/dưới/trước/sau/trong/cạnh N1 có N2',
          conjugation: 'Đặt danh từ mốc (N1) + danh từ chỉ vị trí + trợ từ 에 + danh từ cần tìm (N2) + 이/가 있어요. Hoặc đảo N2 + 은/는 lên đầu câu khi muốn hỏi vị trí của N2.',
          note: 'Với vị trí "ở giữa" hai đối tượng, dùng cấu trúc: N1하고 N2 사이에 있어요.',
          examples: [
            { kr: '책상 위에 컴퓨터가 있어요.', romaja: 'chaek-sang wi-e keom-pyu-teo-ga it-seo-yo.', vi: 'Ở trên bàn học có máy vi tính.' },
            { kr: '안경은 가방 안에 있어요.', romaja: 'an-gyeong-eun ga-bang a-ne it-seo-yo.', vi: 'Kính mắt thì ở bên trong cặp sách.' },
            { kr: '학교 앞에 편의점이 있어요.', romaja: 'hak-gyo a-pe pyeo-nui-jeo-mi it-seo-yo.', vi: 'Phía trước trường học có cửa hàng tiện lợi.' }
          ]
        }
      ],
      dialogue: {
        title: 'Tìm đồ thất lạc trong phòng ký túc xá',
        context: 'Nam chuẩn bị đi học nhưng không thấy kính mắt và chìa khóa phòng nên hỏi bạn cùng phòng là Minsu.',
        lines: [
          { speaker: '남', side: 'left', kr: '민수 씨, 혹시 제 안경 봤어요? 책상 위에 없어요.', romaja: 'min-su ssi, hok-si je an-gyeong bwat-seo-yo? chaek-sang wi-e eop-seo-yo.', vi: 'Minsu ơi, bạn có tình cờ thấy kính của mình không? Trên bàn không có.' },
          { speaker: '민수', side: 'right', kr: '침대 옆을 보세요. 시계 옆에 안경이 있어요.', romaja: 'chim-dae yeo-peul bo-se-yo. si-gye yeo-pe an-gyeong-i it-seo-yo.', vi: 'Bạn nhìn cạnh giường xem. Kính ở ngay bên cạnh chiếc đồng hồ đấy.' },
          { speaker: '남', side: 'left', kr: '아, 여기 있네요! 고마워요. 그런데 방 열쇠는 어디에 있어요?', romaja: 'a, yeo-gi in-ne-yo! go-ma-wo-yo. geu-reon-de bang yeol-soe-neun eo-di-e it-seo-yo?', vi: 'À, ở đây rồi! Cảm ơn bạn. Mà chìa khóa phòng ở đâu nhỉ?' },
          { speaker: '민수', side: 'right', kr: '남 씨 가방 안에 없어요?', romaja: 'nam ssi ga-bang a-ne eop-seo-yo?', vi: 'Trong cặp sách của Nam không có sao?' },
          { speaker: '남', side: 'left', kr: '네, 가방 안에는 책하고 공책만 있어요.', romaja: 'ne, ga-bang a-ne-neun chaek-ha-go gong-chaeng-man it-seo-yo.', vi: 'Ừ, trong cặp chỉ có sách và vở thôi.' },
          { speaker: '민수', side: 'right', kr: '잠깐만요. 저기 컴퓨터 앞에 있는 거 뭐예요?', romaja: 'jam-kkan-man-yo. jeo-gi keom-pyu-teo a-pe in-neun geo mwo-ye-yo?', vi: 'Đợi chút đã. Cái gì ở đằng kia phía trước máy tính thế?' },
          { speaker: '남', side: 'left', kr: '아! 그거 제 열쇠예요! 정말 감사합니다.', romaja: 'a! geu-geo je yeol-soe-ye-yo! jeong-mal gam-sa-함-ni-da.', vi: 'Ôi! Cái đó là chìa khóa của mình! Cảm ơn bạn nhiều nhé.' }
        ]
      },
      exercises: {
        mcq: [
          { question: 'Chọn đuôi câu đúng: "이거는 한국어 ___."', options: ['책예요', '책이에요', '의자이에요', '가방예요'], answer: 1, explanation: 'Danh từ "책" có Batchim ㄱ nên phải cộng với "이에요" → 책이에요.' },
          { question: 'Từ nào mang nghĩa trái ngược với "위" (Phía trên)?', options: ['앞', '옆', '아래', '안'], answer: 2, explanation: '"위" là phía trên, trái nghĩa với "아래" (hoặc 밑) là phía dưới.' },
          { question: 'Điền trợ từ đúng vào chỗ trống: "책상 위에 컴퓨터___ 있어요."', options: ['은', '이', '가', '를'], answer: 2, explanation: '"컴퓨터" không có Batchim và đi với "있어요" nên dùng trợ từ chủ ngữ "가".' },
          { question: 'Khi chỉ một vật ở xa cả người nói lẫn người nghe, ta dùng từ nào?', options: ['이거', '그거', '저거', '어디'], answer: 2, explanation: '"저거" dùng để chỉ đồ vật ở xa cả người nói và người nghe.' },
          { question: 'Câu "학교 앞에 서점이 있어요" có nghĩa là gì?', options: ['Sau trường học có hiệu sách.', 'Trước trường học có hiệu sách.', 'Trong trường học có thư viện.', 'Cạnh hiệu sách có trường học.'], answer: 1, explanation: '"학교 앞" là phía trước trường học, "서점" là hiệu sách.' },
          { question: 'Chọn câu viết ĐÚNG ngữ pháp:', options: ['가방 안에 연필가 없어요.', '방에서 침대가 있어요.', '은행하고 병원 사이에 약국이 있어요.', '의자 위에서 가방이 있어요.'], answer: 2, explanation: 'Với động từ tồn tại 있어요/없어요 chỉ vị trí tĩnh phải dùng trợ từ "에" (không dùng 에서), và 연필 có batchim phải đi với 이.' },
          { question: 'Để hỏi "Chìa khóa ở đâu vậy?", câu nào tự nhiên nhất?', options: ['열쇠가 뭐예요?', '열쇠가 어디에 있어요?', '열쇠가 누구예요?', '열쇠가 언제예요?'], answer: 1, explanation: '"어디에 있어요?" dùng để hỏi vị trí của đồ vật hoặc con người.' },
          { question: 'Trong câu "문 옆에 우산이 있어요", chiếc ô nằm ở đâu?', options: ['Bên cạnh cánh cửa', 'Phía sau cánh cửa', 'Bên ngoài cánh cửa', 'Phía dưới cánh cửa'], answer: 0, explanation: '"문 옆" nghĩa là bên cạnh cánh cửa.' }
        ],
        order: [
          { promptVi: 'Trên bàn học có máy vi tính.', words: ['책상 위에', '컴퓨터가', '있어요.'], answer: '책상 위에 컴퓨터가 있어요.' },
          { promptVi: 'Trong cặp sách không có chìa khóa.', words: ['가방 안에', '열쇠가', '없어요.'], answer: '가방 안에 열쇠가 없어요.' },
          { promptVi: 'Cái đằng kia là quyển vở tiếng Hàn.', words: ['저거는', '한국어', '공책이에요.'], answer: '저거는 한국어 공책이에요.' },
          { promptVi: 'Trước trường học có công viên.', words: ['학교 앞에', '공원이', '있어요.'], answer: '학교 앞에 공원이 있어요.' }
        ],
        dictation: [
          { audioText: '책상 위에 책이 있어요', hintVi: 'Trên bàn học có quyển sách', answer: '책상 위에 책이 있어요' },
          { audioText: '가방이 어디에 있어요', hintVi: 'Cặp sách ở đâu vậy?', answer: '가방이 어디에 있어요' },
          { audioText: '집 뒤에 공원이 있어요', hintVi: 'Phía sau nhà có công viên', answer: '집 뒤에 공원이 있어요' }
        ]
      }
    },

    // ==========================================
    // BÀI 5: NGÀY THÁNG, THỨ TRONG TUẦN & QUÁ KHỨ
    // ==========================================
    {
      id: 't1-l5',
      number: 5,
      title: 'Ngày tháng, Thứ trong tuần & Quá khứ',
      krTitle: '날짜와 요일',
      description: 'Nắm vững cách nói thứ, ngày tháng năm bằng số Hán Hàn, khoảng thời gian 부터~까지 và chia thì quá khứ.',
      vocabulary: [
        { id: 't1l5-v1', kr: '월요일', romaja: 'wo-ryo-il', vi: 'Thứ Hai', exampleKr: '월요일에 한국어 수업이 있어요.', exampleVi: 'Thứ Hai có tiết học tiếng Hàn.' },
        { id: 't1l5-v2', kr: '화요일', romaja: 'hwa-yo-il', vi: 'Thứ Ba', exampleKr: '화요일에 도서관에 갔어요.', exampleVi: 'Thứ Ba tôi đã đi thư viện.' },
        { id: 't1l5-v3', kr: '수요일', romaja: 'su-yo-il', vi: 'Thứ Tư', exampleKr: '수요일 저녁에 친구를 만나요.', exampleVi: 'Tối thứ Tư tôi gặp bạn.' },
        { id: 't1l5-v4', kr: '목요일', romaja: 'mo-gyo-il', vi: 'Thứ Năm', exampleKr: '오늘은 목요일이에요.', exampleVi: 'Hôm nay là thứ Năm.' },
        { id: 't1l5-v5', kr: '금요일', romaja: 'geu-myo-il', vi: 'Thứ Sáu', exampleKr: '금요일에 영화관에 가요.', exampleVi: 'Thứ Sáu tôi đi rạp chiếu phim.' },
        { id: 't1l5-v6', kr: '토요일', romaja: 'to-yo-il', vi: 'Thứ Bảy', exampleKr: '토요일에는 회사에 안 가요.', exampleVi: 'Thứ Bảy tôi không đi làm.' },
        { id: 't1l5-v7', kr: '일요일', romaja: 'i-ryo-il', vi: 'Chủ nhật', exampleKr: '일요일에 집에서 쉬었어요.', exampleVi: 'Chủ nhật tôi đã nghỉ ngơi ở nhà.' },
        { id: 't1l5-v8', kr: '년', romaja: 'nyeon', vi: 'Năm', exampleKr: '작년에 한국에 왔어요.', exampleVi: 'Tôi đã đến Hàn Quốc vào năm ngoái.' },
        { id: 't1l5-v9', kr: '월', romaja: 'wol', vi: 'Tháng', exampleKr: '유월하고 시월을 주의하세요.', exampleVi: 'Hãy lưu ý cách đọc tháng 6 và tháng 10.' },
        { id: 't1l5-v10', kr: '일', romaja: 'il', vi: 'Ngày', exampleKr: '오늘은 오월 십오일이에요.', exampleVi: 'Hôm nay là ngày 15 tháng 5.' },
        { id: 't1l5-v11', kr: '어제', romaja: 'eo-je', vi: 'Hôm qua', exampleKr: '어제 무엇을 했어요?', exampleVi: 'Hôm qua bạn đã làm gì?' },
        { id: 't1l5-v12', kr: '그저께', romaja: 'geu-jeo-kke', vi: 'Hôm kia', exampleKr: '그저께 시험이 끝났어요.', exampleVi: 'Hôm kia kỳ thi đã kết thúc.' },
        { id: 't1l5-v13', kr: '모레', romaja: 'mo-re', vi: 'Ngày kia', exampleKr: '모레 베트남에 가요.', exampleVi: 'Ngày kia tôi đi Việt Nam.' },
        { id: 't1l5-v14', kr: '주말', romaja: 'ju-mal', vi: 'Cuối tuần', exampleKr: '지난 주말에 파티를 했어요.', exampleVi: 'Cuối tuần trước tôi đã tổ chức tiệc.' },
        { id: 't1l5-v15', kr: '평일', romaja: 'pyeong-il', vi: 'Ngày thường (trong tuần)', exampleKr: '평일에는 매일 일해요.', exampleVi: 'Vào ngày thường tôi làm việc mỗi ngày.' },
        { id: 't1l5-v16', kr: '생일', romaja: 'saeng-il', vi: 'Sinh nhật', exampleKr: '생일이 몇 월 며칠이에요?', exampleVi: 'Sinh nhật bạn là ngày mấy tháng mấy?' },
        { id: 't1l5-v17', kr: '시험', romaja: 'si-heom', vi: 'Kỳ thi / Bài kiểm tra', exampleKr: '다음 주에 한국어 시험이 있어요.', exampleVi: 'Tuần sau có bài thi tiếng Hàn.' },
        { id: 't1l5-v18', kr: '파티', romaja: 'pa-ti', vi: 'Bữa tiệc', exampleKr: '생일 파티에 초대했어요.', exampleVi: 'Tôi đã mời bạn đến bữa tiệc sinh nhật.' },
        { id: 't1l5-v19', kr: '방학', romaja: 'bang-hak', vi: 'Kỳ nghỉ (của học sinh/sinh viên)', exampleKr: '칠월부터 여름 방학이에요.', exampleVi: 'Từ tháng 7 là kỳ nghỉ hè.' },
        { id: 't1l5-v20', kr: '달력', romaja: 'dal-lyeok', vi: 'Tờ lịch', exampleKr: '달력에서 날짜를 확인해요.', exampleVi: 'Tôi xem ngày tháng trên lịch.' }
      ],
      grammar: [
        {
          structure: '몇 월 며칠이에요? (Số Hán Hàn + 월 / 일)',
          meaning: 'Hỏi và trả lời Tháng mấy, Ngày mấy',
          conjugation: 'Dùng hệ SỐ HÁN HÀN (일, 이, 삼, 사, 오...) ghép trước 월 (tháng) và 일 (ngày).\nĐẶC BIỆT LƯU Ý 2 THÁNG BIẾN ÂM:\n• Tháng 6: KHÔNG viết 육월 → Viết và đọc là 유월 (yu-wol).\n• Tháng 10: KHÔNG viết 십월 → Viết và đọc là 시월 (si-wol).',
          note: 'Từ để hỏi "ngày mấy" viết theo phát âm là 며칠 (không viết 몇 일). Khi hỏi thứ trong tuần dùng: 무슨 요일이에요?',
          examples: [
            { kr: '오늘은 시월 구일이에요.', romaja: 'o-neu-reun si-wol gu-i-ri-e-yo.', vi: 'Hôm nay là ngày 9 tháng 10.' },
            { kr: '제 생일은 유월 이십사일이에요.', romaja: 'je saeng-i-reun yu-wol i-sip-sa-i-ri-e-yo.', vi: 'Sinh nhật của tôi là ngày 24 tháng 6.' },
            { kr: '시험이 몇 월 며칠이에요?', romaja: 'si-heo-mi myeot wol myeo-chi-ri-e-yo?', vi: 'Kỳ thi vào ngày mấy tháng mấy vậy?' }
          ]
        },
        {
          structure: 'Động từ / Tính từ + 았어요 / 었어요 / 했어요',
          meaning: 'Đã... (Thì quá khứ lịch sự thân mật)',
          conjugation: 'Bỏ 다, xét nguyên âm cuối của gốc từ:\n1. Nguyên âm ㅏ, ㅗ → + 았어요 (가다 → 갔어요, 오다 → 왔어요, 좋다 → 좋았어요).\n2. Nguyên âm khác → + 었어요 (먹다 → 먹었어요, 마시다 → 마셨어요, 읽다 → 읽었어요).\n3. Nhóm 하다 → 했어요 (공부하다 → 공부했어요, 일하다 → 일했어요).',
          note: 'Với danh từ ở thì quá khứ: CÓ Batchim + 이었어요 (학생이었어요), KHÔNG có Batchim + 였어요 (의사였어요).',
          examples: [
            { kr: '어제 친구하고 영화를 봤어요.', romaja: 'eo-je chin-gu-ha-go yeong-hwa-reul bwat-seo-yo.', vi: 'Hôm qua tôi đã xem phim cùng bạn.' },
            { kr: '일요일에 집에서 쉬었어요.', romaja: 'i-ryo-i-re ji-be-seo swi-eot-seo-yo.', vi: 'Chủ nhật tôi đã nghỉ ngơi ở nhà.' },
            { kr: '작년에 한국어를 공부했어요.', romaja: 'jang-nyeo-ne han-gu-geo-reul gong-bu-haet-seo-yo.', vi: 'Năm ngoái tôi đã học tiếng Hàn.' }
          ]
        },
        {
          structure: 'Danh từ(Thời gian) + 부터 ~ Danh từ(Thời gian) + 까지',
          meaning: 'Từ (thời điểm)... đến (thời điểm)...',
          conjugation: 'Gắn trực tiếp 부터 vào mốc thời gian bắt đầu và 까지 vào mốc thời gian kết thúc, không phân biệt có hay không có Batchim.',
          note: 'Thường dùng 부터~까지 cho thời gian (từ 9 giờ đến 12 giờ, từ thứ Hai đến thứ Sáu), còn 에서~까지 thường dùng cho địa điểm.',
          examples: [
            { kr: '월요일부터 금요일까지 일해요.', romaja: 'wo-ryo-il-bu-teo geu-myo-il-kka-ji il-hae-yo.', vi: 'Tôi làm việc từ thứ Hai đến thứ Sáu.' },
            { kr: '아홉 시부터 열두 시까지 수업이 있어요.', romaja: 'a-hop si-bu-teo yeol-du si-kka-ji su-eo-bi it-seo-yo.', vi: 'Tôi có tiết học từ 9 giờ đến 12 giờ.' },
            { kr: '칠월부터 팔월까지 여름 방학이에요.', romaja: 'chi-rwol-bu-teo pa-rwol-kka-ji yeo-reum bang-ha-gi-e-yo.', vi: 'Từ tháng 7 đến tháng 8 là kỳ nghỉ hè.' }
          ]
        }
      ],
      dialogue: {
        title: 'Hỏi ngày sinh nhật và hẹn tiệc cuối tuần',
        context: 'Hoa hỏi thăm lịch thi vừa qua của Jihun và mời Jihun đến dự tiệc sinh nhật của mình.',
        lines: [
          { speaker: '화', side: 'left', kr: '지훈 씨, 어제 영어 시험 잘 봤어요?', romaja: 'ji-hun ssi, eo-je yeong-eo si-heom jal bwat-seo-yo?', vi: 'Jihun ơi, hôm qua bạn làm bài thi tiếng Anh tốt chứ?' },
          { speaker: '지훈', side: 'right', kr: '네, 월요일부터 수요일까지 열심히 공부했어요. 이제 시험이 끝났어요!', romaja: 'ne, wo-ryo-il-bu-teo su-yo-il-kka-ji yeol-sim-hi gong-bu-haet-seo-yo. i-je si-heo-mi kkeun-nat-seo-yo!', vi: 'Vâng, từ thứ Hai đến thứ Tư mình đã học rất chăm chỉ. Giờ kỳ thi kết thúc rồi!' },
          { speaker: '화', side: 'left', kr: '다행이네요! 그런데 이번 주 토요일이 몇 월 며칠이에요?', romaja: 'da-haeng-i-ne-yo! geu-reon-de i-beon ju to-yo-i-ri myeot wol myeo-chi-ri-e-yo?', vi: 'May quá nhỉ! À mà thứ Bảy tuần này là ngày mấy tháng mấy thế?' },
          { speaker: '지훈', side: 'right', kr: '잠깐만요, 달력을 볼게요. 유월 십오일이에요. 왜요?', romaja: 'jam-kkan-man-yo, dal-lyeo-geul bol-ge-yo. yu-wol si-bo-i-ri-e-yo. wae-yo?', vi: 'Đợi chút nhé, để mình xem lịch. Là ngày 15 tháng 6. Sao thế bạn?' },
          { speaker: '화', side: 'left', kr: '그날이 제 생일이에요. 저녁 여섯 시에 우리 집에서 파티를 해요.', romaja: 'geu-na-ri je saeng-i-ri-e-yo. jeo-nyeok yeo-seot si-e u-ri ji-be-seo pa-ti-reul hae-yo.', vi: 'Ngày hôm đó là sinh nhật mình. Lúc 6 giờ tối mình có mở tiệc ở nhà.' },
          { speaker: '지훈', side: 'right', kr: '와, 축하해요! 토요일 저녁에는 시간이 있어요. 꼭 갈게요.', romaja: 'wa, chu-ka-hae-yo! to-yo-il jeo-nyeo-ge-neun si-ga-ni it-seo-yo. kkok gal-ge-yo.', vi: 'Oa, chúc mừng bạn nhé! Tối thứ Bảy mình có thời gian. Nhất định mình sẽ đến.' },
          { speaker: '화', side: 'left', kr: '고마워요! 그럼 토요일 여섯 시에 만나요.', romaja: 'go-ma-wo-yo! geu-reom to-yo-il yeo-seot si-e man-na-yo.', vi: 'Cảm ơn bạn! Vậy hẹn gặp vào 6 giờ thứ Bảy nhé.' }
        ]
      },
      exercises: {
        mcq: [
          { question: 'Cách viết đúng của "Tháng 6" và "Tháng 10" trong tiếng Hàn là:', options: ['육월, 십월', '유월, 십월', '육월, 시월', '유월, 시월'], answer: 3, explanation: 'Tháng 6 biến âm và viết thành 유월, tháng 10 biến âm và viết thành 시월.' },
          { question: 'Động từ "마시다" (Uống) chia ở thì quá khứ là:', options: ['마시았어요', '마셨어요', '마샜어요', '마시었어요'], answer: 1, explanation: '마시 + 었어요 rút gọn thành 마셨어요.' },
          { question: 'Để hỏi "Hôm nay là thứ mấy?", bạn dùng câu nào?', options: ['오늘이 몇 월이에요?', '오늘이 며칠이에요?', '오늘이 무슨 요일이에요?', '오늘이 몇 시예요?'], answer: 2, explanation: '"무슨 요일이에요?" dùng để hỏi thứ trong tuần.' },
          { question: 'Điền cặp trợ từ phù hợp: "아홉 시___ 다섯 시___ 회사에서 일해요."', options: ['에 / 에서', '부터 / 까지', '하고 / 에', '은 / 는'], answer: 1, explanation: 'Cấu trúc 부터 ~ 까지 diễn tả khoảng thời gian "từ 9 giờ đến 5 giờ".' },
          { question: 'Câu nào sau đây chia thì quá khứ SAI?', options: ['어제 학교에 갔어요.', '밥을 먹었어요.', '한국어를 공부하았어요.', '친구가 집에 왔어요.'], answer: 2, explanation: 'Các động từ nhóm 하다 chia quá khứ thành 했어요 (공부했어요), không dùng 하았어요.' },
          { question: 'Từ "그저께" có nghĩa là gì?', options: ['Hôm qua', 'Hôm kia', 'Ngày mai', 'Ngày kia'], answer: 1, explanation: '"어제" là hôm qua, còn "그저께" là hôm kia (2 ngày trước).' },
          { question: 'Chọn từ để hỏi đúng chính tả cho câu "Sinh nhật bạn là ngày mấy tháng mấy?":', options: ['몇 월 몇 일이에요?', '몇 월 며칠이에요?', '무슨 월 무슨 일이에요?', '어느 월 어느 일이에요?'], answer: 1, explanation: 'Trong tiếng Hàn chuẩn, "ngày mấy" bắt buộc viết là "며칠", không viết tách "몇 일".' },
          { question: 'Nếu hôm nay là "수요일" (Thứ Tư) thì ngày mai là thứ mấy?', options: ['화요일', '목요일', '금요일', '토요일'], answer: 1, explanation: 'Sau 수요일 (Thứ Tư) là 목요일 (Thứ Năm).' }
        ],
        order: [
          { promptVi: 'Hôm qua tôi đã học tiếng Hàn ở thư viện.', words: ['어제', '도서관에서', '한국어를', '공부했어요.'], answer: '어제 도서관에서 한국어를 공부했어요.' },
          { promptVi: 'Tôi làm việc từ thứ Hai đến thứ Sáu.', words: ['월요일부터', '금요일까지', '일해요.'], answer: '월요일부터 금요일까지 일해요.' },
          { promptVi: 'Sinh nhật tôi là ngày 10 tháng 10.', words: ['제 생일은', '시월', '십일이에요.'], answer: '제 생일은 시월 십일이에요.' },
          { promptVi: 'Chủ nhật tôi đã nghỉ ngơi ở nhà.', words: ['일요일에', '집에서', '쉬었어요.'], answer: '일요일에 집에서 쉬었어요.' }
        ],
        dictation: [
          { audioText: '어제 영화를 봤어요', hintVi: 'Hôm qua tôi đã xem phim', answer: '어제 영화를 봤어요' },
          { audioText: '오늘은 유월 오일이에요', hintVi: 'Hôm nay là ngày 5 tháng 6', answer: '오늘은 유월 오일이에요' },
          { audioText: '월요일부터 금요일까지 일해요', hintVi: 'Tôi làm việc từ thứ Hai đến thứ Sáu', answer: '월요일부터 금요일까지 일해요' }
        ]
      }
    },

    // ==========================================
    // BÀI 6: ĐỒ ĂN & GỌI MÓN TẠI NHÀ HÀNG
    // ==========================================
    {
      id: 't1-l6',
      number: 6,
      title: 'Đồ ăn & Gọi món tại Nhà hàng',
      krTitle: '음식과 식당',
      description: 'Tên các món ăn đặc trưng Hàn Quốc, cách miêu tả hương vị, nói món muốn ăn với -고 싶다 và phủ định với 안.',
      vocabulary: [
        { id: 't1l6-v1', kr: '비빔밥', romaja: 'bi-bim-bap', vi: 'Cơm trộn Hàn Quốc', exampleKr: '점심에 비빔밥을 먹었어요.', exampleVi: 'Bữa trưa tôi đã ăn cơm trộn.' },
        { id: 't1l6-v2', kr: '불고기', romaja: 'bul-go-gi', vi: 'Thịt bò nướng tẩm gia vị', exampleKr: '불고기가 달고 맛있어요.', exampleVi: 'Thịt bò xào nướng ngọt và ngon.' },
        { id: 't1l6-v3', kr: '김치찌개', romaja: 'gim-chi-jji-gae', vi: 'Canh kim chi hầm', exampleKr: '김치찌개 두 개 주세요.', exampleVi: 'Cho tôi 2 phần canh kim chi.' },
        { id: 't1l6-v4', kr: '삼겹살', romaja: 'sam-gyeop-sal', vi: 'Thịt ba chỉ nướng', exampleKr: '저녁에 삼겹살을 먹고 싶어요.', exampleVi: 'Bữa tối tôi muốn ăn thịt ba chỉ nướng.' },
        { id: 't1l6-v5', kr: '냉면', romaja: 'naeng-myeon', vi: 'Mì lạnh', exampleKr: '여름에는 시원한 냉면을 먹어요.', exampleVi: 'Mùa hè tôi ăn mì lạnh mát mẻ.' },
        { id: 't1l6-v6', kr: '김밥', romaja: 'gim-bap', vi: 'Cơm cuộn rong biển', exampleKr: '김밥 한 줄 포장해 주세요.', exampleVi: 'Gói mang về giúp tôi một cuộn kimbap.' },
        { id: 't1l6-v7', kr: '떡볶이', romaja: 'tteok-bok-ki', vi: 'Bánh gạo cay', exampleKr: '이 떡볶이는 조금 매워요.', exampleVi: 'Món bánh gạo này hơi cay.' },
        { id: 't1l6-v8', kr: '라면', romaja: 'ra-myeon', vi: 'Mì gói / Mì Hàn Quốc', exampleKr: '밤에 라면을 안 먹어요.', exampleVi: 'Ban đêm tôi không ăn mì gói.' },
        { id: 't1l6-v9', kr: '반찬', romaja: 'ban-chan', vi: 'Món ăn kèm', exampleKr: '반찬 좀 더 주세요.', exampleVi: 'Làm ơn cho tôi thêm chút đồ ăn kèm.' },
        { id: 't1l6-v10', kr: '메뉴', romaja: 'me-nyu', vi: 'Thực đơn', exampleKr: '메뉴판 좀 보여 주세요.', exampleVi: 'Vui lòng cho tôi xem thực đơn.' },
        { id: 't1l6-v11', kr: '맛있다', romaja: 'ma-sit-da', vi: 'Ngon', exampleKr: '이 식당 음식이 정말 맛있어요.', exampleVi: 'Đồ ăn nhà hàng này thật sự rất ngon.' },
        { id: 't1l6-v12', kr: '맛없다', romaja: 'ma-deop-da', vi: 'Không ngon', exampleKr: '그 커피는 맛없어요.', exampleVi: 'Cà phê đó không ngon.' },
        { id: 't1l6-v13', kr: '맵다', romaja: 'maep-da', vi: 'Cay', exampleKr: '김치가 너무 매워요.', exampleVi: 'Kim chi cay quá.' },
        { id: 't1l6-v14', kr: '달다', romaja: 'dal-da', vi: 'Ngọt', exampleKr: '케이크가 아주 달아요.', exampleVi: 'Bánh kem rất ngọt.' },
        { id: 't1l6-v15', kr: '짜다', romaja: 'jja-da', vi: 'Mặn', exampleKr: '국이 조금 짜요.', exampleVi: 'Canh hơi mặn một chút.' },
        { id: 't1l6-v16', kr: '싱겁다', romaja: 'sing-geop-da', vi: 'Nhạt', exampleKr: '이 음식은 안 짜고 싱거워요.', exampleVi: 'Món này không mặn mà hơi nhạt.' },
        { id: 't1l6-v17', kr: '시키다', romaja: 'si-ki-da', vi: 'Gọi món / Đặt món', exampleKr: '치킨을 시켰어요.', exampleVi: 'Tôi đã đặt gà rán.' },
        { id: 't1l6-v18', kr: '더', romaja: 'deo', vi: 'Thêm / Hơn', exampleKr: '물 좀 더 주세요.', exampleVi: 'Cho tôi xin thêm chút nước.' },
        { id: 't1l6-v19', kr: '인분', romaja: 'in-bun', vi: 'Suất / Phần người ăn (dùng số Hán Hàn)', exampleKr: '삼겹살 이 인분 주세요.', exampleVi: 'Cho tôi 2 suất thịt ba chỉ nướng.' },
        { id: 't1l6-v20', kr: '계산하다', romaja: 'gye-san-ha-da', vi: 'Thanh toán / Tính tiền', exampleKr: '카드로 계산했어요.', exampleVi: 'Tôi đã thanh toán bằng thẻ.' }
      ],
      grammar: [
        {
          structure: 'Danh từ + 을/를',
          meaning: 'Trợ từ tân ngữ (chỉ đối tượng chịu tác động của động từ)',
          conjugation: '• Danh từ CÓ Batchim + 을 (밥을 먹어요, 책을 읽어요)\n• Danh từ KHÔNG có Batchim + 를 (커피를 마셔요, 불고기를 시켜요)',
          note: 'Trong khẩu ngữ thân mật hằng ngày, người Hàn đôi khi lược bỏ 을/를, nhưng trong bài thi TOPIK và câu chuẩn cần viết đầy đủ.',
          examples: [
            { kr: '저는 비빔밥을 좋아해요.', romaja: 'jeo-neun bi-bim-ba-beul jo-a-hae-yo.', vi: 'Tôi thích món cơm trộn.' },
            { kr: '아침에 우유를 마셨어요.', romaja: 'a-chi-메 u-yu-reul ma-syeot-seo-yo.', vi: 'Buổi sáng tôi đã uống sữa.' },
            { kr: '식당에서 삼겹살을 시켰어요.', romaja: 'sik-dang-e-seo sam-gyeop-sa-reul si-kyeot-seo-yo.', vi: 'Tôi đã gọi món thịt ba chỉ ở nhà hàng.' }
          ]
        },
        {
          structure: 'Động từ + 고 싶다',
          meaning: 'Muốn làm gì đó',
          conjugation: 'Bỏ 다 ở động từ nguyên mẫu, gắn trực tiếp -고 싶어요 (hiện tại) hoặc -고 싶었어요 (quá khứ), KHÔNG phân biệt có Batchim hay không (먹다 → 먹고 싶어요, 가다 → 가고 싶어요).',
          note: 'Dùng cho ngôi thứ nhất (Tôi muốn...) và câu hỏi ngôi thứ hai (Bạn muốn...?). Nếu chủ ngữ là ngôi thứ ba (Anh ấy muốn...), đổi thành -고 싶어하다.',
          examples: [
            { kr: '오늘 저녁에 뭐 먹고 싶어요?', romaja: 'o-neul jeo-nyeo-ge mwo meok-go si-peo-yo?', vi: 'Tối nay bạn muốn ăn gì?' },
            { kr: '저는 불고기를 먹고 싶어요.', romaja: 'jeo-neun bul-go-gi-reul meok-go si-peo-yo.', vi: 'Tôi muốn ăn món thịt bò bulgogi.' },
            { kr: '한국에 꼭 가고 싶어요.', romaja: 'han-gu-ge kkok ga-go si-peo-yo.', vi: 'Tôi nhất định muốn đi Hàn Quốc.' }
          ]
        },
        {
          structure: '안 + Động từ / Tính từ (hoặc V/A + 지 않아요)',
          meaning: 'Không... (Phủ định ý chí hoặc trạng thái)',
          conjugation: '• Cách 1 (ngắn): Đặt 안 ngay trước động từ/tính từ (안 먹어요, 안 매워요).\n  LƯU Ý: Với động từ ghép Danh từ + 하다 (공부하다, 요리하다, 운동하다), phải tách danh từ ra và đặt 안 ngay trước 하다 → 공부 안 해요 (KHÔNG nói 안 공부해요).\n• Cách 2 (dài): Gốc V/A + 지 않아요 (먹지 않아요, 맵지 않아요, 공부하지 않아요).',
          note: 'Riêng cặp 있다/없다 và 알다/모르다 không dùng 안 mà dùng thẳng từ đối lập (없어요, 몰라요).',
          examples: [
            { kr: '이 음식은 안 매워요.', romaja: 'i eum-si-geun an mae-wo-yo.', vi: 'Món ăn này không cay.' },
            { kr: '저는 아침을 안 먹어요.', romaja: 'jeo-neun a-chi-meul an meo-geo-yo.', vi: 'Tôi không ăn bữa sáng.' },
            { kr: '어제는 요리하지 않았어요.', romaja: 'eo-je-neun yo-ri-ha-ji a-nat-seo-yo.', vi: 'Hôm qua tôi đã không nấu ăn.' }
          ]
        }
      ],
      dialogue: {
        title: 'Gọi món ăn trưa tại quán Hàn Quốc',
        context: 'Minsu dẫn Nam đi ăn trưa ở một quán ăn truyền thống gần công ty.',
        lines: [
          { speaker: '민수', side: 'left', kr: '남 씨, 이 식당은 김치찌개하고 불고기가 아주 맛있어요. 뭐 먹고 싶어요?', romaja: 'nam ssi, i sik-dang-eun gim-chi-jji-gae-ha-go bul-go-gi-ga a-ju ma-sit-seo-yo. mwo meok-go si-peo-yo?', vi: 'Nam ơi, quán này có canh kim chi và thịt bò bulgogi ngon lắm. Bạn muốn ăn gì?' },
          { speaker: '남', side: 'right', kr: '김치찌개가 많이 매워요? 저는 매운 음식을 잘 안 먹어요.', romaja: 'gim-chi-jji-gae-ga ma-ni mae-wo-yo? jeo-neun mae-un eum-si-geul jal an meo-geo-yo.', vi: 'Canh kim chi có cay lắm không? Mình không hay ăn đồ cay.' },
          { speaker: '민수', side: 'left', kr: '조금 매워요. 불고기는 안 맵고 달아요.', romaja: 'jo-geum mae-wo-yo. bul-go-gi-neun an maep-go da-ra-yo.', vi: 'Hơi cay một chút. Còn bulgogi thì không cay mà có vị ngọt dịu.' },
          { speaker: '남', side: 'right', kr: '그럼 저는 불고기를 먹고 싶어요!', romaja: 'geu-reom jeo-neun bul-go-gi-reul meok-go si-peo-yo!', vi: 'Vậy thì mình muốn ăn bulgogi!' },
          { speaker: '민수', side: 'left', kr: '좋아요! 여기요, 불고기 이 인분 시킬게요.', romaja: 'jo-a-yo! yeo-gi-yo, bul-go-gi i in-bun si-kil-ge-yo.', vi: 'Tuyệt! Phục vụ ơi, cho tôi gọi 2 suất bulgogi nhé.' },
          { speaker: '남', side: 'right', kr: '저기요, 물하고 반찬도 좀 더 주세요.', romaja: 'jeo-gi-yo, mul-ha-go ban-chan-do jom deo ju-se-yo.', vi: 'Làm ơn cho chúng tôi thêm chút nước và đồ ăn kèm nữa ạ.' },
          { speaker: '민수', side: 'left', kr: '오늘 점심은 제가 계산할게요. 많이 드세요!', romaja: 'o-neul jeom-si-meun je-ga gye-san-hal-ge-yo. ma-ni deu-se-yo!', vi: 'Bữa trưa hôm nay để mình thanh toán nhé. Bạn ăn nhiều vào!' }
        ]
      },
      exercises: {
        mcq: [
          { question: 'Điền trợ từ tân ngữ đúng: "저는 비빔밥___ 먹고, 커피___ 마셔요."', options: ['을 / 을', '를 / 를', '을 / 를', '를 / 을'], answer: 2, explanation: '비빔밥 có Batchim ㅂ nên đi với 을; 커피 không có Batchim nên đi với 를.' },
          { question: 'Câu phủ định nào dưới đây viết SAI ngữ pháp?', options: ['밥을 안 먹어요.', '안 운동해요.', '김치가 안 매워요.', '공부하지 않아요.'], answer: 1, explanation: 'Với động từ Danh từ + 하다 như 운동하다, phải đặt 안 trước 하다 → 운동을 안 해요 (hoặc 운동하지 않아요).' },
          { question: 'Khi gọi "2 suất thịt ba chỉ nướng" ở nhà hàng Hàn, cách nói chuẩn là:', options: ['삼겹살 두 인분 주세요.', '삼겹살 이 인분 주세요.', '삼겹살 둘 개 주세요.', '삼겹살 이 잔 주세요.'], answer: 1, explanation: 'Đơn vị 인분 (suất/phần người ăn) là từ Hán Hàn nên bắt buộc đi với số Hán Hàn: 이 인분.' },
          { question: 'Tính từ "맵다" (Cay) khi chia đuôi -아요/어요 sẽ thành:', options: ['맵어요', '매워요', '매아요', '맵워요'], answer: 1, explanation: '맵다 thuộc bất quy tắc ㅂ: bỏ ㅂ cộng 워요 → 매워요.' },
          { question: 'Để nói "Tôi muốn uống mì lạnh / ăn mì lạnh", câu nào đúng?', options: ['냉면을 먹어 싶어요.', '냉면을 먹고 싶어요.', '냉면을 먹기 싶어요.', '냉면을 먹으고 싶어요.'], answer: 1, explanation: 'Gốc động từ 먹다 bỏ 다 + 고 싶어요 → 먹고 싶어요.' },
          { question: 'Khi muốn xin thêm đồ ăn kèm tại quán ăn, bạn nói câu nào?', options: ['반찬 좀 더 주세요.', '반찬 계산해 주세요.', '반찬 안 먹어요.', '반찬 얼마예요?'], answer: 0, explanation: '"반찬 좀 더 주세요" nghĩa là "Làm ơn cho thêm chút đồ ăn kèm".' },
          { question: 'Cặp tính từ chỉ vị giác nào mang nghĩa đối lập nhau?', options: ['맛있다 - 달다', '짜다 - 싱겁다', '맵다 - 짜다', '달다 - 싱겁다'], answer: 1, explanation: '"짜다" là mặn, đối lập với "싱겁다" là nhạt.' },
          { question: 'Lưu ý phát âm: Từ "맛있어요" (Ngon) và "맛없어요" (Không ngon) đọc chuẩn là:', options: ['[마디써요] / [마덥써요]', '[마시써요] / [마덥써요]', '[맏이써요] / [마섭써요]', '[마시써요] / [마섭써요]'], answer: 1, explanation: '맛있어요 đọc nối là [마시써요] (ngoại lệ phổ biến), còn 맛없어요 thu gọn ㅅ→ㄷ rồi nối thành [마덥써요].' }
        ],
        order: [
          { promptVi: 'Tối nay tôi muốn ăn thịt ba chỉ nướng.', words: ['오늘 저녁에', '삼겹살을', '먹고 싶어요.'], answer: '오늘 저녁에 삼겹살을 먹고 싶어요.' },
          { promptVi: 'Món ăn này không cay.', words: ['이 음식은', '안', '매워요.'], answer: '이 음식은 안 매워요.' },
          { promptVi: 'Làm ơn cho tôi thêm chút đồ ăn kèm.', words: ['반찬', '좀 더', '주세요.'], answer: '반찬 좀 더 주세요.' },
          { promptVi: 'Cho tôi gọi hai suất thịt bò bulgogi.', words: ['불고기', '이 인분', '주세요.'], answer: '불고기 이 인분 주세요.' }
        ],
        dictation: [
          { audioText: '불고기를 먹고 싶어요', hintVi: 'Tôi muốn ăn thịt bò bulgogi', answer: '불고기를 먹고 싶어요' },
          { audioText: '이 김치는 안 매워요', hintVi: 'Kim chi này không cay', answer: '이 김치는 안 매워요' },
          { audioText: '반찬 좀 더 주세요', hintVi: 'Làm ơn cho tôi thêm chút đồ ăn kèm', answer: '반찬 좀 더 주세요' }
        ]
      }
    },

    // ==========================================
    // BÀI 7: THỜI TIẾT & BỐN MÙA
    // ==========================================
    {
      id: 't1-l7',
      number: 7,
      title: 'Thời tiết & Bốn mùa',
      krTitle: '날씨와 계절',
      description: 'Miêu tả thời tiết bốn mùa, quy tắc bất quy tắc phụ âm ㅂ, nối câu với -고 và đuôi cảm thán -네요.',
      vocabulary: [
        { id: 't1l7-v1', kr: '날씨', romaja: 'nal-ssi', vi: 'Thời tiết', exampleKr: '오늘 날씨가 정말 좋아요.', exampleVi: 'Thời tiết hôm nay thật đẹp.' },
        { id: 't1l7-v2', kr: '계절', romaja: 'gye-jeol', vi: 'Mùa', exampleKr: '한국에는 사계절이 있어요.', exampleVi: 'Ở Hàn Quốc có bốn mùa.' },
        { id: 't1l7-v3', kr: '봄', romaja: 'bom', vi: 'Mùa xuân', exampleKr: '봄에는 날씨가 따뜻해요.', exampleVi: 'Vào mùa xuân thời tiết ấm áp.' },
        { id: 't1l7-v4', kr: '여름', romaja: 'yeo-reum', vi: 'Mùa hè', exampleKr: '여름에는 아주 더워요.', exampleKr2: '', exampleVi: 'Vào mùa hè trời rất nóng.' },
        { id: 't1l7-v5', kr: '가을', romaja: 'ga-eul', vi: 'Mùa thu', exampleKr: '가을 하늘이 높고 맑아요.', exampleVi: 'Bầu trời mùa thu cao và trong xanh.' },
        { id: 't1l7-v6', kr: '겨울', romaja: 'gyeo-ul', vi: 'Mùa đông', exampleKr: '한국의 겨울은 많이 추워요.', exampleVi: 'Mùa đông của Hàn Quốc rất lạnh.' },
        { id: 't1l7-v7', kr: '덥다', romaja: 'deop-da', vi: 'Nóng (thời tiết)', exampleKr: '어제는 너무 더웠어요.', exampleVi: 'Hôm qua trời nóng quá.' },
        { id: 't1l7-v8', kr: '춥다', romaja: 'chup-da', vi: 'Lạnh (thời tiết)', exampleKr: '밖에 바람이 불고 추워요.', exampleVi: 'Bên ngoài gió thổi và lạnh.' },
        { id: 't1l7-v9', kr: '따뜻하다', romaja: 'tta-tteu-ta-da', vi: 'Ấm áp', exampleKr: '봄날이라서 아주 따뜻하네요.', exampleVi: 'Vì là ngày xuân nên ấm áp quá nhỉ.' },
        { id: 't1l7-v10', kr: '시원하다', romaja: 'si-won-ha-da', vi: 'Mát mẻ', exampleKr: '가을에는 바람이 시원해요.', exampleVi: 'Mùa thu gió thổi mát mẻ.' },
        { id: 't1l7-v11', kr: '맑다', romaja: 'mak-da', vi: 'Trong lành / Quang đãng', exampleKr: '비가 그치고 날씨가 맑아요.', exampleVi: 'Mưa tạnh và thời tiết quang đãng.' },
        { id: 't1l7-v12', kr: '흐리다', romaja: 'heu-ri-da', vi: 'Âm u / Nhiều mây', exampleKr: '아침부터 하늘이 흐려요.', exampleVi: 'Từ sáng bầu trời đã âm u.' },
        { id: 't1l7-v13', kr: '비가 오다', romaja: 'bi-ga o-da', vi: 'Trời mưa', exampleKr: '지금 밖에 비가 와요.', exampleVi: 'Bây giờ bên ngoài trời đang mưa.' },
        { id: 't1l7-v14', kr: '눈이 오다', romaja: 'nu-ni o-da', vi: 'Tuyết rơi', exampleKr: '겨울에 눈이 많이 와요.', exampleVi: 'Mùa đông tuyết rơi nhiều.' },
        { id: 't1l7-v15', kr: '바람이 불다', romaja: 'ba-ra-mi bul-da', vi: 'Gió thổi', exampleKr: '오늘은 바람이 많이 불어요.', exampleVi: 'Hôm nay gió thổi mạnh.' },
        { id: 't1l7-v16', kr: '하늘', romaja: 'ha-neul', vi: 'Bầu trời', exampleKr: '하늘에 구름이 없어요.', exampleVi: 'Trên bầu trời không có mây.' },
        { id: 't1l7-v17', kr: '구름', romaja: 'gu-reum', vi: 'Đám mây', exampleKr: '오늘 구름이 많네요.', exampleVi: 'Hôm nay nhiều mây quá nhỉ.' },
        { id: 't1l7-v18', kr: '기온', romaja: 'gi-on', vi: 'Nhiệt độ không khí', exampleKr: '오늘 기온이 영하 오 도예요.', exampleVi: 'Nhiệt độ hôm nay là âm 5 độ.' },
        { id: 't1l7-v19', kr: '우산을 쓰다', romaja: 'u-sa-neul sseu-da', vi: 'Che ô / Đội ô', exampleKr: '비가 와서 우산을 썼어요.', exampleVi: 'Vì trời mưa nên tôi đã che ô.' },
        { id: 't1l7-v20', kr: '꽃이 피다', romaja: 'kko-chi pi-da', vi: 'Hoa nở', exampleKr: '사월에 벚꽃이 예쁘게 피어요.', exampleVi: 'Tháng 4 hoa anh đào nở rất đẹp.' }
      ],
      grammar: [
        {
          structure: 'Bất quy tắc phụ âm ㅂ (ㅂ 불규칙)',
          meaning: 'Quy tắc biến đổi gốc từ kết thúc bằng ㅂ khi gặp nguyên âm',
          conjugation: 'Khi gốc tính từ/động từ kết thúc bằng ㅂ gặp đuôi câu bắt đầu bằng nguyên âm (-아요/어요, -았/었어요...):\n• Bỏ ㅂ, đổi thành 우 rồi cộng 어요 → 워요 (춥다 → 추워요, 덥다 → 더워요, 어렵다 → 어려워요, 쉽다 → 쉬워요).\n• Riêng 돕다 (giúp) và 곱다 (đẹp) khi gặp -아요 đổi ㅂ thành 오 → 도와요, 고와요.',
          note: 'Một số từ giữ nguyên quy tắc (không biến đổi): 입다 → 입어요 (mặc), 좁다 → 좁아요 (chật), 잡다 → 잡아요 (bắt). Khi gặp phụ âm như -고, -지만 thì giữ nguyên ㅂ (춥고, 덥지만).',
          examples: [
            { kr: '서울의 겨울은 정말 추워요.', romaja: 'seo-u-rui gyeo-u-reun jeong-mal chu-wo-yo.', vi: 'Mùa đông ở Seoul thực sự rất lạnh.' },
            { kr: '어제는 날씨가 많이 더웠어요.', romaja: 'eo-je-neun nal-ssi-ga ma-ni deo-wot-seo-yo.', vi: 'Hôm qua thời tiết đã rất nóng.' },
            { kr: '한국어 공부가 재미있고 쉬워요.', romaja: 'han-gu-geo gong-bu-ga jae-mi-it-go swi-wo-yo.', vi: 'Việc học tiếng Hàn thú vị và dễ.' }
          ]
        },
        {
          structure: 'Mệnh đề 1 + 고 + Mệnh đề 2',
          meaning: 'Và... (Liên kết hai mệnh đề hoặc hai đặc điểm song song)',
          conjugation: 'Bỏ 다 ở động từ/tính từ vế thứ nhất, gắn trực tiếp -고 bất kể có Batchim hay không (맑다 → 맑고, 따뜻하다 → 따뜻하고, 춥다 → 춥고).',
          note: 'Thì của cả câu (quá khứ/tương lai) thường chỉ cần chia ở động từ/tính từ cuối câu thứ hai.',
          examples: [
            { kr: '봄은 따뜻하고 가을은 시원해요.', romaja: 'bo-meun tta-tteu-ta-go ga-eu-reun si-won-hae-yo.', vi: 'Mùa xuân ấm áp và mùa thu mát mẻ.' },
            { kr: '밖에 비가 오고 바람이 불어요.', romaja: 'bak-ke bi-ga o-go ba-ra-mi bu-reo-yo.', vi: 'Bên ngoài trời mưa và gió thổi.' },
            { kr: '민수 씨는 키가 크고 친절해요.', romaja: 'min-su ssi-neun ki-ga keu-go chin-jeol-hae-yo.', vi: 'Anh Minsu cao ráo và thân thiện.' }
          ]
        },
        {
          structure: 'Động từ / Tính từ + 네요',
          meaning: '...quá nhỉ! / ...thật đấy! (Đuôi câu cảm thán nhẹ nhàng)',
          conjugation: 'Bỏ 다, gắn trực tiếp -네요 vào sau gốc động từ hoặc tính từ (좋다 → 좋네요, 덥다 → 덥네요, 오다 → 오네요). Lưu ý gốc kết thúc bằng ㄹ thì bỏ ㄹ trước 네요 (불다 → 부네요, 멀다 → 머네요).',
          note: 'Dùng khi người nói trực tiếp nhìn thấy, trải nghiệm một sự việc ngay tại thời điểm nói và bộc lộ sự ngạc nhiên hoặc đồng cảm.',
          examples: [
            { kr: '오늘 날씨가 정말 좋네요!', romaja: 'o-neul nal-ssi-ga jeong-mal jon-ne-yo!', vi: 'Thời tiết hôm nay đẹp thật đấy!' },
            { kr: '밖에 눈이 많이 오네요.', romaja: 'bak-ke nu-ni ma-ni o-ne-yo.', vi: 'Bên ngoài tuyết rơi nhiều quá nhỉ.' },
            { kr: '오늘 바람이 시원하게 부네요.', romaja: 'o-neul ba-ra-mi si-won-ha-ge bu-ne-yo.', vi: 'Hôm nay gió thổi mát quá nhỉ.' }
          ]
        }
      ],
      dialogue: {
        title: 'Trò chuyện về thời tiết Seoul và Việt Nam',
        context: 'Hoa bước ra khỏi tòa nhà học cùng Jihun vào một buổi chiều mùa thu se lạnh ở Seoul.',
        lines: [
          { speaker: '화', side: 'left', kr: '우와, 오늘 하늘이 정말 맑고 예쁘네요!', romaja: 'u-wa, o-neul ha-neu-ri jeong-mal mak-go ye-ppeu-ne-yo!', vi: 'Oa, bầu trời hôm nay trong xanh và đẹp quá nhỉ!' },
          { speaker: '지훈', side: 'right', kr: '네, 요즘 서울은 가을이라서 날씨가 아주 시원해요. 화 씨는 무슨 계절을 좋아해요?', romaja: 'ne, yo-jeum seo-u-reun ga-eu-ri-ra-seo nal-ssi-ga a-ju si-won-hae-yo. hwa ssi-neun mu-seun gye-jeo-reul jo-a-hae-yo?', vi: 'Ừ, dạo này Seoul đang là mùa thu nên thời tiết rất mát mẻ. Hoa thích mùa nào?' },
          { speaker: '화', side: 'left', kr: '저는 꽃이 피는 봄하고 시원한 가을을 좋아해요. 한국의 겨울은 많이 추워요?', romaja: 'jeo-neun kko-chi pi-neun bom-ha-go si-won-han ga-eu-reul jo-a-hae-yo. han-gu-gui gyeo-u-reun ma-ni chu-wo-yo?', vi: 'Mình thích mùa xuân hoa nở và mùa thu mát mẻ. Mùa đông ở Hàn Quốc có lạnh lắm không?' },
          { speaker: '지훈', side: 'right', kr: '네, 십이월부터 이월까지 아주 춥고 눈도 자주 와요. 베트남의 겨울은 어때요?', romaja: 'ne, si-bi-wol-bu-teo i-wol-kka-ji a-ju chup-go nun-do ja-ju wa-yo. be-teu-na-mui gyeo-u-reun eo-ttae-yo?', vi: 'Có chứ, từ tháng 12 đến tháng 2 rất lạnh và tuyết cũng hay rơi nữa. Mùa đông ở Việt Nam thế nào?' },
          { speaker: '화', side: 'left', kr: '하노이는 겨울에 조금 춥지만 눈은 안 와요. 호찌민은 일 년 내내 더워요.', romaja: 'ha-no-i-neun gyeo-u-re jo-geum chup-ji-man nu-neun an wa-yo. ho-jji-mi-neun il nyeon nae-nae deo-wo-yo.', vi: 'Hà Nội mùa đông hơi lạnh nhưng không có tuyết rơi. Còn TP. Hồ Chí Minh thì nóng quanh năm.' },
          { speaker: '지훈', side: 'right', kr: '그렇군요! 올해 겨울에 서울에서 첫눈을 같이 봐요.', romaja: 'geu-reo-kun-yo! ol-hae gyeo-u-re seo-u-re-seo cheon-nu-neul ga-chi bwa-yo.', vi: 'Thì ra là vậy! Mùa đông năm nay chúng mình cùng ngắm tuyết đầu mùa ở Seoul nhé.' }
        ]
      },
      exercises: {
        mcq: [
          { question: 'Tính từ "춥다" (Lạnh) chia ở thì hiện tại đuôi -아요/어요 là:', options: ['춥어요', '추워요', '추아요', '춥워요'], answer: 1, explanation: '춥다 thuộc bất quy tắc ㅂ: bỏ ㅂ + 워요 → 추워요.' },
          { question: 'Từ nào dưới đây KHÔNG chia theo bất quy tắc ㅂ (giữ nguyên ㅂ khi gặp nguyên âm)?', options: ['덥다 (Nóng)', '춥다 (Lạnh)', '입다 (Mặc)', '어렵다 (Khó)'], answer: 2, explanation: '입다 là động từ có quy tắc nên chia là 입어요. Các từ còn lại biến thành 더워요, 추워요, 어려워요.' },
          { question: 'Khi nối hai câu "날씨가 맑다" và "따뜻하다" bằng "-고", câu nào đúng?', options: ['날씨가 맑고 따뜻해요.', '날씨가 맑으고 따뜻해요.', '날씨가 맑아고 따뜻해요.', '날씨가 맑이고 따뜻해요.'], answer: 0, explanation: 'Liên từ -고 gắn trực tiếp vào gốc từ sau khi bỏ 다 → 맑고.' },
          { question: 'Câu cảm thán nào viết ĐÚNG ngữ pháp khi thấy gió thổi (바람이 불다)?', options: ['바람이 불네요!', '바람이 부네요!', '바람이 불으네요!', '바람이 불어네요!'], answer: 1, explanation: 'Gốc động từ kết thúc bằng ㄹ (불-) khi gặp -네요 phải lược bỏ ㄹ → 부네요.' },
          { question: 'Cụm từ "비가 오다" có nghĩa là gì?', options: ['Tuyết rơi', 'Gió thổi', 'Trời mưa', 'Hoa nở'], answer: 2, explanation: '"비" là cơn mưa, "비가 오다" là trời mưa.' },
          { question: 'Mùa nào ở Hàn Quốc thường ấm áp và có hoa anh đào nở vào tháng 4?', options: ['봄', '여름', '가을', '겨울'], answer: 0, explanation: '"봄" là mùa xuân.' },
          { question: 'Chọn dạng quá khứ đúng của "덥다" (Nóng):', options: ['덥었어요', '더웠어요', '더왔어요', '덥았어요'], answer: 1, explanation: '덥다 → 더우 + 었어요 = 더웠어요.' },
          { question: 'Câu "오늘 하늘이 흐려요" miêu tả thời tiết như thế nào?', options: ['Trời trong xanh', 'Trời âm u nhiều mây', 'Trời nắng gắt', 'Trời có tuyết'], answer: 1, explanation: '"흐리다 → 흐려요" nghĩa là trời âm u, nhiều mây.' }
        ],
        order: [
          { promptVi: 'Mùa hè ở Hàn Quốc rất nóng.', words: ['한국의 여름은', '아주', '더워요.'], answer: '한국의 여름은 아주 더워요.' },
          { promptVi: 'Bên ngoài trời mưa và gió thổi.', words: ['밖에', '비가 오고', '바람이 불어요.'], answer: '밖에 비가 오고 바람이 불어요.' },
          { promptVi: 'Thời tiết hôm nay thật sự đẹp quá nhỉ!', words: ['오늘 날씨가', '정말', '좋네요!'], answer: '오늘 날씨가 정말 좋네요!' },
          { promptVi: 'Mùa thu trời trong xanh và mát mẻ.', words: ['가을에는', '맑고', '시원해요.'], answer: '가을에는 맑고 시원해요.' }
        ],
        dictation: [
          { audioText: '겨울에는 눈이 많이 와요', hintVi: 'Vào mùa đông tuyết rơi nhiều', answer: '겨울에는 눈이 많이 와요' },
          { audioText: '오늘 날씨가 정말 좋네요', hintVi: 'Thời tiết hôm nay đẹp thật đấy', answer: '오늘 날씨가 정말 좋네요' },
          { audioText: '봄은 따뜻하고 가을은 시원해요', hintVi: 'Mùa xuân ấm áp và mùa thu mát mẻ', answer: '봄은 따뜻하고 가을은 시원해요' }
        ]
      }
    },

    // ==========================================
    // BÀI 8: HOẠT ĐỘNG CUỐI TUẦN & SỞ THÍCH
    // ==========================================
    {
      id: 't1-l8',
      number: 8,
      title: 'Hoạt động Cuối tuần & Sở thích',
      krTitle: '주말 활동과 취미',
      description: 'Nói về sở thích cá nhân, rủ bạn bè cùng tham gia hoạt động với -(으)ㄹ까요? và diễn đạt mục đích đi đâu với -(으)러 가다.',
      vocabulary: [
        { id: 't1l8-v1', kr: '취미', romaja: 'chwi-mi', vi: 'Sở thích', exampleKr: '제 취미는 사진 찍기예요.', exampleVi: 'Sở thích của tôi là chụp ảnh.' },
        { id: 't1l8-v2', kr: '영화', romaja: 'yeong-hwa', vi: 'Bộ phim', exampleKr: '한국 영화를 자주 봐요.', exampleVi: 'Tôi thường xuyên xem phim Hàn Quốc.' },
        { id: 't1l8-v3', kr: '영화관', romaja: 'yeong-hwa-gwan', vi: 'Rạp chiếu phim', exampleKr: '주말에 영화관에 갔어요.', exampleVi: 'Cuối tuần tôi đã đi rạp chiếu phim.' },
        { id: 't1l8-v4', kr: '음악', romaja: 'eu-mak', vi: 'Âm nhạc', exampleKr: '자기 전에 조용한 음악을 들어요.', exampleVi: 'Trước khi ngủ tôi nghe nhạc nhẹ.' },
        { id: 't1l8-v5', kr: '노래하다', romaja: 'no-rae-ha-da', vi: 'Ca hát', exampleKr: '노래방에서 친구하고 노래했어요.', exampleVi: 'Tôi đã hát cùng bạn ở quán karaoke.' },
        { id: 't1l8-v6', kr: '운동하다', romaja: 'un-dong-ha-da', vi: 'Tập thể dục / Chơi thể thao', exampleKr: '아침마다 공원에서 운동해요.', exampleVi: 'Mỗi sáng tôi tập thể dục ở công viên.' },
        { id: 't1l8-v7', kr: '축구', romaja: 'chuk-gu', vi: 'Bóng đá', exampleKr: '일요일에 친구들과 축구를 해요.', exampleVi: 'Chủ nhật tôi đá bóng với các bạn.' },
        { id: 't1l8-v8', kr: '수영', romaja: 'su-yeong', vi: 'Bơi lội', exampleKr: '여름에는 수영을 배우고 싶어요.', exampleVi: 'Vào mùa hè tôi muốn học bơi.' },
        { id: 't1l8-v9', kr: '등산하다', romaja: 'deung-san-ha-da', vi: 'Leo núi', exampleKr: '가을에 설악산에 등산하러 가요.', exampleVi: 'Mùa thu tôi đi núi Seorak để leo núi.' },
        { id: 't1l8-v10', kr: '산책하다', romaja: 'san-chaek-ha-da', vi: 'Đi dạo', exampleKr: '저녁을 먹고 한강에서 산책해요.', exampleVi: 'Ăn tối xong tôi đi dạo ở sông Hàn.' },
        { id: 't1l8-v11', kr: '여행하다', romaja: 'yeo-haeng-ha-da', vi: 'Đi du lịch', exampleKr: '방학에 부산을 여행했어요.', exampleVi: 'Kỳ nghỉ tôi đã đi du lịch Busan.' },
        { id: 't1l8-v12', kr: '사진을 찍다', romaja: 'sa-ji-neul jjik-da', vi: 'Chụp ảnh', exampleKr: '경복궁에서 사진을 많이 찍었어요.', exampleVi: 'Tôi đã chụp rất nhiều ảnh ở cung Gyeongbok.' },
        { id: 't1l8-v13', kr: '게임을 하다', romaja: 'ge-i-meul ha-da', vi: 'Chơi trò chơi điện tử', exampleKr: '심심할 때 컴퓨터 게임을 해요.', exampleVi: 'Khi buồn chán tôi chơi game máy tính.' },
        { id: 't1l8-v14', kr: '책을 읽다', romaja: 'chae-geul ik-da', vi: 'Đọc sách', exampleKr: '카페에서 책을 읽어요.', exampleVi: 'Tôi đọc sách ở quán cà phê.' },
        { id: 't1l8-v15', kr: '요리하다', romaja: 'yo-ri-ha-da', vi: 'Nấu ăn', exampleKr: '주말에 베트남 음식을 요리해요.', exampleVi: 'Cuối tuần tôi nấu món ăn Việt Nam.' },
        { id: 't1l8-v16', kr: '구경하다', romaja: 'gu-gyeong-ha-da', vi: 'Ngắm cảnh / Tham quan', exampleKr: '시내에서 옷을 구경했어요.', exampleVi: 'Tôi đã đi dạo xem quần áo ở trung tâm.' },
        { id: 't1l8-v17', kr: '심심하다', romaja: 'sim-sim-ha-da', vi: 'Buồn chán / Rảnh rỗi không có gì làm', exampleKr: '집에 혼자 있어서 심심해요.', exampleVi: 'Ở nhà một mình nên thấy buồn chán.' },
        { id: 't1l8-v18', kr: '재미있다', romaja: 'jae-mi-it-da', vi: 'Thú vị / Hay', exampleKr: '어제 본 영화가 정말 재미있었어요.', exampleVi: 'Bộ phim xem hôm qua thực sự rất hay.' },
        { id: 't1l8-v19', kr: '재미없다', romaja: 'jae-mi-eop-da', vi: 'Nhàm chán / Không hay', exampleKr: '그 책은 조금 재미없어요.', exampleVi: 'Quyển sách đó hơi chán.' },
        { id: 't1l8-v20', kr: '자주', romaja: 'ja-ju', vi: 'Thường xuyên', exampleKr: '친구하고 자주 카페에 가요.', exampleVi: 'Tôi thường xuyên đi cà phê với bạn.' }
      ],
      grammar: [
        {
          structure: 'Động từ + (으)ㄹ까요?',
          meaning: 'Chúng mình cùng... nhé? / Tôi làm... nhé? (Rủ rê hoặc hỏi ý kiến)',
          conjugation: '• Gốc động từ KHÔNG có Batchim hoặc kết thúc bằng ㄹ → + ㄹ까요? (가다 → 갈까요?, 보다 → 볼까요?, 만들다 → 만들까요?)\n• Gốc động từ CÓ Batchim (trừ ㄹ) → + 을까요? (먹다 → 먹을까요?, 읽다 → 읽을까요?, 찍다 → 찍을까요?)',
          note: 'Khi trả lời đồng ý lời rủ rê, thường dùng: "네, 좋아요! (Vâng, hay đấy!)" hoặc "네, 같이 가요/먹어요 (Vâng, cùng đi/ăn thôi)".',
          examples: [
            { kr: '이번 주말에 같이 영화를 볼까요?', romaja: 'i-beon ju-ma-re ga-chi yeong-hwa-reul bol-kka-yo?', vi: 'Cuối tuần này chúng mình cùng xem phim nhé?' },
            { kr: '우리 어디에서 만날까요?', romaja: 'u-ri eo-di-e-seo man-nal-kka-yo?', vi: 'Chúng mình hẹn gặp nhau ở đâu đây nhỉ?' },
            { kr: '창문을 좀 열까요?', romaja: 'chang-mu-neul jom yeol-kka-yo?', vi: 'Tôi mở cửa sổ ra một chút nhé?' }
          ]
        },
        {
          structure: 'Động từ + (으)러 가다 / 오다',
          meaning: 'Đi / Đến (đâu đó) ĐỂ làm gì',
          conjugation: '• Gốc động từ KHÔNG có Batchim hoặc có Batchim ㄹ → + 러 가다/오다 (보다 → 보러 가요, 놀다 → 놀러 와요)\n• Gốc động từ CÓ Batchim (trừ ㄹ) → + 으러 가다/오다 (먹다 → 먹으러 가요, 읽다 → 읽으러 가요)',
          note: 'Phía sau -(으)러 chỉ kết hợp với các động từ chỉ sự di chuyển như 가다 (đi), 오다 (đến), 다니다 (đi lại).',
          examples: [
            { kr: '도서관에 책을 읽으러 가요.', romaja: 'do-seo-gwa-ne chae-geul il-geu-reo ga-yo.', vi: 'Tôi đi đến thư viện để đọc sách.' },
            { kr: '식당에 점심을 먹으러 갔어요.', romaja: 'sik-dang-e jeom-si-meul meo-geu-reo gat-seo-yo.', vi: 'Tôi đã đi đến nhà hàng để ăn trưa.' },
            { kr: '주말에 우리 집에 놀러 오세요.', romaja: 'ju-ma-re u-ri ji-be nol-leo o-se-yo.', vi: 'Cuối tuần hãy đến nhà tôi chơi nhé.' }
          ]
        },
        {
          structure: 'Danh từ + 하고 (같이 / 함께)',
          meaning: 'Và / Cùng với (ai đó)',
          conjugation: 'Gắn trực tiếp 하고 ngay sau danh từ mà KHÔNG cần phân biệt có Batchim hay không (친구하고, 동생하고). Có thể thay bằng 와/과 (trong văn viết) hoặc (이)랑 (trong khẩu ngữ thân mật).',
          note: 'Khi đi kèm các động từ tương tác hoặc thêm phó từ 같이 (cùng nhau), 하고 mang nghĩa "cùng với ai đó".',
          examples: [
            { kr: '주말에 친구하고 같이 등산했어요.', romaja: 'ju-ma-re chin-gu-ha-go ga-chi deung-san-haet-seo-yo.', vi: 'Cuối tuần tôi đã leo núi cùng với bạn.' },
            { kr: '저는 축구하고 수영을 좋아해요.', romaja: 'jeo-neun chuk-gu-ha-go su-yeong-eul jo-a-hae-yo.', vi: 'Tôi thích bóng đá và bơi lội.' },
            { kr: '누구하고 여행을 가요?', romaja: 'nu-gu-ha-go yeo-haeng-eul ga-yo?', vi: 'Bạn đi du lịch cùng với ai vậy?' }
          ]
        }
      ],
      dialogue: {
        title: 'Rủ nhau đi dạo sông Hàn và xem phim cuối tuần',
        context: 'Chiều thứ Sáu, Minsu hỏi Nam về sở thích và rủ Nam đi chơi vào ngày Chủ nhật.',
        lines: [
          { speaker: '민수', side: 'left', kr: '남 씨, 취미가 뭐예요? 주말에 보통 뭐 해요?', romaja: 'nam ssi, chwi-mi-ga mwo-ye-yo? ju-ma-re bo-tong mwo hae-yo?', vi: 'Nam ơi, sở thích của bạn là gì? Cuối tuần bạn thường làm gì?' },
          { speaker: '남', side: 'right', kr: '제 취미는 사진 찍기예요. 그래서 주말에 자주 공원에 사진을 찍으러 가요.', romaja: 'je chwi-mi-neun sa-jin jjik-gi-ye-yo. geu-rae-seo ju-ma-re ja-ju gong-wo-ne sa-ji-neul jji-geu-reo ga-yo.', vi: 'Sở thích của mình là chụp ảnh. Vì vậy cuối tuần mình hay ra công viên để chụp ảnh.' },
          { speaker: '민수', side: 'left', kr: '멋지네요! 저는 영화 보는 것을 좋아해요. 이번 일요일에 약속 있어요?', romaja: 'meot-ji-ne-yo! jeo-neun yeong-hwa bo-neun geo-seul jo-a-hae-yo. i-beon i-ryo-i-re yak-sok it-seo-yo?', vi: 'Tuyệt thật! Mình thì thích xem phim. Chủ nhật tuần này bạn có hẹn chưa?' },
          { speaker: '남', side: 'right', kr: '아니요, 없어요. 집에만 있으면 심심해요.', romaja: 'a-ni-yo, eop-seo-yo. ji-be-man it-seu-myeon sim-sim-hae-yo.', vi: 'Chưa, mình chưa có hẹn. Cứ ở nhà suốt thì chán lắm.' },
          { speaker: '민수', side: 'left', kr: '그럼 일요일 오후에 같이 한국 영화를 보러 갈까요? 요즘 재미있는 영화가 많아요.', romaja: 'geu-reom i-ryo-il o-hu-e ga-chi han-guk yeong-hwa-reul bo-reo gal-kka-yo? yo-jeum jae-mi-in-neun yeong-hwa-ga ma-na-yo.', vi: 'Vậy chiều Chủ nhật chúng mình cùng đi xem phim Hàn Quốc nhé? Dạo này có nhiều phim hay lắm.' },
          { speaker: '남', side: 'right', kr: '좋아요! 영화 보고 저녁에는 한강에 산책하러 가요.', romaja: 'jo-a-yo! yeong-hwa bo-go jeo-nyeo-ge-neun han-gang-e san-chaek-ha-reo ga-yo.', vi: 'Hay quá! Xem phim xong buổi tối chúng mình ra sông Hàn đi dạo nhé.' },
          { speaker: '민수', side: 'left', kr: '네, 그럼 일요일 두 시에 영화관 앞에서 만나요!', romaja: 'ne, geu-reom i-ryo-il du si-e yeong-hwa-gwan a-pe-seo man-na-yo!', vi: 'Ừ, vậy hẹn gặp lúc 2 giờ chiều Chủ nhật ở trước rạp chiếu phim nhé!' }
        ]
      },
      exercises: {
        mcq: [
          { question: 'Chọn dạng đúng để rủ bạn: "우리 같이 점심을 ___?"', options: ['먹을까요', '먹ㄹ까요', '먹으러 가요까', '먹고 싶어요까'], answer: 0, explanation: 'Gốc động từ 먹다 có Batchim ㄱ nên cộng với -을까요? → 먹을까요?' },
          { question: 'Động từ "놀다" (Chơi) khi kết hợp với "-(으)러 오다" sẽ viết thành:', options: ['놀으러 오세요', '노러 오세요', '놀러 오세요', '놀러를 오세요'], answer: 2, explanation: 'Động từ có Batchim ㄹ đi thẳng với -러 오다 → 놀러 오세요.' },
          { question: 'Câu nào dưới đây dùng cấu trúc "-(으)러 가다" SAI ngữ pháp?', options: ['밥을 먹으러 식당에 가요.', '영화를 보러 영화관에 가요.', '책을 읽으러 도서관에서 공부해요.', '수영하러 수영장에 갔어요.'], answer: 2, explanation: 'Sau -(으)러 bắt buộc phải là động từ di chuyển (가다/오다/다니다), không đi trực tiếp với 공부해요.' },
          { question: 'Động từ "듣다" (Nghe - như trong 음악을 듣다) chia sang đuôi -아요/어요 thành:', options: ['듣어요', '들어요', '드러요', '듣아요'], answer: 1, explanation: '듣다 thuộc bất quy tắc ㄷ: khi gặp nguyên âm, ㄷ biến thành ㄹ → 들어요.' },
          { question: 'Trợ từ nào có thể thay thế cho "하고" trong câu "친구하고 같이 영화를 봐요"?', options: ['을', '에서', '와', '부터'], answer: 2, explanation: '"친구" không có Batchim nên có thể đi với "와" (친구와 = 친구하고).' },
          { question: 'Cụm từ "사진을 찍다" có nghĩa là gì?', options: ['Xem tranh', 'Chụp ảnh', 'Vẽ tranh', 'Đi du lịch'], answer: 1, explanation: '"사진" là bức ảnh, "사진을 찍다" là chụp ảnh.' },
          { question: 'Khi bạn rủ "같이 산책할까요?", câu trả lời đồng ý tự nhiên nhất là:', options: ['네, 좋아요. 같이 가요!', '네, 산책했어요.', '아니요, 산책하러 갔어요.', '네, 반갑습니다.'], answer: 0, explanation: '"네, 좋아요. 같이 가요!" (Vâng, hay đấy. Cùng đi thôi!) là cách đáp lại lời rủ tự nhiên nhất.' },
          { question: 'Trong câu "집에 혼자 있어서 심심해요", từ "심심해요" diễn tả tâm trạng gì?', options: ['Bận rộn', 'Vui vẻ', 'Buồn chán vì rảnh rỗi', 'Đói bụng'], answer: 2, explanation: '"심심하다" nghĩa là buồn tẻ, chán vì không có việc gì làm.' }
        ],
        order: [
          { promptVi: 'Cuối tuần này chúng mình cùng đi xem phim nhé?', words: ['이번 주말에', '같이', '영화를 볼까요?'], answer: '이번 주말에 같이 영화를 볼까요?' },
          { promptVi: 'Tôi đi ra công viên để chụp ảnh.', words: ['공원에', '사진을 찍으러', '가요.'], answer: '공원에 사진을 찍으러 가요.' },
          { promptVi: 'Tôi đã leo núi cùng với bạn.', words: ['친구하고', '같이', '등산했어요.'], answer: '친구하고 같이 등산했어요.' },
          { promptVi: 'Trước khi ngủ tôi thường xuyên nghe nhạc.', words: ['자기 전에', '음악을', '자주 들어요.'], answer: '자기 전에 음악을 자주 들어요.' }
        ],
        dictation: [
          { audioText: '제 취미는 음악 듣기예요', hintVi: 'Sở thích của tôi là nghe nhạc', answer: '제 취미는 음악 듣기예요' },
          { audioText: '같이 점심을 먹으러 갈까요', hintVi: 'Chúng mình cùng đi ăn trưa nhé?', answer: '같이 점심을 먹으러 갈까요' },
          { audioText: '공원에서 사진을 많이 찍었어요', hintVi: 'Tôi đã chụp nhiều ảnh ở công viên', answer: '공원에서 사진을 많이 찍었어요' }
        ]
      }
    },

    // ==========================================
    // BÀI 9: GIA ĐÌNH & KÍNH NGỮ CƠ BẢN
    // ==========================================
    {
      id: 't1-l9',
      number: 9,
      title: 'Gia đình & Kính ngữ cơ bản',
      krTitle: '가족과 높임말',
      description: 'Cách xưng hô các thành viên trong gia đình, đếm số người/tuổi tác và hệ thống kính ngữ tôn kính chủ ngữ -(으)시-.',
      vocabulary: [
        { id: 't1l9-v1', kr: '가족', romaja: 'ga-jok', vi: 'Gia đình', exampleKr: '우리 가족은 모두 네 명이에요.', exampleVi: 'Gia đình tôi có tất cả 4 người.' },
        { id: 't1l9-v2', kr: '할아버지', romaja: 'ha-ra-beo-ji', vi: 'Ông (nội/ngoại)', exampleKr: '할아버지께서는 신문을 읽으세요.', exampleVi: 'Ông tôi đang đọc báo.' },
        { id: 't1l9-v3', kr: '할머니', romaja: 'hal-meo-ni', vi: 'Bà (nội/ngoại)', exampleKr: '할머니께서 요리를 잘하세요.', exampleVi: 'Bà tôi nấu ăn rất ngon.' },
        { id: 't1l9-v4', kr: '부모님', romaja: 'bu-mo-nim', vi: 'Bố mẹ', exampleKr: '부모님은 베트남에 계세요.', exampleVi: 'Bố mẹ tôi đang ở Việt Nam.' },
        { id: 't1l9-v5', kr: '아버지', romaja: 'a-beo-ji', vi: 'Bố', exampleKr: '아버지는 회사에 다니세요.', exampleVi: 'Bố tôi làm việc ở công ty.' },
        { id: 't1l9-v6', kr: '어머니', romaja: 'eo-meo-ni', vi: 'Mẹ', exampleKr: '어머니는 초등학교 선생님이세요.', exampleVi: 'Mẹ tôi là giáo viên tiểu học.' },
        { id: 't1l9-v7', kr: '형', romaja: 'hyeong', vi: 'Anh trai (nam giới gọi)', exampleKr: '제 형은 스물다섯 살이에요.', exampleVi: 'Anh trai tôi 25 tuổi.' },
        { id: 't1l9-v8', kr: '오빠', romaja: 'o-ppa', vi: 'Anh trai (nữ giới gọi)', exampleKr: '오빠는 서울에서 일해요.', exampleVi: 'Anh trai tôi làm việc ở Seoul.' },
        { id: 't1l9-v9', kr: '누나', romaja: 'nu-na', vi: 'Chị gái (nam giới gọi)', exampleKr: '누나는 은행원이에요.', exampleVi: 'Chị gái tôi là nhân viên ngân hàng.' },
        { id: 't1l9-v10', kr: '언니', romaja: 'eon-ni', vi: 'Chị gái (nữ giới gọi)', exampleKr: '언니하고 같이 쇼핑했어요.', exampleVi: 'Tôi đã đi mua sắm cùng chị gái.' },
        { id: 't1l9-v11', kr: '남동생', romaja: 'nam-dong-saeng', vi: 'Em trai', exampleKr: '남동생은 고등학생이에요.', exampleVi: 'Em trai tôi là học sinh cấp ba.' },
        { id: 't1l9-v12', kr: '여동생', romaja: 'yeo-dong-saeng', vi: 'Em gái', exampleKr: '여동생이 아주 귀여워요.', exampleVi: 'Em gái tôi rất dễ thương.' },
        { id: 't1l9-v13', kr: '명', romaja: 'myeong', vi: 'Người (đơn vị đếm người thông thường)', exampleKr: '교실에 학생이 열 명 있어요.', exampleVi: 'Trong lớp có 10 học sinh.' },
        { id: 't1l9-v14', kr: '분', romaja: 'bun', vi: 'Vị (đơn vị đếm người kính ngữ)', exampleKr: '선생님 두 분이 오셨어요.', exampleVi: 'Hai vị giáo viên đã đến.' },
        { id: 't1l9-v15', kr: '살', romaja: 'sal', vi: 'Tuổi (đi với số Thuần Hàn)', exampleKr: '저는 올해 스무 살이에요.', exampleVi: 'Năm nay tôi 20 tuổi.' },
        { id: 't1l9-v16', kr: '연세', romaja: 'yeon-se', vi: 'Tuổi (kính ngữ của 나이)', exampleKr: '할아버지 연세가 일흔이세요.', exampleVi: 'Tuổi của ông tôi là 70.' },
        { id: 't1l9-v17', kr: '계시다', romaja: 'gye-si-da', vi: 'Ở / Có mặt (kính ngữ của 있다)', exampleKr: '선생님께서 사무실에 계세요.', exampleVi: 'Thầy giáo đang ở trong văn phòng.' },
        { id: 't1l9-v18', kr: '드시다', romaja: 'deu-si-da', vi: 'Ăn / Uống (kính ngữ của 먹다/마시다)', exampleKr: '어머니께서 차를 드세요.', exampleVi: 'Mẹ tôi đang uống trà.' },
        { id: 't1l9-v19', kr: '주무시다', romaja: 'ju-mu-si-da', vi: 'Ngủ (kính ngữ của 자다)', exampleKr: '할머니께서는 일찍 주무세요.', exampleVi: 'Bà tôi đi ngủ sớm.' },
        { id: 't1l9-v20', kr: '말씀하시다', romaja: 'mal-sseum-ha-si-da', vi: 'Nói (kính ngữ của 말하다)', exampleKr: '아버지께서 천천히 말씀하셨어요.', exampleVi: 'Bố tôi đã nói chuyện từ tốn.' }
      ],
      grammar: [
        {
          structure: 'Động từ / Tính từ + (으)시- (-(으)세요 / -(으)셨어요)',
          meaning: 'Kính ngữ tôn kính chủ ngữ (ông bà, bố mẹ, thầy cô, cấp trên)',
          conjugation: '• Gốc V/A KHÔNG có Batchim hoặc có Batchim ㄹ (bỏ ㄹ) → + 세요 / 셨어요 (가다 → 가세요/가셨어요, 살다 → 사세요).\n• Gốc V/A CÓ Batchim (trừ ㄹ) → + 으세요 / 으셨어요 (읽다 → 읽으세요/읽으셨어요).\n• Danh từ: CÓ Batchim + 이세요 (선생님이세요), KHÔNG có Batchim + 세요 (의사세요).',
          note: 'Một số động từ có từ kính ngữ đặc biệt riêng, KHÔNG gắn -(으)시- vào từ thường: 먹다/마시다 → 드시다 (드세요), 자다 → 주무시다 (주무세요), 있다(ở) → 계시다 (계세요), 아프다 → 편찮으시다.',
          examples: [
            { kr: '아버지께서는 회사에 가세요.', romaja: 'a-beo-ji-kke-seo-neun hoe-sa-e ga-se-yo.', vi: 'Bố tôi đi đến công ty.' },
            { kr: '어머니는 베트남에 사세요.', romaja: 'eo-meo-ni-neun be-teu-na-me sa-se-yo.', vi: 'Mẹ tôi sống ở Việt Nam.' },
            { kr: '할머니께서 저녁을 드셨어요.', romaja: 'hal-meo-ni-kke-seo jeo-nyeo-geul deu-syeot-seo-yo.', vi: 'Bà tôi đã dùng bữa tối rồi.' }
          ]
        },
        {
          structure: 'Danh từ + 께서 (은/는 → 께서는) & Danh từ + 께',
          meaning: 'Trợ từ chủ ngữ kính ngữ (께서) và trợ từ chỉ người nhận kính ngữ (께)',
          conjugation: '• Thay cho 이/가 khi chủ ngữ là người bề trên → gắn 께서 (부모님께서, 선생님께서). Khi nhấn mạnh chủ đề dùng 께서는.\n• Thay cho 에게/한테 (cho/tới ai) khi đối tượng tiếp nhận là bề trên → gắn 께 (할머니께 선물을 드려요).',
          note: 'Khi chủ ngữ đã dùng 께서, vị ngữ cuối câu bắt buộc phải chia ở dạng kính ngữ tương ứng.',
          examples: [
            { kr: '선생님께서 한국어를 가르치세요.', romaja: 'seon-saeng-nim-kke-seo han-gu-geo-reul ga-reu-chi-se-yo.', vi: 'Thầy/Cô giáo dạy tiếng Hàn.' },
            { kr: '할아버지께서는 방에서 주무세요.', romaja: 'ha-ra-beo-ji-kke-seo-neun bang-e-seo ju-mu-se-yo.', vi: 'Ông tôi đang ngủ ở trong phòng.' },
            { kr: '어버이날에 부모님께 꽃을 드렸어요.', romaja: 'eo-beo-i-na-re bu-mo-nim-kke kko-cheul deu-ryeot-seo-yo.', vi: 'Vào Ngày Cha Mẹ tôi đã tặng hoa cho bố mẹ.' }
          ]
        },
        {
          structure: '[Số Thuần Hàn] + 살 / 명 (분)',
          meaning: 'Cách nói Tuổi và đếm Số lượng thành viên',
          conjugation: 'Dùng SỐ THUẦN HÀN trước 살 (tuổi) và 명/분 (người/vị).\nChú ý 5 số biến âm trước đơn vị đếm: 하나→한, 둘→두, 셋→세, 넷→네, 스물(20)→스무 (스무 살: 20 tuổi, nhưng 스물한 살: 21 tuổi).\nCác hàng chục Thuần Hàn: 열(10), 스물(20), 서른(30), 마흔(40), 쉰(50), 예순(60), 일흔(70).',
          note: 'Khi hỏi tuổi người lớn tuổi, tuyệt đối không hỏi "몇 살이에요?" mà phải hỏi: "연세가 어떻게 되세요?". Có thể dùng số Hán Hàn + 세 trong văn cảnh trang trọng (오십 세: 50 tuổi).',
          examples: [
            { kr: '저는 올해 스무 살이에요.', romaja: 'jeo-neun ol-hae seu-mu sa-ri-e-yo.', vi: 'Năm nay tôi 20 tuổi.' },
            { kr: '우리 가족은 모두 다섯 명이에요.', romaja: 'u-ri ga-jo-geun mo-du da-seot myeong-i-e-yo.', vi: 'Gia đình chúng tôi có tất cả 5 người.' },
            { kr: '할머니 연세가 어떻게 되세요?', romaja: 'hal-meo-ni yeon-se-ga eo-tteo-ke doe-se-yo?', vi: 'Bà của bạn năm nay bao nhiêu tuổi ạ?' }
          ]
        }
      ],
      dialogue: {
        title: 'Xem ảnh và giới thiệu gia đình',
        context: 'Hoa cho Minsu xem bức ảnh gia đình chụp ở Hà Nội trên điện thoại.',
        lines: [
          { speaker: '민수', side: 'left', kr: '화 씨, 이 사진은 가족사진이에요? 가족이 몇 명이에요?', romaja: 'hwa ssi, i sa-ji-neun ga-jok-sa-ji-ni-e-yo? ga-jo-gi myeot myeong-i-e-yo?', vi: 'Hoa ơi, bức ảnh này là ảnh gia đình bạn hả? Gia đình bạn có mấy người?' },
          { speaker: '화', side: 'right', kr: '네, 부모님하고 오빠, 그리고 저까지 모두 네 명이에요.', romaja: 'ne, bu-mo-nim-ha-go o-ppa, geu-ri-go jeo-kka-ji mo-du ne myeong-i-e-yo.', vi: 'Vâng, có bố mẹ, anh trai và mình nữa là tất cả 4 người.' },
          { speaker: '민수', side: 'left', kr: '부모님께서는 지금 어디에 계세요?', romaja: 'bu-mo-nim-kke-seo-neun ji-geum eo-di-e gye-se-yo?', vi: 'Bố mẹ bạn hiện đang sống ở đâu ạ?' },
          { speaker: '화', side: 'right', kr: '하노이에 계세요. 아버지는 회사원이시고 어머니는 선생님이세요.', romaja: 'ha-no-i-e gye-se-yo. a-beo-ji-neun hoe-sa-wo-ni-si-go eo-meo-ni-neun seon-saeng-ni-mi-se-yo.', vi: 'Bố mẹ mình đang ở Hà Nội. Bố mình là nhân viên công ty còn mẹ là giáo viên.' },
          { speaker: '민수', side: 'left', kr: '그렇군요! 옆에 있는 오빠는 몇 살이에요?', romaja: 'geu-reo-kun-yo! yeo-pe in-neun o-ppa-neun myeot sa-ri-e-yo?', vi: 'Ra vậy! Anh trai đứng bên cạnh bao nhiêu tuổi thế?' },
          { speaker: '화', side: 'right', kr: '스물여섯 살이에요. 지금 한국 회사에 다녀요.', romaja: 'seu-mul-yeo-seot sa-ri-e-yo. ji-geum han-guk hoe-sa-e da-nyeo-yo.', vi: 'Anh ấy 26 tuổi. Hiện đang làm việc cho một công ty Hàn Quốc.' },
          { speaker: '민수', side: 'left', kr: '우와, 멋지네요! 가족이 모두 친절해 보여요.', romaja: 'u-wa, meot-ji-ne-yo! ga-jo-gi mo-du chin-jeol-hae bo-yeo-yo.', vi: 'Oa, tuyệt thật đấy! Cả gia đình trông ai cũng hiền hậu thân thiện.' }
        ]
      },
      exercises: {
        mcq: [
          { question: 'Khi người nói là NỮ GIỚI, cách gọi "anh trai" và "chị gái" đúng là:', options: ['형 / 누나', '오빠 / 언니', '오빠 / 누나', '형 / 언니'], answer: 1, explanation: 'Nữ giới gọi anh trai là 오빠, chị gái là 언니. Nam giới mới gọi là 형 và 누나.' },
          { question: 'Dạng kính ngữ ĐÚNG của câu "할머니가 방에서 자요" là:', options: ['할머니께서 방에서 자세요.', '할머니께서 방에서 주무세요.', '할머니께 방에서 계세요.', '할머니께서 방에서 드세요.'], answer: 1, explanation: 'Chủ ngữ kính ngữ dùng 께서, và kính ngữ đặc biệt của 자다 (ngủ) là 주무시다 → 주무세요 (không nói 자세요).' },
          { question: 'Cách viết đúng của "20 tuổi" trong tiếng Hàn là:', options: ['이십 살', '스물 살', '스무 살', '스물 세'], answer: 2, explanation: 'Số Thuần Hàn 스물 (20) khi đứng ngay trước đơn vị đếm 살 phải lược bỏ ㄹ thành "스무 살".' },
          { question: 'Động từ "살다" (Sống) khi chia kính ngữ -(으)세요 sẽ thành:', options: ['살으세요', '살세요', '사세요', '계세요'], answer: 2, explanation: 'Gốc động từ kết thúc bằng Batchim ㄹ (살-) khi gặp -(으)시- sẽ lược bỏ ㄹ → 사세요.' },
          { question: 'Lưu ý: Khi nói "Bố tôi có nhiều sách", từ kính ngữ nào dùng ĐÚNG?', options: ['아버지께서는 책이 많이 계세요.', '아버지께서는 책이 많이 있으세요.', '아버지께 책이 많이 드세요.', '아버지께서 책을 많이 주무세요.'], answer: 1, explanation: '계시다 dùng khi bản thân người bề trên "ở đâu đó"; còn khi bề trên "sở hữu đồ vật" thì dùng 있으시다 → 있으세요.' },
          { question: 'Để hỏi tuổi ông/bà một cách lịch sự nhất, bạn hỏi câu nào?', options: ['몇 살이에요?', '나이가 뭐예요?', '연세가 어떻게 되세요?', '몇 명이에요?'], answer: 2, explanation: '"연세가 어떻게 되세요?" là mẫu câu kính ngữ chuẩn mực để hỏi tuổi người lớn.' },
          { question: 'Từ kính ngữ tương ứng với "먹다 / 마시다" là:', options: ['계시다', '드시다', '주무시다', '말씀하시다'], answer: 1, explanation: '드시다 (hoặc 잡수시다) là kính ngữ của ăn/uống.' },
          { question: 'Đơn vị đếm người dạng kính ngữ thay cho "명" là từ nào?', options: ['살', '개', '분', '잔'], answer: 2, explanation: '"분" (vị) là danh từ đơn vị kính ngữ của "명" (ví dụ: 선생님 두 분).' }
        ],
        order: [
          { promptVi: 'Gia đình tôi có tất cả bốn người.', words: ['우리 가족은', '모두', '네 명이에요.'], answer: '우리 가족은 모두 네 명이에요.' },
          { promptVi: 'Bố mẹ tôi đang sống ở Việt Nam.', words: ['부모님께서는', '베트남에', '사세요.'], answer: '부모님께서는 베트남에 사세요.' },
          { promptVi: 'Bà tôi đang ngủ ở trong phòng.', words: ['할머니께서', '방에서', '주무세요.'], answer: '할머니께서 방에서 주무세요.' },
          { promptVi: 'Năm nay tôi hai mươi tuổi.', words: ['저는', '올해', '스무 살이에요.'], answer: '저는 올해 스무 살이에요.' }
        ],
        dictation: [
          { audioText: '우리 가족은 네 명이에요', hintVi: 'Gia đình tôi có 4 người', answer: '우리 가족은 네 명이에요' },
          { audioText: '어머니는 선생님이세요', hintVi: 'Mẹ tôi là giáo viên', answer: '어머니는 선생님이세요' },
          { audioText: '할아버지께서 신문을 읽으세요', hintVi: 'Ông tôi đang đọc báo', answer: '할아버지께서 신문을 읽으세요' }
        ]
      }
    },

    // ==========================================
    // BÀI 10: MUA SẮM QUẦN ÁO & CỬA HÀNG
    // ==========================================
    {
      id: 't1-l10',
      number: 10,
      title: 'Mua sắm Quần áo & Cửa hàng',
      krTitle: '옷 쇼핑과 가게',
      description: 'Từ vựng trang phục, kích cỡ, cách dùng định ngữ tính từ -(으)ㄴ N, liên từ đối lập -지만 và cấu trúc thử làm gì -아/어 보다.',
      vocabulary: [
        { id: 't1l10-v1', kr: '옷', romaja: 'ot', vi: 'Quần áo / Trang phục', exampleKr: '백화점에서 따뜻한 옷을 샀어요.', exampleVi: 'Tôi đã mua quần áo ấm ở trung tâm thương mại.' },
        { id: 't1l10-v2', kr: '바지', romaja: 'ba-ji', vi: 'Quần dài', exampleKr: '이 바지가 조금 길어요.', exampleVi: 'Chiếc quần này hơi dài.' },
        { id: 't1l10-v3', kr: '치마', romaja: 'chi-ma', vi: 'Chân váy', exampleKr: '짧은 치마를 입고 싶어요.', exampleVi: 'Tôi muốn mặc chân váy ngắn.' },
        { id: 't1l10-v4', kr: '셔츠', romaja: 'syeo-cheu', vi: 'Áo sơ mi', exampleKr: '하얀색 셔츠가 아주 깔끔해요.', exampleVi: 'Chiếc áo sơ mi trắng rất gọn gàng.' },
        { id: 't1l10-v5', kr: '티셔츠', romaja: 'ti-syeo-cheu', vi: 'Áo phông / Áo thun', exampleKr: '편한 티셔츠 두 장을 샀어요.', exampleVi: 'Tôi đã mua 2 chiếc áo phông thoải mái.' },
        { id: 't1l10-v6', kr: '코트', romaja: 'ko-teu', vi: 'Áo khoác dạ dáng dài', exampleKr: '겨울 코트는 예쁘지만 비싸요.', exampleVi: 'Áo khoác mùa đông đẹp nhưng đắt.' },
        { id: 't1l10-v7', kr: '신발', romaja: 'sin-bal', vi: 'Giày dép', exampleKr: '이 신발을 한번 신어 보세요.', exampleVi: 'Bạn hãy đi thử đôi giày này xem.' },
        { id: 't1l10-v8', kr: '운동화', romaja: 'un-dong-hwa', vi: 'Giày thể thao', exampleKr: '가벼운 운동화를 찾고 있어요.', exampleVi: 'Tôi đang tìm một đôi giày thể thao nhẹ.' },
        { id: 't1l10-v9', kr: '모자', romaja: 'mo-ja', vi: 'Cái mũ', exampleKr: '모자를 쓰면 아주 멋있어요.', exampleVi: 'Đội mũ vào trông rất ngầu.' },
        { id: 't1l10-v10', kr: '백화점', romaja: 'baek-hwa-jeom', vi: 'Trung tâm thương mại', exampleKr: '백화점에는 물건이 많아요.', exampleVi: 'Ở trung tâm thương mại có nhiều hàng hóa.' },
        { id: 't1l10-v11', kr: '시장', romaja: 'si-jang', vi: 'Chợ', exampleKr: '전통 시장은 과일이 싸요.', exampleVi: 'Chợ truyền thống có hoa quả rẻ.' },
        { id: 't1l10-v12', kr: '편의점', romaja: 'pyeo-nui-jeom', vi: 'Cửa hàng tiện lợi', exampleKr: '편의점에서 우유하고 빵을 샀어요.', exampleVi: 'Tôi đã mua sữa và bánh mì ở cửa hàng tiện lợi.' },
        { id: 't1l10-v13', kr: '비싸다', romaja: 'bi-ssa-da', vi: 'Đắt', exampleKr: '이 가방은 너무 비싸요.', exampleVi: 'Chiếc túi này đắt quá.' },
        { id: 't1l10-v14', kr: '싸다', romaja: 'ssa-da', vi: 'Rẻ', exampleKr: '싸고 좋은 옷을 샀어요.', exampleVi: 'Tôi đã mua được bộ đồ rẻ và tốt.' },
        { id: 't1l10-v15', kr: '크다', romaja: 'keu-da', vi: 'To / Rộng', exampleKr: '옷이 커서 작은 사이즈로 바꿨어요.', exampleVi: 'Vì áo rộng nên tôi đã đổi sang cỡ nhỏ.' },
        { id: 't1l10-v16', kr: '작다', romaja: 'jak-da', vi: 'Nhỏ / Chật', exampleKr: '이 운동화는 저한테 조금 작아요.', exampleVi: 'Đôi giày thể thao này hơi chật với tôi.' },
        { id: 't1l10-v17', kr: '예쁘다', romaja: 'ye-ppeu-da', vi: 'Đẹp / Xinh xắn', exampleKr: '색깔이 정말 예뻐요.', exampleVi: 'Màu sắc thật sự rất đẹp.' },
        { id: 't1l10-v18', kr: '길다', romaja: 'gil-da', vi: 'Dài', exampleKr: '머리가 아주 길어요.', exampleVi: 'Mái tóc rất dài.' },
        { id: 't1l10-v19', kr: '짧다', romaja: 'jjal-da', vi: 'Ngắn', exampleKr: '소매가 조금 짧아요.', exampleVi: 'Ống tay áo hơi ngắn.' },
        { id: 't1l10-v20', kr: '입다', romaja: 'ip-da', vi: 'Mặc (quần áo)', exampleKr: '오늘 새 코트를 입었어요.', exampleVi: 'Hôm nay tôi đã mặc chiếc áo khoác mới.' }
      ],
      grammar: [
        {
          structure: 'Tính từ + (으)ㄴ + Danh từ',
          meaning: 'Định ngữ tính từ bổ nghĩa cho danh từ (Cái gì đó như thế nào)',
          conjugation: 'Đặt tính từ đứng TRƯỚC danh từ để bổ nghĩa:\n• Gốc tính từ KHÔNG có Batchim → + ㄴ (예쁘다 → 예쁜 옷, 크다 → 큰 가방, 비싸다 → 비싼 시계)\n• Gốc tính từ CÓ Batchim → + 은 (작다 → 작은 신발, 좋다 → 좋은 사람)\n• Đặc biệt: Batchim ㄹ thì bỏ ㄹ + ㄴ (길다 → 긴 바지); Batchim ㅂ bất quy tắc bỏ ㅂ + 운 (가볍다 → 가벼운 운동화, 따뜻하다 → 따뜻한 코트).\n• Riêng nhóm 있다/없다 (재미있다, 맛있다) luôn cộng 는 → 재미있는 영화, 맛있는 음식.',
          note: 'Trong tiếng Việt tính từ đứng sau danh từ ("áo đẹp"), còn trong tiếng Hàn định ngữ luôn đứng TRƯỚC danh từ ("예쁜 옷").',
          examples: [
            { kr: '예쁜 치마를 사고 싶어요.', romaja: 'ye-ppeun chi-ma-reul sa-go si-peo-yo.', vi: 'Tôi muốn mua một chiếc chân váy đẹp.' },
            { kr: '좀 더 큰 사이즈 있어요?', romaja: 'jom deo keun sa-i-jeu it-seo-yo?', vi: 'Có cỡ nào rộng hơn một chút không ạ?' },
            { kr: '시장에서 맛있는 과일을 많이 샀어요.', romaja: 'si-jang-e-seo ma-sin-neun gwa-i-reul ma-ni sat-seo-yo.', vi: 'Tôi đã mua nhiều hoa quả ngon ở chợ.' }
          ]
        },
        {
          structure: 'Mệnh đề 1 + 지만 + Mệnh đề 2',
          meaning: 'Nhưng... (Liên kết hai mệnh đề mang ý đối lập)',
          conjugation: 'Bỏ 다 ở động từ/tính từ vế trước, gắn trực tiếp -지만 bất kể có Batchim hay không (비싸다 → 비싸지만, 작다 → 작지만). Với danh từ: CÓ Batchim + 이지만, KHÔNG Batchim + 지만.',
          note: 'Nếu vế trước ở thì quá khứ thì có thể chia -았/었지만 (어제는 추웠지만 오늘은 따뜻해요).',
          examples: [
            { kr: '이 코트는 예쁘지만 너무 비싸요.', romaja: 'i ko-teu-neun ye-ppeu-ji-man neo-mu bi-ssa-yo.', vi: 'Chiếc áo khoác này đẹp nhưng đắt quá.' },
            { kr: '방이 작지만 아주 깨끗해요.', romaja: 'bang-i jak-ji-man a-ju kkae-kkeu-tae-yo.', vi: 'Căn phòng tuy nhỏ nhưng rất sạch sẽ.' },
            { kr: '한국어는 어렵지만 재미있어요.', romaja: 'han-gu-geo-neun eo-ryeop-ji-man jae-mi-it-seo-yo.', vi: 'Tiếng Hàn khó nhưng thú vị.' }
          ]
        },
        {
          structure: 'Động từ + 아/어/해 보다',
          meaning: 'Thử làm gì đó / Từng trải nghiệm làm gì đó',
          conjugation: 'Chia động từ theo quy tắc 아/어/해 rồi cộng thêm 보다:\n• 입다 → 입어 보다 (mặc thử quần áo)\n• 신다 → 신어 보다 (đi thử giày dép)\n• 쓰다 → 써 보다 (đội thử mũ / đeo thử kính)\n• 먹다 → 먹어 보다 (ăn thử) / 가다 → 가 보다 (đi thử/từng đi).',
          note: 'Trong mua sắm rất hay kết hợp với đuôi đề nghị -(으)세요 ("입어 보세요: Xin mời mặc thử ạ") hoặc xin phép -아/어 봐도 돼요? ("Mặc thử có được không ạ?").',
          examples: [
            { kr: '이 셔츠를 한번 입어 보세요.', romaja: 'i syeo-cheu-reul han-beon i-beo bo-se-yo.', vi: 'Quý khách hãy mặc thử chiếc áo sơ mi này xem.' },
            { kr: '저 운동화를 신어 보고 싶어요.', romaja: 'jeo un-dong-hwa-reul si-neo bo-go si-peo-yo.', vi: 'Tôi muốn đi thử đôi giày thể thao kia.' },
            { kr: '한국에서 김밥을 만들어 봤어요.', romaja: 'han-gu-ge-seo gim-ba-beul man-deu-reo bwat-seo-yo.', vi: 'Ở Hàn Quốc tôi đã từng thử làm kimbap.' }
          ]
        }
      ],
      dialogue: {
        title: 'Chọn mua áo khoác mùa đông ở cửa hàng',
        context: 'Hoa đi mua áo khoác ấm tại cửa hàng thời trang ở Myeongdong và nhờ nhân viên tư vấn kích cỡ.',
        lines: [
          { speaker: '점원', side: 'left', kr: '어서 오세요! 어떤 옷을 찾으세요?', romaja: 'eo-seo o-se-yo! eo-tteon o-seul cha-jeu-se-yo?', vi: 'Xin mời vào! Quý khách đang tìm trang phục như thế nào ạ?' },
          { speaker: '화', side: 'right', kr: '겨울에 입을 따뜻한 코트를 사고 싶어요. 저 검은색 코트 입어 봐도 돼요?', romaja: 'gyeo-u-re i-beul tta-tteu-tan ko-teu-reul sa-go si-peo-yo. jeo geo-meun-saek ko-teu i-beo bwa-do dwae-yo?', vi: 'Tôi muốn mua áo khoác ấm để mặc mùa đông. Tôi mặc thử chiếc áo khoác màu đen kia được không ạ?' },
          { speaker: '점원', side: 'left', kr: '네, 물론이죠! 이쪽에 탈의실이 있어요. 한번 입어 보세요.', romaja: 'ne, mul-lo-ni-jyo! i-jjo-ge ta-rui-si-ri it-seo-yo. han-beon i-beo bo-se-yo.', vi: 'Vâng, tất nhiên rồi ạ! Phòng thử đồ ở phía này. Quý khách hãy mặc thử xem.' },
          { speaker: '화', side: 'right', kr: '디자인은 정말 예쁘지만 저한테 조금 작네요. 좀 더 큰 사이즈 있어요?', romaja: 'di-ja-i-neun jeong-mal ye-ppeu-ji-man jeo-han-te jo-geum jang-ne-yo. jom deo keun sa-i-jeu it-seo-yo?', vi: 'Kiểu dáng đẹp thật nhưng hơi chật với tôi một chút. Có cỡ nào rộng hơn không ạ?' },
          { speaker: '점원', side: 'left', kr: '네, 여기 한 치수 큰 코트가 있어요. 이것도 입어 보세요.', romaja: 'ne, yeo-gi han chi-su keun ko-teu-ga it-seo-yo. i-geot-do i-beo bo-se-yo.', vi: 'Vâng, đây có chiếc lớn hơn một size ạ. Quý khách mặc thử cả chiếc này xem.' },
          { speaker: '화', side: 'right', kr: '와, 이거는 편하고 딱 맞아요! 얼마예요?', romaja: 'wa, i-geo-neun pyeon-ha-go ttak ma-ja-yo! eol-ma-ye-yo?', vi: 'Oa, chiếc này thoải mái và vừa in luôn! Giá bao nhiêu tiền vậy ạ?' },
          { speaker: '점원', side: 'left', kr: '지금 할인해서 팔만 원이에요.', romaja: 'ji-geum ha-rin-hae-seo pal-man wo-ni-e-yo.', vi: 'Hiện đang giảm giá nên còn 80.000 won ạ.' }
        ]
      },
      exercises: {
        mcq: [
          { question: 'Chọn cụm định ngữ ĐÚNG cho "chiếc quần dài" (길다 + 바지):', options: ['길은 바지', '길는 바지', '긴 바지', '길운 바지'], answer: 2, explanation: 'Tính từ 길다 có Batchim ㄹ nên bỏ ㄹ rồi cộng ㄴ → 긴 바지.' },
          { question: 'Chọn cụm định ngữ ĐÚNG cho "món ăn ngon" (맛있다 + 음식):', options: ['맛있은 음식', '맛있는 음식', '맛있운 음식', '맛있던 음식'], answer: 1, explanation: 'Các từ kết thúc bằng 있다/없다 (맛있다, 재미있다) luôn chia định ngữ hiện tại bằng -는 → 맛있는 음식.' },
          { question: 'Động từ nào đi kèm đúng với "운동화" (Giày thể thao) khi nói "đi giày"?', options: ['운동화를 입다', '운동화를 쓰다', '운동화를 신다', '운동화를 차다'], answer: 2, explanation: 'Quần áo dùng 입다, mũ/kính dùng 쓰다, còn giày/tất bắt buộc dùng 신다.' },
          { question: 'Tính từ "예쁘다" (Đẹp) chia sang đuôi -아요/어요 thành dạng nào?', options: ['예쁘어요', '예빠요', '예뻐요', '예쁜어요'], answer: 2, explanation: '예쁘다 thuộc bất quy tắc ㅡ: lược bỏ ㅡ, xét âm tiết trước là 예 (không phải ㅏ/ㅗ) nên cộng 어요 → 예뻐요.' },
          { question: 'Điền liên từ hợp lý nhất: "백화점은 물건이 좋___ 비싸요."', options: ['고', '지만', '아서', '으러'], answer: 1, explanation: '"Tốt" và "đắt" là hai vế mang sắc thái đối lập nên nối bằng -지만 (좋지만 비싸요).' },
          { question: 'Câu "이 모자를 한번 써 보세요" có nghĩa là gì?', options: ['Hãy mua chiếc mũ này đi.', 'Hãy đội thử chiếc mũ này xem.', 'Hãy viết tên lên chiếc mũ này.', 'Đừng đội chiếc mũ này.'], answer: 1, explanation: '모자를 쓰다 là đội mũ; 쓰다 + 어 보세요 → 써 보세요 (hãy đội thử xem).' },
          { question: 'Chọn định ngữ đúng của tính từ bất quy tắc ㅂ "가볍다" (Nhẹ) + "운동화":', options: ['가볍은 운동화', '가벼은 운동화', '가벼운 운동화', '가볍는 운동화'], answer: 2, explanation: 'Tính từ bất quy tắc ㅂ khi làm định ngữ: bỏ ㅂ + 운 → 가벼운 운동화.' },
          { question: 'Tính từ "크다" (To/Rộng) khi chia sang đuôi -아요/어요 thành:', options: ['크어요', '카요', '커요', '크아요'], answer: 2, explanation: '크다 chỉ có 1 âm tiết chứa ㅡ nên bỏ ㅡ cộng 어요 → 커요.' }
        ],
        order: [
          { promptVi: 'Chiếc áo khoác này đẹp nhưng quá đắt.', words: ['이 코트는', '예쁘지만', '너무 비싸요.'], answer: '이 코트는 예쁘지만 너무 비싸요.' },
          { promptVi: 'Tôi muốn mua một đôi giày thể thao thoải mái.', words: ['편한', '운동화를', '사고 싶어요.'], answer: '편한 운동화를 사고 싶어요.' },
          { promptVi: 'Bạn hãy mặc thử chiếc áo sơ mi này xem.', words: ['이 셔츠를', '한번', '입어 보세요.'], answer: '이 셔츠를 한번 입어 보세요.' },
          { promptVi: 'Có kích cỡ nào rộng hơn một chút không?', words: ['좀 더', '큰 사이즈', '있어요?'], answer: '좀 더 큰 사이즈 있어요?' }
        ],
        dictation: [
          { audioText: '이 옷을 입어 보세요', hintVi: 'Hãy mặc thử bộ đồ này xem', answer: '이 옷을 입어 보세요' },
          { audioText: '가방이 작지만 예뻐요', hintVi: 'Chiếc túi nhỏ nhưng đẹp', answer: '가방이 작지만 예뻐요' },
          { audioText: '따뜻한 코트를 사고 싶어요', hintVi: 'Tôi muốn mua chiếc áo khoác ấm', answer: '따뜻한 코트를 사고 싶어요' }
        ]
      }
    },

    // ==========================================
    // BÀI 11: GIAO THÔNG & HỎI ĐƯỜNG
    // ==========================================
    {
      id: 't1-l11',
      number: 11,
      title: 'Giao thông & Hỏi đường',
      krTitle: '교통과 길 찾기',
      description: 'Các phương tiện đi lại, hỏi khoảng cách và thời gian di chuyển với 에서~까지 걸리다, chỉ phương hướng bằng -(으)로.',
      vocabulary: [
        { id: 't1l11-v1', kr: '버스', romaja: 'beo-seu', vi: 'Xe buýt', exampleKr: '학교 앞에서 버스를 타요.', exampleVi: 'Tôi bắt xe buýt ở trước trường.' },
        { id: 't1l11-v2', kr: '지하철', romaja: 'ji-ha-cheol', vi: 'Tàu điện ngầm', exampleKr: '서울은 지하철이 아주 편리해요.', exampleVi: 'Ở Seoul tàu điện ngầm rất tiện lợi.' },
        { id: 't1l11-v3', kr: '택시', romaja: 'taek-si', vi: 'Xe taxi', exampleKr: '늦어서 택시를 탔어요.', exampleVi: 'Vì muộn nên tôi đã đi taxi.' },
        { id: 't1l11-v4', kr: '기차', romaja: 'gi-cha', vi: 'Tàu hỏa', exampleKr: '기차로 부산까지 두 시간 반 걸려요.', exampleVi: 'Đi tàu hỏa đến Busan mất 2 tiếng rưỡi.' },
        { id: 't1l11-v5', kr: '비행기', romaja: 'bi-haeng-gi', vi: 'Máy bay', exampleKr: '비행기로 제주도에 갔어요.', exampleVi: 'Tôi đã đi đảo Jeju bằng máy bay.' },
        { id: 't1l11-v6', kr: '자전거', romaja: 'ja-jeon-geo', vi: 'Xe đạp', exampleKr: '주말에 공원에서 자전거를 타요.', exampleVi: 'Cuối tuần tôi đạp xe ở công viên.' },
        { id: 't1l11-v7', kr: '역', romaja: 'yeok', vi: 'Nhà ga (tàu điện/tàu hỏa)', exampleKr: '서울역에서 기차를 타세요.', exampleVi: 'Hãy lên tàu hỏa ở ga Seoul.' },
        { id: 't1l11-v8', kr: '정류장', romaja: 'jeong-nyu-jang', vi: 'Trạm dừng xe buýt', exampleKr: '집 근처에 버스 정류장이 있어요.', exampleVi: 'Gần nhà tôi có trạm dừng xe buýt.' },
        { id: 't1l11-v9', kr: '공항', romaja: 'gong-hang', vi: 'Sân bay', exampleKr: '인천공항까지 공항버스로 가요.', exampleVi: 'Tôi đi đến sân bay Incheon bằng xe buýt sân bay.' },
        { id: 't1l11-v10', kr: '타다', romaja: 'ta-da', vi: 'Lên xe / Đi (phương tiện)', exampleKr: '몇 번 버스를 타요?', exampleVi: 'Bạn đi xe buýt số mấy?' },
        { id: 't1l11-v11', kr: '내리다', romaja: 'nae-ri-da', vi: 'Xuống xe', exampleKr: '다음 역에서 내리세요.', exampleVi: 'Hãy xuống ở ga tiếp theo.' },
        { id: 't1l11-v12', kr: '갈아타다', romaja: 'ga-ra-ta-da', vi: 'Đổi chuyến / Chuyển tuyến', exampleKr: '시청역에서 이 호선으로 갈아타세요.', exampleVi: 'Hãy chuyển sang tuyến số 2 ở ga Tòa thị chính.' },
        { id: 't1l11-v13', kr: '걷다', romaja: 'geot-da', vi: 'Đi bộ', exampleKr: '집에서 학교까지 걸어서 가요.', exampleVi: 'Tôi đi bộ từ nhà đến trường.' },
        { id: 't1l11-v14', kr: '건너다', romaja: 'geon-neo-da', vi: 'Băng qua (đường)', exampleKr: '횡단보도를 건너세요.', exampleVi: 'Hãy băng qua vạch sang đường.' },
        { id: 't1l11-v15', kr: '오른쪽', romaja: 'o-reun-jjok', vi: 'Bên phải', exampleKr: '사거리에서 오른쪽으로 가세요.', exampleVi: 'Ở ngã tư hãy rẽ sang bên phải.' },
        { id: 't1l11-v16', kr: '왼쪽', romaja: 'oen-jjok', vi: 'Bên trái', exampleKr: '왼쪽으로 돌면 은행이 있어요.', exampleVi: 'Rẽ trái là thấy ngân hàng.' },
        { id: 't1l11-v17', kr: '똑바로', romaja: 'ttok-ba-ro', vi: 'Đi thẳng', exampleKr: '여기서 백 미터쯤 똑바로 가세요.', exampleVi: 'Từ đây hãy đi thẳng khoảng 100 mét.' },
        { id: 't1l11-v18', kr: '가깝다', romaja: 'ga-kkap-da', vi: 'Gần', exampleKr: '역에서 우리 집이 가까워요.', exampleVi: 'Từ nhà ga về nhà tôi rất gần.' },
        { id: 't1l11-v19', kr: '멀다', romaja: 'meol-da', vi: 'Xa', exampleKr: '회사에서 공항까지 아주 멀어요.', exampleVi: 'Từ công ty đến sân bay rất xa.' },
        { id: 't1l11-v20', kr: '걸리다', romaja: 'geol-li-da', vi: 'Mất / Tốn (thời gian)', exampleKr: '삼십 분쯤 걸려요.', exampleVi: 'Mất khoảng 30 phút.' }
      ],
      grammar: [
        {
          structure: 'Danh từ(Phương tiện / Phương hướng) + (으)로',
          meaning: 'Bằng (phương tiện gì) / Về phía (hướng nào)',
          conjugation: '• Danh từ KHÔNG có Batchim hoặc có Batchim ㄹ → + 로 (버스로, 지하철로, 비행기로)\n• Danh từ CÓ Batchim (trừ ㄹ) → + 으로 (트럭으로, 오른쪽으로, 왼쪽으로)',
          note: 'ĐẶC BIỆT: chữ 지하철 kết thúc bằng Batchim ㄹ nên đi thẳng với 로 → 지하철로 (KHÔNG nói 지하철으로). Riêng "đi bộ" thường nói là 걸어서 가다.',
          examples: [
            { kr: '저는 매일 지하철로 회사에 가요.', romaja: 'jeo-neun mae-il ji-ha-cheol-lo hoe-sa-e ga-yo.', vi: 'Mỗi ngày tôi đi làm bằng tàu điện ngầm.' },
            { kr: '사거리에서 오른쪽으로 가세요.', romaja: 'sa-geo-ri-e-seo o-reun-jjo-geu-ro ga-se-yo.', vi: 'Ở ngã tư hãy đi về phía bên phải.' },
            { kr: '시청역에서 일 호선으로 갈아타세요.', romaja: 'si-cheong-yeo-ge-seo il ho-seo-neu-ro ga-ra-ta-se-yo.', vi: 'Ở ga Tòa thị chính hãy đổi sang tuyến số 1.' }
          ]
        },
        {
          structure: 'N1 + 에서 N2 + 까지 (얼마나 걸려요?)',
          meaning: 'Từ địa điểm N1 đến địa điểm N2 (mất bao lâu?)',
          conjugation: 'Gắn 에서 vào điểm xuất phát và 까지 vào điểm đích. Để nói khoảng thời gian tiêu tốn, dùng: [Số Thuần Hàn + 시간] [Số Hán Hàn + 분] 걸려요.',
          note: 'Phân biệt rõ: 세 시 (3 giờ đúng - thời điểm) khác với 세 시간 (3 tiếng đồng hồ - khoảng thời gian).',
          examples: [
            { kr: '집에서 학교까지 얼마나 걸려요?', romaja: 'ji-be-seo hak-gyo-kka-ji eol-ma-na geol-lyeo-yo?', vi: 'Từ nhà đến trường mất bao lâu?' },
            { kr: '버스로 이십 분쯤 걸려요.', romaja: 'beo-seu-ro i-sip bun-jjeum geol-lyeo-yo.', vi: 'Đi bằng xe buýt mất khoảng 20 phút.' },
            { kr: '서울에서 하노이까지 비행기로 다섯 시간 걸려요.', romaja: 'seo-u-re-seo ha-no-i-kka-ji bi-haeng-gi-ro da-seot si-gan geol-lyeo-yo.', vi: 'Từ Seoul đến Hà Nội đi máy bay mất 5 tiếng đồng hồ.' }
          ]
        },
        {
          structure: 'Động từ + 아/어서 (Trình tự hành động nối tiếp)',
          meaning: 'Làm V1 rồi làm V2 (hai hành động có liên kết chặt chẽ)',
          conjugation: 'Chia động từ V1 sang dạng 아/어/해 rồi gắn 서:\n• 타다 → 타서 (lên xe rồi...)\n• 걷다 (bất quy tắc ㄷ) → 걸어서 (đi bộ để đi...)\n• 건너다 → 건너서 (băng qua đường rồi...).',
          note: 'Khác với -고 (nối hai việc độc lập), -아/어서 đòi hỏi hai hành động có cùng chủ ngữ và hành động sau diễn ra trên cơ sở kết quả của hành động trước.',
          examples: [
            { kr: '학교가 가까워서 걸어서 가요.', romaja: 'hak-gyo-ga ga-kka-wo-seo geo-reo-seo ga-yo.', vi: 'Vì trường gần nên tôi đi bộ đến trường.' },
            { kr: '길을 건너서 왼쪽으로 가세요.', romaja: 'gi-reul geon-neo-seo oen-jjo-geu-ro ga-se-yo.', vi: 'Hãy băng qua đường rồi rẽ sang bên trái.' },
            { kr: '지하철을 타서 서울역에서 내리세요.', romaja: 'ji-ha-cheo-reul ta-seo seo-ul-yeo-ge-seo nae-ri-se-yo.', vi: 'Hãy đi tàu điện ngầm rồi xuống ở ga Seoul.' }
          ]
        }
      ],
      dialogue: {
        title: 'Hỏi đường đi đến sân bay Incheon',
        context: 'Nam chuẩn bị ra sân bay đón người thân nên hỏi Jihun cách đi từ ký túc xá.',
        lines: [
          { speaker: '남', side: 'left', kr: '지훈 씨, 학교에서 인천공항까지 어떻게 가요? 많이 멀어요?', romaja: 'ji-hun ssi, hak-gyo-e-seo in-cheon-gong-hang-kka-ji eo-tteo-ke ga-yo? ma-ni meo-reo-yo?', vi: 'Jihun ơi, từ trường mình đến sân bay Incheon đi thế nào? Có xa lắm không?' },
          { speaker: '지훈', side: 'right', kr: '조금 멀어요. 지하철로 가도 되고 공항버스로 가도 돼요.', romaja: 'jo-geum meo-reo-yo. ji-ha-cheol-lo ga-do doe-go gong-hang-beo-seu-ro ga-do dwae-yo.', vi: 'Khá xa đấy. Bạn đi bằng tàu điện ngầm cũng được mà đi xe buýt sân bay cũng được.' },
          { speaker: '남', side: 'left', kr: '지하철로 가면 갈아타야 돼요?', romaja: 'ji-ha-cheol-lo ga-myeon ga-ra-ta-ya dwae-yo?', vi: 'Nếu đi bằng tàu điện ngầm thì có phải chuyển tuyến không?' },
          { speaker: '지훈', side: 'right', kr: '네, 홍대입구역에서 공항철도로 한 번 갈아타야 돼요. 버스는 안 갈아타고 바로 가요.', romaja: 'ne, hong-dae-ip-gu-yeo-ge-seo gong-hang-cheol-do-ro han beon ga-ra-ta-ya dwae-yo. beo-seu-neun an ga-ra-ta-go ba-ro ga-yo.', vi: 'Có, bạn phải chuyển sang tuyến đường sắt sân bay một lần ở ga Đại học Hongik. Còn xe buýt thì đi thẳng không phải đổi chuyến.' },
          { speaker: '남', side: 'left', kr: '그럼 공항버스가 편하네요! 버스로 얼마나 걸려요?', romaja: 'geu-reom gong-hang-beo-seu-ga pyeon-ha-ne-yo! beo-seu-ro eol-ma-na geol-lyeo-yo?', vi: 'Vậy đi xe buýt sân bay tiện quá nhỉ! Đi xe buýt mất khoảng bao lâu?' },
          { speaker: '지훈', side: 'right', kr: '보통 한 시간 십 분쯤 걸려요. 버스 정류장은 학교 정문에서 길을 건너서 오른쪽으로 조금만 걸어가면 있어요.', romaja: 'bo-tong han si-gan sip bun-jjeum geol-lyeo-yo. beo-seu jeong-nyu-jang-eun hak-gyo jeong-mu-ne-seo gi-reul geon-neo-seo o-reun-jjo-geu-ro jo-geum-man geo-reo-ga-myeon it-seo-yo.', vi: 'Thường mất khoảng 1 tiếng 10 phút. Trạm xe buýt nằm ở ngay chỗ từ cổng chính trường băng qua đường rồi đi bộ sang phải một chút thôi.' },
          { speaker: '남', side: 'left', kr: '자세히 알려 줘서 정말 고마워요!', romaja: 'ja-se-hi al-lyeo jwo-seo jeong-mal go-ma-wo-yo!', vi: 'Cảm ơn bạn nhiều vì đã chỉ dẫn chi tiết nhé!' }
        ]
      },
      exercises: {
        mcq: [
          { question: 'Chọn trợ từ ĐÚNG: "지하철___ 가서 오른쪽___ 도세요."', options: ['으로 / 으로', '로 / 로', '로 / 으로', '으로 / 로'], answer: 2, explanation: '지하철 có Batchim ㄹ nên cộng với 로 (지하철로); 오른쪽 có Batchim ㄱ nên cộng với 으로 (오른쪽으로).' },
          { question: 'Để diễn tả "mất 2 tiếng đồng hồ", cách nói nào đúng?', options: ['두 시 걸려요.', '두 시간 걸려요.', '이 시간 걸려요.', '둘 시간 걸려요.'], answer: 1, explanation: 'Khoảng thời gian "tiếng đồng hồ" dùng số Thuần Hàn + 시간 → 두 시간 걸려요.' },
          { question: 'Động từ "걷다" (Đi bộ) khi chia với "-어서 가요" thành dạng nào?', options: ['걷어서 가요', '걸어서 가요', '거러서 가요', '걷아서 가요'], answer: 1, explanation: '걷다 thuộc bất quy tắc ㄷ: khi gặp nguyên âm ㄷ biến thành ㄹ → 걸어서 가요.' },
          { question: 'Điền cặp trợ từ chỉ lộ trình địa điểm: "집___ 회사___ 삼십 분 걸려요."', options: ['부터 / 까지', '에서 / 까지', '에 / 에서', '으로 / 에'], answer: 1, explanation: 'Khi nói từ địa điểm A đến địa điểm B, dùng cặp trợ từ 에서 ~ 까지.' },
          { question: 'Động từ "갈아타다" trong giao thông có nghĩa là gì?', options: ['Lên xe', 'Xuống xe', 'Đổi chuyến / Chuyển tuyến', 'Đi thẳng'], answer: 2, explanation: '타다 là lên xe, 내리다 là xuống xe, còn 갈아타다 là đổi sang xe/tuyến tàu khác.' },
          { question: 'Tính từ "가깝다" (Gần) chia sang đuôi -아요/어요 thành:', options: ['가깝아요', '가까워요', '가까와요', '가깝어요'], answer: 1, explanation: '가깝다 có nhiều hơn 1 âm tiết và thuộc bất quy tắc ㅂ nên luôn biến thành 워요 → 가까워요.' },
          { question: 'Khi chỉ đường "Hãy đi thẳng 100 mét", từ nào dưới đây mang nghĩa "đi thẳng"?', options: ['오른쪽으로', '왼쪽으로', '똑바로', '뒤로'], answer: 2, explanation: '"똑바로" (hoặc 쭉) có nghĩa là đi thẳng.' },
          { question: 'Bạn muốn xuống xe buýt ở trạm tiếp theo, câu nào dùng đúng?', options: ['다음 정류장에서 타세요.', '다음 정류장에서 내리세요.', '다음 정류장으로 건너세요.', '다음 정류장이 멀어요.'], answer: 1, explanation: '"다음 정류장에서 내리세요" nghĩa là hãy xuống xe ở trạm tiếp theo.' }
        ],
        order: [
          { promptVi: 'Từ nhà đến trường mất bao lâu?', words: ['집에서', '학교까지', '얼마나 걸려요?'], answer: '집에서 학교까지 얼마나 걸려요?' },
          { promptVi: 'Mỗi ngày tôi đi làm bằng tàu điện ngầm.', words: ['저는 매일', '지하철로', '회사에 가요.'], answer: '저는 매일 지하철로 회사에 가요.' },
          { promptVi: 'Hãy băng qua đường rồi đi về bên phải.', words: ['길을 건너서', '오른쪽으로', '가세요.'], answer: '길을 건너서 오른쪽으로 가세요.' },
          { promptVi: 'Đi máy bay mất khoảng năm tiếng đồng hồ.', words: ['비행기로', '다섯 시간쯤', '걸려요.'], answer: '비행기로 다섯 시간쯤 걸려요.' }
        ],
        dictation: [
          { audioText: '지하철로 삼십 분 걸려요', hintVi: 'Đi bằng tàu điện ngầm mất 30 phút', answer: '지하철로 삼십 분 걸려요' },
          { audioText: '다음 역에서 내리세요', hintVi: 'Hãy xuống ở ga tiếp theo', answer: '다음 역에서 내리세요' },
          { audioText: '사거리에서 왼쪽으로 가세요', hintVi: 'Ở ngã tư hãy đi về bên trái', answer: '사거리에서 왼쪽으로 가세요' }
        ]
      }
    },

    // ==========================================
    // BÀI 12: ĐIỆN THOẠI, LIÊN LẠC & HẸN GẶP
    // ==========================================
    {
      id: 't1-l12',
      number: 12,
      title: 'Điện thoại, Liên lạc & Hẹn gặp',
      krTitle: '전화와 약속',
      description: 'Giao tiếp qua điện thoại, nêu lý do bằng -아/어서, hứa hẹn tức thời với -(으)ㄹ게요 và khuyên ngăn bằng -지 마세요.',
      vocabulary: [
        { id: 't1l12-v1', kr: '전화', romaja: 'jeon-hwa', vi: 'Điện thoại', exampleKr: '친구한테서 전화가 왔어요.', exampleVi: 'Có điện thoại gọi đến từ người bạn.' },
        { id: 't1l12-v2', kr: '휴대폰', romaja: 'hyu-dae-pon', vi: 'Điện thoại di động', exampleKr: '가방에 휴대폰을 두고 왔어요.', exampleVi: 'Tôi để quên điện thoại di động trong túi.' },
        { id: 't1l12-v3', kr: '전화번호', romaja: 'jeon-hwa-beon-ho', vi: 'Số điện thoại', exampleKr: '전화번호가 몇 번이에요?', exampleVi: 'Số điện thoại của bạn là số mấy?' },
        { id: 't1l12-v4', kr: '문자', romaja: 'mun-ja', vi: 'Tin nhắn', exampleKr: '회의 중이라서 문자를 보냈어요.', exampleVi: 'Vì đang họp nên tôi đã gửi tin nhắn.' },
        { id: 't1l12-v5', kr: '전화를 걸다', romaja: 'jeon-hwa-reul geol-da', vi: 'Gọi điện thoại', exampleKr: '회사에 전화를 걸었어요.', exampleVi: 'Tôi đã gọi điện thoại tới công ty.' },
        { id: 't1l12-v6', kr: '전화를 받다', romaja: 'jeon-hwa-reul bat-da', vi: 'Nghe máy / Nhận điện thoại', exampleKr: '바빠서 전화를 못 받았어요.', exampleVi: 'Vì bận nên tôi không nghe máy được.' },
        { id: 't1l12-v7', kr: '통화하다', romaja: 'tong-hwa-ha-da', vi: 'Nói chuyện điện thoại', exampleKr: '지금 어머니하고 통화하고 있어요.', exampleVi: 'Bây giờ tôi đang nói chuyện điện thoại với mẹ.' },
        { id: 't1l12-v8', kr: '보내다', romaja: 'bo-nae-da', vi: 'Gửi (tin nhắn, thư, email)', exampleKr: '주소를 문자로 보내 주세요.', exampleVi: 'Hãy gửi địa chỉ qua tin nhắn giúp tôi.' },
        { id: 't1l12-v9', kr: '약속', romaja: 'yak-sok', vi: 'Cuộc hẹn / Lời hứa', exampleKr: '오늘 저녁에 친구와 약속이 있어요.', exampleVi: 'Tối nay tôi có cuộc hẹn với bạn.' },
        { id: 't1l12-v10', kr: '기다리다', romaja: 'gi-da-ri-da', vi: 'Chờ đợi', exampleKr: '카페에서 십 분만 기다려 주세요.', exampleVi: 'Vui lòng đợi tôi 10 phút ở quán cà phê nhé.' },
        { id: 't1l12-v11', kr: '늦다', romaja: 'neut-da', vi: 'Muộn / Trễ', exampleKr: '길이 막혀서 약속 시간에 늦었어요.', exampleVi: 'Vì tắc đường nên tôi đã trễ giờ hẹn.' },
        { id: 't1l12-v12', kr: '바쁘다', romaja: 'ba-ppeu-da', vi: 'Bận rộn', exampleKr: '요즘 일이 많아서 아주 바빠요.', exampleVi: 'Dạo này nhiều việc nên tôi rất bận.' },
        { id: 't1l12-v13', kr: '괜찮다', romaja: 'gwaen-chan-ta', vi: 'Không sao / Ổn', exampleKr: '시간이 많으니까 괜찮아요.', exampleVi: 'Vì còn nhiều thời gian nên không sao đâu.' },
        { id: 't1l12-v14', kr: '여보세요', romaja: 'yeo-bo-se-yo', vi: 'Alo (khi nghe điện thoại)', exampleKr: '여보세요, 거기 한국 식당이지요?', exampleVi: 'Alo, đó có phải nhà hàng Hàn Quốc không ạ?' },
        { id: 't1l12-v15', kr: '잠깐만', romaja: 'jam-kkan-man', vi: 'Một lát thôi / Chờ một chút', exampleKr: '잠깐만 기다리세요.', exampleVi: 'Xin vui lòng đợi một lát.' },
        { id: 't1l12-v16', kr: '다시', romaja: 'da-si', vi: 'Lại (lần nữa)', exampleKr: '이따가 다시 전화할게요.', exampleVi: 'Lát nữa tôi sẽ gọi điện lại nhé.' },
        { id: 't1l12-v17', kr: '나중에', romaja: 'na-jung-e', vi: 'Sau này / Để sau', exampleKr: '나중에 같이 밥 먹어요.', exampleVi: 'Để sau chúng mình cùng ăn cơm nhé.' },
        { id: 't1l12-v18', kr: '연락하다', romaja: 'yeol-lak-ha-da', vi: 'Liên lạc', exampleKr: '도착하면 바로 연락할게요.', exampleVi: 'Khi nào tới nơi tôi sẽ liên lạc ngay.' },
        { id: 't1l12-v19', kr: '시간이 있다', romaja: 'si-ga-ni it-da', vi: 'Có thời gian / Rảnh', exampleKr: '내일 오후에 시간 있어요?', exampleVi: 'Chiều mai bạn có rảnh không?' },
        { id: 't1l12-v20', kr: '급하다', romaja: 'geu-pa-da', vi: 'Gấp gáp / Khẩn cấp', exampleKr: '급한 일이 생겼어요.', exampleVi: 'Có việc gấp phát sinh rồi.' }
      ],
      grammar: [
        {
          structure: 'Động từ / Tính từ + 아/어서 (Nguyên nhân - Lý do)',
          meaning: 'Vì... nên... (Nêu lý do tự nhiên, khách quan)',
          conjugation: '• Nguyên âm ㅏ, ㅗ → + 아서 (바쁘다 → 바빠서, 좋다 → 좋아서)\n• Nguyên âm khác → + 어서 (늦다 → 늦어서, 먹다 → 먹어서)\n• Nhóm 하다 → 해서 (피곤하다 → 피곤해서)\n• Danh từ: CÓ Batchim + 이라서 (학생이라서), KHÔNG Batchim + 라서 (휴일이라서/비라서).',
          note: '2 QUY TẮC VÀNG TRONG ĐỀ THI TOPIK:\n1. Tuyệt đối KHÔNG chia quá khứ (-았/었-) trước -아/어서 (Nói 늦어서 미안해요, KHÔNG nói 늦었어서).\n2. Vế sau của -아/어서 KHÔNG được là câu mệnh lệnh hay rủ rê (-(으)세요, -(으)ㄹ까요?).',
          examples: [
            { kr: '바빠서 전화를 못 받았어요.', romaja: 'ba-ppa-seo jeon-hwa-reul mot ba-dat-seo-yo.', vi: 'Vì bận nên tôi đã không nhận điện thoại được.' },
            { kr: '길이 막혀서 십 분쯤 늦었어요.', romaja: 'gi-ri ma-kyeo-seo sip bun-jjeum neu-jeot-seo-yo.', vi: 'Vì tắc đường nên tôi đã bị trễ khoảng 10 phút.' },
            { kr: '만나서 반갑습니다.', romaja: 'man-na-seo ban-gap-seum-ni-da.', vi: 'Rất vui vì được gặp bạn.' }
          ]
        },
        {
          structure: 'Động từ + (으)ㄹ게요',
          meaning: 'Tôi sẽ... nhé! (Thể hiện lời hứa hoặc quyết định tức thời của người nói)',
          conjugation: '• Gốc động từ KHÔNG có Batchim hoặc có Batchim ㄹ (bỏ ㄹ) → + ㄹ게요 (가다 → 갈게요, 전화하다 → 전화할게요, 만들다 → 만들게요)\n• Gốc động từ CÓ Batchim (trừ ㄹ) → + 을게요 (먹다 → 먹을게요, 받다 → 받을게요)',
          note: 'Chỉ dùng cho chủ ngữ ngôi thứ nhất ("Tôi/Chúng tôi") trong câu trần thuật khi hứa hoặc phản hồi trực tiếp với người nghe, không dùng trong câu hỏi.',
          examples: [
            { kr: '수업이 끝나면 바로 연락할게요.', romaja: 'su-eo-bi kkeun-na-myeon ba-ro yeol-la-kal-ge-yo.', vi: 'Hết giờ học tôi sẽ liên lạc ngay nhé.' },
            { kr: '제가 지금 문자로 주소를 보낼게요.', romaja: 'je-ga ji-geum mun-ja-ro ju-so-reul bo-nael-ge-yo.', vi: 'Để tôi gửi địa chỉ qua tin nhắn ngay bây giờ nhé.' },
            { kr: '다음부터는 늦지 않을게요.', romaja: 'da-eum-bu-teo-neun neut-ji a-neul-ge-yo.', vi: 'Từ lần sau tôi sẽ không đi trễ nữa đâu.' }
          ]
        },
        {
          structure: 'Động từ + 지 마세요',
          meaning: 'Xin đừng... / Đừng làm... (Câu mệnh lệnh phủ định lịch sự)',
          conjugation: 'Bỏ 다 ở mọi động từ, gắn trực tiếp -지 마세요 mà KHÔNG phân biệt Batchim hay bất quy tắc (걱정하다 → 걱정하지 마세요, 늦다 → 늦지 마세요, 울다 → 울지 마세요).',
          note: 'Chỉ đi với ĐỘNG TỪ hành động, không gắn sau tính từ.',
          examples: [
            { kr: '걱정하지 마세요. 천천히 오세요.', romaja: 'geok-jeong-ha-ji ma-se-yo. cheon-cheon-hi o-se-yo.', vi: 'Đừng lo lắng nhé. Bạn cứ đến từ từ thôi.' },
            { kr: '수업 시간에 휴대폰을 보지 마세요.', romaja: 'su-eop si-ga-ne hyu-dae-po-neul bo-ji ma-se-yo.', vi: 'Xin đừng xem điện thoại trong giờ học.' },
            { kr: '내일 시험이 있으니까 늦게 자지 마세요.', romaja: 'nae-il si-heo-mi it-seu-ni-kka neut-ge ja-ji ma-se-yo.', vi: 'Vì ngày mai có bài thi nên đừng thức khuya nhé.' }
          ]
        }
      ],
      dialogue: {
        title: 'Gọi điện báo trễ giờ hẹn vì kẹt xe',
        context: 'Hoa có hẹn gặp Minsu lúc 3 giờ ở ga 강남 (Gangnam) nhưng xe buýt bị kẹt đường nên gọi điện báo trước.',
        lines: [
          { speaker: '민수', side: 'left', kr: '여보세요, 화 씨! 지금 어디에 있어요? 저는 강남역에 도착했어요.', romaja: 'yeo-bo-se-yo, hwa ssi! ji-geum eo-di-e it-seo-yo? jeo-neun gang-nam-yeo-ge do-cha-kaet-seo-yo.', vi: 'Alo, Hoa ơi! Bây giờ bạn đang ở đâu thế? Mình tới ga Gangnam rồi.' },
          { speaker: '화', side: 'right', kr: '민수 씨, 정말 미안해요! 지금 버스를 탔는데 길이 너무 막혀서 조금 늦어요.', romaja: 'min-su ssi, jeong-mal mi-an-hae-yo! ji-geum beo-seu-reul tan-neun-de gi-ri neo-mu ma-kyeo-seo jo-geum neu-jeo-yo.', vi: 'Minsu ơi, thật sự xin lỗi nhé! Bây giờ mình đang trên xe buýt nhưng tắc đường quá nên bị trễ một chút.' },
          { speaker: '민수', side: 'left', kr: '괜찮아요. 얼마나 더 걸려요?', romaja: 'gwaen-cha-na-yo. eol-ma-na deo geol-lyeo-yo?', vi: 'Không sao đâu. Khoảng bao lâu nữa thì tới?' },
          { speaker: '화', side: 'right', kr: '십오 분쯤 더 걸려요. 아까 수업 중이라서 미리 전화를 못 걸었어요.', romaja: 'si-bo bun-jjeum deo geol-lyeo-yo. a-kka su-eop jung-i-ra-seo mi-ri jeon-hwa-reul mot geo-reot-seo-yo.', vi: 'Mất thêm khoảng 15 phút nữa. Lúc nãy đang trong giờ học nên mình không gọi điện trước được.' },
          { speaker: '민수', side: 'left', kr: '걱정하지 마세요! 밖이 더우니까 뛰지 마세요.', romaja: 'geok-jeong-ha-ji ma-se-yo! bak-ki deo-u-ni-kka ttwi-ji ma-se-yo.', vi: 'Đừng lo lắng nhé! Ngoài trời đang nóng nên bạn đừng chạy vội.' },
          { speaker: '화', side: 'right', kr: '고마워요. 역 근처 서점에서 기다려 주세요. 도착하면 바로 전화할게요.', romaja: 'go-ma-wo-yo. yeok geun-cheo seo-jeo-me-seo gi-da-ryeo ju-se-yo. do-cha-ka-myeon ba-ro jeon-hwa-hal-ge-yo.', vi: 'Cảm ơn bạn. Bạn đợi mình ở hiệu sách gần ga nhé. Khi nào tới nơi mình sẽ gọi ngay.' },
          { speaker: '민수', side: 'left', kr: '네, 제가 서점 위치를 문자로 보낼게요.', romaja: 'ne, je-ga seo-jeom wi-chi-reul mun-ja-ro bo-nael-ge-yo.', vi: 'Ừ, để mình gửi vị trí hiệu sách qua tin nhắn cho bạn nhé.' },
          { speaker: '화', side: 'right', kr: '네, 알겠어요! 이따가 봐요.', romaja: 'ne, al-get-seo-yo! i-tta-ga bwa-yo.', vi: 'Vâng, mình biết rồi! Lát nữa gặp nhé.' }
        ]
      },
      exercises: {
        mcq: [
          { question: 'Trong số điện thoại Hàn Quốc (ví dụ: 010-2345-6789), dấu gạch ngang "-" được đọc là gì và dùng hệ số nào?', options: ['에 / Số Hán Hàn (공일공 에...)', '의 / Số Hán Hàn (공일공 의...)', '번 / Số Thuần Hàn', '다시 / Số Thuần Hàn'], answer: 0, explanation: 'Số điện thoại dùng số Hán Hàn (0 đọc là 공), dấu gạch ngang "-" đọc là "에" (공일공 에 이삼사오 에...).' },
          { question: 'Câu nào dưới đây dùng cấu trúc "-아/어서" (chỉ nguyên nhân) ĐÚNG ngữ pháp?', options: ['바빴어서 못 갔어요.', '비가 와서 우산을 쓰세요.', '피곤해서 일찍 잤어요.', '날씨가 좋아서 산책할까요?'], answer: 2, explanation: 'Trước -아/어서 không được chia quá khứ (loại A), và vế sau không được dùng câu mệnh lệnh hay rủ rê (loại B, D).' },
          { question: 'Tính từ "바쁘다" (Bận) khi kết hợp với "-아/어서" biến đổi thành:', options: ['바쁘어서', '바빠서', '바뻐서', '바쁘아서'], answer: 1, explanation: '바쁘다 bất quy tắc ㅡ: bỏ ㅡ, xét âm trước là 바 (nguyên âm ㅏ) nên cộng 아서 → 바빠서.' },
          { question: 'Chọn đuôi câu hứa hẹn tự nhiên của người nói: "제가 이따가 다시 ___."', options: ['전화할게요', '전화할까요', '전화하세요', '전화했어요'], answer: 0, explanation: '-(으)ㄹ게요 dùng cho ngôi thứ nhất để hứa hẹn: "Lát nữa tôi sẽ gọi lại nhé".' },
          { question: 'Để khuyên ai đó "Đừng lo lắng", bạn nói câu nào?', options: ['걱정하지 않아요.', '걱정하지 마세요.', '걱정안 하세요.', '걱정할게요.'], answer: 1, explanation: 'Động từ + 지 마세요 là mẫu câu khuyên ngăn / mệnh lệnh phủ định lịch sự.' },
          { question: 'Khi bắt máy nghe điện thoại, từ đầu tiên người Hàn thường nói là:', options: ['저기요', '여기요', '여보세요', '실례합니다'], answer: 2, explanation: '"여보세요" tương đương với "Alo" khi nghe điện thoại.' },
          { question: 'Lưu ý phát âm: Từ "연락할게요" (Tôi sẽ liên lạc) đọc chuẩn theo quy tắc biến âm là:', options: ['[연라칼게요]', '[열라칼게요]', '[연락할게요]', '[열락할게요]'], answer: 1, explanation: 'ㄴ+ㄹ nhũ hóa thành [열라], và ㄱ+ㅎ bật hơi hóa thành [칼] → [열라칼게요].' },
          { question: 'Cụm từ nào mang nghĩa "Gửi tin nhắn"?', options: ['문자를 걸다', '문자를 보내다', '전화를 보내다', '약속을 받다'], answer: 1, explanation: '전화를 걸다 (gọi điện), còn 문자를 보내다 là gửi tin nhắn.' }
        ],
        order: [
          { promptVi: 'Vì bận nên tôi đã không nhận điện thoại được.', words: ['바빠서', '전화를', '못 받았어요.'], answer: '바빠서 전화를 못 받았어요.' },
          { promptVi: 'Lát nữa tôi sẽ gọi điện thoại lại nhé.', words: ['이따가', '다시', '전화할게요.'], answer: '이따가 다시 전화할게요.' },
          { promptVi: 'Xin đừng xem điện thoại trong giờ học.', words: ['수업 시간에', '휴대폰을', '보지 마세요.'], answer: '수업 시간에 휴대폰을 보지 마세요.' },
          { promptVi: 'Hãy gửi địa chỉ qua tin nhắn giúp tôi.', words: ['주소를', '문자로', '보내 주세요.'], answer: '주소를 문자로 보내 주세요.' }
        ],
        dictation: [
          { audioText: '바빠서 전화를 못 받았어요', hintVi: 'Vì bận nên tôi không nghe máy được', answer: '바빠서 전화를 못 받았어요' },
          { audioText: '도착하면 바로 연락할게요', hintVi: 'Khi tới nơi tôi sẽ liên lạc ngay', answer: '도착하면 바로 연락할게요' },
          { audioText: '걱정하지 마세요', hintVi: 'Xin đừng lo lắng', answer: '걱정하지 마세요' }
        ]
      }
    },

    // ==========================================
    // BÀI 13: SỨC KHỎE, CƠ THỂ & BỆNH VIỆN
    // ==========================================
    {
      id: 't1-l13',
      number: 13,
      title: 'Sức khỏe, Cơ thể & Bệnh viện',
      krTitle: '건강과 병원',
      description: 'Mô tả triệu chứng đau ốm khi đi khám bệnh, nói việc bắt buộc phải làm với -아/어야 되다 và điều cấm với -(으)면 안 되다.',
      vocabulary: [
        { id: 't1l13-v1', kr: '병원', romaja: 'byeong-won', vi: 'Bệnh viện / Phòng khám', exampleKr: '몸이 아파서 병원에 갔어요.', exampleVi: 'Vì đau người nên tôi đã đi bệnh viện.' },
        { id: 't1l13-v2', kr: '약국', romaja: 'yak-guk', vi: 'Hiệu thuốc', exampleKr: '약국에서 감기약을 샀어요.', exampleVi: 'Tôi đã mua thuốc cảm ở hiệu thuốc.' },
        { id: 't1l13-v3', kr: '약', romaja: 'yak', vi: 'Thuốc', exampleKr: '식사 후에 약을 먹어야 돼요.', exampleVi: 'Sau bữa ăn phải uống thuốc.' },
        { id: 't1l13-v4', kr: '머리', romaja: 'meo-ri', vi: 'Đầu / Tóc', exampleKr: '아침부터 머리가 많이 아파요.', exampleVi: 'Từ sáng tôi đã bị đau đầu nhiều.' },
        { id: 't1l13-v5', kr: '목', romaja: 'mok', vi: 'Cổ / Cổ họng', exampleKr: '목이 아파서 따뜻한 물을 마셔요.', exampleVi: 'Vì đau họng nên tôi uống nước ấm.' },
        { id: 't1l13-v6', kr: '배', romaja: 'bae', vi: 'Bụng', exampleKr: '매운 음식을 먹어서 배가 아파요.', exampleVi: 'Vì ăn đồ cay nên tôi bị đau bụng.' },
        { id: 't1l13-v7', kr: '눈', romaja: 'nun', vi: 'Mắt', exampleKr: '컴퓨터를 오래 봐서 눈이 피곤해요.', exampleVi: 'Vì nhìn máy tính lâu nên mắt bị mỏi.' },
        { id: 't1l13-v8', kr: '이', romaja: 'i', vi: 'Răng', exampleKr: '이가 아파서 치과에 가요.', exampleVi: 'Vì đau răng nên tôi đi nha khoa.' },
        { id: 't1l13-v9', kr: '다리', romaja: 'da-ri', vi: 'Chân', exampleKr: '많이 걸어서 다리가 아파요.', exampleVi: 'Vì đi bộ nhiều nên tôi bị đau chân.' },
        { id: 't1l13-v10', kr: '허리', romaja: 'heo-ri', vi: 'Eo / Thắt lưng', exampleKr: '무거운 것을 들어서 허리가 아파요.', exampleVi: 'Vì bê đồ nặng nên tôi đau lưng.' },
        { id: 't1l13-v11', kr: '아프다', romaja: 'a-peu-da', vi: 'Đau / Ốm', exampleKr: '어디가 아프세요?', exampleVi: 'Bạn bị đau ở đâu vậy?' },
        { id: 't1l13-v12', kr: '감기에 걸리다', romaja: 'gam-gi-e geol-li-da', vi: 'Bị cảm cúm', exampleKr: '날씨가 추워서 감기에 걸렸어요.', exampleVi: 'Vì trời lạnh nên tôi đã bị cảm cúm.' },
        { id: 't1l13-v13', kr: '열이 나다', romaja: 'yeo-ri na-da', vi: 'Bị sốt', exampleKr: '어젯밤부터 열이 많이 났어요.', exampleVi: 'Từ đêm qua tôi đã bị sốt cao.' },
        { id: 't1l13-v14', kr: '기침을 하다', romaja: 'gi-chi-meul ha-da', vi: 'Bị ho', exampleKr: '계속 기침을 해서 힘들어요.', exampleVi: 'Cứ ho liên tục nên rất mệt.' },
        { id: 't1l13-v15', kr: '콧물이 나다', romaja: 'kon-mu-ri na-da', vi: 'Sổ mũi / Chảy nước mũi', exampleKr: '콧물이 나서 휴지가 필요해요.', exampleVi: 'Vì bị sổ mũi nên tôi cần khăn giấy.' },
        { id: 't1l13-v16', kr: '피곤하다', romaja: 'pi-gon-ha-da', vi: 'Mệt mỏi', exampleKr: '어제 늦게 자서 너무 피곤해요.', exampleVi: 'Hôm qua ngủ muộn nên mệt quá.' },
        { id: 't1l13-v17', kr: '쉬다', romaja: 'swi-da', vi: 'Nghỉ ngơi', exampleKr: '집에서 푹 쉬어야 돼요.', exampleVi: 'Bạn phải nghỉ ngơi thật kỹ ở nhà.' },
        { id: 't1l13-v18', kr: '낫다', romaja: 'nat-da', vi: 'Đỡ bệnh / Khỏi bệnh', exampleKr: '약을 먹고 감기가 다 나았어요.', exampleVi: 'Uống thuốc xong bệnh cảm đã khỏi hẳn.' },
        { id: 't1l13-v19', kr: '건강하다', romaja: 'geon-gang-ha-da', vi: 'Khỏe mạnh', exampleKr: '운동을 자주 해서 건강해요.', exampleVi: 'Nhờ tập thể dục thường xuyên nên tôi khỏe mạnh.' },
        { id: 't1l13-v20', kr: '식사', romaja: 'sik-sa', vi: 'Bữa ăn / Dùng bữa', exampleKr: '식사 후에 삼십 분 뒤에 드세요.', exampleVi: 'Hãy uống thuốc sau bữa ăn 30 phút.' }
      ],
      grammar: [
        {
          structure: 'Động từ / Tính từ + 아/어/해야 되다 (하다)',
          meaning: 'Phải / Cần phải làm gì đó',
          conjugation: 'Chia gốc từ sang dạng 아/어/해 rồi gắn 야 돼요 (khẩu ngữ phổ biến) hoặc 야 해요:\n• 가다 → 가야 돼요 (phải đi)\n• 먹다 → 먹어야 돼요 (phải ăn / uống thuốc)\n• 쉬다 → 쉬어야 돼요 (phải nghỉ ngơi)\n• 공부하다 → 공부해야 해요 (phải học).',
          note: 'Trong tiếng Hàn, "uống thuốc" dùng động từ 먹다 (약을 먹다) hoặc kính ngữ 드시다 (약을 드시다), không dùng 마시다 cho thuốc viên/thuốc bột.',
          examples: [
            { kr: '열이 많이 나서 병원에 가야 돼요.', romaja: 'yeo-ri ma-ni na-seo byeong-wo-ne ga-ya dwae-yo.', vi: 'Vì sốt cao nên tôi phải đi bệnh viện.' },
            { kr: '이 약은 하루에 세 번 먹어야 돼요.', romaja: 'i ya-geun ha-ru-e se beon meo-geo-ya dwae-yo.', vi: 'Thuốc này phải uống một ngày ba lần.' },
            { kr: '내일 시험이 있어서 오늘 열심히 공부해야 해요.', romaja: 'nae-il si-heo-mi it-seo-seo o-neul yeol-sim-hi gong-bu-hae-ya hae-yo.', vi: 'Vì mai có bài thi nên hôm nay tôi phải học chăm chỉ.' }
          ]
        },
        {
          structure: 'Động từ + (으)면 안 되다',
          meaning: 'Không được phép làm gì đó (Cấm đoán / Lời dặn bác sĩ)',
          conjugation: '• Gốc động từ KHÔNG có Batchim hoặc có Batchim ㄹ → + 면 안 돼요 (자다 → 자면 안 돼요, 놀다 → 놀면 안 돼요)\n• Gốc động từ CÓ Batchim (trừ ㄹ) → + 으면 안 돼요 (먹다 → 먹으면 안 돼요)\n• Bất quy tắc ㄷ: 걷다 → 걸으면 안 돼요.',
          note: 'Để xin phép "Tôi làm... có được không?", dùng cấu trúc ngược lại: V + 아/어도 돼요? (들어가도 돼요? - Tôi vào có được không?).',
          examples: [
            { kr: '목이 아플 때는 찬물을 마시면 안 돼요.', romaja: 'mo-gi a-peul ttae-neun chan-mu-reul ma-si-myeon an dwae-yo.', vi: 'Khi đau họng thì không được uống nước lạnh.' },
            { kr: '박물관 안에서 사진을 찍으면 안 돼요.', romaja: 'bang-mul-gwan a-ne-seo sa-ji-neul jji-geu-myeon an dwae-yo.', vi: 'Không được chụp ảnh ở bên trong bảo tàng.' },
            { kr: '감기에 걸렸으니까 무리하면 안 돼요.', romaja: 'gam-gi-e geol-lyeot-seu-ni-kka mu-ri-ha-myeon an dwae-yo.', vi: 'Vì bị cảm rồi nên bạn không được làm việc quá sức.' }
          ]
        },
        {
          structure: 'Động từ + 기 전에 / Danh từ + 전에',
          meaning: 'Trước khi (làm hành động hoặc trước mốc thời gian/sự kiện)',
          conjugation: '• Với Động từ: Bỏ 다, gắn trực tiếp -기 전에 bất kể Batchim (자기 전에, 먹기 전에, 오기 전에).\n• Với Danh từ: Danh từ + 전에 (식사 전에: trước bữa ăn, 수업 전에: trước giờ học, 일주일 전에: một tuần trước).',
          note: 'Cấu trúc đối lập "Sau khi..." là: V + (으)ㄴ 후에 hoặc N + 후에 (식사 후에: sau bữa ăn).',
          examples: [
            { kr: '자기 전에 따뜻한 우유를 마셔요.', romaja: 'ja-gi jeo-ne tta-tteu-tan u-yu-reul ma-syeo-yo.', vi: 'Trước khi đi ngủ tôi uống sữa ấm.' },
            { kr: '밥을 먹기 전에 손을 씻어야 돼요.', romaja: 'ba-beul meok-gi jeo-ne so-neul ssi-seo-ya dwae-yo.', vi: 'Trước khi ăn cơm phải rửa tay.' },
            { kr: '이 약은 식사 전에 드세요.', romaja: 'i ya-geun sik-sa jeo-ne deu-se-yo.', vi: 'Thuốc này hãy uống trước bữa ăn ạ.' }
          ]
        }
      ],
      dialogue: {
        title: 'Khám cảm cúm tại phòng khám',
        context: 'Nam bị sốt và đau họng từ tối hôm qua nên đến phòng khám gần trường.',
        lines: [
          { speaker: '의사', side: 'left', kr: '들어오세요. 어디가 어떻게 아프세요?', romaja: 'deu-reo-o-se-yo. eo-di-ga eo-tteo-ke a-peu-se-yo?', vi: 'Mời bạn vào. Bạn bị đau ở đâu và triệu chứng thế nào?' },
          { speaker: '남', side: 'right', kr: '어젯밤부터 열이 많이 나고 목이 너무 아파요. 기침도 계속 해요.', romaja: 'eo-jet-bam-bu-teo yeo-ri ma-ni na-go mo-gi neo-mu a-pa-yo. gi-chim-do gye-sok hae-yo.', vi: 'Từ đêm qua tôi bị sốt cao và đau họng lắm ạ. Tôi cũng ho liên tục nữa.' },
          { speaker: '의사', side: 'left', kr: '아, 좀 볼까요? 목이 많이 부었네요. 심한 감기에 걸렸어요.', romaja: 'a, jom bol-kka-yo? mo-gi ma-ni bu-eon-ne-yo. sim-han gam-gi-e geol-lyeot-seo-yo.', vi: 'À, để tôi khám xem nào. Họng sưng nhiều quá nhỉ. Bạn bị cảm nặng rồi.' },
          { speaker: '남', side: 'right', kr: '내일 중요한 시험이 있는데 빨리 나을 수 있을까요?', romaja: 'nae-il jung-yo-han si-heo-mi in-neun-de ppal-li na-eul su it-seul-kka-yo?', vi: 'Ngày mai tôi có kỳ thi quan trọng, liệu có nhanh khỏi được không bác sĩ?' },
          { speaker: '의사', side: 'left', kr: '네, 오늘 처방해 드리는 약을 꼭 먹어야 돼요. 약국에 가서 약을 사세요.', romaja: 'ne, o-neul cheo-bang-hae deu-ri-neun ya-geul kkok meo-geo-ya dwae-yo. yak-gu-ge ga-seo ya-geul sa-se-yo.', vi: 'Được, bạn nhất định phải uống thuốc tôi kê đơn hôm nay. Hãy ra hiệu thuốc để mua thuốc nhé.' },
          { speaker: '남', side: 'right', kr: '약은 식사 전에 먹어야 돼요?', romaja: 'ya-geun sik-sa jeo-ne meo-geo-ya dwae-yo?', vi: 'Thuốc phải uống trước bữa ăn hả bác sĩ?' },
          { speaker: '의사', side: 'left', kr: '아니요, 식사 후에 드세요. 그리고 오늘은 찬물을 마시면 안 되고 일찍 자야 돼요.', romaja: 'a-ni-yo, sik-sa hu-e deu-se-yo. geu-ri-go o-neu-reun chan-mu-reul ma-si-myeon an doe-go il-jjik ja-ya dwae-yo.', vi: 'Không, hãy uống sau bữa ăn. Và hôm nay không được uống nước lạnh, đồng thời phải đi ngủ sớm nhé.' }
        ]
      },
      exercises: {
        mcq: [
          { question: 'Tính từ "아프다" (Đau) chia ở thì hiện tại đuôi -아요/어요 là:', options: ['아프어요', '아파요', '아퍼요', '아프아요'], answer: 1, explanation: '아프다 bất quy tắc ㅡ: bỏ ㅡ, âm tiết trước là 아 (nguyên âm ㅏ) nên cộng 아요 → 아파요.' },
          { question: 'Trong tiếng Hàn, cụm từ tự nhiên để nói "uống thuốc cảm" là:', options: ['감기약을 마시다', '감기약을 먹다', '감기약을 타다', '감기약을 쓰다'], answer: 1, explanation: 'Người Hàn dùng động từ 먹다 (hoặc kính ngữ 드시다) khi nói uống thuốc: 감기약을 먹다.' },
          { question: 'Chọn câu đúng nghĩa "Trước khi đi ngủ phải đánh răng":', options: ['자기 전에 이를 닦아야 돼요.', '잔 전에 이를 닦아야 돼요.', '자러 전에 이를 닦으면 안 돼요.', '자기 후에 이를 닦아야 돼요.'], answer: 0, explanation: 'Động từ 자다 bỏ 다 + 기 전에 (trước khi ngủ), và 닦아야 돼요 (phải đánh răng).' },
          { question: 'Cụm từ nào diễn tả triệu chứng "bị sốt"?', options: ['콧물이 나다', '기침을 하다', '열이 나다', '배가 고프다'], answer: 2, explanation: '"열" là nhiệt/cơn sốt, "열이 나다" là bị sốt.' },
          { question: 'Bác sĩ dặn bệnh nhân đang đau bụng: "매운 음식을 ___."', options: ['먹어야 돼요', '먹으면 안 돼요', '먹기 전에예요', '먹으러 가세요'], answer: 1, explanation: 'Đang đau bụng thì "không được ăn đồ cay" → 매운 음식을 먹으면 안 돼요.' },
          { question: 'Động từ "낫다" (Đỡ/Khỏi bệnh - bất quy tắc ㅅ) khi chia quá khứ thành dạng nào?', options: ['낫았어요', '나았어요', '났어요', '나셨어요'], answer: 1, explanation: '낫다 thuộc bất quy tắc ㅅ: khi gặp nguyên âm, ㅅ bị lược bỏ nhưng KHÔNG nối gộp hai nguyên âm → 나았어요.' },
          { question: 'Khi bị đau răng (이가 아프다), bạn cần đi đâu?', options: ['약국에 안 가요', '치과에 가야 돼요', '서점에 가야 돼요', '공항에 가야 돼요'], answer: 1, explanation: '"치과" là phòng khám nha khoa.' },
          { question: 'Chọn chính tả đúng cho câu "Phải nghỉ ngơi ở nhà":', options: ['집에서 쉬어야 되요.', '집에서 쉬어야 돼요.', '집에서 쉬야 돼요.', '집에서 쉬어야 해여.'], answer: 1, explanation: 'Dạng rút gọn của 되어 + 요 bắt buộc viết là "돼요" (쉬어야 돼요), viết "되요" là sai chính tả.' }
        ],
        order: [
          { promptVi: 'Vì bị cảm nên tôi phải đi bệnh viện.', words: ['감기에 걸려서', '병원에', '가야 돼요.'], answer: '감기에 걸려서 병원에 가야 돼요.' },
          { promptVi: 'Khi đau họng thì không được uống nước lạnh.', words: ['목이 아플 때는', '찬물을', '마시면 안 돼요.'], answer: '목이 아플 때는 찬물을 마시면 안 돼요.' },
          { promptVi: 'Trước khi ăn cơm phải rửa tay.', words: ['밥을 먹기 전에', '손을', '씻어야 돼요.'], answer: '밥을 먹기 전에 손을 씻어야 돼요.' },
          { promptVi: 'Từ tối hôm qua tôi đã bị sốt cao.', words: ['어젯밤부터', '열이', '많이 났어요.'], answer: '어젯밤부터 열이 많이 났어요.' }
        ],
        dictation: [
          { audioText: '머리가 아파서 약을 먹었어요', hintVi: 'Vì đau đầu nên tôi đã uống thuốc', answer: '머리가 아파서 약을 먹었어요' },
          { audioText: '집에서 푹 쉬어야 돼요', hintVi: 'Phải nghỉ ngơi thật kỹ ở nhà', answer: '집에서 푹 쉬어야 돼요' },
          { audioText: '찬물을 마시면 안 돼요', hintVi: 'Không được uống nước lạnh', answer: '찬물을 마시면 안 돼요' }
        ]
      }
    },

    // ==========================================
    // BÀI 14: QUỐC TỊCH, NGÔN NGỮ & NĂNG LỰC CÁ NHÂN
    // ==========================================
    {
      id: 't1-l14',
      number: 14,
      title: 'Quốc tịch, Ngôn ngữ & Năng lực cá nhân',
      krTitle: '국적과 능력',
      description: 'Mở rộng vốn từ quốc gia, ngoại ngữ, nghề nghiệp và diễn đạt năng lực với -(으)ㄹ 수 있다/없다, 못 + V và trợ từ 도.',
      vocabulary: [
        { id: 't1l14-v1', kr: '외국어', romaja: 'oe-gu-geo', vi: 'Ngoại ngữ', exampleKr: '외국어를 배우는 것이 재미있어요.', exampleVi: 'Việc học ngoại ngữ rất thú vị.' },
        { id: 't1l14-v2', kr: '한국어', romaja: 'han-gu-geo', vi: 'Tiếng Hàn', exampleKr: '한국어로 말할 수 있어요.', exampleVi: 'Tôi có thể nói bằng tiếng Hàn.' },
        { id: 't1l14-v3', kr: '영어', romaja: 'yeong-eo', vi: 'Tiếng Anh', exampleKr: '영어도 조금 할 수 있어요.', exampleVi: 'Tôi cũng có thể nói một chút tiếng Anh.' },
        { id: 't1l14-v4', kr: '베트남어', romaja: 'be-teu-na-meo', vi: 'Tiếng Việt', exampleKr: '민수 씨에게 베트남어를 가르쳐요.', exampleVi: 'Tôi dạy tiếng Việt cho anh Minsu.' },
        { id: 't1l14-v5', kr: '일본어', romaja: 'il-bo-neo', vi: 'Tiếng Nhật', exampleKr: '일본어는 읽을 수 없어요.', exampleVi: 'Tôi không thể đọc được tiếng Nhật.' },
        { id: 't1l14-v6', kr: '중국어', romaja: 'jung-gu-geo', vi: 'Tiếng Trung', exampleKr: '대학교에서 중국어를 배웠어요.', exampleVi: 'Tôi đã học tiếng Trung ở trường đại học.' },
        { id: 't1l14-v7', kr: '미국', romaja: 'mi-guk', vi: 'Nước Mỹ', exampleKr: '제 친구는 미국 사람이에요.', exampleVi: 'Bạn của tôi là người Mỹ.' },
        { id: 't1l14-v8', kr: '일본', romaja: 'il-bon', vi: 'Nhật Bản', exampleKr: '작년에 일본을 여행했어요.', exampleVi: 'Năm ngoái tôi đã đi du lịch Nhật Bản.' },
        { id: 't1l14-v9', kr: '중국', romaja: 'jung-guk', vi: 'Trung Quốc', exampleKr: '중국 음식을 자주 먹어요.', exampleVi: 'Tôi thường xuyên ăn món Trung Quốc.' },
        { id: 't1l14-v10', kr: '대사관', romaja: 'dae-sa-gwan', vi: 'Đại sứ quán', exampleKr: '베트남 대사관에서 일하고 싶어요.', exampleVi: 'Tôi muốn làm việc tại Đại sứ quán Việt Nam.' },
        { id: 't1l14-v11', kr: '통역사', romaja: 'tong-yeok-sa', vi: 'Thông dịch viên (dịch nói)', exampleKr: '제 꿈은 한국어 통역사예요.', exampleVi: 'Ước mơ của tôi là thông dịch viên tiếng Hàn.' },
        { id: 't1l14-v12', kr: '요리사', romaja: 'yo-ri-sa', vi: 'Đầu bếp', exampleKr: '삼촌은 유명한 요리사예요.', exampleVi: 'Chú tôi là một đầu bếp nổi tiếng.' },
        { id: 't1l14-v13', kr: '경찰관', romaja: 'gyeong-chal-gwan', vi: 'Cảnh sát', exampleKr: '경찰관에게 길을 물어봤어요.', exampleVi: 'Tôi đã hỏi đường chú cảnh sát.' },
        { id: 't1l14-v14', kr: '운전하다', romaja: 'un-jeon-ha-da', vi: 'Lái xe', exampleKr: '저는 자동차를 운전할 수 있어요.', exampleVi: 'Tôi có thể lái xe ô tô.' },
        { id: 't1l14-v15', kr: '번역하다', romaja: 'beo-nyeo-ka-da', vi: 'Biên dịch (dịch viết)', exampleKr: '한국어 책을 베트남어로 번역해요.', exampleVi: 'Tôi dịch sách tiếng Hàn sang tiếng Việt.' },
        { id: 't1l14-v16', kr: '잘하다', romaja: 'jal-ha-da', vi: 'Làm giỏi / Giỏi', exampleKr: '화 씨는 한국어를 정말 잘해요.', exampleVi: 'Bạn Hoa giỏi tiếng Hàn thật đấy.' },
        { id: 't1l14-v17', kr: '못하다', romaja: 'mo-ta-da', vi: 'Làm kém / Không giỏi', exampleKr: '저는 수영을 잘 못해요.', exampleVi: 'Tôi bơi không giỏi lắm.' },
        { id: 't1l14-v18', kr: '배우다', romaja: 'bae-u-da', vi: 'Học (kỹ năng, kiến thức từ ai)', exampleKr: '운전을 배우고 싶어요.', exampleVi: 'Tôi muốn học lái xe.' },
        { id: 't1l14-v19', kr: '가르치다', romaja: 'ga-reu-chi-da', vi: 'Dạy / Chỉ dạy', exampleKr: '학생들에게 영어를 가르쳐요.', exampleVi: 'Tôi dạy tiếng Anh cho học sinh.' },
        { id: 't1l14-v20', kr: '조금', romaja: 'jo-geum', vi: 'Một chút / Hơi', exampleKr: '한국어를 조금 읽을 수 있어요.', exampleVi: 'Tôi có thể đọc tiếng Hàn một chút.' }
      ],
      grammar: [
        {
          structure: 'Động từ + (으)ㄹ 수 있다 / 없다',
          meaning: 'Có thể / Không thể làm gì (Năng lực hoặc điều kiện khả thi)',
          conjugation: '• Gốc động từ KHÔNG có Batchim hoặc có Batchim ㄹ (bỏ ㄹ) → + ㄹ 수 있어요 / 없어요 (가다 → 갈 수 있어요, 운전하다 → 운전할 수 있어요, 만들다 → 만들 수 있어요).\n• Gốc động từ CÓ Batchim (trừ ㄹ) → + 을 수 있어요 / 없어요 (읽다 → 읽을 수 있어요, 먹다 → 먹을 수 없어요).',
          note: 'Lưu ý khoảng cách chính tả (띄어쓰기): giữa -(으)ㄹ, chữ 수 và 있다/없다 đều phải viết cách nhau một khoảng trắng.',
          examples: [
            { kr: '한국 음식을 만들 수 있어요?', romaja: 'han-guk eum-si-geul man-deul su it-seo-yo?', vi: 'Bạn có thể nấu món ăn Hàn Quốc không?' },
            { kr: '네, 김밥하고 불고기를 만들 수 있어요.', romaja: 'ne, gim-bap-ha-go bul-go-gi-reul man-deul su it-seo-yo.', vi: 'Vâng, tôi có thể làm kimbap và bulgogi.' },
            { kr: '내일은 바빠서 파티에 갈 수 없어요.', romaja: 'nae-i-reun ba-ppa-seo pa-ti-e gal su eop-seo-yo.', vi: 'Ngày mai vì bận nên tôi không thể đi dự tiệc được.' }
          ]
        },
        {
          structure: '못 + Động từ (hoặc Động từ + 지 못하다)',
          meaning: 'Không thể làm được (Do thiếu kỹ năng hoặc lý do khách quan)',
          conjugation: '• Cách 1 (ngắn): Đặt 못 (viết cách) trước động từ thường (못 가요, 못 먹어요). Với động từ nhóm Danh từ + 하다, đặt 못 ngay trước 하다 → 수영을 못 해요, 운전을 못 해요.\n• Cách 2 (dài): Gốc động từ + 지 못해요 (가지 못해요, 운전하지 못해요).',
          note: 'Phân biệt: 안 가요 là "tôi không muốn đi" (do ý chí chủ quan), còn 못 가요 là "tôi muốn đi nhưng không đi được" (vì bận/ốm). Lưu ý thêm: viết liền "못하다" (잘 못해요) mang nghĩa "làm chưa giỏi", viết tách "못 하다" mang nghĩa "không thể thực hiện".',
          examples: [
            { kr: '저는 아직 운전을 못 해요.', romaja: 'jeo-neun a-jik un-jeo-neul mot hae-yo.', vi: 'Tôi vẫn chưa biết lái xe.' },
            { kr: '매운 음식을 잘 못 먹어요.', romaja: 'mae-un eum-si-geul jal mot meo-geo-yo.', vi: 'Tôi không ăn cay giỏi lắm (không ăn được đồ cay).' },
            { kr: '어제 머리가 아파서 숙제를 하지 못했어요.', romaja: 'eo-je meo-ri-ga a-pa-seo suk-je-reul ha-ji mo-taet-seo-yo.', vi: 'Hôm qua vì đau đầu nên tôi đã không làm bài tập được.' }
          ]
        },
        {
          structure: 'Danh từ + 도',
          meaning: 'Cũng... (Trợ từ bổ sung đồng nhất)',
          conjugation: 'Gắn trực tiếp 도 sau danh từ, bất kể có Batchim hay không.\nQUAN TRỌNG: 도 THAY THẾ hoàn toàn cho các trợ từ 은/는, 이/가, 을/를 (Ví dụ: 영어를 해요 → 영어도 해요, KHÔNG viết 영어를도). Với các trợ từ 에, 에서, 에게 thì gắn 도 vào sau (학교에도, 집에서도).',
          note: 'Trong câu phủ định hai vế, 도 mang nghĩa "cũng không" (영어도 못 해요: Tiếng Anh tôi cũng không biết).',
          examples: [
            { kr: '저는 한국어를 해요. 영어도 할 수 있어요.', romaja: 'jeo-neun han-gu-geo-reul hae-yo. yeong-eo-do hal su it-seo-yo.', vi: 'Tôi nói tiếng Hàn. Tôi cũng có thể nói tiếng Anh.' },
            { kr: '제 친구는 일본 사람이에요. 저도 외국인이에요.', romaja: 'je chin-gu-neun il-bon sa-ra-mi-e-yo. jeo-do oe-gu-gi-ni-e-yo.', vi: 'Bạn tôi là người Nhật Bản. Tôi cũng là người nước ngoài.' },
            { kr: '주말에도 도서관에서 공부해요.', romaja: 'ju-ma-re-do do-seo-gwa-ne-seo gong-bu-hae-yo.', vi: 'Vào cuối tuần tôi cũng học ở thư viện.' }
          ]
        }
      ],
      dialogue: {
        title: 'Đăng ký câu lạc bộ trao đổi ngôn ngữ quốc tế',
        context: 'Jihun là trưởng câu lạc bộ giao lưu quốc tế ở trường đại học, đang phỏng vấn làm quen với thành viên mới là Hoa.',
        lines: [
          { speaker: '지훈', side: 'left', kr: '안녕하세요, 화 씨! 우리 국제 교류 동아리에 오신 것을 환영해요.', romaja: 'an-nyeong-ha-se-yo, hwa ssi! u-ri guk-je gyo-ryu dong-a-ri-e o-sin geo-seul hwa-nyeong-hae-yo.', vi: 'Xin chào Hoa! Chào mừng bạn đến với câu lạc bộ giao lưu quốc tế của chúng mình.' },
          { speaker: '화', side: 'right', kr: '감사합니다! 동아리에 여러 나라 학생들이 많네요.', romaja: 'gam-sa-ham-ni-da! dong-a-ri-e yeo-reo na-ra hak-saeng-deu-ri man-ne-yo.', vi: 'Cảm ơn anh! Trong câu lạc bộ có nhiều sinh viên đến từ các nước quá nhỉ.' },
          { speaker: '지훈', side: 'left', kr: '네, 미국하고 일본, 중국 학생들도 있어요. 화 씨는 한국어를 정말 잘하네요! 다른 외국어도 할 수 있어요?', romaja: 'ne, mi-guk-ha-go il-bon, jung-guk hak-saeng-deul-do it-seo-yo. hwa ssi-neun han-gu-geo-reul jeong-mal jal-ha-ne-yo! da-reun oe-gu-geo-do hal su it-seo-yo?', vi: 'Ừ, có cả các bạn sinh viên Mỹ, Nhật Bản và Trung Quốc nữa. Hoa nói tiếng Hàn giỏi thật đấy! Bạn có biết thêm ngoại ngữ nào khác không?' },
          { speaker: '화', side: 'right', kr: '영어를 조금 할 수 있어요. 하지만 일본어는 아직 읽지 못해요.', romaja: 'yeong-eo-reul jo-geum hal su it-seo-yo. ha-ji-man il-bo-neo-neun a-jik ik-ji mo-tae-yo.', vi: 'Em có thể nói một chút tiếng Anh. Nhưng tiếng Nhật thì em vẫn chưa đọc được.' },
          { speaker: '지훈', side: 'left', kr: '대단해요! 나중에 한국어 통역사가 되고 싶어요?', romaja: 'dae-dan-hae-yo! na-jung-e han-gu-geo tong-yeok-sa-ga doe-go si-peo-yo?', vi: 'Giỏi quá! Sau này bạn có muốn trở thành thông dịch viên tiếng Hàn không?' },
          { speaker: '화', side: 'right', kr: '네, 한국 회사나 대사관에서 통역하고 번역하는 일을 하고 싶어요.', romaja: 'ne, han-guk hoe-sa-na dae-sa-gwa-ne-seo tong-yeo-ka-go beo-nyeo-ka-neun i-reul ha-go si-peo-yo.', vi: 'Vâng, em muốn làm công việc biên phiên dịch tại công ty Hàn Quốc hoặc đại sứ quán.' },
          { speaker: '지훈', side: 'left', kr: '멋진 꿈이네요! 저도 베트남어를 배우고 싶으니까 우리 서로 가르쳐 줘요.', romaja: 'meot-jin kku-mi-ne-yo! jeo-do be-teu-na-meo-reul bae-u-go si-peu-ni-kka u-ri seo-ro ga-reu-chyeo jwo-yo.', vi: 'Ước mơ tuyệt vời quá! Anh cũng muốn học tiếng Việt nên chúng mình hãy cùng dạy cho nhau nhé.' }
        ]
      },
      exercises: {
        mcq: [
          { question: 'Động từ "만들다" (Làm/Chế biến) khi kết hợp với "-(으)ㄹ 수 있다" viết đúng là:', options: ['만들을 수 있어요', '만들 수 있어요', '만드을 수 있어요', '만들수있어요'], answer: 1, explanation: 'Gốc động từ có Batchim ㄹ thì lược bỏ ㄹ rồi cộng ㄹ 수 있어요 → 만들 수 있어요 (có dấu cách).' },
          { question: 'Câu nào dưới đây dùng trợ từ "도" ĐÚNG ngữ pháp?', options: ['저는 영어를도 할 수 있어요.', '저는 영어도 할 수 있어요.', '제 친구가도 미국 사람이에요.', '한국어은도 재미있어요.'], answer: 1, explanation: 'Trợ từ 도 thay thế trực tiếp cho 을/를, 이/가, 은/는 chứ không đứng chung với các trợ từ đó.' },
          { question: 'Chọn câu phủ định năng lực viết ĐÚNG cho động từ "운전하다" (Lái xe):', options: ['못 운전해요.', '운전을 못 해요.', '운전못 하다요.', '안 운전을 해요.'], answer: 1, explanation: 'Với động từ Danh từ + 하다, phó từ 못 phải đặt ngay trước 하다 → 운전을 못 해요 (hoặc 운전하지 못해요).' },
          { question: 'Phân biệt sắc thái: "바빠서 파티에 ___" (Vì bận nên không thể đi dự tiệc dù muốn). Từ phù hợp nhất là:', options: ['안 가요', '못 가요', '가지 마세요', '갈게요'], answer: 1, explanation: 'Khi có lý do khách quan cản trở (vì bận, vì ốm), phải dùng 못 가요 (hoặc 갈 수 없어요) thay vì 안 가요.' },
          { question: 'Nghề nghiệp nào chuyên dịch nói trực tiếp trong các cuộc họp/hội nghị?', options: ['요리사', '통역사', '경찰관', '의사'], answer: 1, explanation: '"통역사" là thông dịch viên (dịch nói).' },
          { question: 'Cặp động từ nào mang nghĩa đối lập "Học" và "Dạy"?', options: ['배우다 - 가르치다', '잘하다 - 못하다', '타다 - 내리다', '보내다 - 받다'], answer: 0, explanation: '배우다 là học, còn 가르치다 là dạy.' },
          { question: 'Động từ bất quy tắc ㄷ "듣다" (Nghe) khi chia với "-(으)ㄹ 수 없다" sẽ thành:', options: ['듣을 수 없어요', '들을 수 없어요', '들 수 없어요', '드을 수 없어요'], answer: 1, explanation: '듣다 gặp nguyên âm -을 thì ㄷ biến thành ㄹ → 들을 수 없어요.' },
          { question: 'Lưu ý phát âm: Từ "못해요" (Làm không giỏi) được phát âm là:', options: ['[모태요]', '[몯해요]', '[모대요]', '[몬해요]'], answer: 0, explanation: 'Batchim ㅅ đọc thành [ㄷ], khi gặp ㅎ phía sau xảy ra bật hơi hóa (ㄷ + ㅎ → ㅌ) nên đọc là [모태요].' }
        ],
        order: [
          { promptVi: 'Tôi có thể nói bằng tiếng Hàn.', words: ['저는', '한국어로', '말할 수 있어요.'], answer: '저는 한국어로 말할 수 있어요.' },
          { promptVi: 'Tôi cũng có thể làm món ăn Việt Nam.', words: ['저는', '베트남 음식도', '만들 수 있어요.'], answer: '저는 베트남 음식도 만들 수 있어요.' },
          { promptVi: 'Tôi vẫn chưa biết lái xe ô tô.', words: ['저는 아직', '자동차를', '운전하지 못해요.'], answer: '저는 아직 자동차를 운전하지 못해요.' },
          { promptVi: 'Ngày mai vì bận nên tôi không thể đi được.', words: ['내일은', '바빠서', '갈 수 없어요.'], answer: '내일은 바빠서 갈 수 없어요.' }
        ],
        dictation: [
          { audioText: '한국어로 말할 수 있어요', hintVi: 'Tôi có thể nói bằng tiếng Hàn', answer: '한국어로 말할 수 있어요' },
          { audioText: '영어도 조금 할 수 있어요', hintVi: 'Tôi cũng có thể nói một chút tiếng Anh', answer: '영어도 조금 할 수 있어요' },
          { audioText: '저는 수영을 잘 못해요', hintVi: 'Tôi bơi không giỏi lắm', answer: '저는 수영을 잘 못해요' }
        ]
      }
    },

    // ==========================================
    // BÀI 15: KẾ HOẠCH TƯƠNG LAI & KỲ NGHỈ
    // ==========================================
    {
      id: 't1-l15',
      number: 15,
      title: 'Kế hoạch Tương lai & Kỳ nghỉ',
      krTitle: '미래 계획과 휴가',
      description: 'Tổng kết Sơ cấp 1: Nói về dự định tương lai với -(으)ㄹ 거예요, ý định -(으)려고 하다 và câu điều kiện giả định -(으)면.',
      vocabulary: [
        { id: 't1l15-v1', kr: '계획', romaja: 'gye-hoek', vi: 'Kế hoạch', exampleKr: '이번 방학 계획이 뭐예요?', exampleVi: 'Kế hoạch kỳ nghỉ này của bạn là gì?' },
        { id: 't1l15-v2', kr: '휴가', romaja: 'hyu-ga', vi: 'Kỳ nghỉ phép', exampleKr: '다음 주에 여름 휴가를 가요.', exampleVi: 'Tuần sau tôi đi nghỉ phép mùa hè.' },
        { id: 't1l15-v3', kr: '미래', romaja: 'mi-rae', vi: 'Tương lai', exampleKr: '미래를 위해서 열심히 준비해요.', exampleVi: 'Tôi chuẩn bị chăm chỉ vì tương lai.' },
        { id: 't1l15-v4', kr: '꿈', romaja: 'kkum', vi: 'Ước mơ / Giấc mơ', exampleKr: '꼭 꿈을 이룰 거예요.', exampleVi: 'Tôi nhất định sẽ thực hiện được ước mơ.' },
        { id: 't1l15-v5', kr: '유학', romaja: 'yu-hak', vi: 'Du học', exampleKr: '내년에 한국으로 유학을 가려고 해요.', exampleVi: 'Năm sau tôi định đi du học Hàn Quốc.' },
        { id: 't1l15-v6', kr: '취직하다', romaja: 'chwi-ji-ka-da', vi: 'Xin được việc làm', exampleKr: '졸업하면 한국 회사에 취직할 거예요.', exampleVi: 'Khi tốt nghiệp tôi sẽ xin việc vào công ty Hàn Quốc.' },
        { id: 't1l15-v7', kr: '졸업하다', romaja: 'jo-reo-pa-da', vi: 'Tốt nghiệp', exampleKr: '내년 이월에 대학교를 졸업해요.', exampleVi: 'Tháng 2 năm sau tôi tốt nghiệp đại học.' },
        { id: 't1l15-v8', kr: '합격하다', romaja: 'hap-gyeo-ka-da', vi: 'Thi đỗ / Trúng tuyển', exampleKr: '토픽 시험에 꼭 합격하고 싶어요.', exampleVi: 'Tôi nhất định muốn thi đỗ kỳ thi TOPIK.' },
        { id: 't1l15-v9', kr: '준비하다', romaja: 'jun-bi-ha-da', vi: 'Chuẩn bị', exampleKr: '여행을 가기 전에 미리 준비했어요.', exampleVi: 'Tôi đã chuẩn bị trước khi đi du lịch.' },
        { id: 't1l15-v10', kr: '예약하다', romaja: 'ye-ya-ka-da', vi: 'Đặt trước (vé, phòng, bàn)', exampleKr: '인터넷으로 호텔을 예약했어요.', exampleVi: 'Tôi đã đặt trước khách sạn qua mạng.' },
        { id: 't1l15-v11', kr: '호텔', romaja: 'ho-tel', vi: 'Khách sạn', exampleKr: '바다 근처에 있는 호텔이 아주 좋아요.', exampleVi: 'Khách sạn nằm gần biển rất tuyệt.' },
        { id: 't1l15-v12', kr: '비행기표', romaja: 'bi-haeng-gi-pyo', vi: 'Vé máy bay', exampleKr: '비행기표를 미리 사려고 해요.', exampleVi: 'Tôi định mua sẵn vé máy bay từ trước.' },
        { id: 't1l15-v13', kr: '짐을 싸다', romaja: 'ji-meul ssa-da', vi: 'Đóng gói hành lý', exampleKr: '오늘 밤에 여행 짐을 쌀 거예요.', exampleVi: 'Tối nay tôi sẽ xếp hành lý đi du lịch.' },
        { id: 't1l15-v14', kr: '출발하다', romaja: 'chul-bal-ha-da', vi: 'Xuất phát / Khởi hành', exampleKr: '내일 아침 일곱 시에 출발해요.', exampleVi: '7 giờ sáng mai chúng tôi xuất phát.' },
        { id: 't1l15-v15', kr: '도착하다', romaja: 'do-cha-ka-da', vi: 'Đến nơi / Hạ cánh', exampleKr: '제주도에 오전 아홉 시에 도착할 거예요.', exampleVi: 'Chúng tôi sẽ tới Jeju lúc 9 giờ sáng.' },
        { id: 't1l15-v16', kr: '제주도', romaja: 'je-ju-do', vi: 'Đảo Jeju', exampleKr: '제주도는 경치가 정말 아름다워요.', exampleVi: 'Đảo Jeju có phong cảnh thật sự tươi đẹp.' },
        { id: 't1l15-v17', kr: '바다', romaja: 'ba-da', vi: 'Biển', exampleKr: '바다에서 수영하고 사진을 찍을 거예요.', exampleVi: 'Tôi sẽ bơi và chụp ảnh ở biển.' },
        { id: 't1l15-v18', kr: '성공하다', romaja: 'seong-gong-ha-da', vi: 'Thành công', exampleKr: '열심히 노력하면 성공할 거예요.', exampleVi: 'Nếu nỗ lực chăm chỉ thì sẽ thành công.' },
        { id: 't1l15-v19', kr: '열심히', romaja: 'yeol-sim-hi', vi: 'Chăm chỉ / Hết mình', exampleKr: '매일 한국어를 열심히 공부해요.', exampleVi: 'Mỗi ngày tôi đều học tiếng Hàn chăm chỉ.' },
        { id: 't1l15-v20', kr: '꼭', romaja: 'kkok', vi: 'Nhất định / Chắc chắn', exampleKr: '시간이 있으면 제주도에 꼭 가 보세요.', exampleVi: 'Nếu có thời gian bạn nhất định hãy thử đi đảo Jeju nhé.' }
      ],
      grammar: [
        {
          structure: 'Động từ + (으)ㄹ 거예요',
          meaning: 'Sẽ... (Thì tương lai diễn tả kế hoạch hoặc dự đoán)',
          conjugation: '• Gốc động từ KHÔNG có Batchim hoặc có Batchim ㄹ (bỏ ㄹ) → + ㄹ 거예요 (가다 → 갈 거예요, 예약하다 → 예약할 거예요, 살다 → 살 거예요).\n• Gốc động từ CÓ Batchim (trừ ㄹ) → + 을 거예요 (먹다 → 먹을 거예요, 읽다 → 읽을 거예요).\n• Bất quy tắc ㄷ/ㅂ: 듣다 → 들을 거예요, 춥다 → 추울 거예요.',
          note: 'Với chủ ngữ ngôi 1,2 thì -(으)ㄹ 거예요 diễn tả kế hoạch/dự định tương lai ("Tôi sẽ đi Jeju"). Với chủ ngữ ngôi 3 hoặc thời tiết thì diễn tả sự phỏng đoán ("Ngày mai chắc trời sẽ lạnh: 내일은 추울 거예요").',
          examples: [
            { kr: '이번 휴가 때 제주도에 갈 거예요.', romaja: 'i-beon hyu-ga ttae je-ju-do-e gal geo-ye-yo.', vi: 'Kỳ nghỉ lần này tôi sẽ đi đảo Jeju.' },
            { kr: '오늘 저녁에 여행 짐을 쌀 거예요.', romaja: 'o-neul jeo-nyeo-ge yeo-haeng ji-meul ssal geo-ye-yo.', vi: 'Tối nay tôi sẽ đóng gói hành lý du lịch.' },
            { kr: '내일은 비가 올 거예요.', romaja: 'nae-i-reun bi-ga ol geo-ye-yo.', vi: 'Ngày mai trời sẽ mưa (dự đoán).' }
          ]
        },
        {
          structure: 'Động từ / Tính từ + (으)면',
          meaning: 'Nếu... thì... / Khi nào... thì... (Giả định hoặc điều kiện)',
          conjugation: '• Gốc V/A KHÔNG có Batchim hoặc có Batchim ㄹ (GIỮ NGUYÊN ㄹ) → + 면 (가다 → 가면, 좋다 → 좋으면[X] / 바쁘다 → 바쁘면, 살다 → 살면, 멀다 → 멀면).\n• Gốc V/A CÓ Batchim (trừ ㄹ) → + 으면 (있으면, 좋으면, 먹으면).\n• Danh từ: CÓ Batchim + 이면, KHÔNG Batchim + 면.',
          note: 'ĐẶC BIỆT LƯU Ý: Gốc từ có Batchim ㄹ khi gặp -(으)면 KHÔNG bỏ ㄹ mà cộng thẳng 면 (만들다 → 만들면, 알다 → 알면), khác với -(으)ㄹ 거예요 hay -(으)시-.',
          examples: [
            { kr: '시간이 있으면 같이 여행을 가요.', romaja: 'si-ga-ni it-seu-myeon ga-chi yeo-haeng-eul ga-yo.', vi: 'Nếu có thời gian chúng mình cùng đi du lịch nhé.' },
            { kr: '대학교를 졸업하면 한국 회사에 취직할 거예요.', romaja: 'dae-hak-gyo-reul jo-reo-pa-myeon han-guk hoe-sa-e chwi-ji-kal geo-ye-yo.', vi: 'Khi tốt nghiệp đại học tôi sẽ xin việc vào công ty Hàn Quốc.' },
            { kr: '날씨가 좋으면 바다에서 사진을 많이 찍을 거예요.', romaja: 'nal-ssi-ga jo-eu-myeon ba-da-e-seo sa-ji-neul ma-ni jji-geul geo-ye-yo.', vi: 'Nếu thời tiết đẹp tôi sẽ chụp thật nhiều ảnh ở biển.' }
          ]
        },
        {
          structure: 'Động từ + (으)려고 하다',
          meaning: 'Định / Có ý định làm gì đó',
          conjugation: '• Gốc động từ KHÔNG có Batchim hoặc có Batchim ㄹ (GIỮ NGUYÊN ㄹ) → + 려고 해요 (가다 → 가려고 해요, 사다 → 사려고 해요, 만들다 → 만들려고 해요).\n• Gốc động từ CÓ Batchim (trừ ㄹ) → + 으려고 해요 (먹다 → 먹으려고 해요, 찾다 → 찾으려고 해요).',
          note: 'Diễn tả ý định đang ấp ủ trong suy nghĩ (mức độ chắc chắn nhẹ hơn -(으)ㄹ 거예요 một chút). Không dùng với tính từ.',
          examples: [
            { kr: '내년에 한국으로 유학을 가려고 해요.', romaja: 'nae-nyeo-ne han-gu-geu-ro yu-ha-geul ga-ryeo-go hae-yo.', vi: 'Năm sau tôi định đi du học Hàn Quốc.' },
            { kr: '오늘 비행기표하고 호텔을 예약하려고 해요.', romaja: 'o-neul bi-haeng-gi-pyo-ha-go ho-te-reul ye-ya-ka-ryeo-go hae-yo.', vi: 'Hôm nay tôi định đặt vé máy bay và khách sạn.' },
            { kr: '올해 토픽 이 급을 따려고 열심히 공부해요.', romaja: 'ol-hae to-pik i geu-beul tta-ryeo-go yeol-sim-hi gong-bu-hae-yo.', vi: 'Năm nay tôi học chăm chỉ với ý định lấy bằng TOPIK cấp 2.' }
          ]
        }
      ],
      dialogue: {
        title: 'Chia sẻ kế hoạch kỳ nghỉ hè và mục tiêu tương lai',
        context: 'Cuối học kỳ sơ cấp, Nam và Hoa trò chuyện về chuyến đi đảo Jeju sắp tới và dự định học lên TOPIK cấp cao hơn.',
        lines: [
          { speaker: '화', side: 'left', kr: '남 씨, 다음 주부터 드디어 여름 방학이네요! 방학 계획이 있어요?', romaja: 'nam ssi, da-eum ju-bu-teo deu-di-eo yeo-reum bang-ha-gi-ne-yo! bang-hak gye-hoe-gi it-seo-yo?', vi: 'Nam ơi, từ tuần sau cuối cùng cũng được nghỉ hè rồi nhỉ! Bạn có kế hoạch gì cho kỳ nghỉ chưa?' },
          { speaker: '남', side: 'right', kr: '네, 친구들하고 삼 박 사 일 동안 제주도를 여행할 거예요.', romaja: 'ne, chin-gu-deul-ha-go sam bak sa il dong-an je-ju-do-reul yeo-haeng-hal geo-ye-yo.', vi: 'Có chứ, mình sẽ đi du lịch đảo Jeju 4 ngày 3 đêm cùng với các bạn.' },
          { speaker: '화', side: 'left', kr: '우와, 좋겠어요! 비행기표하고 호텔은 다 예약했어요?', romaja: 'u-wa, jo-ket-seo-yo! bi-haeng-gi-pyo-ha-go ho-te-reun da ye-ya-kaet-seo-yo?', vi: 'Oa, thích thế! Bạn đã đặt xong hết vé máy bay và khách sạn chưa?' },
          { speaker: '남', side: 'right', kr: '비행기표는 어제 샀고, 호텔은 오늘 저녁에 예약하려고 해요.', romaja: 'bi-haeng-gi-pyo-neun eo-je sat-go, ho-te-reun o-neul jeo-nyeo-ge ye-ya-ka-ryeo-go hae-yo.', vi: 'Vé máy bay mình mua hôm qua rồi, còn khách sạn thì tối nay mình định đặt.' },
          { speaker: '화', side: 'left', kr: '제주도에 가면 뭐 할 거예요?', romaja: 'je-ju-do-e ga-myeon mwo hal geo-ye-yo?', vi: 'Khi tới đảo Jeju bạn sẽ làm gì?' },
          { speaker: '남', side: 'right', kr: '날씨가 좋으면 바다에서 수영도 하고 맛있는 해산물도 많이 먹을 거예요. 화 씨는 방학에 뭐 하려고 해요?', romaja: 'nal-ssi-ga jo-eu-myeon ba-da-e-seo su-yeong-do ha-go ma-sin-neun hae-san-mul-do ma-ni meo-geul geo-ye-yo. hwa ssi-neun bang-ha-ge mwo ha-ryeo-go hae-yo?', vi: 'Nếu thời tiết đẹp mình sẽ bơi ở biển và ăn thật nhiều hải sản ngon nữa. Còn Hoa định làm gì trong kỳ nghỉ?' },
          { speaker: '화', side: 'left', kr: '저는 시월에 있는 토픽 시험에 합격하려고 방학 동안 열심히 공부할 거예요. 졸업하면 통역사가 되고 싶거든요.', romaja: 'jeo-neun si-wo-re in-neun to-pik si-heo-me hap-gyeo-ka-ryeo-go bang-hak dong-an yeol-sim-hi gong-bu-hal geo-ye-yo. jo-reo-pa-myeon tong-yeok-sa-ga doe-go sip-geo-deun-yo.', vi: 'Mình sẽ học thật chăm chỉ trong suốt kỳ nghỉ để thi đỗ kỳ thi TOPIK vào tháng 10. Vì sau khi tốt nghiệp mình muốn trở thành thông dịch viên mà.' },
          { speaker: '남', side: 'right', kr: '화 씨는 매일 열심히 하니까 꼭 합격할 거예요! 우리 다음 학기에도 같이 한국어 공부해요.', romaja: 'hwa ssi-neun mae-il yeol-sim-hi ha-ni-kka kkok hap-gyeo-kal geo-ye-yo! u-ri da-eum hak-gi-e-do ga-chi han-gu-geo gong-bu-hae-yo.', vi: 'Hoa ngày nào cũng chăm chỉ nên nhất định sẽ đỗ thôi! Học kỳ sau chúng mình lại cùng nhau học tiếng Hàn tiếp nhé.' }
        ]
      },
      exercises: {
        mcq: [
          { question: 'Chọn chính tả ĐÚNG của thì tương lai "Tôi sẽ đi du lịch":', options: ['여행할 거에요.', '여행할 거예요.', '여행하을 거예요.', '여행할 꺼예요.'], answer: 1, explanation: '거예요 là rút gọn của 것 + 이에요 nên bắt buộc viết là "거예요" (không viết 거에요 hay 꺼예요).' },
          { question: 'Động từ "살다" (Sống) khi chia với cấu trúc giả định "-(으)면" sẽ viết thành:', options: ['살으면', '사면', '살면', '살르면'], answer: 2, explanation: 'Gốc từ kết thúc bằng Batchim ㄹ khi gặp -(으)면 KHÔNG bỏ ㄹ mà cộng thẳng 면 → 살면.' },
          { question: 'Động từ "만들다" (Làm) khi chia với cấu trúc ý định "-(으)려고 하다" viết thành:', options: ['만들으려고 해요', '만드려고 해요', '만들려고 해요', '만들고 해요'], answer: 2, explanation: 'Gốc từ có Batchim ㄹ đi trực tiếp với -려고 하다 (giữ nguyên ㄹ) → 만들려고 해요.' },
          { question: 'Tính từ bất quy tắc ㅂ "춥다" (Lạnh) chia dự đoán tương lai "-(으)ㄹ 거예요" thành:', options: ['춥을 거예요', '추울 거예요', '추워 거예요', '춥거예요'], answer: 1, explanation: '춥다 bỏ ㅂ đổi thành 우 + ㄹ 거예요 → 추울 거예요 (Ngày mai chắc trời sẽ lạnh).' },
          { question: 'Cụm từ "짐을 싸다" trong chủ đề du lịch có nghĩa là gì?', options: ['Mua đồ rẻ', 'Đóng gói hành lý', 'Đặt vé máy bay', 'Xuất phát sớm'], answer: 1, explanation: '싸다 ngoài nghĩa là "rẻ" (tính từ) còn là động từ "gói/bọc"; "짐을 싸다" là đóng gói hành lý.' },
          { question: 'Khi muốn nói "thi đỗ kỳ thi TOPIK", động từ nào kết hợp đúng với "토픽 시험에"?', options: ['졸업하다', '합격하다', '예약하다', '출발하다'], answer: 1, explanation: '"시험에 합격하다" là thi đỗ kỳ thi.' },
          { question: 'Cặp động từ nào mang nghĩa đối lập trong hành trình di chuyển?', options: ['예약하다 - 준비하다', '출발하다 - 도착하다', '졸업하다 - 취직하다', '배우다 - 공부하다'], answer: 1, explanation: '"출발하다" là xuất phát/khởi hành, đối lập với "도착하다" là đến nơi.' },
          { question: 'Điền vào chỗ trống: "열심히 공부하___ 시험에 꼭 합격할 거예요."', options: ['면', '지만', '러', '고 싶으면'], answer: 0, explanation: '"열심히 공부하면" (Nếu học chăm chỉ thì...) diễn tả điều kiện dẫn đến kết quả tích cực ở vế sau.' }
        ],
        order: [
          { promptVi: 'Kỳ nghỉ này tôi sẽ đi du lịch đảo Jeju.', words: ['이번 휴가에', '제주도를', '여행할 거예요.'], answer: '이번 휴가에 제주도를 여행할 거예요.' },
          { promptVi: 'Năm sau tôi định đi du học Hàn Quốc.', words: ['내년에', '한국으로', '유학을 가려고 해요.'], answer: '내년에 한국으로 유학을 가려고 해요.' },
          { promptVi: 'Nếu thời tiết đẹp tôi sẽ chụp ảnh ở biển.', words: ['날씨가 좋으면', '바다에서', '사진을 찍을 거예요.'], answer: '날씨가 좋으면 바다에서 사진을 찍을 거예요.' },
          { promptVi: 'Hôm nay tôi định đặt trước vé máy bay và khách sạn.', words: ['오늘', '비행기표하고 호텔을', '예약하려고 해요.'], answer: '오늘 비행기표하고 호텔을 예약하려고 해요.' }
        ],
        dictation: [
          { audioText: '방학에 제주도에 갈 거예요', hintVi: 'Kỳ nghỉ tôi sẽ đi đảo Jeju', answer: '방학에 제주도에 갈 거예요' },
          { audioText: '시간이 있으면 꼭 오세요', hintVi: 'Nếu có thời gian nhất định hãy đến nhé', answer: '시간이 있으면 꼭 오세요' },
          { audioText: '호텔을 미리 예약하려고 해요', hintVi: 'Tôi định đặt trước khách sạn', answer: '호텔을 미리 예약하려고 해요' }
        ]
      }
    }