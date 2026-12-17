(() => {
  'use strict';

  // =========================================================================
  // 1. CẤU HÌNH KHO DỮ LIỆU & LOCAL STORAGE
  // =========================================================================
  const STORAGE_KEY = 'hanmaster_standalone_v1';

  const STAGES = [
    { id: 'hangul', type: 'hangul', data: window.DATA_HANGUL },
    {
      id: 'topik1',
      type: 'course',
      fileHint: 'data-topik1.js',
      data: window.DATA_TOPIK1 || { stageId: 'topik1', title: 'Chặng 1: TOPIK 1 (Sơ cấp 1)', subtitle: 'Sinh hoạt cơ bản, giới thiệu, mua sắm, thời gian', levelBadge: 'TOPIK I - Cấp 1', lessons: [] }
    },
    {
      id: 'topik2',
      type: 'course',
      fileHint: 'data-topik2.js',
      data: window.DATA_TOPIK2 || { stageId: 'topik2', title: 'Chặng 2: TOPIK 2 (Sơ cấp 2)', subtitle: 'Giao tiếp đời sống, du lịch, cảm xúc, sở thích', levelBadge: 'TOPIK I - Cấp 2', lessons: [] }
    },
    {
      id: 'topik34',
      type: 'course',
      fileHint: 'data-topik34.js',
      data: window.DATA_TOPIK34 || { stageId: 'topik34', title: 'Chặng 3: TOPIK 3-4 (Trung cấp)', subtitle: 'Công việc, xã hội, văn hóa, ngữ pháp trung cấp', levelBadge: 'TOPIK II - Cấp 3~4', lessons: [] }
    },
    {
      id: 'topik56',
      type: 'course',
      fileHint: 'data-topik56.js',
      data: window.DATA_TOPIK56 || { stageId: 'topik56', title: 'Chặng 4: TOPIK 5-6 (Cao cấp)', subtitle: 'Thành ngữ, tục ngữ, chuyên ngành, diễn đạt tự nhiên', levelBadge: 'TOPIK II - Cấp 5~6', lessons: [] }
    }
  ];

  const defaultStore = () => ({
    theme: 'light',
    speechRate: 0.95,
    completedItems: [], // ['hangul', 't1-l1', ...]
    favorites: {},      // { [vocabId]: { id, kr, romaja, vi, exampleKr, exampleVi } }
    flashcards: {},     // { [vocabId]: 'mastered' | 'review' }
    quizScores: {},     // { [lessonId]: { score, total, updatedAt } }
    streak: {
      count: 0,
      lastDate: null
    },
    lastView: {
      stageId: 'hangul',
      lessonId: null
    }
  });

  let store = loadStore();

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      const parsed = JSON.parse(raw);
      return {
        ...defaultStore(),
        ...parsed,
        streak: { ...defaultStore().streak, ...(parsed.streak || {}) },
        lastView: { ...defaultStore().lastView, ...(parsed.lastView || {}) }
      };
    } catch (e) {
      return defaultStore();
    }
  }

  function saveStore() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    updateHeaderStats();
    renderSidebar();
  }

  // =========================================================================
  // 2. QUẢN LÝ CHUỖI NGÀY HỌC (STREAK ENGINE)
  // =========================================================================
  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getYesterdayISO() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function validateStreakOnBoot() {
    const today = getTodayISO();
    const yesterday = getYesterdayISO();
    if (store.streak.lastDate && store.streak.lastDate !== today && store.streak.lastDate !== yesterday) {
      store.streak.count = 0;
      saveStore();
    }
  }

  function recordStudyActivity() {
    const today = getTodayISO();
    const yesterday = getYesterdayISO();
    if (store.streak.lastDate === today) return;

    if (store.streak.lastDate === yesterday) {
      store.streak.count += 1;
    } else {
      store.streak.count = 1;
    }
    store.streak.lastDate = today;
    saveStore();
    showToast(`🔥 Chuỗi ngày học: ${store.streak.count} ngày liên tiếp!`);
  }

  // =========================================================================
  // 3. WEB SPEECH API (PHÁT ÂM TIẾNG HÀN ko-KR)
  // =========================================================================
  let koVoice = null;
  let dialoguePlayTimer = null;
  let isPlayingDialogue = false;

  function loadKoreanVoice() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    koVoice =
      voices.find(v => v.lang === 'ko-KR' && v.name.includes('Google')) ||
      voices.find(v => v.lang === 'ko-KR') ||
      voices.find(v => v.lang && v.lang.toLowerCase().startsWith('ko')) ||
      null;
  }

  if ('speechSynthesis' in window) {
    loadKoreanVoice();
    window.speechSynthesis.onvoiceschanged = loadKoreanVoice;
  }

  function speakKorean(text, btnEl = null, onEndCallback = null) {
    if (!('speechSynthesis' in window)) {
      showToast('Trình duyệt của bạn không hỗ trợ Web Speech API.', 'error');
      if (onEndCallback) onEndCallback();
      return;
    }

    window.speechSynthesis.cancel();
    document.querySelectorAll('.is-speaking').forEach(el => el.classList.remove('is-speaking'));

    const cleanText = String(text || '').replace(/\[|\]|↗|↘/g, '').trim();
    if (!cleanText) return;

    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = 'ko-KR';
    if (koVoice) utter.voice = koVoice;
    utter.rate = store.speechRate || 0.95;

    if (btnEl) btnEl.classList.add('is-speaking');

    utter.onend = () => {
      if (btnEl) btnEl.classList.remove('is-speaking');
      if (onEndCallback) onEndCallback();
    };

    utter.onerror = () => {
      if (btnEl) btnEl.classList.remove('is-speaking');
      if (onEndCallback) onEndCallback();
    };

    window.speechSynthesis.speak(utter);
  }

  function stopAllAudio() {
    isPlayingDialogue = false;
    if (dialoguePlayTimer) clearTimeout(dialoguePlayTimer);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    document.querySelectorAll('.is-speaking').forEach(el => el.classList.remove('is-speaking'));
    document.querySelectorAll('.dialogue-line-active').forEach(el => el.classList.remove('dialogue-line-active'));
    const playAllBtn = document.getElementById('btn-play-all-dialogue');
    if (playAllBtn) {
      playAllBtn.innerHTML = '<span>▶️</span> Nghe cả đoạn';
    }
  }

  // =========================================================================
  // 4. TIỆN ÍCH CHUNG & STATE GIAO DIỆN
  // =========================================================================
  let uiState = {
    stageId: store.lastView.stageId || 'hangul',
    lessonId: store.lastView.lessonId || null,
    hangulTab: 'vowels', // 'vowels' | 'consonants' | 'syllables' | 'rules' | 'quiz'
    lessonTab: 'vocab',  // 'vocab' | 'grammar' | 'dialogue' | 'practice'
    practiceMode: 'flashcard', // 'flashcard' | 'mcq' | 'order' | 'dictation'
    showRomaja: true,
    showDialogueVi: true,
    vocabFilter: '',
    // Interactive Hangul Combiner state (Chặng 0)
    combiner: { cho: 0, jung: 0, jong: 0 },
    // Flashcard runtime state
    fcIndex: 0,
    fcFlipped: false,
    fcFilter: 'all', // 'all' | 'review'
    // Sentence order runtime state
    orderSelections: {} // { [qIndex]: [wordIndices] }
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    const colorClass =
      type === 'error'
        ? 'bg-rose-600 text-white'
        : type === 'success'
        ? 'bg-emerald-600 text-white'
        : 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900';

    el.className = `px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium animate-fade-in pointer-events-auto ${colorClass}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2800);
  }

  function applyTheme() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (store.theme === 'dark') {
      html.classList.add('dark');
      if (icon) icon.textContent = '☀️';
    } else {
      html.classList.remove('dark');
      if (icon) icon.textContent = '🌙';
    }
  }

  function updateHeaderStats() {
    const streakEl = document.getElementById('streak-count');
    const favEl = document.getElementById('fav-count');
    const rateEl = document.getElementById('speech-rate-label');

    if (streakEl) streakEl.textContent = store.streak.count;
    if (favEl) favEl.textContent = Object.keys(store.favorites).length;
    if (rateEl) rateEl.textContent = store.speechRate < 0.85 ? '0.7x 🐢' : '1.0x';

    // Overall progress across available lessons + Hangul
    let totalAvailable = 1; // Hangul counts as 1 milestone
    STAGES.forEach(s => {
      if (s.type === 'course' && s.data.lessons) {
        totalAvailable += s.data.lessons.length;
      }
    });
    const doneCount = store.completedItems.length;
    const pct = Math.min(100, Math.round((doneCount / Math.max(1, totalAvailable)) * 100));
    const bar = document.getElementById('overall-progress-bar');
    const txt = document.getElementById('overall-progress-text');
    if (bar) bar.style.width = `${pct}%`;
    if (txt) txt.textContent = `${pct}% (${doneCount}/${totalAvailable})`;
  }

  // =========================================================================
  // 5. RENDER SIDEBAR LỘ TRÌNH 5 CHẶNG
  // =========================================================================
  function renderSidebar() {
    const nav = document.getElementById('roadmap-nav');
    if (!nav) return;

    nav.innerHTML = STAGES.map((stage, idx) => {
      const isHangul = stage.type === 'hangul';
      const isStageActive = uiState.stageId === stage.id;
      const lessons = isHangul ? [] : (stage.data.lessons || []);
      const completedInStage = isHangul
        ? (store.completedItems.includes('hangul') ? 1 : 0)
        : lessons.filter(l => store.completedItems.includes(l.id)).length;
      const totalInStage = isHangul ? 1 : lessons.length;

      return `
        <div class="rounded-xl border ${isStageActive ? 'border-brand-500/60 bg-brand-50/40 dark:bg-brand-500/10' : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40'} overflow-hidden">
          <button
            data-nav-stage="${stage.id}"
            class="w-full text-left p-3 flex items-start justify-between gap-2 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition"
          >
            <div>
              <div class="flex items-center gap-1.5 mb-0.5">
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${isStageActive ? 'bg-brand-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">
                  Chặng ${idx}
                </span>
                <span class="text-[11px] text-slate-500 dark:text-slate-400">
                  ${totalInStage > 0 ? `${completedInStage}/${totalInStage}` : 'Sắp mở'}
                </span>
              </div>
              <div class="font-semibold text-sm leading-snug">
                ${escapeHtml(stage.data.title.replace(/^Chặng \d+:\s*/, ''))}
              </div>
            </div>
            ${isHangul && completedInStage === 1 ? '<span class="text-emerald-500 font-bold text-sm">✓</span>' : ''}
          </button>

          ${!isHangul && lessons.length > 0 ? `
            <div class="px-2 pb-2 space-y-1 border-t border-slate-200/70 dark:border-slate-800/70 pt-2">
              ${lessons.map(lesson => {
                const activeLesson = isStageActive && uiState.lessonId === lesson.id;
                const isDone = store.completedItems.includes(lesson.id);
                const scoreObj = store.quizScores[lesson.id];
                return `
                  <button
                    data-nav-lesson="${lesson.id}"
                    data-parent-stage="${stage.id}"
                    class="w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition ${
                      activeLesson
                        ? 'bg-brand-600 text-white font-semibold shadow-sm'
                        : 'hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }"
                  >
                    <span class="truncate">Bài ${lesson.number}: ${escapeHtml(lesson.title)}</span>
                    <span class="flex items-center gap-1 shrink-0">
                      ${scoreObj ? `<span class="text-[10px] px-1.5 py-0.2 rounded ${activeLesson ? 'bg-white/20' : 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300'}">${scoreObj.score}/${scoreObj.total}</span>` : ''}
                      ${isDone ? `<span class="${activeLesson ? 'text-white' : 'text-emerald-500'} font-bold">✓</span>` : ''}
                    </span>
                  </button>
                `;
              }).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // 6. RENDER CHẶNG 0: BẢNG CHỮ CÁI HANGUL & QUY TẮC PHÁT ÂM
  // =========================================================================
  // Unicode Hangul Syllable Combiner Arrays (Chuẩn thứ tự bảng mã Unicode 0xAC00)
  const CHOSEONG = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
  const JUNGSEONG = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
  const JONGSEONG = ['(Không)','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

  function getCombinedSyllable() {
    const { cho, jung, jong } = uiState.combiner;
    const code = 0xAC00 + (cho * 21 + jung) * 28 + jong;
    return String.fromCharCode(code);
  }

  function renderHangulStage() {
    const d = window.DATA_HANGUL;
    const isCompleted = store.completedItems.includes('hangul');

    const tabs = [
      { id: 'vowels', label: `Nguyên âm (${d.vowels.length})` },
      { id: 'consonants', label: `Phụ âm (${d.consonants.length})` },
      { id: 'syllables', label: 'Ghép chữ & Batchim' },
      { id: 'rules', label: 'Biến âm & Ngữ điệu' },
      { id: 'quiz', label: 'Kiểm tra Hangul' }
    ];

    let bodyHtml = '';

    if (uiState.hangulTab === 'vowels') {
      const basic = d.vowels.filter(v => v.group === 'basic');
      const compound = d.vowels.filter(v => v.group === 'compound');
      bodyHtml = `
        <div class="space-y-6 animate-fade-in">
          <div>
            <h3 class="font-bold text-base sm:text-lg mb-3 flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-brand-500"></span>
              10 Nguyên âm cơ bản (기본 모음)
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              ${basic.map(renderHangulCard).join('')}
            </div>
          </div>
          <div>
            <h3 class="font-bold text-base sm:text-lg mb-3 flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              11 Nguyên âm kép / mở rộng (복합 모음)
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              ${compound.map(renderHangulCard).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (uiState.hangulTab === 'consonants') {
      const basic = d.consonants.filter(c => c.group === 'basic');
      const tense = d.consonants.filter(c => c.group === 'tense');
      bodyHtml = `
        <div class="space-y-6 animate-fade-in">
          <div>
            <h3 class="font-bold text-base sm:text-lg mb-3 flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-brand-500"></span>
              14 Phụ âm cơ bản (기본 자음)
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              ${basic.map(renderHangulCard).join('')}
            </div>
          </div>
          <div>
            <h3 class="font-bold text-base sm:text-lg mb-3 flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              5 Phụ âm căng / kép (쌍자음)
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              ${tense.map(renderHangulCard).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (uiState.hangulTab === 'syllables') {
      const syllable = getCombinedSyllable();
      bodyHtml = `
        <div class="space-y-8 animate-fade-in">
          <!-- Xưởng ghép chữ tương tác -->
          <div class="p-5 rounded-2xl bg-gradient-to-br from-brand-50 to-rose-50 dark:from-slate-900 dark:to-slate-800/80 border border-brand-200/70 dark:border-slate-700">
            <div class="flex flex-col md:flex-row items-center gap-6">
              <div class="text-center shrink-0">
                <div class="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-2">Xưởng ghép chữ trực tiếp</div>
                <div class="w-32 h-32 rounded-2xl bg-white dark:bg-slate-950 border-2 border-brand-500 flex items-center justify-center font-kr text-6xl font-extrabold shadow-md mx-auto">
                  ${syllable}
                </div>
                <button data-speak="${syllable}" class="mt-3 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold inline-flex items-center gap-1.5 transition">
                  🔊 Nghe âm "${syllable}"
                </button>
              </div>
              <div class="flex-1 w-full space-y-3 text-xs">
                <div>
                  <div class="font-semibold mb-1 text-slate-600 dark:text-slate-300">1. Chọn Phụ âm đầu (초성):</div>
                  <div class="flex flex-wrap gap-1">
                    ${CHOSEONG.map((c, i) => `
                      <button data-comb-type="cho" data-comb-idx="${i}" class="w-8 h-8 rounded-lg font-kr font-bold border transition ${uiState.combiner.cho === i ? 'bg-brand-600 text-white border-brand-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-brand-400'}">${c}</button>
                    `).join('')}
                  </div>
                </div>
                <div>
                  <div class="font-semibold mb-1 text-slate-600 dark:text-slate-300">2. Chọn Nguyên âm (중성):</div>
                  <div class="flex flex-wrap gap-1">
                    ${JUNGSEONG.map((v, i) => `
                      <button data-comb-type="jung" data-comb-idx="${i}" class="w-8 h-8 rounded-lg font-kr font-bold border transition ${uiState.combiner.jung === i ? 'bg-rose-600 text-white border-rose-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-rose-400'}">${v}</button>
                    `).join('')}
                  </div>
                </div>
                <div>
                  <div class="font-semibold mb-1 text-slate-600 dark:text-slate-300">3. Chọn Phụ âm cuối / Batchim (종성):</div>
                  <div class="flex flex-wrap gap-1">
                    ${JONGSEONG.map((j, i) => `
                      <button data-comb-type="jong" data-comb-idx="${i}" class="px-2 h-8 rounded-lg font-kr font-bold border transition ${uiState.combiner.jong === i ? 'bg-amber-600 text-white border-amber-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-amber-400'}">${j}</button>
                    `).join('')}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 4 Mô hình ghép chữ -->
          <div class="space-y-4">
            <h3 class="font-bold text-lg">4 Mô hình cấu tạo âm tiết tiếng Hàn</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${d.syllableRules.map(rule => `
                <div class="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
                  <div>
                    <h4 class="font-bold text-brand-600 dark:text-brand-400 mb-1.5">${escapeHtml(rule.pattern)}</h4>
                    <p class="text-sm text-slate-600 dark:text-slate-300 mb-3">${escapeHtml(rule.explanation)}</p>
                  </div>
                  <div class="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                    ${rule.examples.map(ex => `
                      <div class="flex items-center justify-between text-sm">
                        <div>
                          <span class="font-kr font-bold text-base mr-1.5">${escapeHtml(ex.kr)}</span>
                          <span class="text-xs text-slate-500">(${escapeHtml(ex.breakdown)})</span>
                          <span class="text-xs text-slate-600 dark:text-slate-300">— ${escapeHtml(ex.vi)}</span>
                        </div>
                        <button data-speak="${escapeHtml(ex.kr)}" class="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-brand-100 text-xs">🔊</button>
                      </div>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- 7 Nhóm phát âm Batchim -->
          <div>
            <h3 class="font-bold text-lg mb-3">7 Nhóm thu gọn phát âm Phụ âm cuối (받침)</h3>
            <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table class="w-full text-sm text-left bg-white dark:bg-slate-900">
                <thead class="bg-slate-100 dark:bg-slate-800/80 text-xs uppercase">
                  <tr>
                    <th class="p-3">Âm đọc thực tế</th>
                    <th class="p-3">Chữ cái viết ở Batchim</th>
                    <th class="p-3">Ví dụ minh họa</th>
                    <th class="p-3 text-center">Nghe</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
                  ${d.batchimGroups.map(bg => `
                    <tr>
                      <td class="p-3 font-kr font-bold text-brand-600 dark:text-brand-400 whitespace-nowrap">${escapeHtml(bg.sound)}</td>
                      <td class="p-3 font-kr font-semibold">${escapeHtml(bg.letters)}</td>
                      <td class="p-3 font-kr text-slate-600 dark:text-slate-300">${escapeHtml(bg.examples)}</td>
                      <td class="p-3 text-center">
                        <button data-speak="${escapeHtml(bg.sampleSpeak)}" class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white transition text-xs">🔊</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    } else if (uiState.hangulTab === 'rules') {
      bodyHtml = `
        <div class="space-y-4 animate-fade-in">
          ${d.pronunciationRules.map(rule => `
            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 class="font-bold text-base sm:text-lg text-brand-600 dark:text-brand-400">${escapeHtml(rule.title)}</h3>
                <span class="text-xs font-mono px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60">
                  ${escapeHtml(rule.formula)}
                </span>
              </div>
              <p class="text-sm text-slate-600 dark:text-slate-300 mb-4">${escapeHtml(rule.description)}</p>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                ${rule.examples.map(ex => `
                  <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 flex items-center justify-between gap-2">
                    <div>
                      <div class="font-kr text-base font-bold">
                        ${escapeHtml(ex.written)}
                        <span class="text-rose-600 dark:text-rose-400 text-sm font-semibold">→ ${escapeHtml(ex.spoken)}</span>
                      </div>
                      <div class="text-xs text-slate-500">${escapeHtml(ex.romaja)} • ${escapeHtml(ex.vi)}</div>
                    </div>
                    <button data-speak="${escapeHtml(ex.written)}" class="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-brand-500 shrink-0" title="Nghe phát âm chuẩn">
                      🔊
                    </button>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (uiState.hangulTab === 'quiz') {
      bodyHtml = renderMCQBlock(d.quiz, 'hangul');
    }

    return `
      <div class="space-y-6">
        <!-- Stage Header -->
        <div class="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span class="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 mb-2">
              ${escapeHtml(d.levelBadge)}
            </span>
            <h2 class="text-xl sm:text-2xl font-extrabold">${escapeHtml(d.title)}</h2>
            <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">${escapeHtml(d.subtitle)}</p>
          </div>
          <button
            data-toggle-complete="hangul"
            class="px-4 py-2.5 rounded-xl font-semibold text-sm shrink-0 transition flex items-center justify-center gap-2 ${
              isCompleted
                ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                : 'bg-brand-600 hover:bg-brand-700 text-white'
            }"
          >
            ${isCompleted ? '✓ Đã hoàn thành Chặng 0' : 'Đánh dấu hoàn thành'}
          </button>
        </div>

        <!-- Sub-tabs -->
        <div class="flex overflow-x-auto gap-2 pb-1 custom-scrollbar">
          ${tabs.map(t => `
            <button
              data-hangul-tab="${t.id}"
              class="px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition ${
                uiState.hangulTab === t.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }"
            >
              ${escapeHtml(t.label)}
            </button>
          `).join('')}
        </div>

        ${bodyHtml}
      </div>
    `;
  }

  function renderHangulCard(item) {
    return `
      <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-400 dark:hover:border-brand-500 transition shadow-sm flex flex-col justify-between gap-3">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-14 h-14 rounded-xl bg-brand-50 dark:bg-slate-800 flex items-center justify-center font-kr text-3xl font-extrabold text-brand-600 dark:text-brand-400">
              ${escapeHtml(item.char)}
            </div>
            <div>
              <div class="font-bold text-base text-slate-800 dark:text-slate-100">[${escapeHtml(item.romaja)}]</div>
              ${item.name ? `<div class="text-xs font-kr text-slate-500">${escapeHtml(item.name)}</div>` : ''}
            </div>
          </div>
          <button
            data-speak="${escapeHtml(item.speakChar)}"
            class="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white transition text-sm"
            title="Nghe phát âm chữ cái"
          >
            🔊
          </button>
        </div>

        <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          💡 ${escapeHtml(item.vietTip)}
        </p>

        <div class="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
          <div>
            <span class="font-kr font-bold text-sm text-slate-800 dark:text-slate-100">${escapeHtml(item.sampleKr)}</span>
            <span class="text-slate-400">(${escapeHtml(item.sampleRomaja)})</span>:
            <span class="text-slate-600 dark:text-slate-300">${escapeHtml(item.sampleVi)}</span>
          </div>
          <button
            data-speak="${escapeHtml(item.sampleKr)}"
            class="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white transition"
            title="Nghe từ mẫu"
          >
            ▶️ Từ
          </button>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 7. RENDER BÀI HỌC CHẶNG 1 -> CHẶNG 4 (4 TABS ĐẦY ĐỦ)
  // =========================================================================
  function getCurrentStageAndLesson() {
    const stage = STAGES.find(s => s.id === uiState.stageId) || STAGES[0];
    if (stage.type === 'hangul') return { stage, lesson: null };
    const lessons = stage.data.lessons || [];
    const lesson = lessons.find(l => l.id === uiState.lessonId) || lessons[0] || null;
    if (lesson && uiState.lessonId !== lesson.id) {
      uiState.lessonId = lesson.id;
    }
    return { stage, lesson };
  }

  function renderCourseStage(stage, lesson) {
    // Nếu chặng chưa có bài học (ví dụ Chặng 2, 3, 4 đang chờ mở rộng)
    if (!lesson) {
      return `
        <div class="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4 animate-fade-in">
          <div class="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-slate-800 text-brand-600 dark:text-brand-400 flex items-center justify-center text-3xl mx-auto">
            📚
          </div>
          <span class="inline-block text-xs font-bold px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
            ${escapeHtml(stage.data.levelBadge)}
          </span>
          <h2 class="text-2xl font-extrabold">${escapeHtml(stage.data.title)}</h2>
          <p class="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            ${escapeHtml(stage.data.subtitle)}
          </p>
          <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-dashed border-slate-300 dark:border-slate-700 max-w-lg mx-auto text-left text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
            <div class="font-bold text-slate-800 dark:text-slate-100">🛠️ Sẵn sàng mở rộng dữ liệu độc lập:</div>
            <p>Khung giao diện cho chặng này đã hoạt động 100%. Bạn chỉ cần dán danh sách bài học mới vào mảng <code>lessons: [ ... ]</code> trong file <code>${escapeHtml(stage.fileHint)}</code> là các bài học sẽ tự động hiển thị đầy đủ 4 Tab Từ vựng, Ngữ pháp, Hội thoại và Luyện tập.</p>
          </div>
        </div>
      `;
    }

    const lessons = stage.data.lessons;
    const currentIdx = lessons.findIndex(l => l.id === lesson.id);
    const prevLesson = currentIdx > 0 ? lessons[currentIdx - 1] : null;
    const nextLesson = currentIdx < lessons.length - 1 ? lessons[currentIdx + 1] : null;
    const isCompleted = store.completedItems.includes(lesson.id);

    const tabs = [
      { id: 'vocab', icon: '📖', label: `Từ vựng (${lesson.vocabulary.length})` },
      { id: 'grammar', icon: '🧩', label: `Ngữ pháp (${lesson.grammar.length})` },
      { id: 'dialogue', icon: '💬', label: 'Hội thoại' },
      { id: 'practice', icon: '🎯', label: 'Luyện tập & Flashcard' }
    ];

    let tabContent = '';
    if (uiState.lessonTab === 'vocab') tabContent = renderVocabTab(lesson);
    else if (uiState.lessonTab === 'grammar') tabContent = renderGrammarTab(lesson);
    else if (uiState.lessonTab === 'dialogue') tabContent = renderDialogueTab(lesson);
    else if (uiState.lessonTab === 'practice') tabContent = renderPracticeTab(lesson);

    return `
      <div class="space-y-6">
        <!-- Lesson Header -->
        <div class="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-2">
                <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
                  ${escapeHtml(stage.data.levelBadge)}
                </span>
                <span class="text-xs font-kr text-slate-500 dark:text-slate-400">
                  Bài ${lesson.number} • ${escapeHtml(lesson.krTitle)}
                </span>
              </div>
              <h2 class="text-xl sm:text-2xl font-extrabold">${escapeHtml(lesson.title)}</h2>
              <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">${escapeHtml(lesson.description)}</p>
            </div>

            <button
              data-toggle-complete="${lesson.id}"
              class="px-4 py-2.5 rounded-xl font-semibold text-sm shrink-0 transition flex items-center justify-center gap-2 ${
                isCompleted
                  ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                  : 'bg-brand-600 hover:bg-brand-700 text-white'
              }"
            >
              ${isCompleted ? '✓ Đã học xong bài này' : 'Đánh dấu đã học'}
            </button>
          </div>
        </div>

        <!-- 4 Main Lesson Tabs -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          ${tabs.map(t => `
            <button
              data-lesson-tab="${t.id}"
              class="py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition ${
                uiState.lessonTab === t.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }"
            >
              <span>${t.icon}</span>
              <span>${escapeHtml(t.label)}</span>
            </button>
          `).join('')}
        </div>

        <!-- Active Tab Body -->
        <div>${tabContent}</div>

        <!-- Prev / Next Lesson Footer -->
        <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          ${prevLesson ? `
            <button data-nav-lesson="${prevLesson.id}" data-parent-stage="${stage.id}" class="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-400 text-xs sm:text-sm font-semibold">
              ← Bài ${prevLesson.number}: ${escapeHtml(prevLesson.title)}
            </button>
          ` : '<div></div>'}

          ${nextLesson ? `
            <button data-nav-lesson="${nextLesson.id}" data-parent-stage="${stage.id}" class="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold">
              Bài ${nextLesson.number}: ${escapeHtml(nextLesson.title)} →
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }

  // --- TAB 1: TỪ VỰNG ---
  function renderVocabTab(lesson) {
    const q = uiState.vocabFilter.trim().toLowerCase();
    const list = lesson.vocabulary.filter(v =>
      !q ||
      v.kr.toLowerCase().includes(q) ||
      v.romaja.toLowerCase().includes(q) ||
      v.vi.toLowerCase().includes(q)
    );

    return `
      <div class="space-y-4 animate-fade-in">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <input
            id="input-vocab-search"
            type="text"
            value="${escapeHtml(uiState.vocabFilter)}"
            placeholder="Tìm nhanh từ tiếng Hàn, Romaja hoặc nghĩa tiếng Việt..."
            class="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-brand-500"
          />
          <button
            id="btn-toggle-romaja"
            class="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
          >
            ${uiState.showRomaja ? '🙈 Ẩn phiên âm Romaja' : '👁️ Hiện phiên âm Romaja'}
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${list.map(v => {
            const isFav = Boolean(store.favorites[v.id]);
            return `
              <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-400 transition shadow-sm flex flex-col justify-between gap-3">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="font-kr text-xl font-extrabold text-brand-600 dark:text-brand-400">${escapeHtml(v.kr)}</span>
                      <button
                        data-speak="${escapeHtml(v.kr)}"
                        class="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white text-xs transition"
                        title="Nghe từ vựng"
                      >
                        🔊
                      </button>
                    </div>
                    ${uiState.showRomaja ? `<div class="text-xs text-slate-400 mt-0.5">[${escapeHtml(v.romaja)}]</div>` : ''}
                    <div class="font-semibold text-sm sm:text-base mt-1 text-slate-800 dark:text-slate-100">${escapeHtml(v.vi)}</div>
                  </div>

                  <button
                    data-fav-id="${v.id}"
                    class="p-2 rounded-xl border transition ${
                      isFav
                        ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-500'
                        : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-amber-500'
                    }"
                    title="Lưu vào sổ tay yêu thích"
                  >
                    ${isFav ? '⭐' : '☆'}
                  </button>
                </div>

                <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div class="font-kr font-medium text-slate-800 dark:text-slate-200">${escapeHtml(v.exampleKr)}</div>
                    <div class="text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(v.exampleVi)}</div>
                  </div>
                  <button
                    data-speak="${escapeHtml(v.exampleKr)}"
                    class="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-brand-600 hover:text-white shrink-0 transition"
                    title="Nghe câu ví dụ"
                  >
                    ▶️
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // --- TAB 2: NGỮ PHÁP ---
  function renderGrammarTab(lesson) {
    return `
      <div class="space-y-5 animate-fade-in">
        ${lesson.grammar.map((g, idx) => `
          <div class="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <span class="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">Ngữ pháp ${idx + 1}</span>
                <h3 class="font-kr text-xl font-extrabold mt-0.5">${escapeHtml(g.structure)}</h3>
              </div>
              <span class="px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-xs sm:text-sm font-semibold">
                Nghĩa: ${escapeHtml(g.meaning)}
              </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                <div class="font-bold text-xs uppercase text-slate-500 dark:text-slate-400 mb-1">📐 Quy tắc chia & Kết hợp</div>
                <div class="whitespace-pre-line text-slate-700 dark:text-slate-200 leading-relaxed">${escapeHtml(g.conjugation)}</div>
              </div>
              <div class="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/50">
                <div class="font-bold text-xs uppercase text-amber-700 dark:text-amber-400 mb-1">💡 Lưu ý sử dụng</div>
                <div class="whitespace-pre-line text-slate-700 dark:text-slate-200 leading-relaxed">${escapeHtml(g.note)}</div>
              </div>
            </div>

            <div>
              <div class="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">🔊 3 Câu ví dụ thực tế</div>
              <div class="space-y-2">
                ${g.examples.map(ex => `
                  <div class="p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                    <div>
                      <div class="font-kr font-bold text-base text-slate-800 dark:text-slate-100">${escapeHtml(ex.kr)}</div>
                      ${uiState.showRomaja && ex.romaja ? `<div class="text-xs text-slate-400">${escapeHtml(ex.romaja)}</div>` : ''}
                      <div class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">${escapeHtml(ex.vi)}</div>
                    </div>
                    <button
                      data-speak="${escapeHtml(ex.kr)}"
                      class="p-2.5 rounded-xl bg-brand-50 dark:bg-slate-800 text-brand-600 dark:text-brand-400 hover:bg-brand-600 hover:text-white shrink-0 transition"
                      title="Nghe câu ví dụ"
                    >
                      🔊
                    </button>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // --- TAB 3: HỘI THOẠI ---
  function renderDialogueTab(lesson) {
    const dlg = lesson.dialogue;
    return `
      <div class="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 animate-fade-in">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h3 class="font-bold text-lg">${escapeHtml(dlg.title)}</h3>
            <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">${escapeHtml(dlg.context)}</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button
              id="btn-play-all-dialogue"
              class="px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition"
            >
              <span>▶️</span> Nghe cả đoạn
            </button>
            <button
              id="btn-toggle-dialogue-vi"
              class="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold transition"
            >
              ${uiState.showDialogueVi ? '🙈 Ẩn dịch tiếng Việt' : '👁️ Hiện dịch tiếng Việt'}
            </button>
          </div>
        </div>

        <div class="space-y-3.5">
          ${dlg.lines.map((line, idx) => {
            const isRight = line.side === 'right';
            return `
              <div
                id="dialogue-line-${idx}"
                class="p-4 rounded-2xl border transition flex items-start justify-between gap-3 ${
                  isRight
                    ? 'bg-brand-50/60 dark:bg-brand-950/30 border-brand-200/70 dark:border-brand-900/50 sm:ml-10'
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/70 sm:mr-10'
                }"
              >
                <div class="flex items-start gap-3">
                  <div class="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center font-kr font-bold text-xs ${
                    isRight ? 'bg-brand-600 text-white' : 'bg-slate-700 text-white'
                  }">
                    ${escapeHtml(line.speaker)}
                  </div>
                  <div>
                    <div class="font-kr font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100">${escapeHtml(line.kr)}</div>
                    ${uiState.showRomaja && line.romaja ? `<div class="text-xs text-slate-400 mt-0.5">${escapeHtml(line.romaja)}</div>` : ''}
                    ${uiState.showDialogueVi ? `<div class="text-sm text-slate-600 dark:text-slate-300 mt-1">${escapeHtml(line.vi)}</div>` : ''}
                  </div>
                </div>
                <button
                  data-speak="${escapeHtml(line.kr)}"
                  class="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-brand-600 hover:text-white shrink-0 transition"
                  title="Nghe câu thoại này"
                >
                  🔊
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function playAllDialogue(lesson) {
    if (isPlayingDialogue) {
      stopAllAudio();
      return;
    }
    const lines = lesson.dialogue.lines;
    if (!lines || !lines.length) return;

    isPlayingDialogue = true;
    const playBtn = document.getElementById('btn-play-all-dialogue');
    if (playBtn) playBtn.innerHTML = '<span>⏹️</span> Dừng nghe';

    let index = 0;
    const next = () => {
      if (!isPlayingDialogue || index >= lines.length) {
        stopAllAudio();
        return;
      }
      document.querySelectorAll('.dialogue-line-active').forEach(el => el.classList.remove('dialogue-line-active'));
      const row = document.getElementById(`dialogue-line-${index}`);
      if (row) {
        row.classList.add('dialogue-line-active');
        row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      const text = lines[index].kr;
      index += 1;
      speakKorean(text, null, () => {
        if (!isPlayingDialogue) return;
        dialoguePlayTimer = setTimeout(next, 450);
      });
    };
    next();
  }

  // --- TAB 4: LUYỆN TẬP & FLASHCARD ---
  function renderPracticeTab(lesson) {
    const modes = [
      { id: 'flashcard', label: '🗂️ Flashcard thông minh' },
      { id: 'mcq', label: '✅ Trắc nghiệm' },
      { id: 'order', label: '🧩 Ghép câu' },
      { id: 'dictation', label: '✍️ Nghe chép chính tả' }
    ];

    let inner = '';
    if (uiState.practiceMode === 'flashcard') inner = renderFlashcardSection(lesson);
    else if (uiState.practiceMode === 'mcq') inner = renderMCQBlock(lesson.exercises.mcq, lesson.id);
    else if (uiState.practiceMode === 'order') inner = renderOrderSection(lesson);
    else if (uiState.practiceMode === 'dictation') inner = renderDictationSection(lesson);

    return `
      <div class="space-y-5 animate-fade-in">
        <div class="flex flex-wrap gap-2">
          ${modes.map(m => `
            <button
              data-practice-mode="${m.id}"
              class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                uiState.practiceMode === m.id
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }"
            >
              ${escapeHtml(m.label)}
            </button>
          `).join('')}
        </div>

        ${inner}
      </div>
    `;
  }

  // 4A. Flashcard thông minh
  function renderFlashcardSection(lesson) {
    const allCards = lesson.vocabulary;
    const filtered =
      uiState.fcFilter === 'review'
        ? allCards.filter(v => store.flashcards[v.id] !== 'mastered')
        : allCards;

    const masteredCount = allCards.filter(v => store.flashcards[v.id] === 'mastered').length;

    if (filtered.length === 0) {
      return `
        <div class="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4">
          <div class="text-4xl">🎉</div>
          <h4 class="font-bold text-lg">Tuyệt vời! Bạn đã thuộc toàn bộ ${allCards.length} từ vựng của bài này!</h4>
          <button data-fc-filter="all" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-sm font-semibold">
            Xem lại toàn bộ thẻ
          </button>
        </div>
      `;
    }

    if (uiState.fcIndex >= filtered.length) uiState.fcIndex = 0;
    const card = filtered[uiState.fcIndex];
    const status = store.flashcards[card.id]; // 'mastered' | 'review' | undefined

    return `
      <div class="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <div class="font-semibold text-slate-600 dark:text-slate-300">
            Đã thuộc: <span class="text-emerald-600 dark:text-emerald-400 font-bold">${masteredCount}/${allCards.length}</span> thẻ
          </div>
          <div class="flex items-center gap-1.5">
            <button data-fc-filter="all" class="px-3 py-1 rounded-lg border text-xs font-semibold ${uiState.fcFilter === 'all' ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 dark:border-slate-700'}">
              Tất cả (${allCards.length})
            </button>
            <button data-fc-filter="review" class="px-3 py-1 rounded-lg border text-xs font-semibold ${uiState.fcFilter === 'review' ? 'bg-amber-600 text-white border-amber-600' : 'border-slate-200 dark:border-slate-700'}">
              Cần ôn (${allCards.length - masteredCount})
            </button>
          </div>
        </div>

        <!-- 3D Flip Card -->
        <div id="flashcard-box" class="flashcard-perspective w-full max-w-md mx-auto h-64 cursor-pointer select-none">
          <div class="flashcard-inner ${uiState.fcFlipped ? 'is-flipped' : ''}">
            <!-- Front -->
            <div class="flashcard-face rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-700 text-white p-6 flex flex-col items-center justify-center shadow-lg">
              <span class="text-xs uppercase tracking-wider opacity-75 mb-2">Thẻ ${uiState.fcIndex + 1} / ${filtered.length} • Chạm để lật</span>
              <div class="font-kr text-4xl sm:text-5xl font-extrabold text-center">${escapeHtml(card.kr)}</div>
              ${uiState.showRomaja ? `<div class="text-sm opacity-85 mt-2">[${escapeHtml(card.romaja)}]</div>` : ''}
              <button data-speak="${escapeHtml(card.kr)}" class="mt-4 px-3.5 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-xs font-semibold">
                🔊 Nghe phát âm
              </button>
            </div>

            <!-- Back -->
            <div class="flashcard-face flashcard-back rounded-2xl bg-slate-900 dark:bg-slate-800 text-white p-6 flex flex-col items-center justify-center text-center shadow-lg border border-slate-700">
              <div class="text-2xl font-extrabold text-amber-400 mb-2">${escapeHtml(card.vi)}</div>
              <div class="font-kr text-base font-medium text-slate-100">${escapeHtml(card.exampleKr)}</div>
              <div class="text-xs text-slate-400 mt-1">${escapeHtml(card.exampleVi)}</div>
              <button data-speak="${escapeHtml(card.exampleKr)}" class="mt-4 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-semibold">
                🔊 Nghe câu ví dụ
              </button>
            </div>
          </div>
        </div>

        <!-- Controls -->
        <div class="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <button id="btn-fc-prev" class="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold">
            ← Trước
          </button>
          <button
            data-fc-mark="review"
            data-fc-id="${card.id}"
            class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition ${
              status === 'review'
                ? 'bg-amber-500 text-white border-amber-500'
                : 'border-amber-300 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40'
            }"
          >
            🔄 Cần ôn lại
          </button>
          <button
            data-fc-mark="mastered"
            data-fc-id="${card.id}"
            class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition ${
              status === 'mastered'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'border-emerald-300 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
            }"
          >
            ✓ Đã thuộc
          </button>
          <button id="btn-fc-next" class="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold">
            Tiếp →
          </button>
        </div>
      </div>
    `;
  }

  // 4B. Trắc nghiệm (Dùng chung cho cả Chặng 0 Hangul & Bài học)
  function renderMCQBlock(questions, quizKey) {
    const saved = store.quizScores[quizKey];
    return `
      <form id="form-mcq" data-quiz-key="${quizKey}" class="space-y-4 animate-fade-in">
        ${saved ? `
          <div class="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 font-medium">
            🏆 Kết quả gần nhất đã lưu: <strong>${saved.score}/${saved.total} câu đúng</strong>
          </div>
        ` : ''}

        ${questions.map((q, qIdx) => `
          <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3" id="mcq-card-${qIdx}">
            <div class="font-bold text-sm sm:text-base">
              Câu ${qIdx + 1}: ${escapeHtml(q.question)}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${q.options.map((opt, oIdx) => `
                <label class="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-brand-400 cursor-pointer text-sm transition">
                  <input type="radio" name="mcq-${qIdx}" value="${oIdx}" class="accent-indigo-600 w-4 h-4" />
                  <span class="font-kr">${escapeHtml(opt)}</span>
                </label>
              `).join('')}
            </div>
            <div id="mcq-feedback-${qIdx}" class="hidden text-xs sm:text-sm p-3 rounded-xl"></div>
          </div>
        `).join('')}

        <button type="submit" class="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-sm transition">
          Chấm điểm & Lưu kết quả
        </button>
      </form>
    `;
  }

  // 4C. Ghép câu (Sentence Builder)
  function renderOrderSection(lesson) {
    const items = lesson.exercises.order || [];
    return `
      <div class="space-y-4">
        ${items.map((item, qIdx) => {
          const selectedIndices = uiState.orderSelections[qIdx] || [];
          const builtSentence = selectedIndices.map(i => item.words[i]).join(' ');

          return `
            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div class="text-xs font-bold uppercase text-brand-600 dark:text-brand-400">Câu ghép ${qIdx + 1}</div>
              <div class="font-semibold text-sm sm:text-base">Dịch sang tiếng Hàn: "${escapeHtml(item.promptVi)}"</div>

              <!-- Khu vực câu đã ghép -->
              <div class="min-h-[48px] p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-dashed border-slate-300 dark:border-slate-700 flex flex-wrap items-center gap-2">
                ${selectedIndices.length === 0
                  ? '<span class="text-xs text-slate-400">Bấm vào các thẻ từ bên dưới theo đúng thứ tự câu...</span>'
                  : selectedIndices.map((wIdx, pos) => `
                      <button
                        data-order-remove="${qIdx}"
                        data-order-pos="${pos}"
                        class="px-3 py-1.5 rounded-lg bg-brand-600 text-white font-kr text-sm font-semibold shadow-sm hover:bg-rose-600 transition"
                        title="Bấm để bỏ từ này"
                      >
                        ${escapeHtml(item.words[wIdx])} ✕
                      </button>
                    `).join('')
                }
              </div>

              <!-- Ngân hàng từ bị xáo trộn ổn định -->
              <div class="flex flex-wrap gap-2 pt-1">
                ${item.words
                  .map((word, wIdx) => ({ word, wIdx }))
                  .sort((a, b) => a.word.localeCompare(b.word, 'ko'))
                  .map(({ word, wIdx }) => {
                    const used = selectedIndices.includes(wIdx);
                    return `
                      <button
                        data-order-pick="${qIdx}"
                        data-word-idx="${wIdx}"
                        ${used ? 'disabled' : ''}
                        class="px-3 py-1.5 rounded-lg font-kr text-sm font-semibold border transition ${
                          used
                            ? 'opacity-35 cursor-not-allowed border-slate-200 dark:border-slate-800'
                            : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-brand-500'
                        }"
                      >
                        ${escapeHtml(word)}
                      </button>
                    `;
                  }).join('')}
              </div>

              <div class="flex items-center gap-2 pt-1">
                <button
                  data-check-order="${qIdx}"
                  data-built="${escapeHtml(builtSentence)}"
                  data-expected="${escapeHtml(item.answer)}"
                  class="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold"
                >
                  Kiểm tra câu
                </button>
                <button
                  data-reset-order="${qIdx}"
                  class="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                >
                  Làm lại
                </button>
                <button
                  data-speak="${escapeHtml(item.answer)}"
                  class="px-3 py-2 rounded-xl bg-brand-50 dark:bg-slate-800 text-brand-600 dark:text-brand-400 text-xs font-semibold"
                >
                  🔊 Nghe mẫu
                </button>
              </div>
              <div id="order-feedback-${qIdx}" class="hidden text-xs sm:text-sm p-3 rounded-xl"></div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // 4D. Nghe chép chính tả (Dictation)
  function renderDictationSection(lesson) {
    const items = lesson.exercises.dictation || [];
    return `
      <div class="space-y-4">
        <div class="p-3.5 rounded-xl bg-brand-50 dark:bg-slate-900 border border-brand-200/70 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
          💡 Bấm nút <strong>Nghe câu tiếng Hàn</strong>, gõ lại bằng bàn phím Hangul (không bắt buộc gõ dấu chấm/chấm hỏi cuối câu) rồi bấm Kiểm tra.
        </div>

        ${items.map((item, idx) => `
          <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span class="text-xs font-bold uppercase text-brand-600 dark:text-brand-400">Chính tả ${idx + 1}</span>
                <div class="text-xs text-slate-500 mt-0.5">Gợi ý nghĩa: "${escapeHtml(item.hintVi)}"</div>
              </div>
              <button
                data-speak="${escapeHtml(item.audioText)}"
                class="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold flex items-center gap-1.5"
              >
                🔊 Nghe câu tiếng Hàn
              </button>
            </div>

            <div class="flex flex-col sm:flex-row gap-2">
              <input
                id="dictation-input-${idx}"
                type="text"
                placeholder="Nhập câu tiếng Hàn bạn nghe được..."
                class="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-kr text-base focus:outline-none focus:border-brand-500"
              />
              <button
                data-check-dictation="${idx}"
                data-expected="${escapeHtml(item.answer)}"
                class="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-bold shrink-0"
              >
                Kiểm tra
              </button>
            </div>
            <div id="dictation-feedback-${idx}" class="hidden text-xs sm:text-sm p-3 rounded-xl"></div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // =========================================================================
  // 8. SỔ TAY TỪ VỰNG YÊU THÍCH & SAO LƯU JSON
  // =========================================================================
  function renderFavoritesModal() {
    const container = document.getElementById('favorites-list');
    if (!container) return;
    const favs = Object.values(store.favorites);

    if (favs.length === 0) {
      container.innerHTML = `
        <div class="text-center py-10 text-slate-500 dark:text-slate-400 text-sm">
          Chưa có từ vựng nào được lưu. Hãy bấm biểu tượng ☆ ở Tab Từ vựng để thêm vào sổ tay!
        </div>
      `;
      return;
    }

    container.innerHTML = favs.map(v => `
      <div class="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
        <div>
          <div class="flex items-center gap-2">
            <span class="font-kr font-extrabold text-lg text-brand-600 dark:text-brand-400">${escapeHtml(v.kr)}</span>
            <span class="text-xs text-slate-400">[${escapeHtml(v.romaja)}]</span>
          </div>
          <div class="font-semibold text-sm">${escapeHtml(v.vi)}</div>
          <div class="text-xs font-kr text-slate-500 mt-0.5">${escapeHtml(v.exampleKr)}</div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button data-speak="${escapeHtml(v.kr)}" class="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white text-xs">🔊</button>
          <button data-remove-fav="${v.id}" class="p-2 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs" title="Bỏ lưu">🗑️</button>
        </div>
      </div>
    `).join('');
  }

  function exportBackupJSON() {
    const payload = {
      app: 'HanMaster',
      exportedAt: new Date().toISOString(),
      data: store
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hanmaster-backup-${getTodayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã tải xuống file sao lưu JSON thành công!', 'success');
  }

  function importBackupJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const parsed = JSON.parse(e.target.result);
        const incoming = parsed.data && parsed.app === 'HanMaster' ? parsed.data : parsed;
        if (typeof incoming !== 'object' || !Array.isArray(incoming.completedItems)) {
          throw new Error('Cấu trúc file không hợp lệ');
        }
        store = {
          ...defaultStore(),
          ...incoming
        };
        applyTheme();
        saveStore();
        renderMain();
        closeModal('modal-backup');
        showToast('Khôi phục tiến độ học tập thành công!', 'success');
      } catch (err) {
        showToast('File JSON không hợp lệ hoặc bị hỏng!', 'error');
      }
    };
    reader.readAsText(file);
  }

  // =========================================================================
  // 9. ĐIỀU PHỐI RENDER CHÍNH & SỰ KIỆN ỦY QUYỀN (EVENT DELEGATION)
  // =========================================================================
  function renderMain() {
    stopAllAudio();
    const container = document.getElementById('app-content');
    if (!container) return;

    const { stage, lesson } = getCurrentStageAndLesson();
    store.lastView = { stageId: stage.id, lessonId: lesson ? lesson.id : null };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));

    if (stage.type === 'hangul') {
      container.innerHTML = renderHangulStage();
    } else {
      container.innerHTML = renderCourseStage(stage, lesson);
    }

    renderSidebar();
    updateHeaderStats();
  }

  function openModal(id) {
    const m = document.getElementById(id);
    if (m) {
      m.classList.remove('hidden');
      m.classList.add('flex');
    }
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (m) {
      m.classList.add('hidden');
      m.classList.remove('flex');
    }
  }

  function toggleMobileSidebar(forceOpen) {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('sidebar-backdrop');
    if (!sb || !bd) return;
    const isHidden = sb.classList.contains('-translate-x-full');
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : isHidden;

    if (shouldOpen) {
      sb.classList.remove('-translate-x-full');
      bd.classList.remove('hidden');
    } else {
      sb.classList.add('-translate-x-full');
      bd.classList.add('hidden');
    }
  }

  function normalizeKoreanAnswer(str) {
    return String(str || '')
      .replace(/[.?!,~，。？！]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function bindEvents() {
    // Global Delegated Click Listener
    document.addEventListener('click', e => {
      const target = e.target;

      // 1. Phát âm TTS
      const speakBtn = target.closest('[data-speak]');
      if (speakBtn) {
        e.stopPropagation();
        speakKorean(speakBtn.dataset.speak, speakBtn);
        return;
      }

      // 2. Chuyển Chặng trên Sidebar
      const stageBtn = target.closest('[data-nav-stage]');
      if (stageBtn) {
        const nextStage = stageBtn.dataset.navStage;
        uiState.stageId = nextStage;
        const stObj = STAGES.find(s => s.id === nextStage);
        uiState.lessonId = stObj && stObj.data.lessons && stObj.data.lessons[0] ? stObj.data.lessons[0].id : null;
        uiState.lessonTab = 'vocab';
        uiState.orderSelections = {};
        toggleMobileSidebar(false);
        renderMain();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // 3. Chọn Bài học cụ thể
      const lessonBtn = target.closest('[data-nav-lesson]');
      if (lessonBtn) {
        uiState.stageId = lessonBtn.dataset.parentStage;
        uiState.lessonId = lessonBtn.dataset.navLesson;
        uiState.lessonTab = 'vocab';
        uiState.fcIndex = 0;
        uiState.fcFlipped = false;
        uiState.orderSelections = {};
        toggleMobileSidebar(false);
        renderMain();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // 4. Đánh dấu hoàn thành bài học / Chặng 0
      const completeBtn = target.closest('[data-toggle-complete]');
      if (completeBtn) {
        const itemId = completeBtn.dataset.toggleComplete;
        const idx = store.completedItems.indexOf(itemId);
        if (idx >= 0) {
          store.completedItems.splice(idx, 1);
          showToast('Đã bỏ đánh dấu hoàn thành.');
        } else {
          store.completedItems.push(itemId);
          recordStudyActivity();
          showToast('🎉 Đã lưu hoàn thành bài học!', 'success');
        }
        saveStore();
        renderMain();
        return;
      }

      // 5. Chuyển sub-tab trong Chặng 0 (Hangul)
      const hangulTabBtn = target.closest('[data-hangul-tab]');
      if (hangulTabBtn) {
        uiState.hangulTab = hangulTabBtn.dataset.hangulTab;
        renderMain();
        return;
      }

      // 6. Xưởng ghép chữ tương tác Hangul
      const combBtn = target.closest('[data-comb-type]');
      if (combBtn) {
        const type = combBtn.dataset.combType;
        const idx = Number(combBtn.dataset.combIdx);
        uiState.combiner[type] = idx;
        renderMain();
        speakKorean(getCombinedSyllable());
        return;
      }

      // 7. Chuyển 4 Tab chính trong Bài học
      const lessonTabBtn = target.closest('[data-lesson-tab]');
      if (lessonTabBtn) {
        uiState.lessonTab = lessonTabBtn.dataset.lessonTab;
        renderMain();
        return;
      }

      // 8. Ẩn/hiện Romaja
      if (target.closest('#btn-toggle-romaja')) {
        uiState.showRomaja = !uiState.showRomaja;
        renderMain();
        return;
      }

      // 9. Yêu thích từ vựng
      const favBtn = target.closest('[data-fav-id]');
      if (favBtn) {
        const vId = favBtn.dataset.favId;
        const { lesson } = getCurrentStageAndLesson();
        if (!lesson) return;
        const vocab = lesson.vocabulary.find(v => v.id === vId);
        if (!vocab) return;

        if (store.favorites[vId]) {
          delete store.favorites[vId];
          showToast('Đã xóa khỏi sổ tay từ vựng.');
        } else {
          store.favorites[vId] = vocab;
          showToast('⭐ Đã lưu vào sổ tay từ vựng!', 'success');
        }
        saveStore();
        renderMain();
        return;
      }

      // Xóa từ yêu thích trong Modal
      const rmFavBtn = target.closest('[data-remove-fav]');
      if (rmFavBtn) {
        delete store.favorites[rmFavBtn.dataset.removeFav];
        saveStore();
        renderFavoritesModal();
        renderMain();
        return;
      }

      // 10. Hội thoại: Nghe cả đoạn & Ẩn/hiện dịch Việt
      if (target.closest('#btn-play-all-dialogue')) {
        const { lesson } = getCurrentStageAndLesson();
        if (lesson) playAllDialogue(lesson);
        return;
      }
      if (target.closest('#btn-toggle-dialogue-vi')) {
        uiState.showDialogueVi = !uiState.showDialogueVi;
        renderMain();
        return;
      }

      // 11. Chuyển chế độ trong Tab Luyện tập
      const practiceBtn = target.closest('[data-practice-mode]');
      if (practiceBtn) {
        uiState.practiceMode = practiceBtn.dataset.practiceMode;
        renderMain();
        return;
      }

      // 12. Flashcard: Lật thẻ, Lọc thẻ, Đánh dấu Đã thuộc/Cần ôn, Trước/Tiếp
      if (target.closest('#flashcard-box')) {
        uiState.fcFlipped = !uiState.fcFlipped;
        const inner = document.querySelector('#flashcard-box .flashcard-inner');
        if (inner) inner.classList.toggle('is-flipped', uiState.fcFlipped);
        return;
      }
      const fcFilterBtn = target.closest('[data-fc-filter]');
      if (fcFilterBtn) {
        uiState.fcFilter = fcFilterBtn.dataset.fcFilter;
        uiState.fcIndex = 0;
        uiState.fcFlipped = false;
        renderMain();
        return;
      }
      if (target.closest('#btn-fc-prev')) {
        uiState.fcIndex = Math.max(0, uiState.fcIndex - 1);
        uiState.fcFlipped = false;
        renderMain();
        return;
      }
      if (target.closest('#btn-fc-next')) {
        uiState.fcIndex += 1;
        uiState.fcFlipped = false;
        renderMain();
        return;
      }
      const fcMarkBtn = target.closest('[data-fc-mark]');
      if (fcMarkBtn) {
        const vId = fcMarkBtn.dataset.fcId;
        const status = fcMarkBtn.dataset.fcMark;
        store.flashcards[vId] = status;
        recordStudyActivity();
        saveStore();
        uiState.fcIndex += 1;
        uiState.fcFlipped = false;
        renderMain();
        return;
      }

      // 13. Bài tập Ghép câu (Order)
      const pickBtn = target.closest('[data-order-pick]');
      if (pickBtn) {
        const qIdx = Number(pickBtn.dataset.orderPick);
        const wIdx = Number(pickBtn.dataset.wordIdx);
        const arr = uiState.orderSelections[qIdx] || [];
        uiState.orderSelections[qIdx] = [...arr, wIdx];
        renderMain();
        return;
      }
      const removeOrderBtn = target.closest('[data-order-remove]');
      if (removeOrderBtn) {
        const qIdx = Number(removeOrderBtn.dataset.orderRemove);
        const pos = Number(removeOrderBtn.dataset.orderPos);
        const arr = [...(uiState.orderSelections[qIdx] || [])];
        arr.splice(pos, 1);
        uiState.orderSelections[qIdx] = arr;
        renderMain();
        return;
      }
      const resetOrderBtn = target.closest('[data-reset-order]');
      if (resetOrderBtn) {
        const qIdx = Number(resetOrderBtn.dataset.resetOrder);
        uiState.orderSelections[qIdx] = [];
        renderMain();
        return;
      }
      const checkOrderBtn = target.closest('[data-check-order]');
      if (checkOrderBtn) {
        const qIdx = checkOrderBtn.dataset.checkOrder;
        const built = normalizeKoreanAnswer(checkOrderBtn.dataset.built);
        const expected = normalizeKoreanAnswer(checkOrderBtn.dataset.expected);
        const fb = document.getElementById(`order-feedback-${qIdx}`);
        if (!fb) return;

        fb.classList.remove('hidden');
        if (built === expected) {
          fb.className = 'text-xs sm:text-sm p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-semibold';
          fb.textContent = `✓ Chính xác! (${checkOrderBtn.dataset.expected})`;
          speakKorean(checkOrderBtn.dataset.expected);
          recordStudyActivity();
        } else {
          fb.className = 'text-xs sm:text-sm p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-semibold';
          fb.textContent = `✕ Chưa khớp. Đáp án đúng là: ${checkOrderBtn.dataset.expected}`;
        }
        return;
      }

      // 14. Bài tập Nghe chép chính tả (Dictation)
      const checkDictBtn = target.closest('[data-check-dictation]');
      if (checkDictBtn) {
        const idx = checkDictBtn.dataset.checkDictation;
        const input = document.getElementById(`dictation-input-${idx}`);
        const fb = document.getElementById(`dictation-feedback-${idx}`);
        if (!input || !fb) return;

        const userVal = normalizeKoreanAnswer(input.value);
        const expectedVal = normalizeKoreanAnswer(checkDictBtn.dataset.expected);

        fb.classList.remove('hidden');
        if (userVal && userVal === expectedVal) {
          fb.className = 'text-xs sm:text-sm p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-semibold';
          fb.textContent = `✓ Xuất sắc! Chính xác: "${checkDictBtn.dataset.expected}"`;
          recordStudyActivity();
        } else {
          fb.className = 'text-xs sm:text-sm p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-semibold';
          fb.textContent = `✕ Chưa chính xác. Đáp án chuẩn: "${checkDictBtn.dataset.expected}"`;
        }
        return;
      }

      // 15. Đóng Modal
      const closeBtn = target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }
    });

    // Chấm điểm Form Trắc nghiệm (MCQ)
    document.addEventListener('submit', e => {
      if (e.target.id !== 'form-mcq') return;
      e.preventDefault();

      const quizKey = e.target.dataset.quizKey;
      const { stage, lesson } = getCurrentStageAndLesson();
      const questions = quizKey === 'hangul' ? window.DATA_HANGUL.quiz : (lesson ? lesson.exercises.mcq : []);

      let score = 0;
      questions.forEach((q, qIdx) => {
        const checked = e.target.querySelector(`input[name="mcq-${qIdx}"]:checked`);
        const fb = document.getElementById(`mcq-feedback-${qIdx}`);
        if (!fb) return;

        fb.classList.remove('hidden');
        const userAns = checked ? Number(checked.value) : -1;
        if (userAns === q.answer) {
          score += 1;
          fb.className = 'text-xs sm:text-sm p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300';
          fb.innerHTML = `<strong>✓ Chính xác!</strong> ${escapeHtml(q.explanation)}`;
        } else {
          fb.className = 'text-xs sm:text-sm p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300';
          fb.innerHTML = `<strong>✕ Chưa đúng.</strong> Đáp án đúng: <strong>${escapeHtml(q.options[q.answer])}</strong> — ${escapeHtml(q.explanation)}`;
        }
      });

      store.quizScores[quizKey] = {
        score,
        total: questions.length,
        updatedAt: new Date().toISOString()
      };
      recordStudyActivity();
      saveStore();
      showToast(`Kết quả bài kiểm tra: ${score}/${questions.length} câu đúng!`, score === questions.length ? 'success' : 'info');
    });

    // Tìm kiếm từ vựng trực tiếp
    document.addEventListener('input', e => {
      if (e.target.id === 'input-vocab-search') {
        uiState.vocabFilter = e.target.value;
        const pos = e.target.selectionStart;
        renderMain();
        const nextInput = document.getElementById('input-vocab-search');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      }
    });

    // Nút điều khiển trên Header
    document.getElementById('btn-mobile-menu')?.addEventListener('click', () => toggleMobileSidebar());
    document.getElementById('sidebar-backdrop')?.addEventListener('click', () => toggleMobileSidebar(false));
    document.getElementById('brand-home')?.addEventListener('click', () => {
      uiState.stageId = 'hangul';
      renderMain();
    });

    document.getElementById('btn-theme-toggle')?.addEventListener('click', () => {
      store.theme = store.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      saveStore();
    });

    document.getElementById('btn-speech-rate')?.addEventListener('click', () => {
      store.speechRate = store.speechRate < 0.85 ? 0.95 : 0.7;
      saveStore();
      showToast(store.speechRate < 0.85 ? '🐢 Đã chuyển sang tốc độ đọc chậm (0.7x)' : '🔊 Đã chuyển sang tốc độ tự nhiên (1.0x)');
    });

    document.getElementById('btn-open-favorites')?.addEventListener('click', () => {
      renderFavoritesModal();
      openModal('modal-favorites');
    });

    document.getElementById('btn-open-backup')?.addEventListener('click', () => {
      openModal('modal-backup');
    });

    document.getElementById('btn-export-json')?.addEventListener('click', exportBackupJSON);

    document.getElementById('input-import-json')?.addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (file) importBackupJSON(file);
      e.target.value = '';
    });

    document.getElementById('btn-reset-progress')?.addEventListener('click', () => {
      if (window.confirm('Bạn có chắc chắn muốn xóa toàn bộ tiến độ, điểm số và từ vựng đã lưu trên trình duyệt này không?')) {
        store = defaultStore();
        applyTheme();
        saveStore();
        closeModal('modal-backup');
        renderMain();
        showToast('Đã đặt lại toàn bộ dữ liệu học tập.');
      }
    });
  }

  // =========================================================================
  // 10. KHỞI ĐỘNG ỨNG DỤNG
  // =========================================================================
  validateStreakOnBoot();
  applyTheme();
  bindEvents();
  renderMain();
})();