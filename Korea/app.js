const FILE_COVER = 'IMG_8227 (2).PNG';
const FILE_TITLE = 'IMG_8258 (2).PNG';
const FILE_ENDPAPER = 'endpaper.jpg';
const FILE_OPENER_1 = 'chapter1-opener.jpg';
const FILE_QR = 'photo_2026-12-04_00-28-56.jpg';
const FILE_SEJONG_1 = 'sejong_good.jpg (1).jpg';
const FILE_SEJONG_2 = 'sejong.jpg';
const FILE_ROOM = 'Gemini_Generated_Image (1).jpeg';
const FILE_DESK = 'Gemini_Generated_Image (2).jpeg';
const FILE_GREETING = 'Gemini_Generated_Image (3).jpeg';
const FILE_STREET = 'Gemini_Generated_Image.jpeg';

const CHO = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
const JUNG = ['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'];
const JONG_LIST = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];

function makeSyllable(c, v, finalCons = '') {
  const ci = CHO.indexOf(c);
  const vi = JUNG.indexOf(v);
  const ji = JONG_LIST.indexOf(finalCons);
  if (ci < 0 || vi < 0 || ji < 0) return '?';
  return String.fromCharCode(0xAC00 + (ci * 21 + vi) * 28 + ji);
}

function qrBlock(labelUz, labelKr) {
  return `
    <div class="grammar-qr-strip">
      <span>${labelKr} · ${labelUz}</span>
      <img src="${FILE_QR}" alt="QR Video Dars" />
    </div>
  `;
}

function wrapPage(topLeft, topRight, content, bottomLeft, bottomRight) {
  return `
    <div class="page">
      <div class="page-paper-bg"></div>
      <div class="page-inner">
        <div class="page-top"><span>${topLeft}</span><span>${topRight}</span></div>
        ${content}
        <div class="page-bottom"><span>${bottomLeft}</span><strong>${bottomRight}</strong></div>
      </div>
    </div>
  `;
}

function renderChapterOpenerPage(code, krTitle, uzTitle, goalsUz, imgSrc, pageNum) {
  return wrapPage(
    `${code} · Bob boshlanishi`,
    `${krTitle} | ${uzTitle}`,
    `
      <div class="chapter-opener-card">
        <div class="chapter-opener-banner">
          <div class="ch-tag">BOB KIRISHI · CHAPTER OPENER</div>
          <div class="ch-kr">${code} ${krTitle}</div>
          <div class="ch-uz">${uzTitle}</div>
        </div>
        <div class="chapter-opener-art">
          <img src="${imgSrc}" alt="${uzTitle}" />
        </div>
        <div class="opener-footer-row">
          <div class="opener-goals"><strong>Maqsadlar:</strong> ${goalsUz}</div>
          <div class="qr-badge">
            <img src="${FILE_QR}" alt="Bob QR" />
            <div class="qr-meta">BOB QR<br/>Audio &amp; Video</div>
          </div>
        </div>
      </div>
    `,
    `${code} ${krTitle}`,
    pageNum
  );
}

const exerciseState = {};

function pickExercise(exId, optIdx, isCorrect) {
  exerciseState[exId] = { optIdx, isCorrect };
  drawSpread(spreadIdx);
}

function renderExerciseCard(exId, question, options, correctIdx) {
  const st = exerciseState[exId];
  return `
    <div class="ex-card">
      <div class="ex-q">${question}</div>
      <div class="ex-opts">
        ${options.map((opt, idx) => {
          let cls = 'ex-btn';
          if (st && st.optIdx === idx) {
            cls += st.isCorrect ? ' ok' : ' bad';
          }
          return `<button type="button" class="${cls}" onclick="pickExercise('${exId}', ${idx}, ${idx === correctIdx})">${opt}</button>`;
        }).join('')}
      </div>
    </div>
  `;
}

function renderDialogueCard(titleUz, titleKr, lines) {
  return `
    <div class="dialogue-box">
      <div class="dialogue-title">${titleKr} · ${titleUz}</div>
      ${lines.map(l => `
        <div class="d-line">
          <span class="speaker">${l.who}:</span> ${l.kr}
          <span class="d-uz">${l.uz}</span>
        </div>
      `).join('')}
    </div>
  `;
}

const VOWELS_10 = [
  { ch: 'ㅏ', sound: 'a', stroke: '↓ →' },
  { ch: 'ㅑ', sound: 'ya', stroke: '↓ → →' },
  { ch: 'ㅓ', sound: 'o‘', stroke: '→ ↓' },
  { ch: 'ㅕ', sound: 'yo‘', stroke: '→ → ↓' },
  { ch: 'ㅗ', sound: 'o', stroke: '↓ →' },
  { ch: 'ㅛ', sound: 'yo', stroke: '↓ ↓ →' },
  { ch: 'ㅜ', sound: 'u', stroke: '→ ↓' },
  { ch: 'ㅠ', sound: 'yu', stroke: '→ ↓ ↓' },
  { ch: 'ㅡ', sound: 'ŭ', stroke: '→' },
  { ch: 'ㅣ', sound: 'i', stroke: '↓' }
];

const CONSONANTS_10 = [
  { ch: 'ㄱ', sound: 'g / k', stroke: '→ ↓' },
  { ch: 'ㄴ', sound: 'n', stroke: '↓ →' },
  { ch: 'ㄷ', sound: 'd / t', stroke: '→ ↓ →' },
  { ch: 'ㄹ', sound: 'r / l', stroke: '→ ↓ → ↓ →' },
  { ch: 'ㅁ', sound: 'm', stroke: '↓ → ↓ →' },
  { ch: 'ㅂ', sound: 'b / p', stroke: '↓ ↓ → →' },
  { ch: 'ㅅ', sound: 's', stroke: '↙ ↘' },
  { ch: 'ㅇ', sound: '— / ng', stroke: '○' },
  { ch: 'ㅈ', sound: 'j', stroke: '→ ↙ ↘' },
  { ch: 'ㅎ', sound: 'h', stroke: '→ → ○' }
];

const MATRIX_ROWS = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅎ'];
const MATRIX_COLS = ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅡ', 'ㅣ'];
const PREFILLED = {
  '0-0': '가', '1-1': '너', '2-2': '도', '3-3': '루', '4-4': '므',
  '5-5': '비', '6-0': '사', '7-1': '어', '8-2': '조', '9-3': '후'
};

const solvedVowelCells = {};
const errorVowelCells = {};
const solvedMatrixCells = {};
const errorMatrixCells = {};

function renderVowelsPage10() {
  return wrapPage(
    '01과 · 한글과 소리',
    '1. 모음 (1) | Unlilar (1)',
    `
      <div class="heading-block">
        <span class="kr">1. 모음 (1)</span>
        <span class="uz">Unlilar (1)</span>
      </div>
      <table class="char-table">
        <thead><tr><th>글자 / Harf</th><th>소리 / Tovush</th><th>획순 / Tartib</th></tr></thead>
        <tbody>
          ${VOWELS_10.map(v => `<tr><td class="glyph">${v.ch}</td><td>${v.sound}</td><td>${v.stroke}</td></tr>`).join('')}
        </tbody>
      </table>
      ${qrBlock('Unlilar talaffuzi', '모음 발음 강의')}
    `,
    '1-bob · Unlilar',
    '10'
  );
}

function renderConsonantsPage11() {
  return wrapPage(
    '01과 · 한글과 소리',
    '2. 자음 (1) | Undoshlar (1)',
    `
      <div class="heading-block">
        <span class="kr">2. 자음 (1)</span>
        <span class="uz">Undoshlar (1)</span>
      </div>
      <table class="char-table">
        <thead><tr><th>글자 / Harf</th><th>소리 / Tovush</th><th>획순 / Tartib</th></tr></thead>
        <tbody>
          ${CONSONANTS_10.map(c => `<tr><td class="glyph">${c.ch}</td><td>${c.sound}</td><td>${c.stroke}</td></tr>`).join('')}
        </tbody>
      </table>
      ${qrBlock('Undoshlar talaffuzi', '자음 발음 강의')}
    `,
    '1-bob · Undoshlar',
    '11'
  );
}

function renderVowelPuzzlePage12() {
  const preVowels = { 'ㅏ': 1, 'ㅗ': 1, 'ㅣ': 1 };
  const tiles = VOWELS_10.map(v => {
    const key = `ㅇ-${v.ch}`;
    const isFixed = Boolean(preVowels[v.ch]);
    const isDone = isFixed || Boolean(solvedVowelCells[key]);
    const isErr = Boolean(errorVowelCells[key]);
    const sylText = makeSyllable('ㅇ', v.ch);
    return `
      <button
        type="button"
        class="vp-cell ${isDone ? 'solved' : ''} ${isErr ? 'err' : ''}"
        ${isFixed ? 'disabled' : `onclick="openSyllablePuzzle('ㅇ', '${v.ch}', 'vowel', '${key}')"`}
      >
        <small>${v.sound}</small>
        <span>${isDone ? sylText : '+ ' + v.ch}</span>
      </button>
    `;
  }).join('');

  return wrapPage(
    '01과 · 한글과 소리',
    '연습 2 | Mashq (Unlilar)',
    `
      <div class="heading-block">
        <span class="kr">연습 2</span>
        <span class="uz">Bo‘g‘in hosil qiling (ㅇ + unli)</span>
      </div>
      <div class="vowel-puzzle-grid">${tiles}</div>
      ${renderDialogueCard('Salomlashuv mashqi', '인사 연습', [
        { who: '민수', kr: '아! 안녕하세요?', uz: 'A! Assalomu alaykum?' },
        { who: '지은', kr: '네, 안녕하세요. 이 오이 드세요.', uz: 'Ha, assalomu alaykum. Bu bodringni oling.' }
      ])}
      ${qrBlock('Mashq tahlili', '연습 2 해설')}
    `,
    '1-bob · Mashq',
    '12'
  );
}

function renderMatrixPuzzlePage13() {
  const headerCells = MATRIX_COLS.map(v => `<th>${v}</th>`).join('');
  const bodyRows = MATRIX_ROWS.map((c, rIdx) => {
    const cells = MATRIX_COLS.map((v, cIdx) => {
      const key = `${rIdx}-${cIdx}`;
      if (PREFILLED[key]) return `<td class="given">${PREFILLED[key]}</td>`;
      const isDone = Boolean(solvedMatrixCells[key]);
      const isErr = Boolean(errorMatrixCells[key]);
      return `
        <td
          class="${isDone ? 'solved' : 'empty-slot'} ${isErr ? 'err' : ''}"
          ${isDone ? '' : `onclick="openSyllablePuzzle('${c}', '${v}', 'matrix', '${key}')"`}
        >${isDone ? makeSyllable(c, v) : ''}</td>
      `;
    }).join('');
    return `<tr><th>${c}</th>${cells}</tr>`;
  }).join('');

  return wrapPage(
    '01과 · 한글과 소리',
    '연습 2 | Jadval (Undosh + Unli)',
    `
      <div class="heading-block">
        <span class="kr">연습 2</span>
        <span class="uz">Bo‘g‘in jadvali · Kataklarni to‘ldiring</span>
      </div>
      <table class="matrix-grid">
        <thead><tr><th></th>${headerCells}</tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
      ${qrBlock('Bo‘g‘in jadvali QR', '음절표 강의')}
    `,
    '1-bob · Mashq',
    '13'
  );
}

const CHAPTER_SPECS = [
  {
    code: '02과', kr: '인사와 자기소개', uz: 'Tanishuv va salomlashuv', pg: '14',
    goals: 'O‘zini tanishtirish, «이에요/예요», «은/는», «이/가» qo‘shimchalarini qo‘llash.',
    img: FILE_GREETING,
    g1Title: '이에요 / 예요 (Bo‘lmoq — ...dir)',
    g1Desc: 'Undosh bilan tugasa — <b>이에요</b> (학생이에요), unli bilan tugasa — <b>예요</b> (의사예요).',
    g2Title: '은 / 는 va 이 / 가 (Mavzu va ega)',
    g2Desc: '«은/는» mavzuni ajratadi (저는), «이/가» yangi ma’lumot yoki egani ko‘rsatadi (이름이).',
    dialogue: {
      titleUz: 'Yangi tanishuv', titleKr: '첫 만남',
      lines: [
        { who: '민호', kr: '안녕하세요? 저는 민호예요. 학생이에요.', uz: 'Assalomu alaykum? Men Minho-man. Talabaman.' },
        { who: '수진', kr: '반가워요, 민호 씨. 저는 수진이에요. 선생님이에요.', uz: 'Tanishganimdan xursandman, Minho. Men Sujin-man. O‘qituvchiman.' }
      ]
    },
    ex1: { q: '1. 저는 한국 사람___.', opts: ['이에요', '예요', '은'], ans: 1 },
    ex2: { q: '2. 제 이름___ 아지즈예요.', opts: ['이', '는', '를'], ans: 0 }
  },
  {
    code: '03과', kr: '주변 물건과 지시', uz: 'Atrofdagi buyumlar va ko‘rsatish', pg: '18',
    goals: 'Buyumlarni atash, «이/그/저», «것», «의» egalik munosabatini ifodalash.',
    img: FILE_DESK,
    g1Title: '이 / 그 / 저 + 것 (Bu / O‘sha / Anavi)',
    g1Desc: '«이것» — so‘zlovchiga yaqin buyum; «그것» — tinglovchiga yaqin; «저것» — ikkalasidan ham uzoq.',
    g2Title: '의 (Egalik qo‘shimchasi — ...ning)',
    g2Desc: '«제 책» (mening kitobim), «선생님의 가방» (o‘qituvchining sumkasi).',
    dialogue: {
      titleUz: 'Stol ustidagi buyumlar', titleKr: '책상 위의 물건',
      lines: [
        { who: '유나', kr: '이것은 뭐예요?', uz: 'Bu nima?' },
        { who: '다니엘', kr: '그것은 제 노트북이에요. 저것은 사전이에요.', uz: 'U mening noutbugim. Anavi lug‘at.' }
      ]
    },
    ex1: { q: '1. Tinglovchining qo‘lidagi telefon: ___ 뭐예요?', opts: ['이것', '그것', '저것'], ans: 1 },
    ex2: { q: '2. «Mening kitobim» qanday aytiladi?', opts: ['제 책', '그 책', '이 책'], ans: 0 }
  },
  {
    code: '04과', kr: '위치와 존재', uz: 'Joylashuv va mavjudlik', pg: '22',
    goals: 'Joy nomlari va «에 있어요/없어요», «위, 아래, 안, 옆, 앞, 뒤» so‘zlarini ishlatish.',
    img: FILE_ROOM,
    g1Title: '에 있어요 / 없어요 (Bor / Yo‘q — joyda)',
    g1Desc: 'Biror narsaning qayerda turganini bildiradi: «방에 책상이 있어요» (Xonada parta bor).',
    g2Title: '위, 아래, 안, 옆, 앞, 뒤 (Joy ko‘rsatkichlari)',
    g2Desc: '«탁자 위» (stol usti), «의자 아래» (stul tagi), «가방 안» (sumka ichi), «창문 옆» (deraza yoni).',
    dialogue: {
      titleUz: 'Xonadagi narsalar', titleKr: '방 안의 물건',
      lines: [
        { who: '준호', kr: '제 안경이 어디에 있어요?', uz: 'Ko‘zoynagim qayerda?' },
        { who: '세라', kr: '책상 위에 있어요.', uz: 'Stol ustida turibdi.' }
      ]
    },
    ex1: { q: '1. «Xonada mushuk yo‘q» — 방에 고양이가 ___.', opts: ['있어요', '없어요', '예요'], ans: 1 },
    ex2: { q: '2. «Stol tagida» qanday aytiladi?', opts: ['책상 아래', '책상 앞', '책상 뒤'], ans: 0 }
  },
  {
    code: '05과', kr: '시간, 요일과 일정', uz: 'Vaqt, hafta kunlari va tartibi', pg: '26',
    goals: 'Soat, hafta kunlari, koreys va xitoy sanoqlari, «시/분», «에», «부터 ~ 까지».',
    img: FILE_DESK,
    g1Title: '시 (soat — koreyscha) va 분 (daqiqa — xitoycha)',
    g1Desc: 'Soat koreyscha sanoq bilan («세 시» — 3:00), daqiqa xitoycha sanoq bilan («이십 분» — 20 daqiqa) aytiladi.',
    g2Title: '에 (vaqtda) va 부터 ~ 까지 (...dan ...gacha)',
    g2Desc: '«아홉 시에 일어나요» (9:00 da turaman); «월요일부터 금요일까지» (Dushanbadan jumagacha).',
    dialogue: {
      titleUz: 'Dars vaqti', titleKr: '수업 시간',
      lines: [
        { who: '마리나', kr: '한국어 수업이 몇 시에 시작해요?', uz: 'Koreys tili darsi nechida boshlanadi?' },
        { who: '태양', kr: '오전 아홉 시부터 열두 시까지 해요.', uz: 'Ertalab soat 9:00 dan 12:00 gacha bo‘ladi.' }
      ]
    },
    ex1: { q: '1. «Soat 3 da» qanday yoziladi?', opts: ['세 시에', '삼 시에', '세 분에'], ans: 0 },
    ex2: { q: '2. «Dushanbadan jumagacha»:', opts: ['월요일에 금요일', '월요일부터 금요일까지', '월요일만 금요일'], ans: 1 }
  },
  {
    code: '06과', kr: '일상 행동 (현재 시제)', uz: 'Kundalik harakatlar (hozirgi zamon)', pg: '30',
    goals: 'Hozirgi zamon shakllari «-아요/어요/해요», tushum kelishigi «을/를» va «안» inkori.',
    img: FILE_STREET,
    g1Title: '-아요 / -어요 / -해요 (Hozirgi zamon)',
    g1Desc: 'Oxirgi unli ㅏ, ㅗ bo‘lsa «-아요» (가다 → 가요), boshqa hollarda «-어요» (먹다 → 먹어요), 하다 → 해요.',
    g2Title: '을 / 를 (Tushum kelishigi) va 안 (Inkor)',
    g2Desc: 'Undoshdan keyin «을» (책을 읽어요), unlidan keyin «를» (커피를 마셔요); inkor: «안 먹어요».',
    dialogue: {
      titleUz: 'Kundalik ishlar', titleKr: '일상 생활',
      lines: [
        { who: '하늘', kr: '주말에 보통 뭐 해요?', uz: 'Dam olish kunlari odatda nima qilasiz?' },
        { who: '도윤', kr: '커피를 마시고 책을 읽어요. 영화는 안 봐요.', uz: 'Kofe ichaman va kitob o‘qiyman. Kino ko‘rmayman.' }
      ]
    },
    ex1: { q: '1. «Kitob o‘qiyman» — 책___ 읽어요.', opts: ['을', '를', '가'], ans: 0 },
    ex2: { q: '2. «Kofe ichmayman» — 커피를 ___ 마셔요.', opts: ['안', '이', '시'], ans: 0 }
  },
  {
    code: '07과', kr: '과거 시제와 어제', uz: 'O‘tgan zamon va kechagi kun', pg: '34',
    goals: 'O‘tgan zamon qo‘shimchalari «-았어요/었어요/였어요» va o‘tgan zamon ko‘rsatkichlari.',
    img: FILE_GREETING,
    g1Title: '-았어요 / -었어요 / -였어요 (O‘tgan zamon)',
    g1Desc: 'ㅏ, ㅗ unlisidan keyin «-았어요» (갔어요), boshqa unlilardan keyin «-었어요» (먹었어요), 하다 → 했어요.',
    g2Title: '어제, 지난주, 작년 (O‘tgan zamon so‘zlari)',
    g2Desc: '«어제 친구를 만났어요» (Kecha do‘stim bilan uchrashdim).',
    dialogue: {
      titleUz: 'Kecha nima qildingiz?', titleKr: '어제 뭐 했어요?',
      lines: [
        { who: '소라', kr: '어제 공원에 갔어요?', uz: 'Kecha bog‘ga bordingizmi?' },
        { who: '재민', kr: '네, 갔어요. 거기서 친구를 만났어요.', uz: 'Ha, bordim. U yerda do‘stim bilan uchrashdim.' }
      ]
    },
    ex1: { q: '1. «Kecha ovqat yedim» — 어제 밥을 ___.', opts: ['먹어요', '먹었어요', '먹을 거예요'], ans: 1 },
    ex2: { q: '2. «Qildi» (하다 o‘tgan zamonda):', opts: ['해요', '했어요', '할 거예요'], ans: 1 }
  },
  {
    code: '08과', kr: '쇼핑, 가격과 선택', uz: 'Xarid, narx va tanlov', pg: '38',
    goals: 'Xarid qilish, narx so‘rash («얼마예요?»), «주세요» va «하고 / (이)랑».',
    img: FILE_STREET,
    g1Title: '얼마예요? (Qancha turadi?) va 주세요 (Bering)',
    g1Desc: '«이 사과 얼마예요?» (Bu olma qancha?); «물 두 병 주세요» (Ikki shisha suv bering).',
    g2Title: '하고 / (이)랑 (Birgalik/sanoq bog‘lovchisi)',
    g2Desc: '«사과하고 배» (olma va nok), «친구랑 같이» (do‘st bilan birga).',
    dialogue: {
      titleUz: 'Bozor va do‘konda', titleKr: '가게에서 쇼핑',
      lines: [
        { who: '나리', kr: '이 빵 얼마예요?', uz: 'Bu non qancha?' },
        { who: '점원', kr: '삼천 원이에요. 우유하고 같이 드릴까요?', uz: '3000 von. Sut bilan birga beraymi?' }
      ]
    },
    ex1: { q: '1. Narx so‘rash iborasi:', opts: ['어디예요?', '얼마예요?', '누구예요?'], ans: 1 },
    ex2: { q: '2. «Olma va banan» — 사과___ 바나나', opts: ['하고', '에', '에서'], ans: 0 }
  },
  {
    code: '09과', kr: '계획과 미래 시제', uz: 'Rejalar va kelasi zamon', pg: '42',
    goals: 'Kelasi zamon «-(으)ㄹ 거예요», xohish shakli «-고 싶다» va reja so‘zlari.',
    img: FILE_ROOM,
    g1Title: '-(으)ㄹ 거예요 (Kelasi zamon — ...moqchi / ...adi)',
    g1Desc: 'Unli yoki ㄹ bilan tugasa «-ㄹ 거예요» (갈 거예요), boshqa undosh bilan tugasa «-을 거예요» (먹을 거예요).',
    g2Title: '-고 싶다 (Xohlamoq — ...gisi kelmoq)',
    g2Desc: '«한국에 가고 싶어요» (Koreyaga borgim kelyapti).',
    dialogue: {
      titleUz: 'Dam olish rejalari', titleKr: '주말 계획',
      lines: [
        { who: '지훈', kr: '내일 뭐 할 거예요?', uz: 'Ertaga nima qilasiz?' },
        { who: '미영', kr: '도서관에 갈 거예요. 한국어를 공부하고 싶어요.', uz: 'Kutubxonaga boraman. Koreys tilini o‘rgangim kelyapti.' }
      ]
    },
    ex1: { q: '1. «Ertaga boraman» — 내일 ___ .', opts: ['가요', '갔어요', '갈 거예요'], ans: 2 },
    ex2: { q: '2. «Kofe ichgim kelyapti» — 커피를 마시고 ___.', opts: ['싶어요', '있어요', '없어요'], ans: 0 }
  },
  {
    code: '10과', kr: '교통과 길 찾기', uz: 'Transport va yo‘l', pg: '46',
    goals: 'Transport turlari, yo‘nalish qo‘shimchasi «-(으)로» va harakat fe’llari.',
    img: FILE_STREET,
    g1Title: '-(으)로 (Yo‘nalish yoki vosita — ...ga / ...bilan)',
    g1Desc: '«지하철로 가요» (Metroda boraman); «오른쪽으로 가세요» (O‘ngga boring).',
    g2Title: '가다 / 오다 / 다니다 (Borish, kelish, qatnash)',
    g2Desc: '«학교에 다녀요» (Maktabga qatnayman).',
    dialogue: {
      titleUz: 'Yo‘l so‘rash', titleKr: '길 묻기',
      lines: [
        { who: '에릭', kr: '역까지 어떻게 가요?', uz: 'Bekatgacha qanday boriladi?' },
        { who: '현우', kr: '버스로 가세요. 금방 도착해요.', uz: 'Avtobusda boring. Tez yetib borasiz.' }
      ]
    },
    ex1: { q: '1. «Metro bilan» — 지하철___', opts: ['로', '에서', '부터'], ans: 0 },
    ex2: { q: '2. «Maktabga qatnayman» — 학교에 ___.', opts: ['다녀요', '자요', '먹어요'], ans: 0 }
  },
  {
    code: '11과', kr: '이유, 부탁과 허락', uz: 'Sabab, iltimos va ruxsat', pg: '50',
    goals: 'Sabab «-아/어서», iltimos «-아/어 주세요» va ruxsat so‘rash «-아/어도 돼요?»',
    img: FILE_GREETING,
    g1Title: '-아/어서 (Sabab — ...gani uchun)',
    g1Desc: '«바빠서 못 갔어요» (Band bo‘lganim uchun bora olmadim).',
    g2Title: '-아/어 주세요 (Iltimos) va -아/어도 돼요? (Ruxsat)',
    g2Desc: '«천천히 말해 주세요» (Sekinroq ayting); «사진 찍어도 돼요?» (Rasmga olsam maylimi?).',
    dialogue: {
      titleUz: 'Iltimos va ruxsat', titleKr: '부탁과 허락',
      lines: [
        { who: '유진', kr: '창문을 열어도 돼요?', uz: 'Derazani ochsam maylimi?' },
        { who: '교수님', kr: '네, 열어도 돼요. 조금 더워요.', uz: 'Ha, ochishingiz mumkin. Biroz issiq.' }
      ]
    },
    ex1: { q: '1. «Olsam maylimi?» — 사진 찍어도 ___?', opts: ['돼요', '주세요', '않아요'], ans: 0 },
    ex2: { q: '2. «Sekinroq ayting» — 천천히 말해 ___.', opts: ['주세요', '돼요', '예요'], ans: 0 }
  },
  {
    code: '12과', kr: '사람 묘사, 성격과 총정리', uz: 'Inson tavsifi, xarakter va yakuniy takror', pg: '54',
    goals: 'Tashqi ko‘rinish va xarakter, bog‘lovchi «-고», ravishlar «잘 / 못» va yakuniy takror.',
    img: FILE_ROOM,
    g1Title: '-고 (Sanash va bog‘lash — ...va)',
    g1Desc: '«키가 크고 친절해요» (Bo‘yi baland va mehribon).',
    g2Title: '잘 / 못 (Yaxshi / Yomon yoki eplay olmaslik)',
    g2Desc: '«한국어를 잘해요» (Koreyschani yaxshi biladi); «수영을 못해요» (Suzishni bilmaydi).',
    dialogue: {
      titleUz: 'Do‘stni tasvirlash', titleKr: '친구 소개',
      lines: [
        { who: '아미나', kr: '친구가 어떤 사람이에요?', uz: 'Do‘stingiz qanday inson?' },
        { who: '서준', kr: '착하고 밝아요. 한국 노래를 잘 불러요.', uz: 'Yaxshi va quvnoq. Koreyscha qo‘shiqlarni yaxshi aytadi.' }
      ]
    },
    ex1: { q: '1. «Koreyschani yaxshi biladi» — 한국어를 ___.', opts: ['잘해요', '늦어요', '작아요'], ans: 0 },
    ex2: { q: '2. «Baland va mehribon» — 크___ 친절해요.', opts: ['고', '서', '면'], ans: 0 }
  }
];

function buildChapterSpreads(ch) {
  return [
    [
      renderChapterOpenerPage(ch.code, ch.kr, ch.uz, ch.goals, ch.img, ch.pg),
      wrapPage(
        `${ch.code} · ${ch.kr}`,
        'Grammatika 1 · 문법 1',
        `
          <div class="heading-block">
            <span class="kr">문법 1 · ${ch.g1Title}</span>
            <span class="uz">${ch.uz} — nazariya</span>
          </div>
          <div class="grammar-box">
            <h4>${ch.g1Title}</h4>
            <p>${ch.g1Desc}</p>
          </div>
          ${qrBlock('1-grammatika video darsi', '문법 1 QR 강의')}
          ${renderExerciseCard(`${ch.code}_e1`, ch.ex1.q, ch.ex1.opts, ch.ex1.ans)}
        `,
        `${ch.code} · Grammatika 1`,
        String(Number(ch.pg) + 1)
      )
    ],
    [
      wrapPage(
        `${ch.code} · ${ch.kr}`,
        'Grammatika 2 · 문법 2',
        `
          <div class="heading-block">
            <span class="kr">문법 2 · ${ch.g2Title}</span>
            <span class="uz">${ch.uz} — davomi</span>
          </div>
          <div class="grammar-box">
            <h4>${ch.g2Title}</h4>
            <p>${ch.g2Desc}</p>
          </div>
          ${qrBlock('2-grammatika video darsi', '문법 2 QR 강의')}
          ${renderExerciseCard(`${ch.code}_e2`, ch.ex2.q, ch.ex2.opts, ch.ex2.ans)}
        `,
        `${ch.code} · Grammatika 2`,
        String(Number(ch.pg) + 2)
      ),
      wrapPage(
        `${ch.code} · ${ch.kr}`,
        'Dialoq va Mashq · 대화와 연습',
        `
          <div class="heading-block">
            <span class="kr">대화 · ${ch.dialogue.titleKr}</span>
            <span class="uz">${ch.dialogue.titleUz}</span>
          </div>
          <div class="scene-thumb"><img src="${ch.img}" alt="${ch.dialogue.titleUz}" /></div>
          ${renderDialogueCard(ch.dialogue.titleUz, ch.dialogue.titleKr, ch.dialogue.lines)}
          ${qrBlock('Dialoq audio va tarjimasi', '대화 듣기 QR')}
        `,
        `${ch.code} · Dialoq`,
        String(Number(ch.pg) + 3)
      )
    ]
  ];
}

const SPREADS = [
  [
    `<div class="page art-only"><img src="${FILE_ENDPAPER}" alt="Endpaper" /></div>`,
    `<div class="page art-only"><img src="${FILE_TITLE}" alt="Title page" /></div>`
  ],
  [
    wrapPage(
      'Koreyschada 한국어로',
      '목차 · Mundarija (1/2)',
      `
        <div class="heading-block">
          <span class="kr">목차 (01–06)</span>
          <span class="uz">Mundarija — 1-qism</span>
        </div>
        <div class="toc-wrap">
          ${[
            { n: '01', uz: 'Hangeul va tovushlar', kr: '한글과 소리', pg: '04', go: 2 },
            { n: '02', uz: 'Tanishuv va salomlashuv', kr: '인사와 자기소개', pg: '14', go: 6 },
            { n: '03', uz: 'Atrofdagi buyumlar va ko‘rsatish', kr: '주변 물건과 지시', pg: '18', go: 8 },
            { n: '04', uz: 'Joylashuv va mavjudlik', kr: '위치와 존재', pg: '22', go: 10 },
            { n: '05', uz: 'Vaqt, hafta kunlari va tartibi', kr: '시간, 요일과 일정', pg: '26', go: 12 },
            { n: '06', uz: 'Kundalik harakatlar', kr: '일상 행동', pg: '30', go: 14 }
          ].map(i => `
            <div class="toc-entry" onclick="jumpToSpread(${i.go})">
              <div class="toc-line">
                <span class="toc-code">${i.n}</span>
                <span>${i.uz} / ${i.kr}</span>
                <span class="toc-leader"></span>
                <span class="toc-page">${i.pg}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `,
      'Mundarija',
      '02'
    ),
    wrapPage(
      'Koreyschada 한국어로',
      '목차 · Mundarija (2/2)',
      `
        <div class="heading-block">
          <span class="kr">목차 (07–12)</span>
          <span class="uz">Mundarija — 2-qism</span>
        </div>
        <div class="toc-wrap">
          ${[
            { n: '07', uz: 'O‘tgan zamon va kechagi kun', kr: '과거 시제와 어제', pg: '34', go: 16 },
            { n: '08', uz: 'Xarid, narx va tanlov', kr: '쇼핑, 가격과 선택', pg: '38', go: 18 },
            { n: '09', uz: 'Rejalar va kelasi zamon', kr: '계획과 미래 시제', pg: '42', go: 20 },
            { n: '10', uz: 'Transport va yo‘l', kr: '교통과 길 찾기', pg: '46', go: 22 },
            { n: '11', uz: 'Sabab, iltimos va ruxsat', kr: '이유, 부탁과 허락', pg: '50', go: 24 },
            { n: '12', uz: 'Inson tavsifi, xarakter va takror', kr: '사람 묘사, 성격과 총정리', pg: '54', go: 26 }
          ].map(i => `
            <div class="toc-entry" onclick="jumpToSpread(${i.go})">
              <div class="toc-line">
                <span class="toc-code">${i.n}</span>
                <span>${i.uz} / ${i.kr}</span>
                <span class="toc-leader"></span>
                <span class="toc-page">${i.pg}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `,
      'Mundarija',
      '03'
    )
  ],
  [
    renderChapterOpenerPage('01과', '한글과 소리', 'Hangeul va tovushlar', 'Hangul alifbosi, unli va undoshlar, bo‘g‘in tuzilishi.', FILE_OPENER_1, '04'),
    wrapPage(
      '01과 · 한글과 소리',
      '1. 한글이란 무엇일까요?',
      `
        <div class="heading-block">
          <span class="kr">1. 한글이란 무엇일까요?</span>
          <span class="uz">Hangul nima? Sejong Buyuk</span>
        </div>
        <div class="sejong-photo"><img src="${FILE_SEJONG_1}" alt="Sejong Buyuk" /></div>
        <div class="bilingual-box">
          <div class="kr-text">1443년 세종대왕은 백성이 쉽게 배우고 쓸 수 있는 「훈민정음」을 만들었습니다.</div>
          <div class="uz-text">1443-yilda Qirol Sejong xalq oson o‘rganib yoza oladigan «Hunminjeongeum»ni yaratdi.</div>
        </div>
        ${qrBlock('Hangul tarixi video', '한글 창제 QR')}
      `,
      '01과 · 한글과 소리',
      '05'
    )
  ],
  [
    wrapPage(
      '01과 · 한글과 소리',
      '2–3. Yaratilishi va tarkibi',
      `
        <div class="heading-block">
          <span class="kr">2–3. 한글의 창제와 기본 구성</span>
          <span class="uz">14 ta undosh va 10 ta unli</span>
        </div>
        <div class="sejong-photo"><img src="${FILE_SEJONG_2}" alt="Sejong saroyda" /></div>
        <div class="grammar-box">
          <h4>자음 14개 &amp; 모음 10개</h4>
          <p>Undoshlar talaffuz a’zolari shakliga, unlilar esa osmon (ㆍ), yer (ㅡ), inson (ㅣ) ramzlariga asoslangan.</p>
        </div>
        ${qrBlock('Alifbo asoslari QR', '기본 구성 QR')}
        ${renderExerciseCard('c1_e1', '1. «Osmon» ramzi qaysi belgi bilan ifodalanadi?', ['ㆍ', 'ㅡ', 'ㅣ'], 0)}
      `,
      '01과 · 한글과 소리',
      '07'
    ),
    wrapPage(
      '01과 · 한글과 소리',
      '4–5. Xususiyatlari va bo‘g‘in',
      `
        <div class="heading-block">
          <span class="kr">4–5. 한글의 특징과 음절 구조</span>
          <span class="uz">Bo‘g‘inlab yozish qoidasi</span>
        </div>
        <div class="grammar-box">
          <h4>초성 + 중성 + (종성)</h4>
          <p>Tik unlilar (ㅏ, ㅓ, ㅣ) undoshning o‘ngida, yotiq unlilar (ㅗ, ㅜ, ㅡ) tagida yoziladi.</p>
        </div>
        ${qrBlock('Bo‘g‘in tuzilishi QR', '음절 구조 QR')}
        ${renderExerciseCard('c1_e2', '2. «ㅏ» qanday unli (qayerda yoziladi)?', ['O‘ngda', 'Tagida', 'Pastda'], 0)}
      `,
      '01과 · 한글과 소리',
      '09'
    )
  ],
  [
    renderVowelsPage10(),
    renderConsonantsPage11()
  ],
  [
    renderVowelPuzzlePage12(),
    renderMatrixPuzzlePage13()
  ],
  ...CHAPTER_SPECS.flatMap(buildChapterSpreads)
];

let bookOpened = false;
let spreadIdx = 0;
let leafTurning = false;

const coverBox = document.getElementById('coverBox');
const bookFrame = document.getElementById('bookFrame');
const spreadEl = document.getElementById('spread');
const flipLeaf = document.getElementById('flipLeaf');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const homeBtn = document.getElementById('homeBtn');

function syncNavState() {
  if (!bookOpened) {
    prevBtn.disabled = true;
    nextBtn.disabled = false;
    homeBtn.classList.remove('visible');
  } else {
    prevBtn.disabled = spreadIdx <= 0;
    nextBtn.disabled = spreadIdx >= SPREADS.length - 1;
    if (spreadIdx === SPREADS.length - 1) {
      homeBtn.classList.add('visible');
    } else {
      homeBtn.classList.remove('visible');
    }
  }
}

function drawSpread(index) {
  const pair = SPREADS[index] || SPREADS[0];
  spreadEl.innerHTML = pair[0] + pair[1];
  syncNavState();
}

function openBook() {
  if (bookOpened) return;
  bookOpened = true;
  spreadIdx = 0;
  coverBox.style.display = 'none';
  bookFrame.classList.add('visible');
  drawSpread(spreadIdx);
}

function goToStart() {
  if (leafTurning) return;
  bookOpened = false;
  spreadIdx = 0;
  bookFrame.classList.remove('visible');
  coverBox.style.display = 'block';
  syncNavState();
}

function flipTo(targetIndex, dir) {
  if (leafTurning) return;
  leafTurning = true;
  flipLeaf.className = 'flip-leaf';
  void flipLeaf.offsetWidth;
  flipLeaf.classList.add(dir === 'next' ? 'to-next' : 'to-prev');

  setTimeout(() => {
    spreadIdx = targetIndex;
    drawSpread(spreadIdx);
  }, 220);

  setTimeout(() => {
    flipLeaf.className = 'flip-leaf';
    leafTurning = false;
  }, 580);
}

function nextPage() {
  if (leafTurning) return;
  if (!bookOpened) {
    openBook();
    return;
  }
  if (spreadIdx < SPREADS.length - 1) {
    flipTo(spreadIdx + 1, 'next');
  }
}

function prevPage() {
  if (leafTurning || !bookOpened) return;
  if (spreadIdx > 0) {
    flipTo(spreadIdx - 1, 'prev');
  }
}

function jumpToSpread(targetIndex) {
  if (leafTurning) return;
  if (!bookOpened) openBook();
  const clamped = Math.max(0, Math.min(SPREADS.length - 1, targetIndex));
  if (clamped !== spreadIdx) {
    flipTo(clamped, clamped > spreadIdx ? 'next' : 'prev');
  }
}

const puzzleModal = document.getElementById('puzzleModal');
const choicesRow = document.getElementById('choicesRow');
const puzzleStatus = document.getElementById('puzzleStatus');
const slotA = document.getElementById('slotA');
const slotB = document.getElementById('slotB');
const slotOut = document.getElementById('slotOut');

let puzzleTask = null;
let pickedChars = [];

function openSyllablePuzzle(cons, vowel, mode, cellKey) {
  puzzleTask = { cons, vowel, mode, cellKey };
  pickedChars = [];
  puzzleStatus.textContent = '';
  puzzleStatus.className = 'puzzle-status';
  slotOut.className = 'piece-slot';

  const extraPool = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅎ', 'ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅡ', 'ㅣ']
    .filter(ch => ch !== cons && ch !== vowel);
  const decoy = extraPool[Math.floor(Math.random() * extraPool.length)];
  const options = [cons, vowel, decoy].sort(() => Math.random() - 0.5);

  choicesRow.innerHTML = options.map(ch => `
    <button type="button" class="choice-btn" data-ch="${ch}" onclick="pickChoice(this, '${ch}')">${ch}</button>
  `).join('');

  refreshPuzzleSlots();
  puzzleModal.classList.add('open');
}

function pickChoice(btn, ch) {
  const idx = pickedChars.indexOf(ch);
  if (idx >= 0) {
    pickedChars.splice(idx, 1);
    btn.classList.remove('picked');
  } else if (pickedChars.length < 2) {
    pickedChars.push(ch);
    btn.classList.add('picked');
  }
  puzzleStatus.textContent = '';
  puzzleStatus.className = 'puzzle-status';
  slotOut.className = 'piece-slot';
  refreshPuzzleSlots();
}

function refreshPuzzleSlots() {
  slotA.textContent = pickedChars[0] || '?';
  slotB.textContent = pickedChars[1] || '?';
  if (pickedChars.length === 2) {
    const c = CHO.includes(pickedChars[0]) ? pickedChars[0] : (CHO.includes(pickedChars[1]) ? pickedChars[1] : '');
    const v = JUNG.includes(pickedChars[0]) ? pickedChars[0] : (JUNG.includes(pickedChars[1]) ? pickedChars[1] : '');
    slotOut.textContent = (c && v) ? makeSyllable(c, v) : '?';
  } else {
    slotOut.textContent = '?';
  }
}

function clearPuzzle() {
  pickedChars = [];
  choicesRow.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('picked'));
  puzzleStatus.textContent = '';
  puzzleStatus.className = 'puzzle-status';
  slotOut.className = 'piece-slot';
  refreshPuzzleSlots();
}

function submitPuzzle() {
  if (!puzzleTask || pickedChars.length !== 2) return;
  const isRight = pickedChars.includes(puzzleTask.cons) && pickedChars.includes(puzzleTask.vowel);
  const assembled = makeSyllable(puzzleTask.cons, puzzleTask.vowel);

  if (isRight) {
    slotOut.textContent = assembled;
    slotOut.className = 'piece-slot result-ok';
    puzzleStatus.textContent = `To‘g‘ri! · 맞아요! (${assembled})`;
    puzzleStatus.className = 'puzzle-status ok';
    if (puzzleTask.mode === 'vowel') {
      solvedVowelCells[puzzleTask.cellKey] = true;
      delete errorVowelCells[puzzleTask.cellKey];
    } else {
      solvedMatrixCells[puzzleTask.cellKey] = true;
      delete errorMatrixCells[puzzleTask.cellKey];
    }
    drawSpread(spreadIdx);
    setTimeout(() => closePuzzle(), 650);
  } else {
    slotOut.textContent = '✕';
    slotOut.className = 'piece-slot result-bad';
    puzzleStatus.textContent = 'Qayta urinib ko‘ring · 다시 해 보세요';
    puzzleStatus.className = 'puzzle-status bad';
    if (puzzleTask.mode === 'vowel') {
      errorVowelCells[puzzleTask.cellKey] = true;
    } else {
      errorMatrixCells[puzzleTask.cellKey] = true;
    }
    drawSpread(spreadIdx);
  }
}

function closePuzzle() {
  puzzleModal.classList.remove('open');
  puzzleTask = null;
  pickedChars = [];
}

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') nextPage();
  if (e.key === 'ArrowLeft') prevPage();
  if (e.key === 'Escape') closePuzzle();
});

syncNavState();
