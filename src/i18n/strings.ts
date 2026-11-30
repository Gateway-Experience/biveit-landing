// The landing page's translations, by key and language. They started as a copy of the app's
// src/utils/i18nMappings.ts; this is now where the landing page's wording lives.
const STRINGS: Record<string, Record<string, string>> = {
  "auth_showcase_prompt_1": {
    "en": "Build a booking site for my bike rental.",
    "vi": "Làm giúp mình website đặt xe cho tiệm thuê xe.",
    "zh": "帮我做一个摩托车租赁的预订网站。",
    "ja": "バイクレンタル店の予約サイトを作って。",
    "ru": "Сделай сайт бронирования для моего проката.",
    "ko": "오토바이 렌탈 예약 웹사이트를 만들어 줘."
  },
  "auth_showcase_prompt_2": {
    "en": "Build an online menu for my café.",
    "vi": "Làm giúp mình thực đơn online cho quán cà phê.",
    "zh": "帮我做一个咖啡馆的在线菜单。",
    "ja": "カフェのオンラインメニューを作って。",
    "ru": "Сделай онлайн-меню для моего кафе.",
    "ko": "우리 카페의 온라인 메뉴를 만들어 줘."
  },
  "auth_showcase_prompt_3": {
    "en": "Build a shop for my perfume brand.",
    "vi": "Làm giúp mình cửa hàng online cho hãng nước hoa.",
    "zh": "帮我做一个香水品牌的网店。",
    "ja": "香水ブランドのネットショップを作って。",
    "ru": "Сделай интернет-магазин для моих духов.",
    "ko": "향수 브랜드 온라인 쇼핑몰을 만들어 줘."
  },
  "auth_showcase_prompt_4": {
    "en": "Build a portfolio for my photography.",
    "vi": "Làm giúp mình portfolio cho các bộ ảnh.",
    "zh": "帮我做一个摄影作品集网站。",
    "ja": "写真のポートフォリオサイトを作って。",
    "ru": "Сделай портфолио для моих фотографий.",
    "ko": "사진 포트폴리오 사이트를 만들어 줘."
  },
  "landing_biz_astrology": {
    "en": "Astrology & numerology",
    "vi": "Tử vi & thần số học",
    "zh": "紫微斗数 & 数字命理",
    "ja": "占星術 & 数秘術",
    "ru": "Астрология и нумерология",
    "ko": "점성술 & 수비학"
  },
  "landing_biz_games": {
    "en": "Mobile game studio",
    "vi": "Studio game di động",
    "zh": "手游工作室",
    "ja": "モバイルゲームスタジオ",
    "ru": "Студия мобильных игр",
    "ko": "모바일 게임 스튜디오"
  },
  "landing_example_domain_pixie": {
    "en": "4pixiegames.com",
    "vi": "4pixiegames.com",
    "zh": "4pixiegames.com",
    "ja": "4pixiegames.com",
    "ru": "4pixiegames.com",
    "ko": "4pixiegames.com"
  },
  "landing_site_pixie_desc": {
    "en": "Describe a game in a sentence, get it built and published.",
    "vi": "Mô tả trò chơi trong một câu, nhận game hoàn chỉnh và lên chợ ứng dụng.",
    "zh": "用一句话描述游戏，就能做好并上架。",
    "ja": "ゲームを一文で伝えるだけで、制作から公開まで。",
    "ru": "Опишите игру одной фразой, и её сделают и опубликуют.",
    "ko": "게임을 한 문장으로 설명하면 만들어서 출시까지 해 줘요."
  },
  "landing_biz_puzzles": {
    "en": "Word puzzles",
    "vi": "Trò chơi ô chữ",
    "zh": "文字谜题",
    "ja": "言葉パズル",
    "ru": "Словесные головоломки",
    "ko": "단어 퍼즐"
  },
  "landing_example_domain_wordpuzzle": {
    "en": "wordpuzzle.biveitapp.com",
    "vi": "wordpuzzle.biveitapp.com",
    "zh": "wordpuzzle.biveitapp.com",
    "ja": "wordpuzzle.biveitapp.com",
    "ru": "wordpuzzle.biveitapp.com",
    "ko": "wordpuzzle.biveitapp.com"
  },
  "landing_site_wordpuzzle_desc": {
    "en": "Turn any topic into a crossword or word search.",
    "vi": "Biến bất kỳ chủ đề nào thành ô chữ hoặc trò tìm từ.",
    "zh": "把任何主题变成填字游戏或找词游戏。",
    "ja": "どんなテーマもクロスワードや単語探しパズルに。",
    "ru": "Превратите любую тему в кроссворд или поиск слов.",
    "ko": "어떤 주제든 십자말풀이나 단어 찾기로 만들어 줘요."
  },
  "landing_biz_crypto": {
    "en": "Crypto news",
    "vi": "Tin tức tiền mã hóa",
    "zh": "加密货币资讯",
    "ja": "暗号資産ニュース",
    "ru": "Новости о криптовалютах",
    "ko": "암호화폐 뉴스"
  },
  "landing_example_domain_cryptocalm": {
    "en": "cryptocalm.biveitapp.com",
    "vi": "cryptocalm.biveitapp.com",
    "zh": "cryptocalm.biveitapp.com",
    "ja": "cryptocalm.biveitapp.com",
    "ru": "cryptocalm.biveitapp.com",
    "ko": "cryptocalm.biveitapp.com"
  },
  "landing_site_cryptocalm_desc": {
    "en": "All the crypto news in one calm feed, with live prices.",
    "vi": "Mọi tin tức tiền mã hóa trong một bảng tin dễ đọc, kèm giá trực tiếp.",
    "zh": "所有加密货币资讯汇成一个清爽的信息流，附实时价格。",
    "ja": "暗号資産のニュースを落ち着いた一つのフィードに。価格もリアルタイムで。",
    "ru": "Все новости о криптовалютах в одной спокойной ленте, с ценами в реальном времени.",
    "ko": "암호화폐 뉴스를 차분한 피드 하나에 모았어요. 실시간 시세도 함께요."
  },
  "landing_example_domain_tuvi": {
    "en": "tuvithanso.org",
    "vi": "tuvithanso.org",
    "zh": "tuvithanso.org",
    "ja": "tuvithanso.org",
    "ru": "tuvithanso.org",
    "ko": "tuvithanso.org"
  },
  "landing_site_tuvi_desc": {
    "en": "Enter your birth date and time, get your astrology chart.",
    "vi": "Nhập ngày giờ sinh, lập lá số tử vi ngay.",
    "zh": "输入出生日期和时间，排出你的紫微命盘。",
    "ja": "生年月日と時刻を入れて、命盤を作成。",
    "ru": "Введите дату и время рождения и получите свой гороскоп.",
    "ko": "생년월일과 태어난 시간을 넣고 명반을 받아요."
  },
  "terms_title": {
    "en": "Terms of Service",
    "vi": "Điều khoản dịch vụ",
    "zh": "服务条款",
    "ja": "利用規約",
    "ru": "Условия использования",
    "ko": "서비스 약관"
  },
  "cookie_policy_title": {
    "en": "Cookie Policy",
    "vi": "Chính sách cookie",
    "zh": "Cookie 政策",
    "ja": "Cookieポリシー",
    "ru": "Политика использования cookie",
    "ko": "쿠키 정책"
  },
  "landing_adv_design_title": {
    "en": "Custom UI/UX",
    "vi": "Giao diện thiết kế riêng",
    "zh": "定制 UI/UX",
    "ja": "オリジナルの UI/UX",
    "ru": "Индивидуальный UI/UX",
    "ko": "맞춤형 UI/UX"
  },
  "landing_adv_responsive_title": {
    "en": "Responsive design",
    "vi": "Tương thích mọi thiết bị",
    "zh": "响应式设计",
    "ja": "レスポンシブデザイン",
    "ru": "Адаптивный дизайн",
    "ko": "반응형 디자인"
  },
  "landing_adv_seo_title": {
    "en": "SEO ready",
    "vi": "Chuẩn SEO",
    "zh": "SEO 就绪",
    "ja": "SEO 対策済み",
    "ru": "Готов к SEO",
    "ko": "SEO 준비 완료"
  },
  "landing_adv_speed_title": {
    "en": "Lightning fast",
    "vi": "Nhanh như chớp",
    "zh": "闪电般快",
    "ja": "爆速表示",
    "ru": "Молниеносная скорость",
    "ko": "번개처럼 빠르게"
  },
  "landing_adv_tick_changes": {
    "en": "Changes whenever you like",
    "vi": "Chỉnh sửa bất cứ lúc nào",
    "zh": "想改就改",
    "ja": "いつでも変更 OK",
    "ru": "Правки когда угодно",
    "ko": "원할 때마다 수정"
  },
  "landing_biz_cafe": {
    "en": "Cafés & restaurants",
    "vi": "Quán cà phê & nhà hàng",
    "zh": "咖啡馆 & 餐厅",
    "ja": "カフェ & レストラン",
    "ru": "Кафе и рестораны",
    "ko": "카페 & 레스토랑"
  },
  "landing_biz_clothes": {
    "en": "Clothing shops",
    "vi": "Cửa hàng thời trang",
    "zh": "服装店",
    "ja": "アパレルショップ",
    "ru": "Магазины одежды",
    "ko": "옷가게"
  },
  "landing_biz_events": {
    "en": "Events & tickets",
    "vi": "Sự kiện & bán vé",
    "zh": "活动 & 票务",
    "ja": "イベント & チケット",
    "ru": "Мероприятия и билеты",
    "ko": "이벤트 & 티켓"
  },
  "landing_biz_flowers": {
    "en": "Flower shops",
    "vi": "Tiệm hoa",
    "zh": "花店",
    "ja": "花屋",
    "ru": "Цветочные магазины",
    "ko": "꽃집"
  },
  "landing_biz_gym": {
    "en": "Gyms & classes",
    "vi": "Phòng gym & lớp học",
    "zh": "健身房 & 课程",
    "ja": "ジム & レッスン",
    "ru": "Спортзалы и занятия",
    "ko": "헬스장 & 클래스"
  },
  "landing_biz_hotel": {
    "en": "Hotel rooms",
    "vi": "Khách sạn",
    "zh": "酒店客房",
    "ja": "ホテル",
    "ru": "Гостиницы",
    "ko": "호텔 객실"
  },
  "landing_biz_house": {
    "en": "House rentals",
    "vi": "Cho thuê nhà",
    "zh": "房屋出租",
    "ja": "貸し家",
    "ru": "Аренда домов",
    "ko": "주택 임대"
  },
  "landing_biz_motorbike": {
    "en": "Motorbike rentals",
    "vi": "Cho thuê xe máy",
    "zh": "摩托车租赁",
    "ja": "バイクレンタル",
    "ru": "Прокат мотобайков",
    "ko": "오토바이 렌탈"
  },
  "landing_biz_perfume": {
    "en": "Perfume stores",
    "vi": "Cửa hàng nước hoa",
    "zh": "香水店",
    "ja": "香水ショップ",
    "ru": "Парфюмерные магазины",
    "ko": "향수 매장"
  },
  "landing_biz_photo": {
    "en": "Photographers",
    "vi": "Nhiếp ảnh gia",
    "zh": "摄影师",
    "ja": "フォトグラファー",
    "ru": "Фотографы",
    "ko": "사진작가"
  },
  "landing_biz_portfolio": {
    "en": "Personal portfolios",
    "vi": "Portfolio cá nhân",
    "zh": "个人作品集",
    "ja": "個人ポートフォリオ",
    "ru": "Личные портфолио",
    "ko": "개인 포트폴리오"
  },
  "landing_biz_salon": {
    "en": "Hair & beauty salons",
    "vi": "Salon tóc & làm đẹp",
    "zh": "美发 & 美容",
    "ja": "ヘア & ビューティーサロン",
    "ru": "Салоны красоты",
    "ko": "헤어 & 뷰티 살롱"
  },
  "landing_compare_change_usual": {
    "en": "Every change means another email and a wait",
    "vi": "Mỗi lần sửa lại phải gửi email và chờ đợi",
    "zh": "每改一次都要发邮件、再等着",
    "ja": "変更のたびにメールして待つ",
    "ru": "Каждая правка: новое письмо и ожидание",
    "ko": "수정할 때마다 이메일 보내고 기다리기"
  },
  "landing_compare_change_vib3": {
    "en": "Ask in the chat, see it change live",
    "vi": "Nhắn trong khung chat, thấy thay đổi ngay",
    "zh": "在聊天里说一声，实时看到变化",
    "ja": "チャットで頼めば、その場で反映",
    "ru": "Попросите в чате и сразу увидите изменения",
    "ko": "채팅으로 요청하면 바로 바뀌는 걸 확인"
  },
  "landing_compare_host_usual": {
    "en": "Sort out hosting & domain yourself",
    "vi": "Tự lo hosting & tên miền",
    "zh": "托管 & 域名自己搞定",
    "ja": "ホスティング & ドメインは自分で用意",
    "ru": "Самому разбираться с хостингом и доменом",
    "ko": "호스팅 & 도메인은 직접 해결"
  },
  "landing_compare_host_vib3": {
    "en": "Already taken care of",
    "vi": "Chúng tôi lo hết",
    "zh": "我们已经帮你搞定",
    "ja": "すべておまかせ",
    "ru": "Мы уже обо всём позаботились",
    "ko": "이미 다 준비돼 있어요"
  },
  "landing_compare_talk_usual": {
    "en": "Explain your idea in tech terms",
    "vi": "Phải giải thích ý tưởng bằng thuật ngữ kỹ thuật",
    "zh": "得用技术语言解释你的想法",
    "ja": "アイデアを専門用語で説明",
    "ru": "Объяснять идею техническим языком",
    "ko": "아이디어를 기술 용어로 설명해야 해요"
  },
  "landing_compare_talk_vib3": {
    "en": "Just talk normally",
    "vi": "Chỉ cần nói chuyện bình thường",
    "zh": "正常聊天就行",
    "ja": "ふつうに話すだけ",
    "ru": "Просто говорите как обычно",
    "ko": "평소처럼 말하면 돼요"
  },
  "landing_compare_time_usual": {
    "en": "Weeks of back-and-forth",
    "vi": "Mất vài tuần trao đổi qua lại",
    "zh": "来来回回好几周",
    "ja": "何週間ものやりとり",
    "ru": "Недели переписки",
    "ko": "몇 주 동안 주고받기"
  },
  "landing_compare_time_vib3": {
    "en": "About a day",
    "vi": "Khoảng một ngày",
    "zh": "大约一天",
    "ja": "約 1 日",
    "ru": "Около дня",
    "ko": "하루 정도"
  },
  "landing_compare_title": {
    "en": "The usual way vs. the easy way",
    "vi": "Cách truyền thống và cách dễ dàng",
    "zh": "老办法 vs. 省心办法",
    "ja": "いつものやり方 vs. かんたんなやり方",
    "ru": "Как обычно и как проще",
    "ko": "흔한 방법 vs. 쉬운 방법"
  },
  "landing_compare_usual": {
    "en": "Hiring it out",
    "vi": "Thuê đơn vị làm web",
    "zh": "外包给别人",
    "ja": "外注する場合",
    "ru": "Заказать у подрядчика",
    "ko": "외주 맡기기"
  },
  "landing_compare_vib3": {
    "en": "With {{appName}}",
    "vi": "Với {{appName}}",
    "zh": "用 {{appName}}",
    "ja": "{{appName}} なら",
    "ru": "С {{appName}}",
    "ko": "{{appName}}와 함께"
  },
  "landing_cta_start": {
    "en": "Start my website",
    "vi": "Tạo website ngay",
    "zh": "开始做我的网站",
    "ja": "サイトを作り始める",
    "ru": "Создать мой сайт",
    "ko": "내 웹사이트 시작하기"
  },
  "landing_deal_eyebrow": {
    "en": "Who does what",
    "vi": "Phân công rõ ràng",
    "zh": "分工明确",
    "ja": "役割分担",
    "ru": "Кто что делает",
    "ko": "누가 무엇을 하나요"
  },
  "landing_deal_ours": {
    "en": "Our part",
    "vi": "Phần của chúng tôi",
    "zh": "我们来做的",
    "ja": "私たちの担当",
    "ru": "Наша часть",
    "ko": "저희가 할 일"
  },
  "landing_deal_ours_accounts": {
    "en": "Customer logins (Google too)",
    "vi": "Tài khoản cho khách (cả đăng nhập Google)",
    "zh": "顾客登录（支持 Google）",
    "ja": "お客さまのログイン（Google にも対応）",
    "ru": "Вход для клиентов (и через Google)",
    "ko": "고객 로그인 (Google 포함)"
  },
  "landing_deal_ours_badge": {
    "en": "Everything else",
    "vi": "Toàn bộ phần còn lại",
    "zh": "其他全部",
    "ja": "それ以外ぜんぶ",
    "ru": "Всё остальное",
    "ko": "나머지 전부"
  },
  "landing_deal_ours_booking": {
    "en": "Bookings, orders & forms",
    "vi": "Đặt chỗ, đơn hàng & biểu mẫu",
    "zh": "预订、订单 & 表单",
    "ja": "予約、注文 & フォーム",
    "ru": "Бронирования, заказы и формы",
    "ko": "예약, 주문 & 문의 양식"
  },
  "landing_deal_ours_data": {
    "en": "A safe home for your data",
    "vi": "Lưu trữ dữ liệu an toàn",
    "zh": "安全存放你的数据",
    "ja": "データの安全な保管場所",
    "ru": "Надёжное хранилище для ваших данных",
    "ko": "데이터를 위한 안전한 보관소"
  },
  "landing_deal_ours_design": {
    "en": "Design & layout",
    "vi": "Thiết kế & bố cục",
    "zh": "设计 & 布局",
    "ja": "デザイン & レイアウト",
    "ru": "Дизайн и вёрстка",
    "ko": "디자인 & 레이아웃"
  },
  "landing_deal_ours_domain": {
    "en": "Your own domain name",
    "vi": "Tên miền riêng",
    "zh": "专属域名",
    "ja": "独自ドメイン",
    "ru": "Собственное доменное имя",
    "ko": "나만의 도메인 이름"
  },
  "landing_deal_ours_hosting": {
    "en": "Hosting",
    "vi": "Hosting",
    "zh": "托管",
    "ja": "ホスティング",
    "ru": "Хостинг",
    "ko": "호스팅"
  },
  "landing_deal_ours_launch": {
    "en": "Launching & keeping it running",
    "vi": "Đưa lên mạng & duy trì hoạt động",
    "zh": "上线 & 持续运行",
    "ja": "公開 & 運用",
    "ru": "Запуск и поддержка работы",
    "ko": "오픈 & 안정적인 운영"
  },
  "landing_deal_ours_pages": {
    "en": "Every page & button",
    "vi": "Từng trang, từng nút bấm",
    "zh": "每个页面 & 按钮",
    "ja": "すべてのページ & ボタン",
    "ru": "Каждая страница и кнопка",
    "ko": "모든 페이지 & 버튼"
  },
  "landing_deal_ours_security": {
    "en": "Security padlock (https)",
    "vi": "Chứng chỉ bảo mật (https)",
    "zh": "安全锁（https）",
    "ja": "セキュリティの鍵マーク（https）",
    "ru": "Защищённое соединение (https)",
    "ko": "보안 자물쇠 (https)"
  },
  "landing_deal_subtitle": {
    "en": "You know your business, we know websites. So each of us does what we're good at. Our list just happens to be a little longer.",
    "vi": "Bạn hiểu rõ công việc kinh doanh của mình, còn chúng tôi rành về website. Mỗi bên làm đúng việc mình giỏi, chỉ là phần việc của chúng tôi nhiều hơn một chút.",
    "zh": "你懂你的生意，我们懂网站。各做各擅长的事，只不过我们的清单稍微长一点。",
    "ja": "ビジネスのことはあなたが、サイトのことは私たちがよく知っています。だからそれぞれ得意なことを。私たちのリストのほうが、ちょっと長いだけです。",
    "ru": "Вы знаете свой бизнес, мы знаем сайты. Каждый делает то, что умеет лучше всего. Просто наш список чуть длиннее.",
    "ko": "사업은 당신이 잘 알고, 웹사이트는 저희가 잘 알아요. 각자 잘하는 걸 하면 돼요. 저희 할 일이 조금 더 많을 뿐이에요."
  },
  "landing_deal_title": {
    "en": "You bring the idea. We handle everything else.",
    "vi": "Bạn có ý tưởng. Mọi việc còn lại để chúng tôi lo.",
    "zh": "你出点子，剩下的都交给我们。",
    "ja": "アイデアはあなた、それ以外は全部私たち。",
    "ru": "От вас идея. Всё остальное на нас.",
    "ko": "아이디어만 가져오세요. 나머지는 저희가 다 해요."
  },
  "landing_deal_yours": {
    "en": "Your part",
    "vi": "Phần của bạn",
    "zh": "你要做的",
    "ja": "あなたの担当",
    "ru": "Ваша часть",
    "ko": "당신이 할 일"
  },
  "landing_deal_yours_1": {
    "en": "Tell us about your business",
    "vi": "Kể về công việc kinh doanh",
    "zh": "介绍一下你的生意",
    "ja": "ビジネスについて話す",
    "ru": "Расскажите о своём бизнесе",
    "ko": "사업에 대해 알려 주기"
  },
  "landing_deal_yours_2": {
    "en": "Tap a few easy answers",
    "vi": "Bấm chọn vài câu trả lời có sẵn",
    "zh": "点几个简单的选项",
    "ja": "かんたんな質問にタップで答える",
    "ru": "Ответьте на пару простых вопросов",
    "ko": "쉬운 질문 몇 개에 탭하기"
  },
  "landing_deal_yours_3": {
    "en": "Say “looks good!”",
    "vi": "Chốt: “Ưng rồi!”",
    "zh": "说一句“挺好的！”",
    "ja": "「いいね！」と言う",
    "ru": "Скажите «Отлично!»",
    "ko": "“좋아요!” 말하기"
  },
  "landing_deal_yours_time": {
    "en": "Time needed: about a coffee or two.",
    "vi": "Thời gian: chừng một, hai ly cà phê.",
    "zh": "所需时间：大概一两杯咖啡的功夫。",
    "ja": "所要時間：コーヒー 1、2 杯ぶんくらい。",
    "ru": "Нужно времени: примерно чашка-другая кофе.",
    "ko": "필요한 시간: 커피 한두 잔 정도."
  },
  "landing_demo_new_project": {
    "en": "New project",
    "vi": "Dự án mới",
    "zh": "新建项目",
    "ja": "新しいプロジェクト",
    "ru": "Новый проект",
    "ko": "새 프로젝트"
  },
  "landing_demo_home": {
    "en": "Home",
    "vi": "Trang chủ",
    "zh": "首页",
    "ja": "ホーム",
    "ru": "Главная",
    "ko": "홈"
  },
  "landing_demo_search": {
    "en": "Search",
    "vi": "Tìm kiếm",
    "zh": "搜索",
    "ja": "検索",
    "ru": "Поиск",
    "ko": "검색"
  },
  "landing_demo_recents": {
    "en": "Recents",
    "vi": "Gần đây",
    "zh": "最近",
    "ja": "最近",
    "ru": "Недавние",
    "ko": "최근"
  },
  "landing_demo_recent_yoga": {
    "en": "Yoga classes",
    "vi": "Lớp yoga",
    "zh": "瑜伽课",
    "ja": "ヨガ教室",
    "ru": "Занятия йогой",
    "ko": "요가 수업"
  },
  "landing_demo_recent_wedding": {
    "en": "Our wedding",
    "vi": "Đám cưới của chúng mình",
    "zh": "我们的婚礼",
    "ja": "私たちの結婚式",
    "ru": "Наша свадьба",
    "ko": "우리 결혼식"
  },
  "landing_demo_composer": {
    "en": "Message Biveit",
    "vi": "Nhắn cho Biveit",
    "zh": "给 Biveit 发消息",
    "ja": "Biveit にメッセージ",
    "ru": "Сообщение для Biveit",
    "ko": "Biveit에게 메시지 보내기"
  },
  "landing_demo_user_msg": {
    "en": "Hi, I'm {{name}}! I run a small café and want a website where people can see our menu and book a table.",
    "vi": "Chào, mình là {{name}}! Mình có một quán cà phê nhỏ và muốn có website để khách xem thực đơn và đặt bàn.",
    "zh": "你好，我是 {{name}}！我开了一家小咖啡馆，想要一个网站，让客人能看菜单、订座位。",
    "ja": "こんにちは、{{name}} です！小さなカフェをやっていて、メニューを見たり席を予約したりできるサイトがほしいです。",
    "ru": "Привет, я {{name}}! У меня небольшое кафе, и мне нужен сайт, где гости смогут посмотреть меню и забронировать столик.",
    "ko": "안녕하세요, {{name}}예요! 작은 카페를 하고 있는데, 손님들이 메뉴를 보고 자리를 예약할 수 있는 웹사이트가 필요해요."
  },
  "landing_demo_agent_question": {
    "en": "Sounds lovely, {{name}}! When guests book a table, should they pay a deposit?",
    "vi": "Nghe hay quá, {{name}}! Khi khách đặt bàn, họ có cần đặt cọc không?",
    "zh": "听起来很棒，{{name}}！客人订座时需要先付定金吗？",
    "ja": "すてきですね、{{name}} さん！席を予約するとき、お客さんに前金を払ってもらいますか？",
    "ru": "Звучит чудесно, {{name}}! Когда гости бронируют столик, нужен ли залог?",
    "ko": "멋져요, {{name}} 님! 손님이 자리를 예약할 때 예약금을 받을까요?"
  },
  "landing_demo_option_no_deposit": {
    "en": "No deposit",
    "vi": "Không cần cọc",
    "zh": "不用定金",
    "ja": "前金なし",
    "ru": "Без залога",
    "ko": "예약금 없이"
  },
  "landing_demo_option_deposit": {
    "en": "Yes, a small one",
    "vi": "Có, cọc ít thôi",
    "zh": "要，收一点",
    "ja": "はい、少しだけ",
    "ru": "Да, небольшой",
    "ko": "네, 조금만"
  },
  "landing_demo_agent_plan": {
    "en": "Got it. Here's the plan for your site.",
    "vi": "Đã rõ. Đây là kế hoạch cho website của bạn.",
    "zh": "明白了。这是你网站的方案。",
    "ja": "わかりました。サイトのプランはこちらです。",
    "ru": "Понял. Вот план вашего сайта.",
    "ko": "알겠어요. 사이트 계획은 이렇게 잡았어요."
  },
  "landing_demo_plan_title": {
    "en": "Site plan",
    "vi": "Kế hoạch website",
    "zh": "网站方案",
    "ja": "サイトプラン",
    "ru": "План сайта",
    "ko": "사이트 계획"
  },
  "landing_demo_plan_pages": {
    "en": "Home, Menu, Book a table, Contact",
    "vi": "Trang chủ, Thực đơn, Đặt bàn, Liên hệ",
    "zh": "首页、菜单、订座、联系我们",
    "ja": "ホーム、メニュー、席の予約、お問い合わせ",
    "ru": "Главная, Меню, Бронь столика, Контакты",
    "ko": "홈, 메뉴, 자리 예약, 연락처"
  },
  "landing_demo_open": {
    "en": "Open",
    "vi": "Mở",
    "zh": "打开",
    "ja": "開く",
    "ru": "Открыть",
    "ko": "열기"
  },
  "landing_demo_option_build": {
    "en": "Looks good, build it",
    "vi": "Ổn rồi, làm thôi",
    "zh": "不错，开始做吧",
    "ja": "いいね、作って",
    "ru": "Отлично, делай",
    "ko": "좋아요, 만들어 주세요"
  },
  "landing_demo_option_tweak": {
    "en": "Change something",
    "vi": "Sửa chút đã",
    "zh": "改一点",
    "ja": "少し変えたい",
    "ru": "Кое-что поменять",
    "ko": "조금 바꿀래요"
  },
  "landing_demo_agent_building": {
    "en": "On it! Sit back while I build your site.",
    "vi": "Bắt tay vào làm ngay! Bạn cứ thư giãn nhé.",
    "zh": "马上开始！你先歇会儿，我来搭建。",
    "ja": "おまかせください！くつろいでお待ちください。",
    "ru": "Уже делаю! Отдохните, пока я собираю сайт.",
    "ko": "바로 시작할게요! 편하게 기다려 주세요."
  },
  "landing_demo_task_pages": {
    "en": "Laying out the pages",
    "vi": "Sắp xếp các trang",
    "zh": "排版各个页面",
    "ja": "ページを組み立て中",
    "ru": "Раскладываю страницы",
    "ko": "페이지 배치하기"
  },
  "landing_demo_task_style": {
    "en": "Picking colors and fonts",
    "vi": "Chọn màu sắc và phông chữ",
    "zh": "挑选颜色和字体",
    "ja": "色とフォントを選択",
    "ru": "Подбираю цвета и шрифты",
    "ko": "색상과 글꼴 고르기"
  },
  "landing_demo_task_booking": {
    "en": "Setting up table bookings",
    "vi": "Thiết lập đặt bàn",
    "zh": "设置订座功能",
    "ja": "席の予約を設定",
    "ru": "Настраиваю бронирование",
    "ko": "자리 예약 설정하기"
  },
  "landing_demo_task_test": {
    "en": "Testing every page",
    "vi": "Kiểm tra từng trang",
    "zh": "测试每个页面",
    "ja": "全ページをテスト",
    "ru": "Проверяю каждую страницу",
    "ko": "모든 페이지 테스트하기"
  },
  "landing_demo_working": {
    "en": "Working",
    "vi": "Đang làm",
    "zh": "进行中",
    "ja": "作業中",
    "ru": "В работе",
    "ko": "작업 중"
  },
  "landing_demo_done": {
    "en": "Done",
    "vi": "Xong",
    "zh": "完成",
    "ja": "完了",
    "ru": "Готово",
    "ko": "완료"
  },
  "landing_demo_preview": {
    "en": "Preview",
    "vi": "Xem trước",
    "zh": "预览",
    "ja": "プレビュー",
    "ru": "Предпросмотр",
    "ko": "미리보기"
  },
  "landing_demo_agent_ready": {
    "en": "Your site is ready! Shall I put it online at {{domain}}?",
    "vi": "Website đã xong! Mình đưa lên mạng tại {{domain}} nhé?",
    "zh": "网站做好了！要我把它发布到 {{domain}} 吗？",
    "ja": "サイトが完成しました！{{domain}} で公開しましょうか？",
    "ru": "Сайт готов! Запустить его по адресу {{domain}}?",
    "ko": "사이트가 완성됐어요! {{domain}} 주소로 공개할까요?"
  },
  "landing_demo_option_golive": {
    "en": "Go live",
    "vi": "Đưa lên mạng",
    "zh": "发布上线",
    "ja": "公開する",
    "ru": "Запустить",
    "ko": "공개하기"
  },
  "landing_demo_option_later": {
    "en": "Not yet",
    "vi": "Để sau",
    "zh": "先不用",
    "ja": "まだ",
    "ru": "Пока нет",
    "ko": "아직이요"
  },
  "landing_demo_agent_live": {
    "en": "You're live! Share {{domain}} with your guests.",
    "vi": "Website đã lên mạng! Gửi {{domain}} cho khách của bạn nhé.",
    "zh": "已经上线了！把 {{domain}} 分享给你的客人吧。",
    "ja": "公開しました！{{domain}} をお客さんに伝えましょう。",
    "ru": "Сайт работает! Поделитесь адресом {{domain}} с гостями.",
    "ko": "공개됐어요! 손님들에게 {{domain}} 주소를 알려 주세요."
  },
  "landing_example_domain_cafe": {
    "en": "yourcafe.com",
    "vi": "cafecuaban.vn",
    "zh": "yourcafe.com",
    "ja": "yourcafe.com",
    "ru": "yourcafe.com",
    "ko": "yourcafe.com"
  },
  "landing_faq_changes_a": {
    "en": "Of course. Tell us what you'd like different in the chat and watch the site update.",
    "vi": "Tất nhiên rồi. Bạn chỉ cần nhắn điều muốn thay đổi trong khung chat và xem website được cập nhật ngay.",
    "zh": "当然可以。在聊天里告诉我们想改什么，看着网站马上更新。",
    "ja": "もちろんです。変えたいところをチャットで伝えれば、サイトが更新されるのをその場で確認できます。",
    "ru": "Конечно. Напишите в чате, что хотите изменить, и смотрите, как обновляется сайт.",
    "ko": "물론이죠. 바꾸고 싶은 부분을 채팅으로 말하면 사이트가 바뀌는 걸 바로 볼 수 있어요."
  },
  "landing_faq_changes_q": {
    "en": "Can I change things later?",
    "vi": "Sau này tôi có thể chỉnh sửa không?",
    "zh": "以后还能修改吗？",
    "ja": "あとから変更できますか？",
    "ru": "Можно ли потом что-то поменять?",
    "ko": "나중에 수정할 수 있나요?"
  },
  "landing_faq_cost_a": {
    "en": "Building your site is free. When it's ready, get its code for {{oneTimePrice}} once and host it yourself, or subscribe for {{monthlyPrice}} a month or {{yearlyPrice}} a year and we'll put it online for you. A domain is extra; on the yearly plan, its first year is free if it costs {{freeDomainMaxPrice}} a year or less.",
    "vi": "Xây dựng website là miễn phí. Khi đã sẵn sàng, bạn có thể nhận mã nguồn với {{oneTimePrice}} một lần và tự lo hosting, hoặc đăng ký {{monthlyPrice}} mỗi tháng hay {{yearlyPrice}} mỗi năm để chúng tôi đưa website lên mạng giúp bạn. Tên miền tính riêng; với gói năm, năm đầu của tên miền được miễn phí nếu giá từ {{freeDomainMaxPrice}} một năm trở xuống.",
    "zh": "搭建网站是免费的。做好后，你可以一次性支付 {{oneTimePrice}} 拿走代码自行托管，或者订阅（每月 {{monthlyPrice}} 或每年 {{yearlyPrice}}），由我们帮你上线。域名另计；按年方案下，年费不超过 {{freeDomainMaxPrice}} 的域名第一年免费。",
    "ja": "サイト作りは無料です。完成したら、1 回 {{oneTimePrice}} でコードを受け取ってご自身でホスティングするか、月額 {{monthlyPrice}} または年額 {{yearlyPrice}} のサブスクリプションで公開まで私たちにお任せいただけます。ドメインは別料金で、年額プランなら年 {{freeDomainMaxPrice}} 以下のドメインは初年度無料です。",
    "ru": "Создать сайт — бесплатно. Когда он готов, заберите код за {{oneTimePrice}} единоразово и разместите его сами или оформите подписку за {{monthlyPrice}} в месяц или {{yearlyPrice}} в год — и мы запустим сайт за вас. Домен оплачивается отдельно; на годовом тарифе первый год домена бесплатен, если он стоит не больше {{freeDomainMaxPrice}} в год.",
    "ko": "사이트 만들기는 무료예요. 완성되면 {{oneTimePrice}}(1회)로 코드를 받아 직접 호스팅하거나, 월 {{monthlyPrice}} 또는 연 {{yearlyPrice}} 구독으로 저희가 온라인에 올려 드려요. 도메인은 별도이고, 연간 요금제에서는 연 {{freeDomainMaxPrice}} 이하 도메인의 첫해가 무료예요."
  },
  "landing_faq_cost_q": {
    "en": "How much does it cost?",
    "vi": "Chi phí bao nhiêu?",
    "zh": "需要多少钱？",
    "ja": "料金はいくらですか？",
    "ru": "Сколько это стоит?",
    "ko": "비용은 얼마인가요?"
  },
  "landing_faq_hosting_a": {
    "en": "With a subscription, we do. We'll register a domain for you, or use the one you already own, then handle hosting, security and launching. Prefer to run it yourself? Take the code instead.",
    "vi": "Với gói đăng ký, chúng tôi lo hết. Chúng tôi sẽ đăng ký tên miền giúp bạn, hoặc dùng tên miền bạn đã có, rồi lo luôn hosting, bảo mật và đưa website lên mạng. Muốn tự vận hành? Bạn có thể chỉ nhận mã nguồn.",
    "zh": "订阅的话，由我们负责。我们会帮你注册域名，也可以用你已有的域名，然后搞定托管、安全和上线。想自己运行？那就直接拿走代码。",
    "ja": "サブスクリプションなら私たちです。ドメインの取得を代行するか、お持ちのドメインを使い、ホスティング、セキュリティ、公開まで行います。ご自身で運用したい場合は、コードだけ受け取ることもできます。",
    "ru": "С подпиской — мы. Зарегистрируем домен за вас или подключим ваш собственный, а хостинг, безопасность и запуск возьмём на себя. Хотите всё делать сами? Просто заберите код.",
    "ko": "구독하면 저희가 해요. 도메인 등록을 대신해 드리거나 이미 가진 도메인을 쓰고, 호스팅, 보안, 오픈까지 맡아요. 직접 운영하고 싶다면 코드만 받아 가셔도 돼요."
  },
  "landing_faq_hosting_q": {
    "en": "Who takes care of the domain and hosting?",
    "vi": "Ai lo tên miền và hosting?",
    "zh": "域名和托管由谁负责？",
    "ja": "ドメインとホスティングは誰が管理しますか？",
    "ru": "Кто занимается доменом и хостингом?",
    "ko": "도메인과 호스팅은 누가 관리하나요?"
  },
  "landing_faq_skills_a": {
    "en": "Nope. If you can describe your business to a friend, you can build a site with us. Anything new gets explained in plain words.",
    "vi": "Không cần đâu. Chỉ cần bạn kể được về công việc kinh doanh của mình như kể với một người bạn là đã có thể làm website cùng chúng tôi. Có gì mới, chúng tôi sẽ giải thích bằng ngôn ngữ dễ hiểu.",
    "zh": "完全不用。只要你能跟朋友介绍自己的生意，就能和我们一起做网站。遇到新东西，我们都会用大白话解释。",
    "ja": "いいえ、まったく必要ありません。友だちにビジネスを説明できるなら、私たちと一緒にサイトを作れます。初めてのことも、わかりやすい言葉で説明します。",
    "ru": "Нет. Если вы можете рассказать о своём бизнесе другу, вы сможете создать сайт с нами. Всё новое объясним простыми словами.",
    "ko": "아니요. 친구에게 사업을 설명할 수 있다면 저희와 사이트를 만들 수 있어요. 새로운 건 모두 쉬운 말로 설명해 드려요."
  },
  "landing_faq_skills_q": {
    "en": "Do I need any tech skills?",
    "vi": "Tôi có cần biết về công nghệ không?",
    "zh": "需要懂技术吗？",
    "ja": "技術的なスキルは必要ですか？",
    "ru": "Нужны ли технические навыки?",
    "ko": "기술 지식이 필요한가요?"
  },
  "landing_pricing_eyebrow": {
    "en": "Pricing",
    "vi": "Bảng giá",
    "zh": "价格",
    "ja": "料金",
    "ru": "Цены",
    "ko": "요금"
  },
  "landing_pricing_title": {
    "en": "Pick what suits you",
    "vi": "Chọn cách phù hợp với bạn",
    "zh": "选择适合你的方式",
    "ja": "あなたに合うプランを",
    "ru": "Выберите, что вам подходит",
    "ko": "나에게 맞는 방식을 고르세요"
  },
  "landing_pricing_subtitle": {
    "en": "Building your site by chatting with Biveit is free. When it's ready, take the code, or let us put it online for you.",
    "vi": "Xây dựng website bằng cách trò chuyện với Biveit là miễn phí. Khi website đã sẵn sàng, bạn có thể nhận mã nguồn, hoặc để chúng tôi đưa nó lên mạng giúp bạn.",
    "zh": "和 Biveit 聊天搭建网站是免费的。网站做好后，你可以拿走源代码，或者让我们帮你上线。",
    "ja": "Biveit とチャットしてサイトを作るのは無料です。完成したら、コードを受け取るか、公開まで私たちにお任せください。",
    "ru": "Создавать сайт в чате с Biveit бесплатно. Когда он готов, заберите код или доверьте запуск нам.",
    "ko": "Biveit와 채팅하며 사이트를 만드는 건 무료예요. 완성되면 코드를 받아 가거나, 저희가 온라인에 올려 드릴게요."
  },
  "landing_pricing_sale_percent_off": {
    "en": "{{percent}}% off",
    "vi": "Giảm {{percent}}%",
    "zh": "优惠 {{percent}}%",
    "ja": "{{percent}}%オフ",
    "ru": "Скидка {{percent}}%",
    "ko": "{{percent}}% 할인"
  },
  "landing_pricing_best_value": {
    "en": "Best value",
    "vi": "Tiết kiệm nhất",
    "zh": "最划算",
    "ja": "いちばんお得",
    "ru": "Выгоднее всего",
    "ko": "최고 가성비"
  },
  "landing_pricing_period_once": {
    "en": "once",
    "vi": "một lần",
    "zh": "一次性",
    "ja": "1 回のみ",
    "ru": "единоразово",
    "ko": "1회"
  },
  "landing_pricing_period_month": {
    "en": "/ month",
    "vi": "/ tháng",
    "zh": "/ 月",
    "ja": "/ 月",
    "ru": "/ мес.",
    "ko": "/ 월"
  },
  "landing_pricing_period_year": {
    "en": "/ year",
    "vi": "/ năm",
    "zh": "/ 年",
    "ja": "/ 年",
    "ru": "/ год",
    "ko": "/ 년"
  },
  "landing_pricing_yearly_note": {
    "en": "Just {{yearlyPerMonth}} a month, save {{yearlySaving}}",
    "vi": "Chỉ {{yearlyPerMonth}} mỗi tháng, tiết kiệm {{yearlySaving}}",
    "zh": "每月仅 {{yearlyPerMonth}}，省 {{yearlySaving}}",
    "ja": "月あたり {{yearlyPerMonth}}、{{yearlySaving}} お得",
    "ru": "Всего {{yearlyPerMonth}} в месяц, экономия {{yearlySaving}}",
    "ko": "월 {{yearlyPerMonth}}꼴, {{yearlySaving}} 절약"
  },
  "landing_pricing_domain_extra": {
    "en": "+ your chosen domain, from {{domainFromPrice}} a year",
    "vi": "+ tên miền bạn chọn, từ {{domainFromPrice}}/năm",
    "zh": "+ 你选择的域名，每年 {{domainFromPrice}} 起",
    "ja": "+ お好きなドメイン代（年 {{domainFromPrice}} から）",
    "ru": "+ выбранный домен, от {{domainFromPrice}} в год",
    "ko": "+ 선택한 도메인 비용 (연 {{domainFromPrice}}부터)"
  },
  "landing_pricing_domain_extra_yearly": {
    "en": "+ your chosen domain: its first year is free if it's {{freeDomainMaxPrice}} a year or less",
    "vi": "+ tên miền bạn chọn: năm đầu miễn phí nếu giá từ {{freeDomainMaxPrice}} một năm trở xuống",
    "zh": "+ 你选择的域名：年费不超过 {{freeDomainMaxPrice}} 的话，第一年免费",
    "ja": "+ お好きなドメイン：年 {{freeDomainMaxPrice}} 以下なら初年度無料",
    "ru": "+ выбранный домен: первый год бесплатно, если он стоит не больше {{freeDomainMaxPrice}} в год",
    "ko": "+ 선택한 도메인: 연 {{freeDomainMaxPrice}} 이하라면 첫해 무료"
  },
  "landing_pricing_plan_code_name": {
    "en": "Just the code",
    "vi": "Chỉ mã nguồn",
    "zh": "仅源代码",
    "ja": "コードのみ",
    "ru": "Только код",
    "ko": "코드만"
  },
  "landing_pricing_plan_code_tagline": {
    "en": "Take your site's code and run it yourself.",
    "vi": "Nhận mã nguồn website và tự vận hành.",
    "zh": "拿走网站代码，自己运行。",
    "ja": "サイトのコードを受け取り、ご自身で運用。",
    "ru": "Заберите код сайта и запускайте его сами.",
    "ko": "사이트 코드를 받아 직접 운영해요."
  },
  "landing_pricing_plan_monthly_name": {
    "en": "Monthly",
    "vi": "Theo tháng",
    "zh": "按月",
    "ja": "月額プラン",
    "ru": "Помесячно",
    "ko": "월간"
  },
  "landing_pricing_plan_monthly_tagline": {
    "en": "We put your site online and keep it running.",
    "vi": "Chúng tôi đưa website lên mạng và giữ nó luôn hoạt động.",
    "zh": "我们帮你上线网站，并保持运行。",
    "ja": "サイトの公開から運用まで私たちが担当。",
    "ru": "Мы запускаем ваш сайт и следим, чтобы он работал.",
    "ko": "사이트를 온라인에 올리고 계속 운영해 드려요."
  },
  "landing_pricing_plan_yearly_name": {
    "en": "Yearly",
    "vi": "Theo năm",
    "zh": "按年",
    "ja": "年額プラン",
    "ru": "На год",
    "ko": "연간"
  },
  "landing_pricing_plan_yearly_tagline": {
    "en": "Everything in Monthly, billed once a year for less.",
    "vi": "Mọi thứ như gói tháng, thanh toán mỗi năm một lần với giá rẻ hơn.",
    "zh": "包含按月方案的全部内容，一年付一次，价格更省。",
    "ja": "月額プランと同じ内容を、年 1 回のお支払いでよりお得に。",
    "ru": "Всё то же, что помесячно, но с оплатой раз в год и дешевле.",
    "ko": "월간과 똑같은 혜택을, 1년에 한 번 결제로 더 저렴하게."
  },
  "landing_pricing_feature_download": {
    "en": "Download your site's full source code",
    "vi": "Tải về toàn bộ mã nguồn website",
    "zh": "下载网站的完整源代码",
    "ja": "サイトのソースコードをすべてダウンロード",
    "ru": "Скачайте весь исходный код сайта",
    "ko": "사이트 전체 소스 코드 다운로드"
  },
  "landing_pricing_feature_ai_month": {
    "en": "Changes with the AI assistant for 1 month",
    "vi": "Chỉnh sửa cùng trợ lý AI trong 1 tháng",
    "zh": "1 个月内可让 AI 助手修改网站",
    "ja": "AI アシスタントによる修正が 1 か月可能",
    "ru": "Месяц правок с ИИ-ассистентом",
    "ko": "1개월 동안 AI 어시스턴트로 수정"
  },
  "landing_pricing_feature_self_host": {
    "en": "You register the domain and host the site yourself",
    "vi": "Bạn tự đăng ký tên miền và tự lo hosting",
    "zh": "域名注册和网站托管由你自己负责",
    "ja": "ドメイン取得とホスティングはご自身で",
    "ru": "Домен и хостинг вы оформляете сами",
    "ko": "도메인 등록과 호스팅은 직접 해요"
  },
  "landing_pricing_feature_hosting": {
    "en": "Hosting and deployment taken care of",
    "vi": "Lo trọn hosting và triển khai",
    "zh": "托管和部署都交给我们",
    "ja": "ホスティングとデプロイはお任せ",
    "ru": "Хостинг и развёртывание берём на себя",
    "ko": "호스팅과 배포는 저희가 맡아요"
  },
  "landing_pricing_feature_domain_help": {
    "en": "We register your domain for you, or use the one you already own",
    "vi": "Chúng tôi đăng ký tên miền giúp bạn, hoặc dùng tên miền bạn đã có",
    "zh": "我们帮你注册域名，也可以用你已有的域名",
    "ja": "ドメインの取得を代行。お持ちのドメインも使えます",
    "ru": "Зарегистрируем домен за вас или подключим ваш собственный",
    "ko": "도메인 등록을 대신해 드리고, 이미 가진 도메인도 쓸 수 있어요"
  },
  "landing_pricing_feature_ai_always": {
    "en": "AI assistant 24/7: come back and change your site any time",
    "vi": "Trợ lý AI 24/7: quay lại chỉnh sửa website bất cứ lúc nào",
    "zh": "AI 助手全天候在线：随时回来修改网站",
    "ja": "AI アシスタントが 24 時間対応。いつでもサイトを変更",
    "ru": "ИИ-ассистент 24/7: меняйте сайт когда угодно",
    "ko": "AI 어시스턴트 24시간: 언제든 돌아와 사이트를 바꿀 수 있어요"
  },
  "landing_pricing_feature_everything_monthly": {
    "en": "Everything in Monthly",
    "vi": "Mọi thứ trong gói tháng",
    "zh": "按月方案的全部内容",
    "ja": "月額プランのすべて",
    "ru": "Всё, что есть в помесячном",
    "ko": "월간의 모든 혜택"
  },
  "landing_pricing_feature_free_domain": {
    "en": "Your domain free for its first year (up to {{freeDomainMaxPrice}})",
    "vi": "Miễn phí năm đầu tên miền (tới {{freeDomainMaxPrice}})",
    "zh": "域名第一年免费（{{freeDomainMaxPrice}} 以内）",
    "ja": "ドメイン初年度無料（{{freeDomainMaxPrice}} まで）",
    "ru": "Первый год домена бесплатно (до {{freeDomainMaxPrice}})",
    "ko": "도메인 첫해 무료 ({{freeDomainMaxPrice}}까지)"
  },
  "landing_pricing_full": {
    "en": "See full pricing",
    "vi": "Xem bảng giá đầy đủ",
    "zh": "查看完整价格",
    "ja": "料金の詳細を見る",
    "ru": "Все подробности о ценах",
    "ko": "전체 요금 보기"
  },
  "landing_faq_title": {
    "en": "Things people ask",
    "vi": "Câu hỏi thường gặp",
    "zh": "常见问题",
    "ja": "よくある質問",
    "ru": "Частые вопросы",
    "ko": "자주 묻는 질문"
  },
  "landing_faq_unsure_a": {
    "en": "Totally fine. We'll suggest options along the way, and when you're unsure, we'll go with the simpler one for you.",
    "vi": "Không sao cả. Chúng tôi sẽ gợi ý cho bạn trong quá trình làm, và khi bạn còn phân vân, chúng tôi sẽ chọn phương án đơn giản hơn.",
    "zh": "完全没问题。我们会一路给你建议，你拿不准的时候，就帮你选更简单的方案。",
    "ja": "まったく問題ありません。途中で選択肢を提案しますし、迷ったときはシンプルなほうを選んでおきます。",
    "ru": "Ничего страшного. Мы будем предлагать варианты по ходу дела, а если сомневаетесь, выберем вариант попроще.",
    "ko": "괜찮아요. 진행하면서 선택지를 제안해 드리고, 고민될 때는 더 간단한 쪽으로 진행해 드려요."
  },
  "landing_faq_unsure_q": {
    "en": "What if I'm not sure what I want yet?",
    "vi": "Nếu tôi chưa biết mình muốn gì thì sao?",
    "zh": "如果我还没想好要什么怎么办？",
    "ja": "何が欲しいかまだ決まっていなくても大丈夫ですか？",
    "ru": "А если я пока не знаю, чего хочу?",
    "ko": "아직 뭘 원하는지 잘 모르겠다면요?"
  },
  "landing_footer_privacy": {
    "en": "Privacy policy",
    "vi": "Chính sách bảo mật",
    "zh": "隐私政策",
    "ja": "プライバシーポリシー",
    "ru": "Политика конфиденциальности",
    "ko": "개인정보 처리방침"
  },
  "landing_footer_rights": {
    "en": "© {{year}} {{appName}}. Made for doers, not coders.",
    "vi": "© {{year}} {{appName}}. Dành cho người làm kinh doanh, không cần biết code.",
    "zh": "© {{year}} {{appName}}。为实干家打造，而不是程序员。",
    "ja": "© {{year}} {{appName}}. コードを書く人ではなく、行動する人のために。",
    "ru": "© {{year}} {{appName}}. Для тех, кто делает, а не кодит.",
    "ko": "© {{year}} {{appName}}. 코더가 아닌, 실행하는 사람들을 위해."
  },
  "landing_footer_contact": {
    "en": "Contact us",
    "vi": "Liên hệ",
    "zh": "联系我们",
    "ja": "お問い合わせ",
    "ru": "Связаться с нами",
    "ko": "문의하기"
  },
  "landing_hero_eyebrow": {
    "en": "The done-for-you website builder",
    "vi": "Dịch vụ làm website trọn gói",
    "zh": "全包式建站服务",
    "ja": "まるごとおまかせのサイト制作",
    "ru": "Конструктор, который всё делает за вас",
    "ko": "다 알아서 해 주는 웹사이트 빌더"
  },
  "landing_hero_prompt_label": {
    "en": "What website would you like? Tell us in your own words.",
    "vi": "Bạn muốn một website như thế nào? Cứ kể theo cách của bạn.",
    "zh": "你想要一个什么样的网站？用你自己的话说就好。",
    "ja": "どんなサイトがほしいですか？自分の言葉で教えてください。",
    "ru": "Какой сайт вы хотите? Расскажите своими словами.",
    "ko": "어떤 웹사이트를 원하세요? 편하게 말씀해 주세요."
  },
  "landing_hero_prompt_submit": {
    "en": "Start building",
    "vi": "Bắt đầu xây",
    "zh": "开始搭建",
    "ja": "作り始める",
    "ru": "Начать",
    "ko": "만들기 시작"
  },
  "landing_hero_subtitle": {
    "en": "Describe your business the way you'd tell a friend. We design the site, build it, sort out hosting and your domain, and put it online, usually within a day.",
    "vi": "Hãy kể về công việc kinh doanh của bạn như khi trò chuyện với một người bạn. Chúng tôi sẽ thiết kế, xây dựng website, lo hosting, tên miền và đưa lên mạng, thường chỉ trong một ngày.",
    "zh": "像跟朋友聊天一样介绍你的生意。设计、开发、托管、域名、上线，我们全部搞定，通常一天之内就能完成。",
    "ja": "友だちに話すように、あなたのビジネスを教えてください。デザイン、制作、ホスティング、ドメインの準備、公開まで、たいてい 1 日以内に私たちが済ませます。",
    "ru": "Расскажите о своём бизнесе так, как рассказали бы другу. Мы придумаем дизайн, соберём сайт, разберёмся с хостингом и доменом и запустим его, обычно за один день.",
    "ko": "친구에게 말하듯 사업을 소개해 주세요. 디자인, 제작, 호스팅과 도메인 설정, 오픈까지 저희가 다 해요. 보통 하루면 끝나요."
  },
  "landing_hero_title_build": {
    "en": "We build.",
    "vi": "Chúng tôi thực hiện.",
    "zh": "我们搭建，",
    "ja": "私たちが作る。",
    "ru": "Мы строим.",
    "ko": "만드는 건 저희가,"
  },
  "landing_hero_title_lead": {
    "en": "You picture.",
    "vi": "Ý tưởng của bạn.",
    "zh": "你描绘，",
    "ja": "思い描く。",
    "ru": "Вы задумали.",
    "ko": "그려만 주세요."
  },
  "landing_hero_title_rest": {
    "en": "You own.",
    "vi": "Bạn làm chủ hoàn toàn.",
    "zh": "你拥有。",
    "ja": "あなたのものに。",
    "ru": "Всё — ваше.",
    "ko": "소유는 당신이."
  },
  "landing_how_eyebrow": {
    "en": "How it works",
    "vi": "Cách hoạt động",
    "zh": "如何运作",
    "ja": "使い方",
    "ru": "Как это работает",
    "ko": "이용 방법"
  },
  "landing_how_title": {
    "en": "From idea to live website in three steps",
    "vi": "Từ ý tưởng đến website hoàn chỉnh chỉ với ba bước",
    "zh": "三步，从点子到网站上线",
    "ja": "3 ステップで、アイデアが公開サイトに",
    "ru": "От идеи до готового сайта за три шага",
    "ko": "아이디어에서 웹사이트 오픈까지 단 3단계"
  },
  "landing_laptop_nav_contact": {
    "en": "Contact",
    "vi": "Liên hệ",
    "zh": "联系我们",
    "ja": "お問い合わせ",
    "ru": "Контакты",
    "ko": "문의"
  },
  "landing_made_for_title": {
    "en": "Made for whatever you run",
    "vi": "Phù hợp với mọi lĩnh vực kinh doanh",
    "zh": "不管你做什么生意，都适合",
    "ja": "どんなお店にもぴったり",
    "ru": "Подходит для любого дела",
    "ko": "어떤 사업이든 딱 맞게"
  },
  "landing_mock_cafe_menu": {
    "en": "Today's menu",
    "vi": "Thực đơn hôm nay",
    "zh": "今日菜单",
    "ja": "本日のメニュー",
    "ru": "Меню дня",
    "ko": "오늘의 메뉴"
  },
  "landing_mock_cafe_reserve": {
    "en": "Reserve",
    "vi": "Đặt ngay",
    "zh": "预订",
    "ja": "予約する",
    "ru": "Забронировать",
    "ko": "예약하기"
  },
  "landing_mock_cafe_reserve_title": {
    "en": "Book a table",
    "vi": "Đặt bàn",
    "zh": "预订座位",
    "ja": "席を予約",
    "ru": "Забронировать столик",
    "ko": "테이블 예약"
  },
  "landing_mock_cafe_title": {
    "en": "Coffee worth waking up for",
    "vi": "Ly cà phê khiến bạn muốn dậy sớm",
    "zh": "值得早起的一杯咖啡",
    "ja": "早起きしたくなるコーヒー",
    "ru": "Кофе, ради которого стоит проснуться",
    "ko": "일어날 이유가 되는 커피"
  },
  "landing_mock_date": {
    "en": "Date",
    "vi": "Ngày",
    "zh": "日期",
    "ja": "日付",
    "ru": "Дата",
    "ko": "날짜"
  },
  "landing_mock_guests": {
    "en": "Guests",
    "vi": "Số khách",
    "zh": "人数",
    "ja": "人数",
    "ru": "Гости",
    "ko": "인원"
  },
  "landing_mock_nav_menu": {
    "en": "Menu",
    "vi": "Thực đơn",
    "zh": "菜单",
    "ja": "メニュー",
    "ru": "Меню",
    "ko": "메뉴"
  },
  "landing_mock_time": {
    "en": "Time",
    "vi": "Giờ",
    "zh": "时间",
    "ja": "時間",
    "ru": "Время",
    "ko": "시간"
  },
  "landing_nav_start": {
    "en": "Start building",
    "vi": "Bắt đầu ngay",
    "zh": "开始搭建",
    "ja": "作ってみる",
    "ru": "Начать",
    "ko": "만들기 시작"
  },
  "landing_perk_all_included": {
    "en": "Domain & hosting included",
    "vi": "Trọn gói tên miền & hosting",
    "zh": "域名 & 托管全包",
    "ja": "ドメイン & ホスティング込み",
    "ru": "Домен и хостинг включены",
    "ko": "도메인 & 호스팅 포함"
  },
  "landing_pledge_no_limits": {
    "en": "No token credit limits",
    "vi": "Không giới hạn credit token",
    "zh": "不限 token 额度",
    "ja": "トークンクレジットの上限なし",
    "ru": "Без лимитов на токены",
    "ko": "토큰 크레딧 한도 없음"
  },
  "landing_pledge_no_tokens": {
    "en": "No charge per token",
    "vi": "Không tính phí theo token",
    "zh": "不按 token 收费",
    "ja": "トークン課金なし",
    "ru": "Без оплаты за токены",
    "ko": "토큰당 과금 없음"
  },
  "landing_pledge_no_upfront": {
    "en": "No upfront fee",
    "vi": "Không trả phí trước",
    "zh": "无需预付费用",
    "ja": "前払い不要",
    "ru": "Без предоплаты",
    "ko": "선결제 없음"
  },
  "landing_pledge_pay_when_happy": {
    "en": "Pay only when you're happy",
    "vi": "Hài lòng rồi mới trả tiền",
    "zh": "满意了再付款",
    "ja": "納得してからお支払い",
    "ru": "Платите, только когда довольны",
    "ko": "만족할 때만 결제"
  },
  "landing_perk_no_code": {
    "en": "No code",
    "vi": "Không cần code",
    "zh": "无需代码",
    "ja": "コード不要",
    "ru": "Без кода",
    "ko": "코딩 없이"
  },
  "landing_perk_no_jargon": {
    "en": "No tech talk",
    "vi": "Không cần rành công nghệ",
    "zh": "没有技术术语",
    "ja": "専門用語なし",
    "ru": "Без техно-жаргона",
    "ko": "어려운 용어 없이"
  },
  "landing_scene_live": {
    "en": "Live",
    "vi": "Đang hoạt động",
    "zh": "已上线",
    "ja": "公開中",
    "ru": "Онлайн",
    "ko": "라이브"
  },
  "landing_scene_option_unsure": {
    "en": "Not sure yet",
    "vi": "Mình chưa chắc",
    "zh": "还没想好",
    "ja": "まだ決めていない",
    "ru": "Пока не знаю",
    "ko": "아직 모르겠어요"
  },
  "landing_showcase_eyebrow": {
    "en": "Ideas",
    "vi": "Ý tưởng",
    "zh": "灵感",
    "ja": "アイデア",
    "ru": "Идеи",
    "ko": "아이디어"
  },
  "landing_showcase_subtitle": {
    "en": "Real sites, live right now. Yours gets shaped around how your business actually works.",
    "vi": "Những website thật, đang hoạt động. Website của bạn sẽ được thiết kế riêng theo đúng cách bạn kinh doanh.",
    "zh": "这些都是真实的网站，现在就能访问。你的网站会按照你真实的经营方式来打造。",
    "ja": "どれも今公開中の実際のサイトです。あなたのサイトは、実際のビジネスのやり方に合わせて作られます。",
    "ru": "Настоящие сайты, которые уже работают. Ваш будет устроен так, как на самом деле работает ваш бизнес.",
    "ko": "모두 지금 운영 중인 실제 사이트예요. 당신의 사이트는 실제 사업 방식에 맞춰 만들어져요."
  },
  "landing_showcase_title": {
    "en": "What could yours look like?",
    "vi": "Website của bạn có thể trông như thế nào?",
    "zh": "你的网站可以是什么样？",
    "ja": "あなたのサイトはどんな形に？",
    "ru": "Каким может быть ваш сайт?",
    "ko": "당신의 사이트는 어떤 모습일까요?"
  },
  "landing_step1_body": {
    "en": "Tell us about your business the way you'd tell a friend. We'll ask a few easy questions, and most come with ready-made answers, so you just hop from one to the next.",
    "vi": "Kể về công việc kinh doanh của bạn như khi trò chuyện với bạn bè. Chúng tôi sẽ hỏi vài câu đơn giản, hầu hết đều có sẵn đáp án, bạn chỉ việc bấm chọn và đi tiếp.",
    "zh": "像跟朋友聊天一样介绍你的生意。我们会问几个简单的问题，大多都有现成的答案可选，你只要一路点下去就好。",
    "ja": "友だちに話すように、ビジネスについて教えてください。かんたんな質問をいくつかしますが、ほとんどは答えの候補つき。次々にタップするだけです。",
    "ru": "Расскажите о своём бизнесе так, как рассказали бы другу. Мы зададим несколько простых вопросов, и для большинства уже есть готовые ответы, так что вы просто переходите от одного к другому.",
    "ko": "친구에게 말하듯 사업을 소개해 주세요. 쉬운 질문 몇 개를 드리는데, 대부분 답이 준비돼 있어서 하나씩 고르기만 하면 돼요."
  },
  "landing_step1_title": {
    "en": "Just talk",
    "vi": "Chỉ cần kể",
    "zh": "随便聊聊",
    "ja": "話すだけ",
    "ru": "Просто расскажите",
    "ko": "말만 하세요"
  },
  "landing_step2_body": {
    "en": "Design, pages, bookings, logins, a safe home for your data. We do all the heavy lifting while you watch your site take shape in a live preview.",
    "vi": "Thiết kế, các trang, đặt chỗ, đăng nhập, lưu trữ dữ liệu an toàn. Chúng tôi lo hết phần việc nặng, còn bạn chỉ cần ngồi xem website dần thành hình qua bản xem trước.",
    "zh": "设计、页面、预订、登录、数据安全存放，所有繁重的活都由我们来干，你只需在实时预览里看着网站慢慢成形。",
    "ja": "デザイン、ページ、予約、ログイン、データの安全な保管。面倒な作業はすべて私たちが担当し、あなたはライブプレビューでサイトができあがっていくのを見るだけです。",
    "ru": "Дизайн, страницы, бронирования, вход, надёжное хранилище для данных. Всю тяжёлую работу делаем мы, а вы смотрите, как сайт обретает форму в живом предпросмотре.",
    "ko": "디자인, 페이지, 예약, 로그인, 데이터를 위한 안전한 보관소까지. 힘든 일은 저희가 다 하고, 당신은 실시간 미리보기로 사이트가 완성되는 걸 지켜보면 돼요."
  },
  "landing_step2_title": {
    "en": "We build it",
    "vi": "Chúng tôi làm website",
    "zh": "我们来做",
    "ja": "私たちが作ります",
    "ru": "Мы создаём",
    "ko": "저희가 만들어요"
  },
  "landing_step3_body": {
    "en": "We get your domain, set up hosting, add the security padlock and flip the switch. Your business now has its own address on the internet. Just share the link.",
    "vi": "Chúng tôi lo tên miền, cài đặt hosting, chứng chỉ bảo mật rồi đưa website lên mạng. Giờ đây công việc kinh doanh của bạn đã có địa chỉ riêng trên internet, chỉ cần chia sẻ đường link.",
    "zh": "我们帮你注册域名、配置托管、加上安全锁，然后一键上线。你的生意从此在网上有了自己的地址，分享链接就行。",
    "ja": "ドメインを取得し、ホスティングを設定し、セキュリティの鍵マークをつけて公開します。これであなたのビジネスにもネット上の住所ができました。あとはリンクをシェアするだけです。",
    "ru": "Мы получаем домен, настраиваем хостинг, включаем защищённое соединение и запускаем сайт. Теперь у вашего бизнеса свой адрес в интернете. Осталось только поделиться ссылкой.",
    "ko": "도메인을 등록하고, 호스팅을 설정하고, 보안 자물쇠를 달고, 스위치를 켜요. 이제 당신의 사업도 인터넷에 자기 주소가 생겼어요. 링크만 공유하세요."
  },
  "landing_step3_title": {
    "en": "You're live",
    "vi": "Website lên sóng",
    "zh": "正式上线",
    "ja": "公開完了",
    "ru": "Вы онлайн",
    "ko": "오픈 완료"
  },
  "pricing_nav": {
    "en": "Pricing",
    "vi": "Bảng giá",
    "zh": "价格",
    "ja": "料金",
    "ru": "Цены",
    "ko": "요금"
  }
};

export default STRINGS;
