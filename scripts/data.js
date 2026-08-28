// Chromebook Universe - Complete Data Store
window.CHROMEBOOK_DATA = {
  // 1. Core Pillars
  pillars: [
    {
      id: "speed",
      icon: "zap",
      title: "초고속 부팅 & 한결같은 속도",
      subtitle: "6~8초 즉각 부팅 & 지속적인 가벼움",
      desc: "수많은 백그라운드 프로세스로 시간이 지날수록 느려지는 기존 OS와 달리, 가벼운 리눅스 커널 기반의 ChromeOS는 수년이 지나도 첫날과 동일한 부팅 속도(평균 6~8초)와 반응성을 유지합니다.",
      stats: { number: "6-8초", label: "평균 콜드 부팅 시간" },
      color: "from-blue-500 to-cyan-400"
    },
    {
      id: "security",
      icon: "shield-check",
      title: "다중 계층 내장 보안",
      subtitle: "백신 프로그램이 전혀 필요 없는 구조",
      desc: "샌드박스(Sandbox) 기술로 각 탭과 앱을 완전히 격리하며, 부팅 시마다 OS 위변조를 검사하는 '검증된 부팅(Verified Boot)', 하드웨어 암호화 칩(Titan-C), 4주마다 무중단 자동 보안 업데이트를 제공합니다.",
      stats: { number: "0건", label: "알려진 대규모 바이러스 감염" },
      color: "from-emerald-500 to-teal-400"
    },
    {
      id: "battery",
      icon: "battery-charging",
      title: "올데이 배터리 수명",
      subtitle: "충전기 없는 하루 일과",
      desc: "OS 자체의 극단적인 전력 효율화와 저전력 ARM/Intel/AMD 칩셋 최적화 덕분에 단 한 번 충전으로 최대 10~14시간 연속 사용이 가능합니다.",
      stats: { number: "10-14h", label: "실사용 연속 배터리" },
      color: "from-amber-500 to-orange-400"
    },
    {
      id: "cloud",
      icon: "cloud",
      title: "클라우드 동기화 & 파워워시",
      subtitle: "기기 분실/교체 시에도 1분 만에 원상복구",
      desc: "Google 계정 로그인 즉시 북마크, 비밀번호, 확장 프로그램, 파일, 심지어 배경화면까지 그대로 복원됩니다. '파워워시(Powerwash)' 기능으로 1분 만에 공장초기화가 가능합니다.",
      stats: { number: "1분", label: "파워워시 초기화 및 복구" },
      color: "from-indigo-500 to-purple-400"
    }
  ],

  // 2. Chromebook Categories & Plus Standard
  lineups: [
    {
      id: "chromebook-standard",
      badge: "가성비 & 학습용",
      title: "일반 크롬북 (Standard)",
      target: "초·중·고등학생, 인강 수강생, 웹서핑 & 문서 작업 중심",
      priceRange: "20만 원 ~ 40만 원대",
      cpu: "Intel Celeron / N100 / MediaTek Kompanio",
      ram: "4GB ~ 8GB LPDDR4x",
      storage: "64GB ~ 128GB eMMC / UFS",
      display: "11.6\" ~ 14\" HD/FHD (220~250 nits)",
      battery: "최대 10~12시간",
      aiFeatures: "기본 웹 지원",
      pros: ["압도적인 가성비", "가벼운 무게와 긴 배터리", "낙하 충격 방지(밀스펙) 내구성"],
      cons: ["고부하 멀티태스킹 한계", "디스플레이 밝기 보통"]
    },
    {
      id: "chromebook-plus",
      badge: "구글 공인 프리미엄 규격",
      title: "크롬북 플러스 (Chromebook Plus)",
      target: "대학생, 직장인, 비즈니스, 콘텐츠 크리에이터, 멀티태스커",
      priceRange: "50만 원 ~ 90만 원대",
      cpu: "Intel Core i3 12세대 이상 / AMD Ryzen 3 7000 시리즈 이상",
      ram: "최소 8GB RAM 이상 필수",
      storage: "최소 128GB SSD/UFS 이상",
      display: "1080p FHD IPS 이상 (안티글레어)",
      battery: "최대 10~13시간",
      aiFeatures: "Google AI 내장 (Magic Eraser, 화상회의 조명/노이즈 캔슬링, 글쓰기 도우미, Gemini Advanced 지원)",
      pros: ["강력한 성능 규격화", "구글 독점 AI 기능 기본 탑재", "고화질 1080p 웹캠 & 선명한 디스플레이"],
      cons: ["일반 크롬북 대비 가격대 형성"]
    },
    {
      id: "chromebook-gaming",
      badge: "클라우드 게이밍 특화",
      title: "게이밍 크롬북 (Cloud Gaming)",
      target: "GeForce NOW, Xbox Cloud Gaming, Steam 게이머",
      priceRange: "70만 원 ~ 110만 원대",
      cpu: "Intel Core i5/i7 12~13세대",
      ram: "8GB ~ 16GB",
      storage: "256GB ~ 512GB NVMe SSD",
      display: "15.6\" ~ 16\" QHD+ (120Hz ~ 144Hz 고주사율)",
      battery: "최대 8~10시간",
      aiFeatures: "AI 오디오 개선 및 게이밍 허브",
      pros: ["120Hz/144Hz 고주사율 디스플레이", "안티고스팅 RGB 게이밍 키보드", "Wi-Fi 6E 초고속 지연 없는 스트리밍"],
      cons: ["무게와 부피가 상대적으로 큼"]
    },
    {
      id: "chromebook-convertible",
      badge: "2-in-1 & 필기 특화",
      title: "2-in-1 컨버터블 / 태블릿",
      target: "디지털 필기, PDF 논문 읽기, 드로잉, 이동형 프레젠테이션",
      priceRange: "40만 원 ~ 80만 원대",
      cpu: "Snapdragon 7c / Intel N200 / Core i3",
      ram: "4GB ~ 8GB",
      storage: "128GB ~ 256GB",
      display: "10.5\" ~ 13.3\" 터치스크린 (USI 스타일러스 펜 지원)",
      battery: "최대 11~14시간",
      aiFeatures: "필기 인식 및 AI 오디오 텍스트 변환",
      pros: ["360도 힌지 또는 키보드 탈부착", "정밀한 USI 펜 필기(GoodNotes 지원)", "태블릿 모드 자동 전환"],
      cons: ["키보드 분리형의 경우 무릎 위 타이핑이 다소 불안정할 수 있음"]
    }
  ],

  // 3. Triple App Ecosystem
  ecosystem: {
    web: {
      name: "1. Web & Progressive Web Apps (PWA)",
      tagline: "웹 표준의 무한한 확장성과 가벼움",
      badge: "Core Architecture",
      description: "크롬북의 본진입니다. 최신 웹 기술인 PWA(Progressive Web Apps)와 WebGPU, WebAssembly를 통해 네이티브 앱 못지않은 성능과 오프라인 작업을 지원합니다.",
      features: [
        "설치 없이 즉시 실행 및 바탕화면 독립 창 구동",
        "자동 최신 버전 유지 및 최소한의 저장공간 점유",
        "WebAssembly 기반 고성능 클라우드 컴퓨팅"
      ],
      apps: [
        { name: "Google Workspace", cat: "생산성", desc: "Docs, Sheets, Slides, Drive 완벽 오프라인 편집 지원", icon: "file-text" },
        { name: "Figma & Canva", cat: "디자인", desc: "웹 기반 최고의 UI/UX 및 그래픽 디자인 도구", icon: "layout" },
        { name: "Notion", cat: "노트/협업", desc: "독립된 데스크톱 창 형태로 쾌적하게 구동되는 지식 관리", icon: "book-open" },
        { name: "Photopea", cat: "사진 편집", desc: "포토샵(PSD)과 99% 동일한 기능의 강력한 웹 이미지 편집기", icon: "image" },
        { name: "GeForce NOW", cat: "게이밍", desc: "사이버펑크, 로스트아크 등 AAA급 게임을 120fps 레이트레이싱으로 스트리밍", icon: "gamepad-2" },
        { name: "Microsoft 365 Web", cat: "오피스", desc: "Word, Excel, PowerPoint 웹 버전 및 OneNote 완벽 지원", icon: "table" }
      ]
    },
    android: {
      name: "2. Google Play Store (Android Apps)",
      tagline: "수백만 개의 모바일 & 태블릿 앱을 그대로",
      badge: "ARCVM Container",
      description: "스마트폰과 태블릿에서 쓰던 안드로이드 앱을 크롬북에서 창 크기를 자유자재로 조절하며 실행할 수 있습니다. ARCVM 보안 컨테이너 기술로 시스템 안정성을 해치지 않습니다.",
      features: [
        "멀티 윈도우 크기 조절 & 화면 분할(Split Screen)",
        "키보드 & 마우스 매핑 지원 (터치 없는 모델에서도 조작 가능)",
        "USI 스타일러스 펜 필기 입력 완벽 연동"
      ],
      apps: [
        { name: "GoodNotes & Squid", cat: "필기/노트", desc: "PDF 문서 위에 지연 없는 부드러운 펜 필기 지원", icon: "pen-tool" },
        { name: "CapCut & Lumafusion", cat: "영상 편집", desc: "멀티트랙 4K 영상 편집 및 숏폼 제작", icon: "video" },
        { name: "Clip Studio Paint", cat: "드로잉", desc: "전문 일러스트레이터와 웹툰 작가를 위한 펜 드로잉 앱", icon: "brush" },
        { name: "EBS Play / 메가스터디", cat: "교육/인강", desc: "국내 모든 대표 인터넷 강의 및 문제집 앱 지원", icon: "graduation-cap" },
        { name: "왓챠 / 넷플릭스 / 티빙", cat: "엔터테인먼트", desc: "오프라인 다운로드 시청을 지원하는 OTT 앱", icon: "tv" },
        { name: "카카오톡 (태블릿 버전)", cat: "메신저", desc: "PC 버전처럼 독립된 창으로 편리한 대화 및 파일 전송", icon: "message-circle" }
      ]
    },
    linux: {
      name: "3. Linux (Crostini Development)",
      tagline: "전문 개발자와 엔지니어를 위한 데비안 환경",
      badge: "Debian 12 Sandbox",
      description: "설정에서 클릭 한 번으로 활성화되는 가상화된 Debian Linux 환경입니다. 실제 리눅스 터미널과 GUI 앱을 시스템 손상 없이 완전히 안전하게 실행할 수 있습니다.",
      features: [
        "원클릭 Linux 환경 활성화 (복잡한 듀얼부팅 불필요)",
        "GPU 하드웨어 가속 및 USB 장치 패스스루 지원",
        "VS Code, Node, Python, Docker, Git 네이티브 실행"
      ],
      apps: [
        { name: "Visual Studio Code", cat: "개발 IDE", desc: "모든 확장 플러그인과 터미널이 동작하는 전설적인 코드 편집기", icon: "code" },
        { name: "Python / PyTorch", cat: "데이터/AI", desc: "Jupyter Notebook, 데이터 분석 및 AI 스크립트 실행", icon: "terminal" },
        { name: "Node.js / React / Next.js", cat: "웹 개발", desc: "로컬 개발 서버(localhost:3000) 및 npm 패키지 개발", icon: "globe" },
        { name: "GIMP / Inkscape", cat: "오픈소스 그래픽", desc: "전문 벡터 그래픽 및 이미지 리터칭 프로그램", icon: "feather" },
        { name: "LibreOffice", cat: "로컬 오피스", desc: "오프라인에서 완벽하게 동작하는 오픈소스 오피스 스위트", icon: "file-spreadsheet" },
        { name: "Steam (Borealis)", cat: "PC 게이밍", desc: "고성능 크롬북에서 네이티브 리눅스 스팀 게임 구동", icon: "box" }
      ]
    }
  },

  // 4. Keyboard & Shortcuts
  keyboardGuide: {
    keyDetails: {
      "ESCAPE": { name: "Esc (취소)", easyDesc: "열려있는 창, 메뉴, 팝업을 즉시 닫거나 작업을 취소합니다.", tip: "동영상 전체화면을 빠져나올 때도 누르면 편리해요!" },
      "BROWSERBACK": { name: "← (뒤로가기)", easyDesc: "웹 서핑 중 방금 전 페이지로 즉시 돌아갑니다.", tip: "마우스로 뒤로가기 버튼을 누를 필요가 없어요!" },
      "BROWSERFORWARD": { name: "→ (앞으로가기)", easyDesc: "뒤로 돌아갔다가 다시 원래 보던 페이지로 이동합니다.", tip: "웹 브라우징 속도가 2배 빨라져요." },
      "F5": { name: "↻ (새로고침)", easyDesc: "현재 보고 있는 웹페이지를 새로고침합니다.", tip: "일반 PC의 F5 키와 똑같은 역할을 해요." },
      "F11": { name: "⛶ (전체화면)", easyDesc: "화면 상단 주소창을 숨기고 화면을 꽉 채워 보여줍니다.", tip: "유튜브 영상이나 문서를 집중해서 읽을 때 눌러보세요." },
      "F4": { name: "⊞ (작업 전환 / 오버뷰)", easyDesc: "내가 띄워둔 모든 창을 한눈에 펼쳐서 보여줍니다.", tip: "💡 [Ctrl] 키와 함께 누르면 1초 만에 화면 캡처가 됩니다!" },
      "BRIGHTNESSDOWN": { name: "🔅 (밝기 낮춤)", easyDesc: "화면 밝기를 한 단계씩 어둡게 조절합니다.", tip: "눈이 부시거나 배터리를 아낄 때 사용하세요." },
      "BRIGHTNESSUP": { name: "🔆 (밝기 높임)", easyDesc: "화면 밝기를 한 단계씩 밝고 선명하게 올립니다.", tip: "야외나 밝은 곳에서 사용하세요." },
      "VOLUMEMUTE": { name: "🔇 (음소거)", easyDesc: "스피커 소리를 즉시 끕니다.", tip: "조용한 장소에서 빠르게 소리를 줄일 때 유용해요." },
      "VOLUMEDOWN": { name: "🔉 (소리 줄임)", easyDesc: "스피커 볼륨을 부드럽게 낮춥니다.", tip: "이어폰이나 내장 스피커 음량을 맞출 때 써요." },
      "VOLUMEUP": { name: "🔊 (소리 키움)", easyDesc: "스피커 볼륨을 한 단계씩 올립니다.", tip: "동영상 강의나 음악을 크게 들을 때 써요." },
      "POWER": { name: "⏻ (전원)", easyDesc: "크롬북 전원을 켜거나 화면 잠금/종료 메뉴를 엽니다.", tip: "살짝 누르면 화면 잠금, 길게 누르면 전원 메뉴가 떠요." },
      "SEARCH": { name: "🔍 Everything 키 (런처)", easyDesc: "💡 크롬북의 핵심 만능 버튼! 누르면 스마트폰처럼 앱 검색, 구글 검색, 파일 검색, 계산기가 즉시 열립니다.", tip: "[Alt] 키와 함께 누르면 Caps Lock(대문자 고정)이 켜집니다!" },
      "TAB": { name: "Tab", easyDesc: "입력 칸을 다음으로 이동하거나 글자 들여쓰기를 합니다.", tip: "웹 폼 작성 시 다음 빈칸으로 슝 이동해요." },
      "ENTER": { name: "Enter (확인)", easyDesc: "입력한 내용을 실행하거나 줄을 바꿉니다.", tip: "검색어나 명령어를 실행할 때 누릅니다." },
      "SHIFT": { name: "Shift", easyDesc: "대문자나 키 윗줄의 특수기호(!@#$)를 입력할 때 누릅니다.", tip: "글자를 선택할 때도 유용하게 쓰여요." },
      "CONTROL": { name: "Ctrl", easyDesc: "다양한 마법 단축키(복사, 붙여넣기, 캡처 등)의 기본 조합 키입니다.", tip: "Ctrl+C(복사), Ctrl+V(붙여넣기)의 주인공!" },
      "ALT": { name: "Alt", easyDesc: "화면 분할 및 특수 기능 단축키의 조합 키입니다.", tip: "Alt + [ 를 누르면 창이 왼쪽으로 50% 착 붙어요!" },
      " ": { name: "Space (스페이스바)", easyDesc: "글자 사이에 빈칸을 띄우거나 웹페이지를 아래로 한 화면씩 내립니다.", tip: "웹서핑 중 스페이스바를 누르면 아래로 슝 내려가요." }
    },
    shortcuts: [
      {
        category: "💡 필수 기초",
        keys: ["SEARCH"],
        keyCodes: ["SEARCH"],
        action: "앱 런처 열기 & 모든 파일/웹 통합 검색",
        easyGuide: "스마트폰 홈 버튼처럼 어디서든 누르면 앱과 파일, 계산기가 바로 뜹니다.",
        tip: "Caps Lock 자리의 돋보기 키를 톡 누르면 끝!",
        highlight: true
      },
      {
        category: "💡 필수 기초",
        keys: ["ALT", "SEARCH"],
        keyCodes: ["ALT", "SEARCH"],
        action: "Caps Lock (대문자 고정) 켜기 / 끄기 토글",
        easyGuide: "크롬북에 Caps Lock 키가 없어서 당황하셨나요? Alt와 돋보기 키를 같이 누르면 대문자 고정 ON/OFF!",
        tip: "화면 우측 하단에 Caps Lock 켜짐 알림이 뜹니다.",
        highlight: true
      },
      {
        category: "📸 화면 캡처",
        keys: ["CONTROL", "F4"],
        keyCodes: ["CONTROL", "F4"],
        action: "화면 전체 1초 만에 캡처 (스크린샷)",
        easyGuide: "찰칵! 현재 보이는 전체 화면을 순식간에 이미지로 저장합니다.",
        tip: "다운로드 폴더에 자동 저장되고 클립보드에도 복사돼요.",
        highlight: true
      },
      {
        category: "📸 화면 캡처",
        keys: ["CONTROL", "SHIFT", "F4"],
        keyCodes: ["CONTROL", "SHIFT", "F4"],
        action: "원하는 부분만 잘라 캡처 & 화면 동영상 녹화",
        easyGuide: "원하는 크기만큼 네모나게 마우스로 드래그해서 캡처하거나 수업 영상을 동영상으로 녹화합니다.",
        tip: "녹화 시 내 마이크 목소리도 함께 녹음할 수 있어요!",
        highlight: true
      },
      {
        category: "🪟 창 분할 & 멀티태스킹",
        keys: ["ALT", "["],
        keyCodes: ["ALT", "["],
        action: "현재 창을 화면 왼쪽에 50% 딱 맞춤 고정",
        easyGuide: "창을 화면 왼쪽 절반으로 착 붙여줍니다.",
        tip: "왼쪽엔 강의 영상, 오른쪽엔 문서 열어둘 때 최고의 꿀팁!",
        highlight: true
      },
      {
        category: "🪟 창 분할 & 멀티태스킹",
        keys: ["ALT", "]"],
        keyCodes: ["ALT", "]"],
        action: "현재 창을 화면 오른쪽에 50% 딱 맞춤 고정",
        easyGuide: "창을 화면 오른쪽 절반으로 착 붙여줍니다.",
        tip: "Alt+[ 와 Alt+] 를 쓰면 마우스로 창 크기 조절할 필요가 없어요.",
        highlight: true
      },
      {
        category: "📋 생산성 & 도구",
        keys: ["SEARCH", "V"],
        keyCodes: ["SEARCH", "V"],
        action: "클립보드 기록 보기 (최근 5개 복사 항목 선택)",
        easyGuide: "방금 복사했던 글과 사진 최근 5개가 다 기억되어 있어요! 원하는 것을 골라서 붙여넣으세요.",
        tip: "여러 문장을 한꺼번에 복사해두고 차례로 붙여넣을 때 엄청 편해요.",
        highlight: true
      },
      {
        category: "📋 생산성 & 도구",
        keys: ["SEARCH", "SHIFT", " "],
        keyCodes: ["SEARCH", "SHIFT", " "],
        action: "귀여운 이모지(😊✨) 및 특수문자 팔레트 열기",
        easyGuide: "예쁜 이모티콘, 특수문자, GIF 애니메이션을 마우스로 콕 집어 입력할 수 있는 창이 뜹니다.",
        tip: "메신저나 문서 작성할 때 이모티콘을 쉽게 넣으세요.",
        highlight: false
      },
      {
        category: "🔒 보안 & 관리",
        keys: ["SEARCH", "L"],
        keyCodes: ["SEARCH", "L"],
        action: "자리를 비울 때 1초 만에 화면 잠그기",
        easyGuide: "카페나 교실에서 잠시 자리를 비울 때 누르면 즉시 잠금 화면으로 바뀝니다.",
        tip: "내 개인정보와 계정을 안전하게 보호하세요.",
        highlight: false
      },
      {
        category: "🌐 웹 브라우저",
        keys: ["CONTROL", "SHIFT", "T"],
        keyCodes: ["CONTROL", "SHIFT", "T"],
        action: "실수로 닫은 마지막 웹 탭을 마법처럼 다시 열기",
        easyGuide: "앗! 실수로 중요한 인터넷 창을 닫았을 때 누르면 바로 방금 닫은 탭이 뿅 하고 살아납니다.",
        tip: "여러 번 누르면 닫혔던 탭들이 순서대로 다 다시 열려요!",
        highlight: true
      },
      {
        category: "🌐 웹 브라우저",
        keys: ["CONTROL", "T"],
        keyCodes: ["CONTROL", "T"],
        action: "새 인터넷 탭 열기",
        easyGuide: "새로운 웹페이지를 열어 검색하고 싶을 때 누릅니다.",
        tip: "인터넷 창 상단의 '+' 버튼을 누르는 것보다 훨씬 빨라요.",
        highlight: false
      },
      {
        category: "🌐 웹 브라우저",
        keys: ["CONTROL", "W"],
        keyCodes: ["CONTROL", "W"],
        action: "현재 보고 있는 인터넷 탭 닫기",
        easyGuide: "다 본 인터넷 창을 깔끔하게 닫습니다.",
        tip: "마우스로 작은 'X' 버튼을 찾을 필요 없이 한 번에 닫혀요.",
        highlight: false
      }
    ]
  },

  // 5. Mythbusters (오해와 진실)
  myths: [
    {
      question: "인터넷(와이파이) 연결이 없으면 크롬북은 아무것도 못 하는 깡통인가요?",
      verdict: "FALSE (완전한 오해)",
      answer: "크롬북은 강력한 오프라인 기능을 제공합니다. Google Docs, Sheets, Slides는 오프라인 상태에서도 문서를 작성/수정할 수 있으며 인터넷 연결 시 자동 동기화됩니다. 또한 다운로드한 안드로이드 앱(넷플릭스 영상 시청, 굿노트 필기), 로컬 음악/동영상 재생, 리눅스 프로그래밍 도구(VS Code)는 인터넷 없이도 100% 정상 작동합니다."
    },
    {
      question: "MS 오피스(워드, 엑셀, PPT)와 한글(HWP) 문서를 쓸 수 없나요?",
      verdict: "FALSE (다양한 방법으로 완벽 지원)",
      answer: "1) **MS 오피스**: Microsoft 365 웹 버전과 안드로이드 오피스 앱을 통해 완벽하게 열람 및 편집이 가능합니다.\n2) **한글(HWP)**: '웹한글 기안기', '네이버 웨일 한글 뷰어', '공공서식 한글' 및 '폴라리스 오피스 웹/앱'을 통해 HWP/HWPX 문서를 열고 수정할 수 있습니다."
    },
    {
      question: "바이러스 백신 프로그램(알약, V3 등)을 따로 설치해야 안전한가요?",
      verdict: "FALSE (백신 설치가 아예 불필요)",
      answer: "ChromeOS는 설계 자체가 '샌드박스'와 '검증된 부팅(Verified Boot)'으로 되어 있습니다. 악성코드가 침투해도 해당 탭에만 갇혀 OS 전체로 퍼질 수 없으며, 부팅할 때마다 암호화 서명을 검증해 변조 시 정상 백업본으로 자가 복구합니다. 백신 프로그램을 설치할 필요가 전혀 없으며 오히려 시스템 낭비가 없습니다."
    },
    {
      question: "USB 외장하드, 마우스, 프린터 같은 외부 기기는 호환되나요?",
      verdict: "TRUE (플러그 앤 플레이 지원)",
      answer: "표준 USB-C 및 USB-A 포트를 통해 외장 SSD/HDD(NTFS, FAT32, exFAT 지원), 무선 마우스/키보드, 4K 외장 모니터, C타입 허브가 즉시 인식됩니다. Wi-Fi 무선 프린터 및 Mopria 표준 프린터도 드라이버 설치 없이 즉각 인쇄할 수 있습니다."
    },
    {
      question: "카카오톡을 스마트폰과 동시에 사용할 수 있나요?",
      verdict: "TRUE (카카오톡 태블릿 모드 완벽 지원)",
      answer: "구글 플레이 스토어에서 카카오톡을 설치하면 스마트폰의 연결을 끊지 않고 보조 기기(태블릿 모드)로 로그인할 수 있습니다. PC 카카오톡과 똑같이 편리한 단축키와 멀티 윈도우 대화창을 사용할 수 있습니다."
    }
  ],

  // 6. Finder Matcher Quiz
  quizSteps: [
    {
      id: "primaryUse",
      question: "크롬북을 주로 어떤 목적으로 사용하실 예정인가요?",
      options: [
        { label: "온라인 수업, 인강, 자녀 학습, 웹서핑, 유튜브 감상", value: "study", tag: "가성비/학습" },
        { label: "대학 과제, 블로그 포스팅, 업무용 문서 작성, 화상 회의", value: "work", tag: "생산성/업무" },
        { label: "디지털 펜 필기, PDF 논문 메모, 드로잉, 스케치", value: "pen", tag: "필기/2-in-1" },
        { label: "코딩 개발(Python, JS), 웹 개발, 클라우드 게이밍", value: "pro", tag: "고성능/개발" }
      ]
    },
    {
      id: "budget",
      question: "예상하시는 예산 범위는 어느 정도인가요?",
      options: [
        { label: "20만 ~ 30만 원대 (최강의 가성비)", value: "low" },
        { label: "40만 ~ 60만 원대 (균형 잡힌 성능)", value: "mid" },
        { label: "70만 ~ 100만 원 이상 (고성능 크롬북 플러스/프리미엄)", value: "high" }
      ]
    },
    {
      id: "portability",
      question: "선호하시는 화면 크기와 휴대성 스타일은?",
      options: [
        { label: "10~11인치 (가볍고 작은 초경량 휴대성)", value: "small" },
        { label: "13~14인치 (가장 대중적이고 이상적인 균형)", value: "medium" },
        { label: "15~16인치 (시원한 대화면 & 숫자 키패드)", value: "large" }
      ]
    },
    {
      id: "formFactor",
      question: "원하시는 기기 형태(폼팩터)는 무엇인가요?",
      options: [
        { label: "일반 노트북 형태 (클램쉘, 튼튼함과 타이핑 편의)", value: "clamshell" },
        { label: "360도 회전 컨버터블 (텐트 모드/스탠드 모드 지원)", value: "convertible" },
        { label: "키보드 분리형 태블릿 (키보드를 떼고 가볍게 태블릿처럼 사용)", value: "detachable" }
      ]
    }
  ],

  // 7. Master Certification Knowledge Quiz
  certificationQuiz: [
    {
      q: "크롬북에서 Caps Lock을 켜는 기본 키 조합은?",
      options: ["Ctrl + Alt", "Alt + Everything(Search) 키", "Shift + Space", "Fn + F1"],
      answer: 1,
      explanation: "크롬북은 Caps Lock 자리의 Search 키와 Alt 키를 함께 눌러([Alt] + [Search]) 대문자 고정을 켭니다."
    },
    {
      q: "크롬북 플러스(Chromebook Plus)의 구글 공인 필수 하드웨어 스펙 조건이 아닌 것은?",
      options: [
        "최소 8GB 이상의 RAM",
        "최소 128GB 이상의 스토리지",
        "외장 그래픽(NVIDIA RTX) 필수 탑재",
        "1080p FHD 이상의 웹캠 & IPS 디스플레이"
      ],
      answer: 2,
      explanation: "크롬북 플러스는 고사양 외장 GPU가 아닌, 강력한 내장 CPU(i3 12세대/Ryzen 7000 이상), 8GB RAM, 128GB 스토리지 및 1080p 웹캠 규격을 요구합니다."
    },
    {
      q: "ChromeOS에서 지원하는 3대 앱 생태계가 올바르게 짝지어진 것은?",
      options: [
        "iOS 앱, Windows exe, 안드로이드 앱",
        "PWA(웹), Google Play(안드로이드), Crostini(리눅스)",
        "MacOS 앱, MS-DOS, PWA(웹)",
        "플래시 게임, 자바 애플릿, 안드로이드"
      ],
      answer: 1,
      explanation: "ChromeOS는 가벼운 웹(PWA), 구글 플레이스토어(안드로이드), 데비안 리눅스(Crostini) 3가지 생태계를 유기적으로 지원합니다."
    },
    {
      q: "크롬북을 1분 만에 초기 상태로 깔끔하게 초기화하는 기능의 명칭은?",
      options: ["클라우드 팩토리", "파워워시 (Powerwash)", "클린 세척 (Clean Wash)", "터보 리셋"],
      answer: 1,
      explanation: "크롬북의 '파워워시(Powerwash)' 기능은 단 1분 만에 로컬 데이터를 안전하게 삭제하고 새것처럼 초기화해 줍니다."
    },
    {
      q: "크롬북의 안드로이드 폰 연동 기능으로, 테더링 핫스팟과 최근 사진, 알림을 동기화하는 기능은?",
      options: ["Phone Hub (폰 허브)", "Google Link", "Galaxy Connect", "AirDrop"],
      answer: 0,
      explanation: "ChromeOS에 내장된 'Phone Hub(폰 허브)'를 통해 스마트폰의 핫스팟 원클릭 켜기, 최근 열어본 탭, 메시지 답장, 배터리 잔량을 즉시 확인할 수 있습니다."
    }
  ]
};
