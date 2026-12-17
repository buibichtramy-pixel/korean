window.DATA_TOPIK1 = {
  stageId: 'topik1',
  title: 'Chặng 1: TOPIK 1 (Sơ cấp 1)',
  subtitle: 'Sinh hoạt cơ bản, giới thiệu bản thân, mua sắm và thời gian',
  levelBadge: 'TOPIK I - Cấp 1',
  lessons: [
    // ==========================================
    // BÀI 1: CHÀO HỎI & GIỚI THIỆU BẢN THÂN
    // ==========================================
    {
      id: 't1-l1',
      number: 1,
      title: 'Chào hỏi & Giới thiệu bản thân',
      krTitle: '인사와 자기소개',
      description: 'Học cách chào hỏi lần đầu, giới thiệu tên, quốc tịch và nghề nghiệp bằng đuôi câu trang trọng.',
      vocabulary: [
        { id: 't1l1-v1', kr: '안녕하세요', romaja: 'an-nyeong-ha-se-yo', vi: 'Xin chào', exampleKr: '안녕하세요? 저는 화입니다.', exampleVi: 'Xin chào! Tôi là Hoa.' },
        { id: 't1l1-v2', kr: '이름', romaja: 'i-reum', vi: 'Tên', exampleKr: '이름이 무엇입니까?', exampleVi: 'Tên bạn là gì?' },
        { id: 't1l1-v3', kr: '베트남', romaja: 'be-teu-nam', vi: 'Việt Nam', exampleKr: '저는 베트남 사람입니다.', exampleVi: 'Tôi là người Việt Nam.' },
        { id: 't1l1-v4', kr: '한국', romaja: 'han-guk', vi: 'Hàn Quốc', exampleKr: '민수 씨는 한국 사람입니다.', exampleVi: 'Anh Minsu là người Hàn Quốc.' },
        { id: 't1l1-v5', kr: '사람', romaja: 'sa-ram', vi: 'Người', exampleKr: '어느 나라 사람입니까?', exampleVi: 'Bạn là người nước nào?' },
        { id: 't1l1-v6', kr: '학생', romaja: 'hak-saeng', vi: 'Học sinh / Sinh viên', exampleKr: '저는 대학교 학생입니다.', exampleVi: 'Tôi là sinh viên đại học.' },
        { id: 't1l1-v7', kr: '회사원', romaja: 'hoe-sa-won', vi: 'Nhân viên văn phòng', exampleKr: '형은 회사원입니다.', exampleVi: 'Anh trai tôi là nhân viên công ty.' },
        { id: 't1l1-v8', kr: '선생님', romaja: 'seon-saeng-nim', vi: 'Giáo viên / Thầy cô', exampleKr: '김 선생님은 한국어 선생님입니다.', exampleVi: 'Cô Kim là giáo viên tiếng Hàn.' },
        { id: 't1l1-v9', kr: '의사', romaja: 'ui-sa', vi: 'Bác sĩ', exampleKr: '누나는 의사입니다.', exampleVi: 'Chị gái tôi là bác sĩ.' },
        { id: 't1l1-v10', kr: '저', romaja: 'jeo', vi: 'Tôi (khiêm nhường)', exampleKr: '저는 회사원이 아닙니다.', exampleVi: 'Tôi không phải là nhân viên văn phòng.' },
        { id: 't1l1-v11', kr: '처음 뵙겠습니다', romaja: 'cheo-eum boep-get-seum-ni-da', vi: 'Rất hân hạnh lần đầu gặp mặt', exampleKr: '처음 뵙겠습니다. 잘 부탁드립니다.', exampleVi: 'Rất hân hạnh lần đầu gặp mặt. Mong được giúp đỡ.' },
        { id: 't1l1-v12', kr: '반갑습니다', romaja: 'ban-gap-seum-ni-da', vi: 'Rất vui được gặp bạn', exampleKr: '만나서 반갑습니다.', exampleVi: 'Rất vui được gặp bạn.' }
      ],
      grammar: [
        {
          structure: 'Danh từ + 입니다 / 입니까?',
          meaning: 'Là... / Có phải là... không?',
          conjugation: 'Gắn trực tiếp 입니다 (câu trần thuật) hoặc 입니까? (câu nghi vấn) ngay sau danh từ, KHÔNG phân biệt danh từ có Batchim hay không. Lưu ý phát âm mũi hóa thành [임니다 / 임니까].',
          note: 'Sử dụng trong các tình huống trang trọng, lịch sự như lần đầu gặp gỡ, phỏng vấn, thuyết trình hoặc môi trường công sở.',
          examples: [
            { kr: '저는 학생입니다.', romaja: 'jeo-neun hak-saeng-im-ni-da.', vi: 'Tôi là sinh viên.' },
            { kr: '민수 씨는 회사원입니까?', romaja: 'min-su ssi-neun hoe-sa-won-im-ni-kka?', vi: 'Anh Minsu có phải là nhân viên công ty không?' },
            { kr: '네, 저는 한국 사람입니다.', romaja: 'ne, jeo-neun han-guk sa-ram-im-ni-da.', vi: 'Vâng, tôi là người Hàn Quốc.' }
          ]
        },
        {
          structure: 'Danh từ + 은/는',
          meaning: 'Thì / Là (Trợ từ chỉ chủ đề của câu)',
          conjugation: '• Danh từ CÓ Batchim + 은 (Ví dụ: 학생 → 학생은)\n• Danh từ KHÔNG có Batchim + 는 (Ví dụ: 저 → 저는, 화 → 화는)',
          note: 'Dùng để giới thiệu chủ đề đang nói tới hoặc nhấn mạnh sự đối chiếu, so sánh giữa hai chủ thể.',
          examples: [
            { kr: '저는 베트남 사람입니다.', romaja: 'jeo-neun be-teu-nam sa-ram-im-ni-da.', vi: 'Tôi (thì) là người Việt Nam.' },
            { kr: '제 이름은 남입니다.', romaja: 'je i-reum-eun nam-im-ni-da.', vi: 'Tên của tôi là Nam.' },
            { kr: '민수 씨는 선생님입니다.', romaja: 'min-su ssi-neun seon-saeng-nim-im-ni-da.', vi: 'Anh Minsu là giáo viên.' }
          ]
        },
        {
          structure: 'Danh từ + 이/가 아닙니다',
          meaning: 'Không phải là...',
          conjugation: '• Danh từ CÓ Batchim + 이 아닙니다 (학생 → 학생이 아닙니다)\n• Danh từ KHÔNG có Batchim + 가 아닙니다 (의사 → 의사가 아닙니다)',
          note: 'Là dạng phủ định trang trọng của N + 입니다. Trong hội thoại thân mật có thể dùng 이/가 아니에요.',
          examples: [
            { kr: '저는 의사가 아닙니다.', romaja: 'jeo-neun ui-sa-ga a-nim-ni-da.', vi: 'Tôi không phải là bác sĩ.' },
            { kr: '남 씨는 한국 사람이 아닙니다.', romaja: 'nam ssi-neun han-guk sa-ram-i a-nim-ni-da.', vi: 'Anh Nam không phải là người Hàn Quốc.' },
            { kr: '여기는 학교가 아닙니다.', romaja: 'yeo-gi-neun hak-gyo-ga a-nim-ni-da.', vi: 'Đây không phải là trường học.' }
          ]
        }
      ],
      dialogue: {
        title: 'Lần đầu làm quen ở trung tâm văn hóa',
        context: 'Minsu (người Hàn) và Hoa (du học sinh Việt Nam) làm quen trước giờ giao lưu ngôn ngữ.',
        lines: [
          { speaker: '민수', side: 'left', kr: '안녕하세요? 처음 뵙겠습니다. 저는 박민수입니다.', romaja: 'an-nyeong-ha-se-yo? cheo-eum boep-get-seum-ni-da. jeo-neun bak-min-su-im-ni-da.', vi: 'Xin chào! Rất hân hạnh lần đầu gặp mặt. Tôi là Park Minsu.' },
          { speaker: '화', side: 'right', kr: '안녕하세요? 저는 화입니다. 만나서 반갑습니다.', romaja: 'an-nyeong-ha-se-yo? jeo-neun hwa-im-ni-da. man-na-seo ban-gap-seum-ni-da.', vi: 'Xin chào! Tôi là Hoa. Rất vui được gặp anh.' },
          { speaker: '민수', side: 'left', kr: '화 씨는 어느 나라 사람입니까?', romaja: 'hwa ssi-neun eo-neu na-ra sa-ram-im-ni-kka?', vi: 'Bạn Hoa là người nước nào vậy?' },
          { speaker: '화', side: 'right', kr: '저는 베트남 사람입니다. 민수 씨는 학생입니까?', romaja: 'jeo-neun be-teu-nam sa-ram-im-ni-da. min-su ssi-neun hak-saeng-im-ni-kka?', vi: 'Tôi là người Việt Nam. Anh Minsu có phải là sinh viên không?' },
          { speaker: '민수', side: 'left', kr: '아니요, 저는 학생이 아닙니다. 회사원입니다.', romaja: 'a-ni-yo, jeo-neun hak-saeng-i a-nim-ni-da. hoe-sa-won-im-ni-da.', vi: 'Không, tôi không phải là sinh viên. Tôi là nhân viên văn phòng.' },
          { speaker: '화', side: 'right', kr: '아, 네! 저는 한국어 학생입니다. 잘 부탁드립니다.', romaja: 'a, ne! jeo-neun han-gu-geo hak-saeng-im-ni-da. jal bu-tak-deu-rim-ni-da.', vi: 'À vâng! Tôi là học viên tiếng Hàn. Mong được anh giúp đỡ.' }
        ]
      },
      exercises: {
        mcq: [
          {
            question: 'Chọn trợ từ đúng điền vào chỗ trống: "저___ 베트남 사람입니다."',
            options: ['은', '는', '이', '을'],
            answer: 1,
            explanation: 'Từ "저" không có Batchim nên đi với trợ từ chủ đề "는" → 저는.'
          },
          {
            question: 'Câu nào sau đây mang nghĩa "Tôi không phải là bác sĩ"?',
            options: ['저는 의사입니다.', '저는 의사는 아닙니다.', '저는 의사가 아닙니다.', '저는 의사입니까?'],
            answer: 2,
            explanation: 'Cấu trúc phủ định: Danh từ không có Batchim (의사) + 가 아닙니다.'
          },
          {
            question: 'Khi lần đầu gặp mặt ai đó trong bối cảnh lịch sự, câu chào nào tự nhiên nhất?',
            options: ['처음 뵙겠습니다.', '안녕히 가세요.', '감사합니다.', '미안합니다.'],
            answer: 0,
            explanation: '"처음 뵙겠습니다" nghĩa là "Rất hân hạnh được gặp bạn lần đầu tiên".'
          }
        ],
        order: [
          {
            promptVi: 'Tôi là người Việt Nam.',
            words: ['저는', '베트남', '사람입니다.'],
            answer: '저는 베트남 사람입니다.'
          },
          {
            promptVi: 'Anh Minsu không phải là học sinh.',
            words: ['민수 씨는', '학생이', '아닙니다.'],
            answer: '민수 씨는 학생이 아닙니다.'
          },
          {
            promptVi: 'Rất vui được gặp bạn.',
            words: ['만나서', '반갑습니다.'],
            answer: '만나서 반갑습니다.'
          }
        ],
        dictation: [
          {
            audioText: '안녕하세요',
            hintVi: 'Xin chào',
            answer: '안녕하세요'
          },
          {
            audioText: '저는 학생입니다',
            hintVi: 'Tôi là sinh viên',
            answer: '저는 학생입니다'
          },
          {
            audioText: '만나서 반갑습니다',
            hintVi: 'Rất vui được gặp bạn',
            answer: '만나서 반갑습니다'
          }
        ]
      }
    },

    // ==========================================
    // BÀI 2: SINH HOẠT HẰNG NGÀY & ĐỊA ĐIỂM
    // ==========================================
    {
      id: 't1-l2',
      number: 2,
      title: 'Sinh hoạt hằng ngày & Địa điểm',
      krTitle: '일상생활과 장소',
      description: 'Chia động từ đuôi lịch sự thân mật -아요/어요/해요 và phân biệt trợ từ địa điểm 에 / 에서.',
      vocabulary: [
        { id: 't1l2-v1', kr: '가다', romaja: 'ga-da', vi: 'Đi', exampleKr: '학교에 가요.', exampleVi: 'Tôi đi đến trường.' },
        { id: 't1l2-v2', kr: '오다', romaja: 'o-da', vi: 'Đến', exampleKr: '친구가 집에 와요.', exampleVi: 'Bạn đến nhà tôi.' },
        { id: 't1l2-v3', kr: '먹다', romaja: 'meok-da', vi: 'Ăn', exampleKr: '식당에서 밥을 먹어요.', exampleVi: 'Tôi ăn cơm ở nhà hàng.' },
        { id: 't1l2-v4', kr: '마시다', romaja: 'ma-si-da', vi: 'Uống', exampleKr: '카페에서 커피를 마셔요.', exampleVi: 'Tôi uống cà phê ở quán cà phê.' },
        { id: 't1l2-v5', kr: '공부하다', romaja: 'gong-bu-ha-da', vi: 'Học tập', exampleKr: '도서관에서 한국어를 공부해요.', exampleVi: 'Tôi học tiếng Hàn ở thư viện.' },
        { id: 't1l2-v6', kr: '일하다', romaja: 'il-ha-da', vi: 'Làm việc', exampleKr: '회사에서 일해요.', exampleVi: 'Tôi làm việc ở công ty.' },
        { id: 't1l2-v7', kr: '자다', romaja: 'ja-da', vi: 'Ngủ', exampleKr: '방에서 자요.', exampleVi: 'Tôi ngủ ở trong phòng.' },
        { id: 't1l2-v8', kr: '학교', romaja: 'hak-gyo', vi: 'Trường học', exampleKr: '학교가 아주 커요.', exampleVi: 'Trường học rất lớn.' },
        { id: 't1l2-v9', kr: '집', romaja: 'jip', vi: 'Nhà', exampleKr: '집에서 쉬어요.', exampleVi: 'Tôi nghỉ ngơi ở nhà.' },
        { id: 't1l2-v10', kr: '식당', romaja: 'sik-dang', vi: 'Nhà hàng / Quán ăn', exampleKr: '한국 식당에 가요.', exampleVi: 'Tôi đi đến nhà hàng Hàn Quốc.' },
        { id: 't1l2-v11', kr: '카페', romaja: 'ka-pe', vi: 'Quán cà phê', exampleKr: '카페에서 친구를 만나요.', exampleVi: 'Tôi gặp bạn ở quán cà phê.' },
        { id: 't1l2-v12', kr: '도서관', romaja: 'do-seo-gwan', vi: 'Thư viện', exampleKr: '도서관에서 책을 읽어요.', exampleVi: 'Tôi đọc sách ở thư viện.' }
      ],
      grammar: [
        {
          structure: 'Động từ / Tính từ + 아요 / 어요 / 해요',
          meaning: 'Đuôi câu trần thuật & nghi vấn lịch sự thân mật ở thì hiện tại',
          conjugation: 'Bỏ 다 ở động từ nguyên mẫu, xét nguyên âm cuối của gốc từ:\n1. Có nguyên âm ㅏ hoặc ㅗ → cộng 아요 (가다 → 가요, 오다 → 와요).\n2. Các nguyên âm còn lại (ㅓ, ㅜ, ㅡ, ㅣ...) → cộng 어요 (먹다 → 먹어요, 마시다 → 마셔요).\n3. Kết thúc bằng 하다 → đổi thành 해요 (공부하다 → 공부해요).',
          note: 'Đây là đuôi câu phổ biến nhất trong giao tiếp đời sống hằng ngày tại Hàn Quốc. Khi hỏi chỉ cần thêm dấu ? và lên giọng cuối câu.',
          examples: [
            { kr: '저는 매일 한국어를 공부해요.', romaja: 'jeo-neun mae-il han-gu-geo-reul gong-bu-hae-yo.', vi: 'Tôi học tiếng Hàn mỗi ngày.' },
            { kr: '지금 밥을 먹어요.', romaja: 'ji-geum ba-beul meo-geo-yo.', vi: 'Bây giờ tôi ăn cơm.' },
            { kr: '주말에 뭐 해요?', romaja: 'ju-ma-re mwo hae-yo?', vi: 'Cuối tuần bạn làm gì?' }
          ]
        },
        {
          structure: 'Danh từ (Địa điểm) + 에 가다 / 오다',
          meaning: 'Đi / Đến địa điểm nào đó',
          conjugation: 'Gắn trợ từ 에 ngay sau danh từ chỉ nơi chốn để chỉ phương hướng di chuyển hoặc đích đến.',
          note: 'Đi kèm với các động từ di chuyển như 가다 (đi), 오다 (đến), 다니다 (đi lại thường xuyên).',
          examples: [
            { kr: '학교에 가요.', romaja: 'hak-gyo-e ga-yo.', vi: 'Tôi đi đến trường.' },
            { kr: '언제 집에 와요?', romaja: 'eon-je ji-be wa-yo?', vi: 'Khi nào bạn về đến nhà?' },
            { kr: '내일 도서관에 가요.', romaja: 'nae-il do-seo-gwa-ne ga-yo.', vi: 'Ngày mai tôi đi thư viện.' }
          ]
        },
        {
          structure: 'Danh từ (Địa điểm) + 에서 + Động từ hành động',
          meaning: 'Làm việc gì đó TẠI / Ở một địa điểm',
          conjugation: 'Gắn 에서 ngay sau danh từ chỉ địa điểm nơi diễn ra hành động cụ thể (ăn, uống, học, làm việc, gặp gỡ...).',
          note: 'Phân biệt rõ: "학교에 가요" (Đi TỚI trường - chỉ hướng đích) khác với "학교에서 공부해요" (Học Ở trường - chỉ nơi diễn ra hành động).',
          examples: [
            { kr: '도서관에서 책을 읽어요.', romaja: 'do-seo-gwa-ne-seo chae-geul il-geo-yo.', vi: 'Tôi đọc sách ở thư viện.' },
            { kr: '식당에서 점심을 먹어요.', romaja: 'sik-dang-e-seo jeom-si-meul meo-geo-yo.', vi: 'Tôi ăn trưa ở nhà hàng.' },
            { kr: '어디에서 일해요?', romaja: 'eo-di-e-seo il-hae-yo?', vi: 'Bạn làm việc ở đâu?' }
          ]
        }
      ],
      dialogue: {
        title: 'Hẹn nhau đi học và uống cà phê',
        context: 'Jihun tình cờ gặp Nam trên đường trong khuôn viên trường.',
        lines: [
          { speaker: '지훈', side: 'left', kr: '남 씨, 안녕하세요! 지금 어디에 가요?', romaja: 'nam ssi, an-nyeong-ha-se-yo! ji-geum eo-di-e ga-yo?', vi: 'Chào Nam! Bây giờ bạn đang đi đâu thế?' },
          { speaker: '남', side: 'right', kr: '안녕하세요, 지훈 씨. 저는 도서관에 가요.', romaja: 'an-nyeong-ha-se-yo, ji-hun ssi. jeo-neun do-seo-gwa-ne ga-yo.', vi: 'Chào Jihun. Mình đang đi đến thư viện.' },
          { speaker: '지훈', side: 'left', kr: '도서관에서 뭐 해요?', romaja: 'do-seo-gwa-ne-seo mwo hae-yo?', vi: 'Bạn làm gì ở thư viện vậy?' },
          { speaker: '남', side: 'right', kr: '한국어를 공부해요. 지훈 씨는 집에 가요?', romaja: 'han-gu-geo-reul gong-bu-hae-yo. ji-hun ssi-neun ji-be ga-yo?', vi: 'Mình học tiếng Hàn. Còn Jihun đi về nhà hả?' },
          { speaker: '지훈', side: 'left', kr: '아니요, 카페에 가요. 카페에서 커피를 마셔요.', romaja: 'a-ni-yo, ka-pe-e ga-yo. ka-pe-e-seo keo-pi-reul ma-syeo-yo.', vi: 'Không, mình đi quán cà phê. Mình uống cà phê ở quán.' },
          { speaker: '남', side: 'right', kr: '아, 좋아요! 그럼 공부하고 같이 식당에서 밥을 먹어요.', romaja: 'a, jo-a-yo! geu-reom gong-bu-ha-go ga-chi sik-dang-e-seo ba-beul meo-geo-yo.', vi: 'Ồ hay quá! Vậy học xong chúng mình cùng ăn cơm ở quán ăn nhé.' }
        ]
      },
      exercises: {
        mcq: [
          {
            question: 'Động từ "마시다" (Uống) chia sang đuôi -아요/어요/해요 thành dạng nào?',
            options: ['마시아어요', '마셔요', '마사요', '마시해요'],
            answer: 1,
            explanation: 'Gốc "마시" kết thúc bằng nguyên âm ㅣ, cộng với 어요 rút gọn 시 + 어 = 셔 → 마셔요.'
          },
          {
            question: 'Chọn trợ từ đúng: "도서관____ 한국어를 공부해요."',
            options: ['에', '에서', '은', '을'],
            answer: 1,
            explanation: '"공부해요" (học) là động từ chỉ hành động diễn ra tại địa điểm nên phải dùng "에서".'
          },
          {
            question: 'Câu nào sau đây viết ĐÚNG ngữ pháp?',
            options: ['집에서 가요.', '학교에 공부해요.', '식당에서 밥을 먹어요.', '카페에 커피를 마셔요.'],
            answer: 2,
            explanation: 'Ăn cơm tại nhà hàng là hành động diễn ra ở địa điểm nên dùng "식당에서 밥을 먹어요".'
          }
        ],
        order: [
          {
            promptVi: 'Tôi học tiếng Hàn ở thư viện.',
            words: ['도서관에서', '한국어를', '공부해요.'],
            answer: '도서관에서 한국어를 공부해요.'
          },
          {
            promptVi: 'Bây giờ bạn đi đâu thế?',
            words: ['지금', '어디에', '가요?'],
            answer: '지금 어디에 가요?'
          },
          {
            promptVi: 'Tôi uống cà phê ở quán cà phê.',
            words: ['카페에서', '커피를', '마셔요.'],
            answer: '카페에서 커피를 마셔요.'
          }
        ],
        dictation: [
          {
            audioText: '학교에 가요',
            hintVi: 'Tôi đi đến trường',
            answer: '학교에 가요'
          },
          {
            audioText: '식당에서 밥을 먹어요',
            hintVi: 'Tôi ăn cơm ở nhà hàng',
            answer: '식당에서 밥을 먹어요'
          },
          {
            audioText: '한국어를 공부해요',
            hintVi: 'Tôi học tiếng Hàn',
            answer: '한국어를 공부해요'
          }
        ]
      }
    },

    // ==========================================
    // BÀI 3: MUA SẮM, GIÁ CẢ & THỜI GIAN
    // ==========================================
    {
      id: 't1-l3',
      number: 3,
      title: 'Mua sắm, Giá cả & Thời gian',
      krTitle: '쇼핑과 시간',
      description: 'Cách hỏi giá, gọi món/mua đồ với 주세요 và cách kết hợp số Thuần Hàn / Hán Hàn khi nói giờ giấc.',
      vocabulary: [
        { id: 't1l3-v1', kr: '얼마예요?', romaja: 'eol-ma-ye-yo?', vi: 'Bao nhiêu tiền vậy?', exampleKr: '이 사과 얼마예요?', exampleVi: 'Táo này bao nhiêu tiền vậy?' },
        { id: 't1l3-v2', kr: '원', romaja: 'won', vi: 'Đồng Won (tiền Hàn Quốc)', exampleKr: '사천오백 원이에요.', exampleVi: 'Giá là 4.500 won.' },
        { id: 't1l3-v3', kr: '개', romaja: 'gae', vi: 'Cái / Quả (đơn vị đếm đồ vật)', exampleKr: '사과 세 개 주세요.', exampleVi: 'Cho tôi 3 quả táo.' },
        { id: 't1l3-v4', kr: '잔', romaja: 'jan', vi: 'Ly / Tách / Cốc', exampleKr: '커피 두 잔 주세요.', exampleVi: 'Cho tôi 2 ly cà phê.' },
        { id: 't1l3-v5', kr: '시', romaja: 'si', vi: 'Giờ', exampleKr: '지금 두 시예요.', exampleVi: 'Bây giờ là 2 giờ.' },
        { id: 't1l3-v6', kr: '분', romaja: 'bun', vi: 'Phút', exampleKr: '아홉 시 삼십 분에 만나요.', exampleVi: 'Hẹn gặp lúc 9 giờ 30 phút nhé.' },
        { id: 't1l3-v7', kr: '지금', romaja: 'ji-geum', vi: 'Bây giờ', exampleKr: '지금 몇 시예요?', exampleVi: 'Bây giờ là mấy giờ?' },
        { id: 't1l3-v8', kr: '오늘', romaja: 'o-neul', vi: 'Hôm nay', exampleKr: '오늘 친구를 만나요.', exampleVi: 'Hôm nay tôi gặp bạn.' },
        { id: 't1l3-v9', kr: '내일', romaja: 'nae-il', vi: 'Ngày mai', exampleKr: '내일 여덟 시에 학교에 가요.', exampleVi: 'Ngày mai tôi đi học lúc 8 giờ.' },
        { id: 't1l3-v10', kr: '사과', romaja: 'sa-gwa', vi: 'Quả táo', exampleKr: '사과가 아주 맛있어요.', exampleVi: 'Táo rất ngon.' },
        { id: 't1l3-v11', kr: '물', romaja: 'mul', vi: 'Nước', exampleKr: '물 한 잔 주세요.', exampleVi: 'Vui lòng cho tôi một cốc nước.' },
        { id: 't1l3-v12', kr: '주다', romaja: 'ju-da', vi: 'Cho / Đưa', exampleKr: '메뉴판 좀 주세요.', exampleVi: 'Làm ơn cho tôi xem thực đơn.' }
      ],
      grammar: [
        {
          structure: 'Danh từ (+ Số lượng) + 주세요',
          meaning: 'Vui lòng cho tôi / Bán cho tôi...',
          conjugation: 'Đặt danh từ lên trước, theo sau là số Thuần Hàn + từ chỉ đơn vị (개, 잔, 병...) rồi kết thúc bằng 주세요.\nLưu ý 4 số Thuần Hàn biến đổi khi đứng trước đơn vị đếm: 하나 → 한 (1), 둘 → 두 (2), 셋 → 세 (3), 넷 → 네 (4).',
          note: 'Dùng cực kỳ phổ biến khi gọi món ở nhà hàng, quán cà phê hoặc mua hàng tại cửa hàng, siêu thị.',
          examples: [
            { kr: '아메리카노 두 잔 주세요.', romaja: 'a-me-ri-ka-no du jan ju-se-yo.', vi: 'Cho tôi 2 ly Americano.' },
            { kr: '사과 다섯 개 주세요.', romaja: 'sa-gwa da-seot gae ju-se-yo.', vi: 'Bán cho tôi 5 quả táo.' },
            { kr: '물 좀 주세요.', romaja: 'mul jom ju-se-yo.', vi: 'Làm ơn cho tôi xin chút nước.' }
          ]
        },
        {
          structure: '[Số Thuần Hàn] + 시 & [Số Hán Hàn] + 분',
          meaning: 'Cách nói Giờ và Phút trong tiếng Hàn',
          conjugation: '• Giờ (시) dùng SỐ THUẦN HÀN: 한 시 (1h), 두 시 (2h), 세 시 (3h), 네 시 (4h), 다섯 시 (5h), 여섯 시 (6h), 일곱 시 (7h), 여덟 시 (8h), 아홉 시 (9h), 열 시 (10h), 열한 시 (11h), 열두 시 (12h).\n• Phút (분) và Tiền tệ (원) dùng SỐ HÁN HÀN: 십 분 (10 phút), 삼십 분 / 반 (30 phút / rưỡi), 오천 원 (5.000 won).',
          note: 'Không được nhầm hệ số: Giờ luôn đi với Thuần Hàn, Phút luôn đi với Hán Hàn.',
          examples: [
            { kr: '지금 세 시 이십 분이에요.', romaja: 'ji-geum se si i-sip bu-ni-e-yo.', vi: 'Bây giờ là 3 giờ 20 phút.' },
            { kr: '일곱 시 반에 일어나요.', romaja: 'il-gop si ba-ne i-reo-na-yo.', vi: 'Tôi thức dậy lúc 7 giờ rưỡi.' },
            { kr: '이 커피는 사천오백 원이에요.', romaja: 'i keo-pi-neun sa-cheon-o-baek wo-ni-e-yo.', vi: 'Ly cà phê này giá 4.500 won.' }
          ]
        },
        {
          structure: 'Danh từ (Thời gian) + 에',
          meaning: 'Vào lúc... (Trợ từ chỉ thời điểm)',
          conjugation: 'Gắn 에 ngay sau danh từ chỉ giờ giấc, thứ trong tuần, tháng, năm.',
          note: 'QUAN TRỌNG: KHÔNG gắn 에 sau các trạng từ thời gian tương đối như 오늘 (hôm nay), 내일 (ngày mai), 어제 (hôm qua), 지금 (bây giờ), 언제 (khi nào).',
          examples: [
            { kr: '아홉 시에 수업을 시작해요.', romaja: 'a-hop si-e su-eo-beul si-ja-kae-yo.', vi: 'Lớp học bắt đầu vào lúc 9 giờ.' },
            { kr: '내일 두 시에 만나요.', romaja: 'nae-il du si-e man-na-yo.', vi: 'Ngày mai gặp nhau lúc 2 giờ nhé. (내일 không có 에, 두 시 có 에)' },
            { kr: '오늘 저녁에 뭐 먹어요?', romaja: 'o-neul jeo-nyeo-ge mwo meo-geo-yo?', vi: 'Tối hôm nay bạn ăn gì?' }
          ]
        }
      ],
      dialogue: {
        title: 'Gọi đồ uống ở quán cà phê',
        context: 'Hoa vào quán cà phê gần trường để mua đồ uống trước giờ học chiều.',
        lines: [
          { speaker: '점원', side: 'left', kr: '어서 오세요! 무엇을 드릴까요?', romaja: 'eo-seo o-se-yo! mu-eo-seul deu-ril-kka-yo?', vi: 'Xin mời vào! Tôi có thể lấy gì cho quý khách ạ?' },
          { speaker: '화', side: 'right', kr: '안녕하세요. 아이스 커피 얼마예요?', romaja: 'an-nyeong-ha-se-yo. a-i-seu keo-pi eol-ma-ye-yo?', vi: 'Xin chào. Cà phê đá giá bao nhiêu tiền vậy ạ?' },
          { speaker: '점원', side: 'left', kr: '한 잔에 사천 원이에요.', romaja: 'han ja-ne sa-cheon wo-ni-e-yo.', vi: 'Một ly giá 4.000 won ạ.' },
          { speaker: '화', side: 'right', kr: '네, 아이스 커피 두 잔 주세요. 그리고 빵 한 개 주세요.', romaja: 'ne, a-i-seu keo-pi du jan ju-se-yo. geu-ri-go ppang han gae ju-se-yo.', vi: 'Vâng, cho tôi 2 ly cà phê đá. Và cho tôi 1 cái bánh mì nữa.' },
          { speaker: '점원', side: 'left', kr: '모두 만 원입니다. 지금 드세요?', romaja: 'mo-du man wo-nim-ni-da. ji-geum deu-se-yo?', vi: 'Tổng cộng là 10.000 won ạ. Quý khách dùng ngay bây giờ chứ?' },
          { speaker: '화', side: 'right', kr: '아니요, 두 시에 수업이 있어요. 포장해 주세요.', romaja: 'a-ni-yo, du si-e su-eo-bi it-seo-yo. po-jang-hae ju-se-yo.', vi: 'Không ạ, lúc 2 giờ tôi có tiết học. Vui lòng gói mang đi giúp tôi.' }
        ]
      },
      exercises: {
        mcq: [
          {
            question: 'Cách nói "2 giờ 30 phút" nào sau đây là ĐÚNG?',
            options: ['이 시 삼십 분', '둘 시 삼십 분', '두 시 삼십 분', '두 시 서른 분'],
            answer: 2,
            explanation: 'Giờ dùng số Thuần Hàn (둘 đứng trước 시 rút thành 두 → 두 시), Phút dùng số Hán Hàn (삼십 분).'
          },
          {
            question: 'Từ chỉ thời gian nào sau đây KHÔNG ĐƯỢC gắn trợ từ "에" phía sau?',
            options: ['세 시 (3 giờ)', '내일 (Ngày mai)', '월요일 (Thứ Hai)', '아침 (Buổi sáng)'],
            answer: 1,
            explanation: 'Các từ 오늘, 내일, 어제, 지금, 언제 không đi kèm với trợ từ 에.'
          },
          {
            question: 'Khi muốn gọi "3 quả táo", bạn nói như thế nào?',
            options: ['사과 삼 개 주세요.', '사과 셋 개 주세요.', '사과 세 개 주세요.', '사과 세 잔 주세요.'],
            answer: 2,
            explanation: 'Đơn vị quả/cái là 개, đi với số Thuần Hàn: 셋 biến thành 세 trước danh từ đơn vị → 사과 세 개 주세요.'
          }
        ],
        order: [
          {
            promptVi: 'Cho tôi hai ly cà phê.',
            words: ['커피', '두 잔', '주세요.'],
            answer: '커피 두 잔 주세요.'
          },
          {
            promptVi: 'Táo này bao nhiêu tiền vậy?',
            words: ['이 사과', '얼마예요?'],
            answer: '이 사과 얼마예요?'
          },
          {
            promptVi: 'Ngày mai tôi đi học lúc 9 giờ.',
            words: ['내일', '아홉 시에', '학교에 가요.'],
            answer: '내일 아홉 시에 학교에 가요.'
          }
        ],
        dictation: [
          {
            audioText: '커피 두 잔 주세요',
            hintVi: 'Cho tôi hai ly cà phê',
            answer: '커피 두 잔 주세요'
          },
          {
            audioText: '지금 몇 시예요',
            hintVi: 'Bây giờ là mấy giờ?',
            answer: '지금 몇 시예요'
          },
          {
            audioText: '사과 세 개 주세요',
            hintVi: 'Cho tôi ba quả táo',
            answer: '사과 세 개 주세요'
          }
        ]
      }
    }

    // === DÁN TIẾP BÀI 4 ĐẾN BÀI 15 CỦA DATA-TOPIK1.JS VÀO NGAY DƯỚI ĐÂY ===
  ]
};