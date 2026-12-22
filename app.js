/* =========================================================
   고교 맞춤 커리큘레이터 — app.js
   데이터: data/curriculum_db.json (research/kr_study_curriculum/curriculum_db.json 복사본)
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- 아이콘 (이모지 캐릭터 없이 라인 SVG만) ---------------- */
  const I = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    logo: '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="13" width="3.2" height="6" rx="1" fill="#fff"/><rect x="8.8" y="10.5" width="3.2" height="8.5" rx="1" fill="#fff"/><rect x="13.6" y="8" width="3.2" height="11" rx="1" fill="#fff"/><rect x="18.4" y="5" width="1.8" height="14" rx="0.9" fill="#fff" opacity=".7"/></svg>',
    chev: '<svg class="week-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    chart: '<svg class="s-ico" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    book: '<svg class="s-ico" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    cal: '<svg class="s-ico" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    info: '<svg class="eb-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="10" x2="12" y2="16"/><line x1="12" y1="7" x2="12.01" y2="7"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    insight: '<svg class="s-ico" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="7" height="16" rx="2"/><rect x="14" y="4" width="7" height="16" rx="2"/><line x1="10" y1="12" x2="14" y2="12"/></svg>'
  };

  /* ---------------- 상수 ---------------- */
  const DAYS = ['월', '화', '수', '목', '금', '토', '일'];
  const WEEKEND = ['토', '일'];
  const SUBJ_KEYS = ['korean', 'math', 'english', 'social', 'science'];
  const SUBJ_NAME = { korean: '국어', math: '수학', english: '영어', social: '통합사회', science: '통합과학' };
  const SUBJ_MARK = { korean: '국', math: '수', english: '영', social: '사', science: '과' };
  const SUBJ_COLOR = { korean: '#2563EB', math: '#7C3AED', english: '#0EA5E9', social: '#F59E0B', science: '#10B981', inquiry: '#F59E0B' };
  const SW_KEYS = ['korean', 'math', 'english', 'inquiry'];
  const SW_NAME = { korean: '국어', math: '수학', english: '영어', inquiry: '탐구' };
  const GRADE_LABEL = { high1: '고1', high2: '고2', high3: '고3', repeat: 'N수생' };
  const PLATFORM_LABEL = { megastudy: '메가스터디', mimac: '대성마이맥', live: '현강 라이브', self: '독학(교재 위주)' };
  const PLATFORM_SHORT = { megastudy: '메가', mimac: '대성', live: '현강 라이브', self: '독학' };
  const SUBJ_TAB = { korean: '국어', math: '수학', english: '영어', social: '통사', science: '통과' };
  const HOURS_MAX = { weekday: 10, weekend: 12 };
  const MAX_PLATFORMS = 4;
  const Q_SHORT = { Q1: '12~2월', Q2: '3~5월', Q3: '6~8월', Q4: '9~11월' };
  const PHASE_BY_SUB = { dec: 'Q1_12월', 'jan-feb': 'Q1_1-2월', 'mar-apr': 'Q2_3-4월', may: 'Q2_5월', jun: 'Q3_6월', 'jul-aug': 'Q3_7-8월', 'sep-oct': 'Q4_9-10월', nov: 'Q4_11월' };
  const PHASE_LABEL = [
    { phase: 'Q1_12월', label: 'Q1 · 12월' },
    { phase: 'Q1_1-2월', label: 'Q1 · 1월-2월' },
    { phase: 'Q2_3-4월', label: 'Q2 · 3월-4월' },
    { phase: 'Q2_5월', label: 'Q2 · 5월' },
    { phase: 'Q3_6월', label: 'Q3 · 6월' },
    { phase: 'Q3_7-8월', label: 'Q3 · 7월-8월' },
    { phase: 'Q4_9-10월', label: 'Q4 · 9월-10월' },
    { phase: 'Q4_11월', label: 'Q4 · 11월' }
  ];
  const VACATION_PHASES = ['Q1_12월', 'Q1_1-2월', 'Q3_7-8월'];

  const DEFAULT_FORM = {
    track: 'csat', naesinDur: '4weeks', grade: 'high2', platforms: ['megastudy'],
    grades: { korean: 1, math: 3, english: 4, social: 5, science: 3 },
    strong: [], weak: [], weekdayHours: 10, weekendHours: 10, academyDays: [],
    selectedTeachers: {}, selectedPlatformTrack: {}
  };

  /* 예시 프리셋 — 제목·path·expected_hours는 DB.ui_flow.example_presets, 폼 값은 여기 매핑 */
  const PRESETS = [
    { form: { track: 'csat', grade: 'high2', platforms: ['megastudy'], grades: { korean: 1, math: 3, english: 4, social: 5, science: 3 }, strong: [], weak: [] }, quarter: 'Q1', subperiod: 'dec' },
    { form: { track: 'csat', grade: 'repeat', platforms: ['mimac'], grades: { korean: 2, math: 2, english: 1, social: 2, science: 3 }, strong: ['english'], weak: ['inquiry'] }, quarter: 'Q3', subperiod: 'jul-aug' },
    { form: { track: 'naesin', naesinDur: '4weeks', grade: 'high2', platforms: ['megastudy'], grades: { korean: 3, math: 4, english: 3, social: 3, science: 3 }, strong: [], weak: [] }, quarter: 'Q1', subperiod: 'dec' }
  ];

  /* 선배 톤 — 과목×밴드 한 줄 "왜 이 순서예요?" */
  const WHY_LINE = {
    korean: {
      top: '1등급은 유지 모드. 기출·실모로 시간만 다듬고, 강의는 약점 단원만 남깁니다.',
      upper: '2등급은 준킬러에서 갈립니다. 기출 재분석하고 화법과 언어 빼먹지 마세요.',
      mid: '3~4등급은 개념 강좌부터. 강기분·올오카 직행하면 3월에 접습니다.',
      low: '5등급 이하는 강기분·올오카 직행 금지. 고전시가 어휘·지문 읽기부터가 먼저예요.'
    },
    math: {
      top: '1등급은 뉴런·수분감부터. 개념 강의 다시 듣는 건 시간 낭비예요.',
      upper: '2등급은 준킬러 정복. IDEA·기출생각집 4점으로 바로 들어갑니다.',
      mid: '4등급이면 뉴런부터 바로 가지 마세요. 시발점·쎈·수분감 step1 순서로 갑니다.',
      low: '5등급 이하는 뉴런·드릴 금지. NOBAE·시발점 + 교과서부터. 뉴런 먼저 가면 3월에 접습니다.'
    },
    english: {
      top: '1~2등급은 유지 모드. 단어·지문은 매일, 강의는 줄이고 기출·실모만.',
      upper: '2등급은 유지 모드. 단어·지문은 매일, 강의는 줄이고 기출·실모만.',
      mid: '3~4등급은 구문·독해 유형 강좌 + 매일 단어. 절대평가라도 하루 1.0h 밑으로 내리지 마세요.',
      low: '5등급 이하는 신택스 직행 금지. 단어·구문 기초부터 하루 1.5~2h.'
    },
    social: {
      top: '통합사회 1등급은 기출·모의 유지. 자료 해석은 계속 돌립니다.',
      upper: '2등급은 개념 구조화 + 기출. 통합과학에 밀려서 방치하지 마세요.',
      mid: '3~4등급은 개념 강좌 1회독 + 기출어람. 통합사회·통합과학 둘 다 잡습니다.',
      low: '5등급 이하는 완자·개념 강좌로 도식화부터. 암기만 하면 자료 해석에서 터집니다.'
    },
    science: {
      top: '통합과학 1등급은 기출·모의 유지. 역학·중화반응 퍼즐도 꾸준히.',
      upper: '2등급은 개념 구조화 + 기출 4점. 통합사회에 밀리지 마세요.',
      mid: '3~4등급은 개념 강좌 + 기출. 서술형·자료 해석 비중을 늘립니다.',
      low: '5등급 이하는 개념 강좌로 용어 잡기부터. 암기만으론 3등급 위로 못 갑니다.'
    }
  };

  /* ---------------- 상태 ---------------- */
  const state = {
    view: 'input',
    form: clone(DEFAULT_FORM),
    chips: {},
    activeSubject: 'korean', platformTab: null,
    quarter: 'Q1', subperiod: 'dec', weekIdx: 0, naesinWeekIdx: 0,
    bandView: null, day: null, paidPreview: false, sourcesOpen: {},
    stepIdx: 0, stepDir: null, flowDone: false
  };

  let DB = null;
  let SOURCE_MAP = {};
  let progressStore = {};
  let toastTimer = null;
  let analysisTimer = null;
  let stepSwipe = null;
  let stepMouseDrag = null;

  /* ---------------- 유틸 ---------------- */
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function round1(x) { return Math.round((Number(x) + 1e-9) * 10) / 10; }
  function fmt1(n) { return (Math.round(Number(n) * 10) / 10).toFixed(1); }
  function fmtN(n) { const v = Math.round(Number(n) * 10) / 10; return Number.isInteger(v) ? String(v) : v.toFixed(1); }
  function cleanExpected(s) {
    return String(s || '').replace(/\s*\([A-Za-z0-9_.\[\]]+\)\s*$/, '').replace(/\s*\(subject_allocation_rules[^)]*\)/g, '').replace(/N4\s*밴드별/g, '등급별').trim();
  }
  function retimeText(text, newH) {
    const t = String(text || '');
    if (/\d+(?:\.\d+)?\s*h/.test(t)) return t.replace(/\d+(?:\.\d+)?\s*h/, fmt1(newH) + 'h');
    return t;
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
  function todayIdx() { return (new Date().getDay() + 6) % 7; } // 월=0
  function effGrade(g) { const n = Number(g); return (!n || n < 1 || n > 9) ? 9 : n; }
  function gradeText(subject, raw) { const n = Number(raw); if (!n) return '모름/노베'; return subject === 'english' ? `영어 ${n}등급` : `${n}등급`; }
  function subjShortGrade(raw) { const n = Number(raw); return n ? `${n}` : '?'; }
  function clampHour(v, max, dflt) {
    const n = Math.round(Number(v));
    if (!isFinite(n)) return dflt;
    return Math.max(0, Math.min(max, n));
  }

  /* ---------------- 플랫폼(1~4개 멀티 선택) / 과목 인사이트 상태 ---------------- */
  function sanitizePlatforms(v, fallback) {
    const arr = Array.isArray(v) ? v : (typeof v === 'string' && v ? [v] : null);
    if (!arr) return (fallback || []).slice();
    const out = [];
    ((DB && DB.platform_options) || []).forEach((o) => {
      if (arr.indexOf(o.value) >= 0 && out.indexOf(o.value) < 0 && out.length < MAX_PLATFORMS) out.push(o.value);
    });
    return out;
  }
  function platformsOf(form) {
    const f = form || state.form;
    return sanitizePlatforms(Array.isArray(f.platforms) ? f.platforms : [], []);
  }
  function platformsText(sep) {
    const plats = platformsOf(state.form);
    return plats.length ? plats.map((p) => PLATFORM_LABEL[p] || p).join(sep || ' · ') : '플랫폼 미선택';
  }
  function platformShortText(sep) {
    const plats = platformsOf(state.form);
    return plats.length ? plats.map((p) => PLATFORM_SHORT[p] || p).join(sep || ' · ') : '미선택';
  }
  function subjectIns() { return (DB && DB.subject_insights && DB.subject_insights.subjects) || {}; }
  function subjectChips(subj) { const s = subjectIns()[subj]; return (s && s.chips) || []; }
  function findChip(subj, id) {
    const chips = subjectChips(subj);
    return chips.find((c) => c.id === id) || chips[0] || null;
  }
  function chipForGrade(subj, rawGrade, prevId) {
    const g = Number(rawGrade) || 0;
    const chips = subjectChips(subj);
    if (!chips.length) return null;
    const prev = prevId ? chips.find((c) => c.id === prevId) : null;
    if (prev && (prev.match_grades || [prev.grade]).indexOf(g) >= 0) return prev.id;
    const hit = chips.find((c) => (c.match_grades || [c.grade]).indexOf(g) >= 0);
    return hit ? hit.id : chips[chips.length - 1].id;
  }
  function deriveChips(form) {
    const out = {};
    SUBJ_KEYS.forEach((k) => { out[k] = chipForGrade(k, form.grades[k], null); });
    return out;
  }
  function normalizeChips(chips, form) {
    const out = {};
    SUBJ_KEYS.forEach((k) => {
      const id = chips && chips[k];
      const valid = !!id && subjectChips(k).some((c) => c.id === id);
      out[k] = valid ? id : chipForGrade(k, form.grades[k], null);
    });
    return out;
  }
  function subjMatch(key) {
    const a = state.activeSubject;
    return key === a || (key === 'inquiry' && (a === 'social' || a === 'science'));
  }
  function activeHl(key) { return subjMatch(key) ? 'hl' : ''; }
  function subjectTimeInfo(subj) {
    const f = state.form;
    if (f.track === 'naesin') {
      const tpl = DB.naesin_templates[f.naesinDur];
      const idx = Math.min(Math.max(0, state.naesinWeekIdx || 0), tpl.weeks.length - 1);
      const week = tpl.weeks[idx];
      const a = computeNaesinAlloc(week, f, 'week');
      const aw = computeNaesinAlloc(week, f, 'weekend');
      const key = (subj === 'social' || subj === 'science') ? 'inquiry' : subj;
      const get = (alloc) => { const it = alloc.items.find((x) => x.key === key); return it ? it.hours : 0; };
      return {
        main: `평일 ${fmt1(get(a))}h`,
        sub: `주말 ${fmt1(get(aw))}h · ${week.week}주차 ${(subj === 'social' || subj === 'science') ? '탐구 2과목 합산' : '기준'}`
      };
    }
    const { sp } = currentCsat();
    const phaseKey = PHASE_BY_SUB[sp.id];
    const alloc = computeAllocation(phaseKey, f);
    if ((subj === 'social' || subj === 'science') && isInquiryRotation(phaseKey)) {
      const days = INQUIRY_ROT_DAYS[subj].join('·');
      return {
        main: `하루 ${fmt1(alloc.inquiry)}h (격일 ${days})`,
        sub: `탐구 ${fmt1(alloc.inquiry)}h (통사·통과 격일 ${fmt1(alloc.inquiry)}h) · ${sp.label} 기준`
      };
    }
    let h, extra = '';
    if (subj === 'social') { h = alloc.social; extra = `탐구 ${fmt1(alloc.inquiry)}h 중`; }
    else if (subj === 'science') { h = alloc.science; extra = `탐구 ${fmt1(alloc.inquiry)}h 중`; }
    else h = alloc.v[subj];
    return { main: `하루 ${fmt1(h)}h`, sub: `${sp.label} 기준${extra ? ' · ' + extra : ''}` };
  }

  /* =========================================================
     국어 강좌·강수 플랜 (2026-12-22 공식 강좌 페이지 실측)
     - 등급/세부 상태(칩) × 선택 플랫폼 × 하루 국어 배분 시간으로
       하루 몇 강 + 주차별/요일별 '몇 강~몇 강'을 계산한다.
     - 2028 시즌 강좌가 아직 개강 전·제작 중이면 DB의 basis
       ('2027 완강 기준')를 그대로 화면에 표시한다.
     - EBSi 인강 강좌는 포함하지 않는다(EBS 수특·수완 교재만).
     ========================================================= */
  const KOR_TAG = { megastudy: '메가스터디', mimac: '대성마이맥', live: '현강 라이브', self: '독학' };
  const KOR_STD_MIN = 45; // 평균 강의시간이 공개되지 않은 강좌의 페이스 계산용 표준 가정(분)
  const KOR_UNIT_CYCLE = {
    Q1: [
      '기출 1회차 — 독서 2지문 + 문학 1세트 (시간 재기)',
      '기출 1회차 오답 — 선지 근거 정리',
      'EBS 수특 문학 1세트 + 연계 독서 1지문',
      '기출 2회차 — 독서 2지문 + 문학 1세트',
      '기출 2회차 오답 — 의문사 선지 점검',
      '실모 1회차 (수능 시간표) + 오답 분석'
    ],
    Q2: [
      '기출 1회차 — 독서 2지문 + 문학 1세트 (시간 재기)',
      '기출 오답 — 선지 근거·의문사 정리',
      'EBS 수특·수완 문학 1세트 + 연계 독서 1지문',
      '기출 2회차 — 독서 2지문 + 문학 1세트',
      '오답 회독 — 선지 의문사 점검'
    ],
    Q3: [
      '기출·N제 — 독서 2지문 + 문학 1세트',
      '오답 — 선지 근거·지문 구조 정리',
      'EBS 수완 문학 1세트 + 연계 독서 1지문',
      '실모 1회차 (6평·8월 모평 대비) + 오답',
      '약점 파트 기출 1세트 + 오답'
    ],
    Q4: [
      '실모 1회차 (수능 시간표) + 오답 선지 근거 분석',
      '실모 오답 — 독서 지문 구조 다시 잡기',
      '문학 기출·EBS 총정리 1세트 + 오답',
      '실모 1회차 + 시간 배분 점검',
      '오답 회독 — 선지 의문사·함정 정리'
    ]
  };

  /* ---------- 5과목 공통 강좌·강수 플랜 ---------- */
  const COURSE_SUBJS = ['korean', 'math', 'english', 'social', 'science'];
  const REVIEW_LABEL = { korean: '복습·지문', math: '복습·문제', english: '복습·지문', social: '복습·문제', science: '복습·문제' };
  const SUBJ_BLOCK_RE = { korean: /^국어\s/, math: /^수학\s/, english: /^영어\s/, social: /^탐구\s/, science: /^탐구\s/ };
  const INQUIRY_ROT_DAYS = { social: ['월', '수', '금'], science: ['화', '목', '토'] };
  const SELF_UNIT = {
    korean: { unit: '지문', one: '지문 1개 45분 가정', label: '교재·기출 지문 기준' },
    math: { unit: '세트', one: '문제 1세트(10문항) 45분 가정', label: '교재·기출 문제 세트 기준' },
    english: { unit: '지문', one: '지문 1개 45분 가정', label: '교재·기출 지문 기준' },
    social: { unit: '세트', one: '단원·문제 1세트 45분 가정', label: '교재 단원·문제 세트 기준' },
    science: { unit: '세트', one: '단원·문제 1세트 45분 가정', label: '교재 단원·문제 세트 기준' }
  };
  const SUBJ_UNIT_CYCLE = {
    korean: KOR_UNIT_CYCLE,
    math: {
      Q1: [
        '기출 1회차 — 대수 4점 10문항 (시간 재기)',
        '기출 오답 — 조건 해석·풀이 선택 정리',
        'N제 10문항 — 기출 4점·드릴제로',
        '기출 2회차 — 미적분Ⅰ 4점 10문항',
        '오답 회독 — 계산 실수·조건 누락 점검',
        '실모 1회차 (수능 시간표) + 오답 분석'
      ],
      Q2: [
        '기출 1회차 — 대수·미적분Ⅰ 4점 10문항',
        '기출 오답 — 조건 해석 정리',
        'N제 10문항 — 기출 4점·유형서',
        '기출 2회차 — 확률과통계 4점 10문항',
        '오답 회독 — 풀이 선택 점검'
      ],
      Q3: [
        '기출·N제 — 4점 15문항 (시간 재기)',
        '오답 — 조건 해석·계산 실수 정리',
        '약점 단원 4점 10문항 + 오답',
        '실모 1회차 (6평·9평 대비) + 오답',
        '확률과통계 1세트 + 오답'
      ],
      Q4: [
        '실모 1회차 (수능 시간표) + 오답',
        '실모 오답 — 22·28·29·30번 조건 해석',
        '약점 단원 기출 10문항 + 오답',
        '실모 1회차 + 시간 배분 점검',
        '오답 회독 — 계산 실수·함정 정리'
      ]
    },
    english: {
      Q1: [
        '기출 1회차 — 빈칸·순서삽입 1세트 (시간 재기)',
        '기출 오답 — 선지 근거 정리',
        '주간지 1일분 (4지문) + 어휘',
        '기출 2회차 — 독해 2지문 + 어법 1문항',
        '오답 회독 — 의문사·오답 선지 점검',
        '실모 1회차 (수능 시간표) + 오답 분석'
      ],
      Q2: [
        '기출 1회차 — 빈칸·순서삽입 1세트',
        '기출 오답 — 선지 근거 정리',
        '주간지 1일분 + 단어 20분',
        '기출 2회차 — 독해 2지문 + 어법 1문항',
        '오답 회독 — 의문사 점검'
      ],
      Q3: [
        '기출·N제 — 빈칸·순서삽입 1세트',
        '오답 — 선지 근거·지문 구조 정리',
        '주간지 1일분 + 어휘',
        '실모 1회차 (6평·9평 대비) + 오답',
        '약점 유형 1세트 + 오답'
      ],
      Q4: [
        '실모 1회차 (수능 시간표) + 오답',
        '실모 오답 — 의문사·함정 선지',
        '주간지 1일분 + 어휘 총정리',
        '실모 1회차 + 시간 배분 점검',
        '오답 회독 — 빈칸·순서삽입'
      ]
    },
    social: {
      Q1: [
        '개념 1회독 — 통합사회 단원 1개 정리',
        '기출·예시문항 10문항 + 오답',
        '자료 해석 훈련 — 도표·그래프 1세트',
        '기출 2회차 + 오답 선지 분석',
        '단원 복습 — 완자 통합사회 1·2 해당 단원',
        '실모 1회차 + 오답 분석'
      ],
      Q2: [
        '개념 1회독 — 통합사회 단원 1개 정리',
        '기출·예시문항 10문항 + 오답',
        '자료 해석 훈련 — 도표·그래프 1세트',
        '기출 2회차 + 오답 선지 분석',
        '단원 복습 — 완자 통합사회 1·2 해당 단원'
      ],
      Q3: [
        '기출·N제 — 10문항 + 오답',
        '오답 — 자료 해석·선지 근거 정리',
        '약점 단원 개념 복습 + 문제 1세트',
        '실모 1회차 (6평·9평 대비) + 오답',
        '단원 총정리 — 완자 통합사회 1·2'
      ],
      Q4: [
        '실모 1회차 (수능 시간표) + 오답',
        '실모 오답 — 자료 해석·변별 단원',
        '기출·N제 10문항 + 오답',
        '실모 1회차 + 시간 배분 점검',
        '오답 회독 — 선지 함정 정리'
      ]
    },
    science: {
      Q1: [
        '개념 1회독 — 통합과학 단원 1개 정리',
        '기출·예시문항 10문항 + 오답',
        '자료 해석 훈련 — 그래프·실험 1세트',
        '기출 2회차 + 오답 선지 분석',
        '단원 복습 — 완자 통합과학 1·2 해당 단원',
        '실모 1회차 + 오답 분석'
      ],
      Q2: [
        '개념 1회독 — 통합과학 단원 1개 정리',
        '기출·예시문항 10문항 + 오답',
        '자료 해석 훈련 — 그래프·실험 1세트',
        '기출 2회차 + 오답 선지 분석',
        '단원 복습 — 완자 통합과학 1·2 해당 단원'
      ],
      Q3: [
        '기출·N제 — 10문항 + 오답',
        '오답 — 자료 해석·선지 근거 정리',
        '약점 단원 개념 복습 + 문제 1세트',
        '실모 1회차 (6평·9평 대비) + 오답',
        '변별 단원 퍼즐 — 역학·중화·유전·다이오드'
      ],
      Q4: [
        '실모 1회차 (수능 시간표) + 오답',
        '실모 오답 — 자료 해석·변별 단원',
        '기출·N제 10문항 + 오답',
        '실모 1회차 + 시간 배분 점검',
        '오답 회독 — 선지 함정 정리'
      ]
    }
  };

  function subjCourseData(subj, platform) {
    const pc = DB.single_platform_curriculums[platform];
    return (pc && pc.subjects && pc.subjects[subj] && pc.subjects[subj].course_lectures) || null;
  }
  function subjCourseMap(subj, platform) {
    const map = {};
    const d = subjCourseData(subj, platform);
    ((d && d.courses) || []).forEach((c) => { map[c.id] = c; });
    return map;
  }
  function subjCoursePlans(subj, platform) {
    const pc = DB.single_platform_curriculums[platform];
    return (pc && pc.subjects && pc.subjects[subj] && pc.subjects[subj].course_plans) || {};
  }
  function subjChipId(subj) {
    const chips = subjectChips(subj);
    const id = state.chips && state.chips[subj];
    if (id && chips.some((c) => c.id === id)) return id;
    return chipForGrade(subj, state.form.grades[subj], null);
  }
  function koreanChipId() { return subjChipId('korean'); }
  function koreanPlanPlatform() {
    const plats = platformsOf(state.form);
    if (!plats.length) return null;
    if (state.platformTab && plats.indexOf(state.platformTab) >= 0) return state.platformTab;
    return plats[0];
  }
  function courseRangeText(from, to) { return from === to ? `${from}강` : `${from}~${to}강`; }
  function subperiodWeekCount(sp) {
    const base = (sp.weeks || []).length || 4;
    return (/×\s*2/.test(sp.span || '') || /반복/.test(sp.cycle_note || '')) ? base * 2 : base;
  }
  function subperiodLocalStart(q, sp) {
    let n = 0;
    (q.subperiods || []).some((s) => { if (s.id === sp.id) return true; n += subperiodWeekCount(s); return false; });
    return n;
  }
  function quarterSlotInfos(q) {
    const out = [];
    (q.subperiods || []).forEach((sp) => {
      const base = (sp.weeks || []).length || 4;
      const total = subperiodWeekCount(sp);
      for (let i = 0; i < total; i++) out.push({ slot: out.length + 1, sp, cycle: i < base ? 1 : 2, cycleWeek: (i % base) + 1 });
    });
    return out;
  }
  function quarterOffsets() {
    const map = {}; let off = 0;
    (DB.csat_year_roadmap.quarters || []).forEach((q) => {
      const infos = quarterSlotInfos(q);
      map[q.id] = { offset: off, count: infos.length, infos };
      off += infos.length;
    });
    return map;
  }
  function quarterPhaseKey(qid) {
    const q = $quarterById(qid);
    const sp = q && q.subperiods && q.subperiods[0];
    return sp ? PHASE_BY_SUB[sp.id] : null;
  }
  // 탐구 1.0h 이하(겨울방학 Q1 등)일 때 통사·통과 격일 로테이션
  function isInquiryRotation(phaseKey) {
    if (!phaseKey) return false;
    const a = computeAllocation(phaseKey, state.form);
    return a.inquiry <= 1.0 + 1e-9;
  }
  function inquiryRotationDays(subj, phaseKey) {
    if (!isInquiryRotation(phaseKey)) return null;
    const days = INQUIRY_ROT_DAYS[subj];
    if (!days) return null;
    const acad = (state.form && state.form.academyDays) || [];
    return days.filter((d) => acad.indexOf(d) < 0);
  }
  function subjHoursAtPhase(subj, phaseKey) {
    const a = computeAllocation(phaseKey, state.form);
    if (subj === 'korean') return a.v.korean;
    if (subj === 'math') return a.v.math;
    if (subj === 'english') return a.v.english;
    if (subj === 'social') return isInquiryRotation(phaseKey) ? a.inquiry : a.social;
    if (subj === 'science') return isInquiryRotation(phaseKey) ? a.inquiry : a.science;
    return 0;
  }
  function courseDaysForQuarter(subj, qid) {
    const tpl = DB.csat_year_roadmap.weekly_routine_template.by_quarter[qid];
    const acad = (state.form && state.form.academyDays) || [];
    const tplDays = (tpl && tpl.days) || [];
    if (subj === 'social' || subj === 'science') {
      const rot = inquiryRotationDays(subj, quarterPhaseKey(qid));
      if (rot) return rot;
    }
    const re = SUBJ_BLOCK_RE[subj];
    const days = [];
    tplDays.forEach((d) => {
      if (acad.indexOf(d.day) >= 0) return;
      if ((d.blocks || []).some((b) => re.test(b))) days.push(d.day);
    });
    return days;
  }
  function koreanDaysForQuarter(qid) { return courseDaysForQuarter('korean', qid); }
  // 하루 배분 시간(h)과 강의 평균 길이(분)로 하루에 소화할 강 수.
  // 강의 1개마다 복습·지문 시간(1.0h~)을 남긴다: 2강은 '2×강의 + 1.0h', 3강은 '3×강의 + 1.5h'부터.
  function coursePerDay(hours, avgMin) {
    const slot = (Number(avgMin) || KOR_STD_MIN) / 60;
    const h = Number(hours) || 0;
    if (h <= 0) return 0;
    let n = 1;
    if (h >= 2 * slot + 1.0) n = 2;
    if (h >= 3 * slot + 1.5) n = 3;
    return n;
  }
  function koreanPerDay(hours, avgMin) { return coursePerDay(hours, avgMin); }
  function koreanCurrentHours() {
    const f = state.form;
    if (f.track === 'naesin') {
      const tpl = DB.naesin_templates[f.naesinDur];
      const week = tpl.weeks[Math.min(Math.max(0, state.naesinWeekIdx || 0), tpl.weeks.length - 1)];
      const a = computeNaesinAlloc(week, f, 'week');
      const it = a.items.find((x) => x.key === 'korean');
      return it ? it.hours : 1;
    }
    const { sp } = currentCsat();
    return computeAllocation(PHASE_BY_SUB[sp.id], f).v.korean;
  }
  function courseWeekContext() {
    const q = $quarterById(state.quarter) || DB.csat_year_roadmap.quarters[0];
    const sp = (currentCsat().sp) || q.subperiods[0];
    const base = (sp.weeks || []).length || 4;
    const dbl = subperiodWeekCount(sp) > base;
    const localStart = subperiodLocalStart(q, sp);
    const wIdx = Math.max(0, Math.min(base - 1, state.weekIdx | 0));
    const localSlot1 = localStart + wIdx + 1;
    const off = quarterOffsets()[q.id].offset;
    return {
      q, sp, base, dbl, localSlot1, localSlot2: dbl ? localSlot1 + base : null,
      globalSlot1: off + localSlot1, globalSlot2: dbl ? off + localSlot1 + base : null
    };
  }
  // 1년 커리큘럼(4분기 × 최대 12주 슬롯)을 순서대로 시뮬레이션해
  // 각 주 슬롯이 어떤 강좌의 몇 강~몇 강인지 계산한다.
  function simulateCourseYear(subj, platformKey) {
    const platform = platformKey || planPlatformFor(subj);
    if (!platform || platform === 'live' || platform === 'self') return null;
    const f = state.form;
    const qs = DB.csat_year_roadmap.quarters || [];
    const offsets = quarterOffsets();
    const map = subjCourseMap(subj, platform);
    const plans = subjCoursePlans(subj, platform);
    const chipId = subjChipId(subj);
    // v5: 이 과목에서 직접 고른 선생님이 있으면 그 선생님의 실측 강좌만으로 짠 1년 플랜을 쓴다
    const sel = selectedTeacherOf(subj);
    const tPlan = (sel && sel.kind === 'teacher' && sel.platform === platform) ? teacherPlanFor(subj, platform, sel.instructor) : null;
    const plan = tPlan || plans[chipId] || plans.low || plans.unknown || {};
    const queue = [];
    const slots = {};
    let ci = 0, next = 1;
    qs.forEach((q) => {
      // 분기 시작마다 그 분기 강좌를 큐에 붙인다. 이전 분기에 다 못 끝낸 강좌는 이어서 소화하고,
      // 다음 분기 강좌가 현재 분기로 앞당겨 시작되지는 않는다.
      (((plan.quarters || {})[q.id]) || []).forEach((id) => { if (map[id]) queue.push(map[id]); });
      const days = courseDaysForQuarter(subj, q.id);
      offsets[q.id].infos.forEach((info) => {
        const gslot = offsets[q.id].offset + info.slot;
        const h = subjHoursAtPhase(subj, PHASE_BY_SUB[info.sp.id]);
        const byDay = days.map((day) => {
          const segs = [];
          if (ci < queue.length) {
            let need = coursePerDay(h, queue[ci].avg_min);
            while (need > 0 && ci < queue.length) {
              const c = queue[ci];
              const take = Math.min(need, c.lectures_total - next + 1);
              if (take > 0) segs.push({ c, from: next, to: next + take - 1 });
              next += take; need -= take;
              if (next > c.lectures_total) { ci++; next = 1; }
            }
          }
          return { day, segs };
        });
        slots[gslot] = { gslot, qid: q.id, info, hours: h, byDay, days };
      });
    });
    return { subj, platform, chipId, style: plan.style || 'course', label: plan.label || '', teacher: plan.teacher || null, queue, slots };
  }
  function courseSlotSegs(slot) {
    const uniq = [];
    if (!slot) return uniq;
    slot.byDay.forEach((d) => d.segs.forEach((sg) => {
      const f = uniq.find((u) => u.course.id === sg.c.id);
      if (f) { f.from = Math.min(f.from, sg.from); f.to = Math.max(f.to, sg.to); }
      else uniq.push({ course: sg.c, from: sg.from, to: sg.to });
    }));
    return uniq;
  }
  function selfCourseBand(subj) {
    const chip = findChip(subj, subjChipId(subj));
    const band = (chip && chip.band) || 'mid';
    const pc = DB.single_platform_curriculums.self;
    const bands = pc && pc.subjects && pc.subjects[subj] && pc.subjects[subj].bands;
    return bands ? (bands[band] || bands.mid) : null;
  }
  function courseNow(subj, platform) {
    const p = platform || planPlatformFor(subj);
    if (!p) return null;
    const ctx = courseWeekContext();
    const h = subjHoursAtPhase(subj, PHASE_BY_SUB[ctx.sp.id]);
    const days = courseDaysForQuarter(subj, ctx.q.id);
    const dayCount = days.length || 5;
    const rotDays = (subj === 'social' || subj === 'science') ? inquiryRotationDays(subj, PHASE_BY_SUB[ctx.sp.id]) : null;
    if (p === 'live') return { kind: 'live', subj, hours: h, days: dayCount, dayList: days, slot: ctx.localSlot1, rotDays };
    if (p === 'self') {
      const per = Math.max(1, Math.round(h / 0.75));
      return { kind: 'self', subj, hours: h, days: dayCount, dayList: days, perDay: per, weekly: per * dayCount, rotDays };
    }
    const sim = simulateCourseYear(subj, p);
    if (!sim) return null;
    const slot = sim.slots[ctx.globalSlot1];
    const segs = courseSlotSegs(slot);
    if (segs.length) {
      const items = segs.map((u) => {
        const perDay = coursePerDay(h, u.course.avg_min);
        const avgMin = Number(u.course.avg_min) || KOR_STD_MIN;
        return {
          course: u.course, from: u.from, to: u.to, perDay, weekly: perDay * dayCount, days: dayCount,
          reviewH: Math.max(0, round1(h - perDay * avgMin / 60))
        };
      });
      return { kind: 'course', subj, hours: h, days: dayCount, dayList: days, rotDays, items, sim, ctx, slot };
    }
    return { kind: 'units', subj, hours: h, days: dayCount, dayList: days, rotDays, style: sim.style, chipId: sim.chipId, label: sim.label, sim, ctx };
  }
  function korPaceText(it) { return `1주 ${it.weekly}강 (하루 ${it.perDay}강 · 주 ${it.days}일)`; }
  function courseNowBadgeRows(subj, platform, opts) {
    const now = courseNow(subj, platform);
    if (!now) return '';
    const compact = opts && opts.compact;
    const rotTag = now.rotDays && now.rotDays.length ? ` · 격일 ${now.rotDays.join('·')}` : '';
    if (now.kind === 'course') {
      return now.items.map((it) => `<div class="kor-row" data-testid="kor-course-${esc(platform)}-${esc(it.course.id)}">
        <span class="kor-badge">총 ${it.course.lectures_total}강</span>
        <span class="kor-name">${esc(it.course.name)}</span>
        <span class="kor-pace">${esc(korPaceText(it))}</span>
        <span class="kor-basis">${esc(it.course.basis)}${it.course.avg_min ? ` · 평균 ${it.course.avg_min}분` : ` · 평균 미표시(${KOR_STD_MIN}분 가정)`}${esc(rotTag)}</span>
        ${compact ? '' : (it.course.why ? `<span class="kor-why">왜 이 강좌? ${esc(it.course.why)}</span>` : '')}
      </div>`).join('');
    }
    if (now.kind === 'units') {
      if (now.style === 'units' || now.style === 'units_plus') {
        const isWeak = now.style === 'units_plus';
        return `<div class="kor-row" data-testid="kor-units-${esc(platform)}">
          <span class="kor-badge units">회차 단위</span>
          <span class="kor-name">${isWeak ? '기출·실모 회차 + 약점 보강 특강' : '인강 스킵 — 기출·EBS·실모 회차'}</span>
          <span class="kor-pace">${isWeak ? '1주 기출 2회차 + 약점 1세트' : '1주 기출 2회차 + 실모 1회차'}</span>
          <span class="kor-basis">하루 ${fmt1(now.hours)}h 기준</span>
        </div>`;
      }
      return `<div class="kor-row" data-testid="kor-units-${esc(platform)}">
        <span class="kor-badge units">회차 단위</span>
        <span class="kor-name">기출·복습 병행 (강좌 완주 후)</span>
        <span class="kor-pace">1주 기출 2회차 + 오답 회독</span>
        <span class="kor-basis">하루 ${fmt1(now.hours)}h 기준</span>
      </div>`;
    }
    if (now.kind === 'live') {
      return `<div class="kor-row" data-testid="kor-live-${esc(platform)}">
        <span class="kor-badge units">회차</span>
        <span class="kor-name">현강 라이브 ${now.slot}회차 · 주 1회 수업</span>
        <span class="kor-pace">1주 1회차 + 복습·과제</span>
        <span class="kor-basis">하루 ${fmt1(now.hours)}h 기준</span>
      </div>`;
    }
    return `<div class="kor-row" data-testid="kor-self-${esc(platform)}">
      <span class="kor-badge units">${esc(SELF_UNIT[subj].unit)}</span>
      <span class="kor-name">${esc(SELF_UNIT[subj].label)}</span>
      <span class="kor-pace">1주 ${now.weekly}${esc(SELF_UNIT[subj].unit)} (하루 ${now.perDay}개)</span>
      <span class="kor-basis">${esc(SELF_UNIT[subj].one)}${esc(rotTag)} · 하루 ${fmt1(now.hours)}h</span>
    </div>`;
  }

  function courseDayText(subj, day) {
    const platform = planPlatformFor(subj);
    if (!platform) return null;
    const ctx = courseWeekContext();
    const qid = ctx.q.id;
    const h = subjHoursAtPhase(subj, PHASE_BY_SUB[ctx.sp.id]);
    const days = courseDaysForQuarter(subj, qid);
    const dayIdx = days.indexOf(day);
    if (dayIdx < 0) return null;
    const rotDays = (subj === 'social' || subj === 'science') ? inquiryRotationDays(subj, PHASE_BY_SUB[ctx.sp.id]) : null;
    const rotTag = rotDays ? ' [격일]' : '';
    if (platform === 'self') {
      const per = Math.max(1, Math.round(h / 0.75));
      const pb = selfCourseBand(subj);
      const books = (pb && (pb.textbooks || pb.track)) || ['기출 교재'];
      const unit = SELF_UNIT[subj].unit;
      const book = books[dayIdx % books.length];
      let cyc;
      if (subj === 'korean') cyc = [
        `교재(${books[dayIdx % books.length]}) 지문 ${per}개 + 오답`,
        'EBS 수능특강 문학 1세트 + 오답',
        `교재(${books[(dayIdx + 1) % books.length]}) 지문 ${per}개 + 오답`,
        '고전시가·개념어 정리 + 어휘',
        '주간 오답 정리 + 지문 다시 보기'
      ];
      else if (subj === 'math') cyc = [
        `교재(${book}) 문제 ${per}세트 + 오답`,
        '기출 4점 10문항 + 오답',
        `교재(${books[(dayIdx + 1) % books.length]}) 문제 ${per}세트 + 오답`,
        '오답 회독 — 조건 해석·계산 실수 점검',
        '주간 오답 정리 + 문제 다시 풀기'
      ];
      else if (subj === 'english') cyc = [
        `교재(${book}) 지문 ${per}개 + 오답`,
        '단어 20분 + 어휘 테스트',
        `교재(${books[(dayIdx + 1) % books.length]}) 지문 ${per}개 + 오답`,
        '어법·빈칸 약점 유형 1세트 + 오답',
        '주간 오답 정리 + 지문 다시 보기'
      ];
      else cyc = [
        `교재(${book}) 단원 1개 정리 + 문제 ${per}세트`,
        '기출·예시문항 10문항 + 오답',
        `교재(${books[(dayIdx + 1) % books.length]}) 단원 정리 + 문제 ${per}세트`,
        '자료 해석 훈련 1세트 + 오답',
        '주간 오답 정리 + 단원 복습'
      ];
      return `[독학] ${cyc[(dayIdx + ctx.localSlot1) % cyc.length]} · 1${unit} 45분 가정`;
    }
    if (platform === 'live') {
      const cyc = [
        `현강 라이브 ${ctx.localSlot1}회차 수업 복습 + 과제`,
        `현강 ${ctx.localSlot1}회차 과제 2세트 + 오답`,
        '기출 1세트 + 오답 정리',
        `현강 ${ctx.localSlot1}회차 약점 파트 복습`,
        '기출 오답 + 주간 정리',
        '실모 1회차 (수능 시간표) + 오답'
      ];
      return `[현강 라이브] ${cyc[dayIdx % cyc.length]}`;
    }
    const sim = simulateCourseYear(subj, platform);
    const slot = sim && sim.slots[ctx.globalSlot1];
    if (slot && slot.byDay) {
      const d = slot.byDay.find((x) => x.day === day);
      if (d && d.segs.length) {
        const avgMin = Number(d.segs[0].c.avg_min) || KOR_STD_MIN;
        const per = coursePerDay(h, d.segs[0].c.avg_min);
        const reviewH = Math.max(0, round1(h - per * avgMin / 60));
        const parts = d.segs.map((sg) => `${sg.c.short || sg.c.name} ${courseRangeText(sg.from, sg.to)}`);
        return `[${KOR_TAG[platform]}] ${parts.join(' → ')} · ${REVIEW_LABEL[subj]} ${fmt1(reviewH)}h`;
      }
    }
    const cyc = (SUBJ_UNIT_CYCLE[subj] && SUBJ_UNIT_CYCLE[subj][qid]) || (SUBJ_UNIT_CYCLE[subj] && SUBJ_UNIT_CYCLE[subj].Q1) || ['기출 1세트 + 오답'];
    const pick = cyc[(dayIdx + ctx.localSlot1) % cyc.length];
    const prefix = sim && sim.chipId === 'weak1' ? '약점 보강 — ' : '';
    return `${prefix}${pick}`;
  }
  function courseSlotSummaryLines(subj, qid, localSlot, tag) {
    const platform = planPlatformFor(subj);
    if (!platform) return '';
    const q = $quarterById(qid);
    if (!q) return '';
    const info = quarterSlotInfos(q)[localSlot - 1];
    if (!info) return '';
    const phaseKey = PHASE_BY_SUB[info.sp.id];
    const h = subjHoursAtPhase(subj, phaseKey);
    const tagHTML = tag ? `<span class="hb-kor-tag">${esc(tag)}</span> ` : '';
    const rotDays = (subj === 'social' || subj === 'science') ? inquiryRotationDays(subj, phaseKey) : null;
    const rotText = rotDays ? ` · 격일 ${rotDays.join('·')}` : '';
    if (platform === 'live') return `<span class="hb-kor" data-testid="hb-${subj}-${qid}">${tagHTML}<b>현강 라이브 ${localSlot}회차</b> · 주 1회 + 복습·과제 <span class="hb-kor-sub">하루 ${fmt1(h)}h</span></span>`;
    if (platform === 'self') {
      const per = Math.max(1, Math.round(h / 0.75));
      const days = courseDaysForQuarter(subj, qid).length || 5;
      const unit = SELF_UNIT[subj].unit;
      return `<span class="hb-kor" data-testid="hb-${subj}-${qid}">${tagHTML}<b>교재·기출 ${unit} 1주 ${per * days}${unit}</b> (하루 ${per}개) <span class="hb-kor-sub">1${unit} 45분 가정 · 하루 ${fmt1(h)}h</span></span>`;
    }
    const off = quarterOffsets()[qid].offset;
    const sim = simulateCourseYear(subj, platform);
    const s = sim && sim.slots[off + localSlot];
    const segs = courseSlotSegs(s);
    if (segs.length) {
      const t = segs.map((u) => `<b>${esc(u.course.name)} ${courseRangeText(u.from, u.to)}</b>`).join(' → ');
      const per = coursePerDay(h, segs[0].course.avg_min);
      const avgMin = Number(segs[0].course.avg_min) || KOR_STD_MIN;
      const reviewH = Math.max(0, round1(h - per * avgMin / 60));
      return `<span class="hb-kor" data-testid="hb-${subj}-${qid}">${tagHTML}${t} <span class="hb-kor-sub">하루 ${per}강 · ${REVIEW_LABEL[subj]} ${fmt1(reviewH)}h · ${esc(segs[0].course.basis)}${esc(rotText)}</span></span>`;
    }
    const isWeak = sim && sim.chipId === 'weak1';
    const label = isWeak ? '약점 보강 + 기출·실모 회차' : (sim && (sim.style === 'units' || sim.style === 'units_plus') ? (sim.label || '인강 스킵 — 기출·실모 회차') : '기출·복습 병행 (강좌 완주 후)');
    return `<span class="hb-kor" data-testid="hb-${subj}-${qid}">${tagHTML}<b>${esc(label)}</b> <span class="hb-kor-sub">하루 ${fmt1(h)}h${esc(rotText)}</span></span>`;
  }
  function courseWeekSummary(subj) {
    const platform = planPlatformFor(subj);
    if (!platform) return null;
    const now = courseNow(subj, platform);
    if (!now) return null;
    const ctx = courseWeekContext();
    const rotTag = now.rotDays && now.rotDays.length ? ` · 격일 주 3일(${now.rotDays.join('·')})` : '';
    let text = '';
    if (now.kind === 'course') {
      const parts = now.items.map((it) => `${it.course.name} ${courseRangeText(it.from, it.to)} (총 ${it.course.lectures_total}강 · ${it.course.basis})`);
      const p0 = now.items[0];
      text = `${parts.join(' → ')} · 하루 ${p0.perDay}강 + ${REVIEW_LABEL[subj]} ${fmt1(p0.reviewH)}h${rotTag}`;
    } else if (now.kind === 'units') {
      const label = (now.style === 'units' || now.style === 'units_plus')
        ? (now.style === 'units_plus' ? '기출·실모 회차 + 약점 보강 특강' : '인강 스킵 — 기출·EBS·실모 회차 단위')
        : '기출·복습 병행 (강좌 완주 후)';
      text = `${label} · 하루 ${fmt1(now.hours)}h${rotTag}`;
    } else if (now.kind === 'live') {
      text = `현강 라이브 ${ctx.localSlot1}회차 · 주 1회 수업 + 복습·과제 · 하루 ${fmt1(now.hours)}h`;
    } else {
      const unit = SELF_UNIT[subj].unit;
      text = `교재·기출 ${unit} ${now.perDay}개/일 · 1주 ${now.weekly}${unit} (1${unit} 45분 가정) · 하루 ${fmt1(now.hours)}h${rotTag}`;
    }
    if ((platformsOf(state.form) || []).length > 1) text = `[${KOR_TAG[platform]} 기준] ${text}`;
    {
      const selT = selectedTeacherOf(subj);
      if (selT && selT.kind === 'teacher') text = `[선택 ${selT.instructor}] ${text}`;
      else if (selT && selT.kind === 'live') text = `[선택 ${selT.instructor}] ${text}`;
      else if (selT && selT.kind === 'self') text = `[선택 독학 교재 트랙] ${text}`;
    }
    if (ctx.dbl) {
      if (platform === 'live') text += ` · 2회전: 현강 ${ctx.localSlot2}회차`;
      else if (platform === 'self') text += ` · 2회전: 같은 ${SELF_UNIT[subj].unit} 수로 1회독 더`;
      else {
        const sim = simulateCourseYear(subj, platform);
        const segs2 = courseSlotSegs(sim && sim.slots[ctx.globalSlot2]);
        if (segs2.length) text += ` · 2회전(같은 주차 반복): ${segs2.map((u) => `${u.course.name} ${courseRangeText(u.from, u.to)}`).join(' → ')}`;
        else text += ` · 2회전(같은 주차 반복): 기출·오답 회독`;
      }
    }
    return { subj, platform, now, text };
  }
  function courseRoadmapSnippet(subj) {
    const p = planPlatformFor(subj);
    if (!p) return '';
    const now = courseNow(subj, p);
    if (!now) return '';
    const sel = selectedTeacherOf(subj);
    const pick = sel ? (sel.kind === 'teacher' ? `[선택 ${sel.instructor}] ` : `[선택 ${sel.kind === 'live' ? sel.instructor : '독학 교재 트랙'}] `) : '';
    const rotTag = now.rotDays && now.rotDays.length ? ` · 격일(${now.rotDays.join('·')})` : '';
    if (now.kind === 'course') {
      const it = now.items[0];
      const extra = now.items.length > 1 ? ` 외 ${now.items.length - 1}강좌` : '';
      return `${pick}[${KOR_TAG[p]}] ${it.course.name}${extra} · 총 ${it.course.lectures_total}강 · 하루 ${it.perDay}강 · ${it.course.basis}${rotTag}`;
    }
    if (now.kind === 'units') {
      const isWeak = now.style === 'units_plus';
      if (now.style === 'units' || isWeak) return `${pick}[${KOR_TAG[p]}] ${isWeak ? '기출·실모 회차 + 약점 보강' : '인강 스킵 — 기출·EBS·실모 회차'} · 하루 ${fmt1(now.hours)}h`;
      return `${pick}[${KOR_TAG[p]}] 기출·복습 병행 · 하루 ${fmt1(now.hours)}h`;
    }
    if (now.kind === 'live') return `${pick}[현강 라이브] ${now.slot}회차 · 주 1회 수업 · 하루 ${fmt1(now.hours)}h`;
    const unit = SELF_UNIT[subj].unit;
    return `${pick}[독학] ${unit} ${now.perDay}개/일 · 1주 ${now.weekly}${unit} · 하루 ${fmt1(now.hours)}h`;
  }
  function courseBandPlanHTML(subj, platform, band) {
    if (platform !== 'megastudy' && platform !== 'mimac') return '';
    const plans = subjCoursePlans(subj, platform);
    const map = subjCourseMap(subj, platform);
    const chips = subjectChips(subj);
    const chipIds = chips.filter((c) => c.band === band).map((c) => c.id);
    const rows = [];
    const seen = {};
    chipIds.forEach((cid) => {
      const plan = plans[cid];
      if (!plan) return;
      ['Q1', 'Q2', 'Q3', 'Q4'].forEach((qid) => {
        ((plan.quarters || {})[qid] || []).forEach((id) => {
          if (seen[id]) return; seen[id] = 1;
          const c = map[id]; if (!c) return;
          const q = $quarterById(qid);
          const sp0 = q && q.subperiods && q.subperiods[0];
          const phaseKey = sp0 ? PHASE_BY_SUB[sp0.id] : null;
          const h = phaseKey ? subjHoursAtPhase(subj, phaseKey) : 0;
          const perDay = coursePerDay(h, c.avg_min);
          const days = courseDaysForQuarter(subj, qid);
          const dayCount = days.length || 5;
          rows.push({ cid, qid, c, perDay, weekly: perDay * dayCount, days: dayCount });
        });
      });
    });
    const notes = chipIds.map((cid) => (plans[cid] && plans[cid].why) || (plans[cid] && plans[cid].label) || '').filter(Boolean);
    if (!rows.length) {
      return notes.length ? `<div class="kor-plan" data-testid="kor-plan-${esc(platform)}-${esc(subj)}-${esc(band)}"><div class="kor-top-note">${esc(notes.join(' · '))}</div></div>` : '';
    }
    return `<div class="kor-plan" data-testid="kor-plan-${esc(platform)}-${esc(subj)}-${esc(band)}">
      <div class="kor-plan-head">${esc(SUBJ_NAME[subj])} 강좌별 강수 · 추천 페이스 <span>공식 강좌 페이지 실측(2026-12-22)</span></div>
      ${notes.length ? `<div class="kor-top-note">${notes.map((n) => `왜? ${esc(n)}`).join(' · ')}</div>` : ''}
      ${rows.map((r) => `<div class="kor-row">
        <span class="kor-q">${esc(r.qid)}</span>
        <span class="kor-badge">총 ${r.c.lectures_total}강</span>
        <span class="kor-name">${esc(r.c.instructor)} ${esc(r.c.name)}</span>
        <span class="kor-pace">1주 ${r.weekly}강 (하루 ${r.perDay}강 × ${r.days}일)</span>
        <span class="kor-basis">${esc(r.c.basis)}${r.c.avg_min ? ` · 평균 ${r.c.avg_min}분` : ` · 평균 미표시(${KOR_STD_MIN}분 가정)`}</span>
        ${r.c.why ? `<span class="kor-why">왜 이 강좌? ${esc(r.c.why)}</span>` : ''}
      </div>`).join('')}
      <div class="kor-plan-foot">하루 강 수는 각 분기 기본 시간 배분에 지금 등급·강점/약점 보정을 적용해 계산. 입력을 바꾸면 바로 재계산됩니다. 2028 강좌가 개강 전이면 2027 완강 강수 기준(표기됨). 탐구 1.0h 이하(겨울방학)는 통사·통과 격일 주 3일 기준.</div>
    </div>`;
  }
  function courseSelfPlanHTML(subj, band) {
    const now = courseNow(subj, 'self');
    if (!now) return '';
    const u = SELF_UNIT[subj];
    return `<div class="kor-plan" data-testid="kor-plan-self-${esc(subj)}">
      <div class="kor-plan-head">${esc(SUBJ_NAME[subj])} 독학 페이스 <span>${esc(u.label)}</span></div>
      <div class="kor-row"><span class="kor-badge units">${esc(u.unit)}</span><span class="kor-name">교재·기출 ${esc(u.label.replace(' 기준', ''))}</span><span class="kor-pace">1주 ${now.weekly}${esc(u.unit)} (하루 ${now.perDay}개)</span><span class="kor-basis">${esc(u.one)} · 하루 ${fmt1(now.hours)}h</span></div>
    </div>`;
  }
  function courseLivePlanHTML(subj) {
    const now = courseNow(subj || 'korean', 'live');
    if (!now) return '';
    return `<div class="kor-plan" data-testid="kor-plan-live${subj ? '-' + esc(subj) : ''}">
      <div class="kor-plan-head">${esc(SUBJ_NAME[subj || 'korean'])} 현강 라이브 페이스 <span>회차 기준</span></div>
      <div class="kor-row"><span class="kor-badge units">회차</span><span class="kor-name">현강 라이브 ${now.slot}회차 · 주 1회 수업</span><span class="kor-pace">1주 1회차 + 복습·과제</span><span class="kor-basis">하루 ${fmt1(now.hours)}h 기준</span></div>
    </div>`;
  }
  function courseStepBadgeRow(subj, platform) {
    const now = courseNow(subj, platform);
    if (!now) return '';
    if (now.kind === 'course') {
      const it = now.items[0];
      const extra = now.items.length > 1 ? ` 외 ${now.items.length - 1}강좌` : '';
      const rotTag = now.rotDays && now.rotDays.length ? ` · 격일 ${now.rotDays.join('·')}` : '';
      return `<div class="kor-row" data-testid="kor-step-${esc(platform)}" title="${esc(it.course.why || '')}">
        <span class="kor-badge">총 ${it.course.lectures_total}강</span>
        <span class="kor-name">${esc(it.course.name)}${extra}</span>
        <span class="kor-pace">1주 ${it.weekly}강 (하루 ${it.perDay}강)</span>
        <span class="kor-basis">${esc(it.course.basis)}${it.course.avg_min ? ` · 평균 ${it.course.avg_min}분` : ''}${esc(rotTag)}</span>
      </div>`;
    }
    const rows = courseNowBadgeRows(subj, platform, { compact: true });
    return rows ? `<div class="ss-kor-row">${rows}</div>` : '';
  }
  function stepCourseLineHTML(subj, plats) {
    if (!plats.length) return '';
    const blocks = plats.map((p) => `<div class="ss-kor-block">${courseStepBadgeRow(subj, p)}</div>`).join('');
    return `<div class="ss-kor ${plats.length > 1 ? 'multi' : ''}" data-testid="${subj === 'korean' ? 'step-kor-courses' : 'step-kor-courses-' + esc(subj)}">${blocks}</div>`;
  }

  /* =========================================================
     v5 — 선생님별 실측 커리큘럼 카드 · 직접 선택
     - 강좌명·총 강수·평균 시간은 curriculum_db.json의
       single_platform_curriculums.*.subjects.*.course_lectures.courses
       (메가스터디·대성마이맥 공식 강좌 페이지 실측 203개)만 그대로 사용한다.
     - 선택 저장: state.form.selectedTeachers[subject] = "platform|선생님"
       (selectedPlatformTrack[subject]에 {platform, instructor}로 미러링)
     - 플랫폼은 전 과목 일괄 선택(platform 화면), 선생님은 과목별 선택.
     ========================================================= */
  const TEACHER_DESC = {
    /* ---- 국어 · 메가스터디 ---- */
    '강민철': '기출 분석 [독서]·[문학]·[화·작·언] 3부작을 축으로 새기분까지 밀어붙이는 기출 중심 커리. 강의를 듣고 끝내지 않고 지문에 기준을 남기는 학생에게 맞아. 5등급 이하가 바로 들어가면 강의만 듣고 끝나니 금지.',
    '김동욱': '수국김 → 반응 SWITCH ON → CHECKMATE로 입문부터 기출 체화까지 태우는 중위권 상승 커리. 독해 태도를 잡고 싶은 3~4등급과 노베 입구로 맞아. 수국김을 건너뛰고 CHECKMATE부터 듣지는 마.',
    '김상훈': 'UNESKO + α [독서]·[산문]·[운문]을 5강씩으로 끊어 문학·독서 약점만 짧게 긁는 특강형. 문학이 발목을 잡는 1~2등급 보강용으로 맞아. 풀커리 대신 쓰는 카드라 노베가 이걸로 시작하면 안 돼.',
    '박석준': '기출 시작 [독·작]·[문학]·[화·언]으로 기출을 처음부터 제대로 손대는 입문 기출 커리. 기출을 한 번도 제대로 돌리지 않은 3~5등급에게 맞아. 1등급이 다시 들을 필요는 없어.',
    '윤지영': '수능개념구축 독서(현장압축ver.) 12강으로 개념 구멍만 압축해서 메우는 단강. 독서 개념이 비어 있는 5등급 이하 입구로 맞아. 이거 하나로 국어 전체를 덮으려 하면 안 돼.',
    /* ---- 국어 · 대성마이맥 ---- */
    '김승리': '올오카 Origin → Frame → T.1.M을 1년 축으로 가는 행동 강령형 독해 커리. 독해 틀을 하나로 고정하고 싶은 2~4등급에게 맞아. 강령만 외우고 지문에 안 적용하면 소용없어. 평균 강의시간이 표시되지 않아 페이스는 45분 가정으로 계산해.',
    '홍지운': '구원의 서막 문해(3강)·문학(4강)·언어(6강)로 국어 입구만 짧게 쓸어주는 입문 커리. 노베가 올오카로 직행하기 전에 문해·문학·언어 감각을 붙이는 데 맞아. 단독으로 1년을 덮는 카드는 아니야.',
    /* ---- 수학 · 메가스터디 ---- */
    '현우진': 'NOBAE·시발점으로 기초부터 세우고 수분감·뉴런·드릴제로로 이어지는 메가 대표 풀커리. 개념을 끝낸 뒤 실전 개념과 기출 4점을 정복하려는 1~3등급에게 맞아. 5등급 이하가 뉴런·드릴부터 직행하면 3월에 접어.',
    '김기현': 'FOUNDATION·KICK-OFF → IDEA → 기출생각집 4점으로 쌓는 개념·기출 커리. 조건 해석을 통째로 체화하고 싶은 2~4등급에게 맞아. 1등급이 기초 강좌부터 다시 타면 시간 낭비야.',
    '민동휘': 'FOLLOW·RUNUP → 동휘보감 기출시작·기출완성으로 대수 단원을 차근차근 밀어주는 커리. 대수 기초가 흔들리는 3~4등급에게 맞아. 대수만 담고 있어 미적분·확률과통계는 다른 교재와 병행해야 해.',
    '엄소연': 'MONO → TRI → 닷제로백으로 대수 단원을 개념·적용·N제까지 3단으로 끊는 커리. 대수 개념은 있는데 문제에서 막히는 2~3등급에게 맞아. 대수 전용이라 다른 단원은 따로 챙겨야 해.',
    '김성은': '시작하는 불꽃개념 → 무불개 → 시작하는 기출100제로 대수 입구를 밟는 커리. 대수 개념이 처음인 4~5등급에게 맞아. 대수만 담고 있어서 미적분·확률과통계는 별도 계획이 필요해.',
    /* ---- 수학 · 대성마이맥 ---- */
    '한석원': '알파테크닉 → 생각의질서로 교과서적인 정석 풀이를 밀어주는 커리. 풀이를 정석으로 세우고 싶은 1~3등급에게 맞아. 진도가 느린 편이라 마감 페이스를 먼저 재야 해.',
    '이미지': '세젤쉬 → 미친개념으로 개념을 친절하게 설명하는 대성 개념 라인. 개념 설명이 필요한 3~5등급에게 맞아. 강좌 수가 많아 셋을 다 챙기면 진도가 밀려.',
    '정병호': 'Ace Of Base → 기출 마그마로 수식·논리 중심으로 밀어붙이는 커리. 계산·논리를 실전 단계로 올리고 싶은 1~2등급에게 맞아. 개념이 비어 있으면 받아치기 힘들어.',
    '정상모': 'Reborn·NEW All in One → NEW 기출력, 그리고 첫수학 공통수학1·2까지 있는 커리. 약점 단원을 집중 보완하려는 2~4등급에게 맞아. 강좌가 11개라 다 들으려면 1년 계획이 있어야 해.',
    '차영진': '첫 수 개념 → 수읽기로 개념 뒤에 문제 읽는 법까지 붙이는 커리. 4~5등급이 개념을 다시 세울 때 맞아. 수읽기는 80강씩이라 시간 배분을 크게 잡아먹어.',
    '주예지': '오픈런 공통수학1·레디 → 오픈런으로 공통수학·대수·미적분Ⅰ·확률과통계를 천천히 밟는 노베용 커리. 중학 수학부터 다시 세워야 하는 5등급 이하에게 맞아. 진도가 느리니 조급해하지 마.',
    '손승연': '손바닥 → 절대개념 [손절]로 대수만 짧게 떼는 단기 개념 커리. 대수 한 단원이 급한 학생에게 맞아. 수능 범위 전체를 덮는 커리는 아니라 보조용으로 써야 해.',
    /* ---- 영어 · 메가스터디 ---- */
    '김지영': 'V 올인원·베이직 → V 단어로 어휘·구문을 한 번에 잡는 커리. 2등급 경계에서 어휘·구문을 유지하고 싶은 학생에게 맞아. 이거만 들으면 유형·실모 감각이 부족해질 수 있어서 주간 실모는 따로 돌려.',
    '김기철': 'NO BASE 문장 해석 끝내기 → 문장 해석의 완성으로 문장 뼈대부터 세우는 구문 커리. 문장이 잘 안 읽히는 3~5등급에게 맞아. 독해 유형 강좌는 따로 없으니 기출·유형서를 병행해야 해.',
    '또선생': 'VOCA → 구문 → 점진적 독해 → 매뉴얼 코어·주제/제목·순서/삽입·빈칸까지 8개 강좌로 촘촘하게 이어지는 커리. 어휘·구문·유형을 한 줄로 밟고 싶은 3~4등급에게 맞아. VOCA는 6분짜리 짧은 강이라 매일 루틴으로 소화해야 해.',
    '오렌지': 'OST·VOCAful·G.PT → REMASTER 수능 독해로 어휘에서 독해까지 올라가는 커리. 기출 독해를 처음 돌리는 2~4등급에게 맞아. 실전 모의·파이널은 따로 챙겨야 해.',
    '김선덕': '읽 → 해석학 기본·해석학 → 도슨트로 읽고 해석하는 힘에 집중하는 커리. 긴 문장 해석이 약한 2~4등급에게 맞아. 유형별 문제 풀이는 실모로 직접 보완해야 해.',
    /* ---- 영어 · 대성마이맥 ---- */
    '이명학': '일리 → Syntax 1.0 → R`gorithm → Read N` Logic → 수능루틴으로 이어지는 구문·독해 풀커리. 구문에서 문제 해결력까지 한 줄로 올리고 싶은 1~4등급에게 맞아. 일리부터 다 들으면 진도가 길어지니 등급에 따라 입구를 조절해.',
    '션티': 'KISSTART·KISSAVE·Frequency·ABPS VOCA로 어휘·구문·독해를 반복하는 커리. 매일 루틴과 반복 암기를 지킬 수 있는 학생에게 맞아. KISSAVE 18강·매달 KISS 100강처럼 분량이 커서 루틴을 못 지키면 밀려.',
    '이영수': '0 gram & 0 voca → 유베 가는 길 → 구문 20수 Air로 어휘·문법·구문을 차근차근 밟는 커리. 노베·4~5등급이 입구로 타기 좋아. 상위 등급에겐 진도가 느릴 수 있어.',
    '하지웅': 'Pre 구문 시그널 → 구문 시그널 → Reading Base로 구문부터 지문 읽기까지 가는 커리. 구문이 처음인 4~5등급에게 맞아. 강좌 수가 적어 1년 전체를 맡기기엔 양이 적어.',
    '고연승': 'Surfing Starter → Consensus → Push-Up [기본편]으로 어휘·개념·유형을 쌓는 커리. 3~4등급이 기초를 단단히 하고 싶을 때 맞아. 상위 등급용 파이널 강좌는 없어.',
    /* ---- 통합사회 · 메가스터디 ---- */
    '최적': '과학적 통합사회의 시작 → SKILLER 개념완성으로 구조화·도식화를 밀어주는 통사 대표 커리. 개념을 도식으로 정리해 기출·N제로 넘어가려는 1~3등급에게 맞아. 5등급 이하가 이걸로 바로 시작하면 개념이 남지 않아.',
    '이다지': '핵심테마7 다지기 → 이다지도 끌리는 통합사회 개념완성으로 핵심 테마부터 잡는 커리. 개념 뼈대를 친절하게 잡아야 하는 2~4등급에게 맞아. 문제 풀이·N제는 따로 붙여야 해.',
    '어준규&이기상': '이것이 시작이다 → 이것이 진짜 개념이다로 융합형 개념을 밟는 커리. 3~4등급이 융합형을 보완할 때 맞아. 두 강좌가 28~36강이라 개념을 돌린 뒤 기출을 별도로 이어야 해.',
    '윤성훈': '불후의 명강 개념완성 → 명불허전 N제특강으로 개념과 변별 단원 N제를 한 번에 가는 커리. 1~2등급이 N제로 변별 단원을 잡을 때 맞아. 노베가 바로 들어가면 개념이 얇아져.',
    '김종익': '잘 생긴 개념완성(42강) → 스피드 33한 개념(28강)으로 개념을 한 번에 정리하는 커리. 3~4등급이 개념 강좌 1회독을 돌릴 때 맞아. 스피드 33한 개념은 15분 짧은 강이라 복습 없이 넘기면 휘발돼.',
    'NEXtUS': 'NEXtUS 개념완성 TRIIINITY → 기초 특강_경제로 개념을 훑고 경제 특강까지 붙이는 커리. 5등급 이하가 입문으로 쓰기 좋아. 기초 특강은 경제만 다뤄서 나머지 단원은 개념완성에 기대야 해.',
    /* ---- 통합사회 · 대성마이맥 ---- */
    '임정환': 'LIM IT 통합사회(스튜디오 ver.) 50강으로 개념을 한 바퀴 도는 커리. 개념을 한 번에 정리하는 입문·중위권에게 맞아. 강좌가 개념 하나라 심화·문제는 따로 붙여야 해.',
    '최여름': 'BLZA SUMMER 1 개념편 → 2 기출편으로 개념과 기출을 같은 순서로 붙이는 커리. 3~4등급이 개념 뒤에 바로 기출을 밀고 싶을 때 맞아. 2 기출편을 개념 없이 단독으로 듣지 마.',
    '최성주': '개념 SOS → 문제포착 → 통린이 구조대로 개념·문제·보충을 3단으로 챙기는 커리. 개념이 흔들리면서 문제 적용이 안 되는 3~5등급에게 맞아. 강좌가 3개라 셋 다 돌리면 양이 꽤 돼.',
    '안현준': '수능 통합사회, 첫맛 35강으로 처음 맛보는 입문 커리. 통합사회를 처음 시작하는 노베에게 맞아. 이거 하나로는 기출·N제까지 못 가니 다음 강의를 꼭 이어야 해.',
    '혁명': '22개정 통합사회 1·2 개념혁명(29강·57강)으로 개념에 집중하는 커리. 개념을 꼼꼼하게 다지고 싶은 3~5등급에게 맞아. 강의 수가 많아 기출·N제와 병행 페이스를 정해야 해.',
    '손고운': 'SET-UP 통합사회 → TRINITY 통합사회로 개념 입문부터 완성까지 가는 커리. 5등급 이하가 입구를 잡을 때 맞아. TRINITY 50강 이후 문제 풀이는 별도로 붙여야 해.',
    /* ---- 통합과학 · 메가스터디 ---- */
    '배기범': 'AXIS 기본개념 → 기범적 출제N Vol.1 → 기범적 사고로 개념 뒤 N제까지 붙이는 커리. 1~2등급이 개념 1회독 뒤 변별 단원을 잡을 때 맞아. 노베가 바로 들어가면 개념 강도가 세.',
    '한종철': 'BRIDGE → PRIMER → SPARK로 개념을 여러 겹으로 쌓는 커리. 2~4등급이 자료 해석을 올릴 때 맞아. PRIMER 70강·SPARK 20강이라 개념만으로도 분량이 꽤 돼.',
    '장풍': 'ZPedia 기본개념 → 압축개념 → ZPattern N제 → BUILD UP 모의고사로 개념·N제·모의까지 한 줄로 가는 커리. 개념이 처음인 3~5등급에게 맞아. BUILD UP 모의는 5강뿐이라 실전 감각은 부족할 수 있어.',
    '고석용': '베테랑의 개념완성 60강으로 통합과학 개념을 한 번에 정리하는 커리. 3~4등급이 개념 1회독을 돌릴 때 맞아. 이 강좌 하나만 있어서 기출·N제는 따로 붙여야 해.',
    '정훈구&백호': 'J&B 마스터 개념완성(80강) → 스피드 개념완성(50강)으로 개념을 두 가지 속도로 정리하는 커리. 3~5등급이 처음 배울 때 맞아. 두 강의를 다 들으면 분량이 커서 하나로 집중해.',
    '강민웅': 'STARTER PACK → BOOSTER PACK → SPEED PACK로 개념·실전을 3단으로 끊는 커리. 2~4등급이 개념 뒤 실전으로 올릴 때 맞아. PACK이 3개라 마감 페이스를 미리 잡아야 해.',
    '박지향': '박지향의 개념끝장 56강으로 개념을 끝까지 밀어붙이는 단강 커리. 개념을 한 번에 끝내고 싶은 3~5등급에게 맞아. 이거 하나면 끝이 아니라 기출·N제를 따로 붙여야 해.',
    '정우정': '비긴 개념편 45강으로 통합과학을 처음부터 시작하는 입문 커리. 5등급 이하·노베가 용어부터 잡을 때 맞아. 개념편 하나라 문제 풀이는 별도 커리가 필요해.',
    '함석진': '겨울방학 4대 주제 정복 9강으로 방학 동안 주제만 짧게 훑는 커리. 겨울방학에 감만 잡고 싶은 5등급 이하에게 맞아. 9강이라 1년을 이걸로 덮을 수는 없어.',
    /* ---- 통합과학 · 대성마이맥 ---- */
    '홍준용': 'The GUIDANCE 80강으로 개념을 한 번에 정리하는 커리. 1~2등급이 개념을 빠르게 끝내고 체화·실전으로 갈 때 맞아. 강좌가 하나라 N제·실모는 따로 붙여야 해.',
    '이훈식': '개념 테크트리 → 개념 테크트리×기출 테크트리로 개념과 기출을 한 번에 밟는 커리. 2~4등급이 자료 해석을 올릴 때 맞아. 개념 60강 + 기출 100강이라 분량이 커서 페이스를 정해야 해.',
    '방인혁': 'The Fundamentals 70강으로 개념완성을 밀어주는 커리. 3~4등급이 개념 1회독을 돌릴 때 맞아. 개념 하나라 기출·도식 강좌를 따로 붙여야 해.',
    '엄기은': 'WORD : 단어가 읽힌다(154강) → CONTEXT : 개념이 읽힌다(80강)로 단어부터 개념까지 밟는 커리. 5등급 이하가 용어·문장부터 잡을 때 맞아. WORD 154강은 분량이 커서 페이스를 현실적으로 잡아야 해.',
    '김태영': '통과몰입 개념완성 50강으로 개념에 몰입시키는 커리. 5등급 이하가 개념 입구로 쓰기 좋아. 개념 하나라 기출·모의는 따로 챙겨야 해.',
    '신영철': 'BACKBONE(78강) → BACKBONE TRAINING(40강)으로 개념과 훈련을 2단으로 붙이는 커리. 노베가 개념·적용을 같이 가져가고 싶을 때 맞아. 118강이라 1년 페이스를 미리 짜야 해.',
    '정성태': 'Visual Schema 개념완성 → Visual Schema 기출의 도식으로 개념을 도식화해 기출에 그대로 붙이는 커리. 3~4등급이 자료 해석을 도식으로 잡을 때 맞아. 개념 없이 기출의 도식부터 듣지 마.',
    '정석준': '생각 SEASON ZERO → ENCODE 기본개념 → CROSS OUT 심화개념으로 감각·개념·심화를 3단으로 끊는 커리. 3~5등급이 개념을 처음부터 밟을 때 맞아. SEASON ZERO 15강은 입구용이라 개념완성 대체가 아니야.'
  };

  /* DB 등록순이 곧 커리 순서가 아닌 선생님만 공식 라벨·트랙 순서대로 정렬 */
  const TEACHER_COURSE_ORDER = {
    '한종철': ['hjc_bridge', 'hjc_primer', 'hjc_spark'],
    '정석준': ['jsj_zero', 'jsj_encode', 'jsj_crossout'],
    '어준규&이기상': ['aj_start', 'aj_concept'],
    '주예지': ['jyj_openrun_gong1', 'jyj_openrun_dae', 'jyj_ready_dae', 'jyj_ready_mi', 'jyj_ready_hw']
  };

  function parseTeacherKey(key) {
    const s = String(key || '');
    const i = s.indexOf('|');
    if (i <= 0) return null;
    return { platform: s.slice(0, i), instructor: s.slice(i + 1) };
  }
  function teacherKeyOf(platform, instructor) { return platform + '|' + instructor; }

  function teacherListFor(subj, platform) {
    if (platform !== 'megastudy' && platform !== 'mimac') return [];
    const d = subjCourseData(subj, platform);
    const out = [];
    const by = {};
    ((d && d.courses) || []).forEach((c) => {
      if (!by[c.instructor]) {
        by[c.instructor] = { platform, instructor: c.instructor, courses: [] };
        out.push(by[c.instructor]);
      }
      by[c.instructor].courses.push(c);
    });
    out.forEach((t) => {
      const ord = TEACHER_COURSE_ORDER[t.instructor];
      if (!ord) return;
      const rank = (c) => { const i = ord.indexOf(c.id); return i < 0 ? 999 : i; };
      t.courses.sort((a, b) => rank(a) - rank(b));
    });
    return out;
  }

  function teacherOrderText(courses) {
    const shorts = courses.map((c) => c.short || c.name);
    const dedup = shorts.filter((s, i) => {
      const bare = s.replace(/\s*\(\d{4}\)\s*$/, '').trim();
      return !(bare !== s && shorts.indexOf(bare) >= 0 && shorts.indexOf(bare) !== i);
    });
    return dedup.join(' → ');
  }

  /* 현재 등급·세부 상태(칩) 기준 선생님 추천 순위 — 1순위를 맨 위에 둔다 */
  function teacherRanking(subj, platform, chip) {
    const teachers = teacherListFor(subj, platform);
    const names = teachers.map((t) => t.instructor);
    const score = {};
    names.forEach((n) => { score[n] = 0; });
    const plans = subjCoursePlans(subj, platform);
    const map = subjCourseMap(subj, platform);
    const plan = (plans && chip && plans[chip.id]) || null;
    const planIns = [];
    if (plan) {
      ['Q1', 'Q2', 'Q3', 'Q4'].forEach((qid) => {
        ((plan.quarters || {})[qid] || []).forEach((id) => {
          const c = map[id];
          if (c && names.indexOf(c.instructor) >= 0 && planIns.indexOf(c.instructor) < 0) planIns.push(c.instructor);
        });
      });
    }
    planIns.forEach((n, i) => { score[n] += 100 - i * 10; });
    const pc = DB.single_platform_curriculums[platform];
    const bandObj = (pc && pc.subjects && pc.subjects[subj] && pc.subjects[subj].bands && pc.subjects[subj].bands[chip.band]) || {};
    String(bandObj.instructor || '').replace(/\([^)]*\)/g, '').split('/').forEach((raw, i) => {
      const n = raw.trim();
      if (!n) return;
      const hit = names.find((x) => x === n || x.indexOf(n) >= 0 || n.indexOf(x) >= 0);
      if (hit) score[hit] += 60 - i * 5;
    });
    const hint = (chip.platform_hint && chip.platform_hint[platform]) || '';
    names.forEach((n) => { if (hint.indexOf(n) >= 0) score[n] += 30; });
    const label = (plan && plan.label) || '';
    names.forEach((n) => { if (label.indexOf(n) >= 0) score[n] += 20; });
    return teachers.map((t, i) => ({ platform, instructor: t.instructor, courses: t.courses, score: score[t.instructor] || 0, idx: i }))
      .sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
  }

  function selectedTeacherOf(subj) {
    const raw = state.form && state.form.selectedTeachers ? state.form.selectedTeachers[subj] : null;
    if (typeof raw !== 'string') return null;
    const p = parseTeacherKey(raw);
    if (!p) return null;
    if (platformsOf(state.form).indexOf(p.platform) < 0) return null;
    if (p.platform === 'megastudy' || p.platform === 'mimac') {
      const t = teacherListFor(subj, p.platform).find((x) => x.instructor === p.instructor);
      if (!t) return null;
      return { key: raw, platform: p.platform, instructor: p.instructor, kind: 'teacher', courses: t.courses };
    }
    if (p.platform === 'live' || p.platform === 'self') {
      return { key: raw, platform: p.platform, instructor: p.instructor, kind: p.platform };
    }
    return null;
  }

  function applyTeacherSelection(subj, key) {
    const f = state.form;
    if (!f.selectedTeachers || typeof f.selectedTeachers !== 'object') f.selectedTeachers = {};
    if (!f.selectedPlatformTrack || typeof f.selectedPlatformTrack !== 'object') f.selectedPlatformTrack = {};
    if (key) {
      const p = parseTeacherKey(key);
      f.selectedTeachers[subj] = key;
      f.selectedPlatformTrack[subj] = p ? { platform: p.platform, instructor: p.instructor } : null;
    } else {
      delete f.selectedTeachers[subj];
      delete f.selectedPlatformTrack[subj];
    }
  }
  function clearTeacherSelections() {
    state.form.selectedTeachers = {};
    state.form.selectedPlatformTrack = {};
  }

  /* 고른 선생님 한 명의 실측 강좌만으로 1년 분기 배분(DB 등록/공식 순서 그대로 4분기 균등 분배) */
  function teacherPlanFor(subj, platform, instructor) {
    const t = teacherListFor(subj, platform).find((x) => x.instructor === instructor);
    if (!t || !t.courses.length) return null;
    const courses = t.courses;
    const qids = ['Q1', 'Q2', 'Q3', 'Q4'];
    const n = courses.length;
    const base = Math.floor(n / 4);
    let rem = n % 4;
    const quarters = {};
    let k = 0;
    qids.forEach((q) => {
      const size = base + (rem > 0 ? 1 : 0);
      if (rem > 0) rem--;
      quarters[q] = courses.slice(k, k + size).map((c) => c.id);
      k += size;
    });
    return { style: 'course', label: courses.map((c) => c.short || c.name).join(' → '), teacher: instructor, quarters };
  }

  /* 과목별 기준 플랫폼: 그 과목에서 직접 고른 선생님이 있으면 그 플랫폼, 없으면 전 과목 일괄 플랫폼 */
  function planPlatformFor(subj) {
    const sel = subj ? selectedTeacherOf(subj) : null;
    if (sel) return sel.platform;
    return koreanPlanPlatform();
  }
  function subjectPlatformLabel(subj) {
    const sel = subj ? selectedTeacherOf(subj) : null;
    if (sel) return (sel.kind === 'teacher' ? sel.instructor + ' · ' : '') + (PLATFORM_LABEL[sel.platform] || sel.platform);
    return '';
  }

  /* ---------- v5 과목 화면 조각 ---------- */
  function chipLevelKey(subj, chip) {
    if (subj === 'korean' || subj === 'math') {
      if (chip.id === 'solid1' || chip.id === 'weak1') return '1';
    }
    return chip.id;
  }
  function gradeLevelsFor(subj) {
    if (subj === 'korean') return [{ key: '1', label: '1등급' }, { key: '2', label: '2등급' }, { key: '34', label: '3~4등급' }, { key: 'low', label: '5등급 이하' }, { key: 'unknown', label: '모름·노베' }];
    if (subj === 'math') return [{ key: '1', label: '1등급' }, { key: '23', label: '2~3등급' }, { key: '45', label: '4~5등급' }, { key: 'low', label: '6등급 이하·노베' }];
    return [{ key: '1', label: '1등급' }, { key: '2', label: '2등급' }, { key: '34', label: '3~4등급' }, { key: 'low', label: '5등급 이하' }, { key: 'unknown', label: '모름·노베' }];
  }
  function chipsForLevel(subj, levelKey) {
    return subjectChips(subj).filter((c) => chipLevelKey(subj, c) === levelKey);
  }

  /* 등급 칩 영역: 지금 등급의 세부 칩(2개일 때만) + 다른 등급은 등급 이름만 흐리게 */
  function v5GradeBarHTML(subj, chip) {
    const curKey = chipLevelKey(subj, chip);
    const detail = chipsForLevel(subj, curKey);
    if (detail.length <= 1) return '';
    const chips = detail.map((c) => `<button type="button" class="v5-chip ${c.id === chip.id ? 'on' : ''}" data-action="set-chip" data-subj="${subj}" data-chip="${esc(c.id)}" data-testid="chip-${subj}-${esc(c.id)}" aria-pressed="${c.id === chip.id}">${esc(c.label)}</button>`).join('');
    const others = gradeLevelsFor(subj).filter((l) => l.key !== curKey).map((l) => `<span class="v5-grade-other">${esc(l.label)}</span>`).join('');
    return `<div class="v5-grades" data-testid="v5-grades-${subj}">
      <div class="v5-chips" role="group" aria-label="${esc(SUBJ_NAME[subj])} 세부 상태 선택">${chips}</div>
      <div class="v5-grade-others" aria-label="다른 등급">${others}</div>
    </div>`;
  }

  function v5TeacherCardHTML(subj, platform, t, i, isRec, isSel) {
    const key = teacherKeyOf(platform, t.instructor);
    const desc = TEACHER_DESC[t.instructor] || `${SUBJ_NAME[subj]} 공식 강좌 ${t.courses.length}개가 실측 저장된 선생님입니다. 등급·세부 상태를 바꾸면 추천 순서가 바뀝니다.`;
    const order = teacherOrderText(t.courses);
    const courseRows = t.courses.map((c) => `
      <li class="tcourse">
        <div class="tcourse-name">${esc(c.name)}</div>
        <div class="tcourse-meta">
          <span class="tcourse-badge">총 ${esc(c.lectures_total)}강</span>
          <span>${c.avg_min ? `평균 ${esc(c.avg_min)}분` : `평균 시간 미표시(${KOR_STD_MIN}분 가정)`}</span>
          <span class="tcourse-basis">${esc(c.basis || '')}</span>
        </div>
        ${/개강 전|제작 중|예정|변동|기준/.test(c.status || '') ? `<div class="tcourse-status">${esc(c.status)}</div>` : ''}
      </li>`).join('');
    return `<article class="tcard ${isSel ? 'is-selected' : ''}" data-testid="teacher-card-${subj}-${platform}-${i}" data-instructor="${esc(t.instructor)}">
      <div class="tcard-head">
        <div class="tcard-who">
          <h3 class="tcard-name">${esc(t.instructor)}</h3>
          <span class="iplat-badge p-${platform}">${esc(PLATFORM_LABEL[platform])}</span>
          ${isRec ? `<span class="tcard-rec" data-testid="rec-${subj}-${platform}-${i}">1순위 추천</span>` : ''}
        </div>
        ${isSel ? `<span class="tcard-mark" data-testid="selected-mark-${subj}-${platform}-${i}">${I.check}<span>선택됨</span></span>` : ''}
      </div>
      <p class="tcard-desc">${esc(desc)}</p>
      <div class="tcard-cur">
        <div class="tcard-cur-head"><span>실측 커리큘럼 · 공식 강좌 ${t.courses.length}개</span><span>공식 강좌 페이지 실측(2026-12-22)</span></div>
        <div class="tcard-order"><span class="lbl">핵심 순서</span>${esc(order)}</div>
        <ul class="tcard-courses">${courseRows}</ul>
      </div>
      <button type="button" class="tcard-pick ${isSel ? 'on' : ''}" data-action="pick-teacher" data-subj="${subj}" data-key="${esc(key)}" data-testid="pick-teacher-${subj}-${platform}-${i}" aria-pressed="${isSel}">
        ${isSel ? `${I.check}<span>선택됨 — 다시 누르면 해제</span>` : '<span>이 선생님 선택</span>'}
      </button>
    </article>`;
  }

  function v5TeacherPlatformHTML(subj, chip, platform) {
    const ranked = teacherRanking(subj, platform, chip);
    const rec = ranked[0] || null;
    const sel = selectedTeacherOf(subj);
    const selectedKey = (sel && sel.platform === platform) ? sel.key : null;
    const plans = subjCoursePlans(subj, platform);
    const plan = plans ? plans[chip.id] : null;
    const isSkip = plan && (plan.style === 'units' || plan.style === 'units_plus');
    let html = '';
    if (isSkip) {
      html += `<div class="v5-tnote" data-testid="v5-skip-note-${subj}">지금 진단(${esc(chip.label)})은 ${plan.style === 'units' ? '인강 스킵 — 기출·EBS·실모 회차' : '기출·실모 + 약점 보강 특강'}가 1순위 추천입니다. 인강을 들어야 한다면 아래 선생님 중 한 명을 고르세요.</div>`;
    }
    if (platform === 'megastudy' && subj === 'english') {
      html += `<div class="v5-tnote" data-testid="v5-jojs-note">조정식은 2028 온라인 강좌 운영 중단 — 교재(월간 조정식·TDYD)만 판매 중이라 공식 강좌 카드에서 빠집니다.</div>`;
    }
    if (selectedKey) {
      const who = sel.kind === 'teacher' ? `${sel.instructor} · ${PLATFORM_LABEL[sel.platform]}` : sel.instructor;
      html += `<div class="v5-picked" data-testid="v5-picked-${subj}"><span class="v5-picked-k">이 과목 선택</span><b>${esc(who)}</b><button type="button" class="v5-picked-x" data-action="pick-teacher" data-subj="${subj}" data-key="${esc(selectedKey)}" data-testid="v5-unpick-${subj}">선택 해제</button></div>`;
    }
    html += ranked.map((t, i) => v5TeacherCardHTML(subj, platform, t, i, !!rec && rec.instructor === t.instructor, selectedKey === teacherKeyOf(platform, t.instructor))).join('');
    return html;
  }

  function v5LiveCardsHTML(subj, chip) {
    const pc = DB.single_platform_curriculums.live;
    const lb = (pc.live_by_subject_band || {})[chip.band] || (pc.live_by_subject_band || {}).mid || {};
    const lines = liveSubjectLines(subj);
    const recText = (lb.recommended || []).join(' ');
    const keys = Object.keys(pc.providers || {});
    const keyWord = { russel_live: '러셀', daeinra: '대성인라이브', sidae_live: '시대인재', offline_hakwon: '강남대성' };
    const sel = selectedTeacherOf(subj);
    let html = `<div class="v5-tnote" data-testid="v5-live-band-${subj}"><b>현강 라이브</b> — ${esc(lb.why || '')}</div>`;
    if (/비추천/.test(recText)) html += `<div class="v5-tnote">지금 진단(${esc(chip.label)})은 라이브 비추천 — 인강 패스·교재 중심이 1순위입니다. 그래도 라이브를 고른다면 아래 트랙 중 하나를 고르세요.</div>`;
    html += lines.map((l, i) => {
      const provKey = keys.find((k) => pc.providers[k].name === l.name) || '';
      const key = teacherKeyOf('live', l.name);
      const on = sel && sel.key === key;
      const isRec = provKey && recText.indexOf(keyWord[provKey] || '\u0000') >= 0;
      return `<article class="tcard ${on ? 'is-selected' : ''}" data-testid="teacher-card-${subj}-live-${i}">
        <div class="tcard-head">
          <div class="tcard-who">
            <h3 class="tcard-name tcard-name-sm">${esc(l.name)}</h3>
            <span class="iplat-badge p-live">현강 라이브</span>
            ${isRec ? '<span class="tcard-rec">1순위 추천</span>' : ''}
          </div>
          ${on ? `<span class="tcard-mark">${I.check}<span>선택됨</span></span>` : ''}
        </div>
        <p class="tcard-desc">${esc(l.operator || '')}${l.operator ? ' · ' : ''}${esc(SUBJ_NAME[subj])} 라인업: ${esc((l.names || []).join(' · '))}. 실시간 수업 고정 시간표라 출결·과제 관리가 필요할 때 맞아. 영상 다시보기만으로는 관리 효과가 없고, 지역 캠퍼스가 없으면 이용이 어려워.</p>
        <div class="tcard-cur">
          <div class="tcard-cur-head"><span>현강 라이브 트랙</span><span>회차 기준 · 주 1회 수업</span></div>
          <div class="tcard-order"><span class="lbl">라인업</span>${esc((l.names || []).join(' · '))}</div>
        </div>
        <button type="button" class="tcard-pick ${on ? 'on' : ''}" data-action="pick-teacher" data-subj="${subj}" data-key="${esc(key)}" data-testid="pick-teacher-${subj}-live-${i}" aria-pressed="${on}">
          ${on ? `${I.check}<span>선택됨 — 다시 누르면 해제</span>` : '<span>이 트랙 선택</span>'}
        </button>
      </article>`;
    }).join('');
    return html;
  }

  function v5SelfCardHTML(subj, chip) {
    const pc = DB.single_platform_curriculums.self;
    const bands = pc.subjects && pc.subjects[subj] && pc.subjects[subj].bands ? pc.subjects[subj].bands : {};
    const pb = bands[chip.band] || bands.mid || bands[Object.keys(bands)[0]] || {};
    const list = (pb.textbooks || pb.track || []);
    const key = teacherKeyOf('self', '교재·기출 트랙');
    const sel = selectedTeacherOf(subj);
    const on = sel && sel.key === key;
    return `<article class="tcard ${on ? 'is-selected' : ''}" data-testid="teacher-card-${subj}-self-0">
      <div class="tcard-head">
        <div class="tcard-who"><h3 class="tcard-name tcard-name-sm">교재·기출 트랙</h3><span class="iplat-badge p-self">독학</span></div>
        ${on ? `<span class="tcard-mark">${I.check}<span>선택됨</span></span>` : ''}
      </div>
      <p class="tcard-desc">패스 없이 교재·기출·EBS 연계교재로 혼자 돌리는 트랙. 자기주도가 되고 비용을 최소화하고 싶은 학생에게 맞아. 완강률이 무너지면 그대로 흐지부지되니 주간 체크리스트로 강제성을 붙여.</p>
      <div class="tcard-cur">
        <div class="tcard-cur-head"><span>${esc(SUBJ_NAME[subj])} 실측 교재 트랙</span><span>${esc(pb.why || '교재·기출·EBS 연계교재 중심')}</span></div>
        <div class="tcard-order"><span class="lbl">핵심 순서</span>${esc(list.join(' → '))}</div>
        <ul class="tcard-courses">${list.map((b) => `<li class="tcourse"><div class="tcourse-name">${esc(b)}</div></li>`).join('')}</ul>
      </div>
      <button type="button" class="tcard-pick ${on ? 'on' : ''}" data-action="pick-teacher" data-subj="${subj}" data-key="${esc(key)}" data-testid="pick-teacher-${subj}-self-0" aria-pressed="${on}">
        ${on ? `${I.check}<span>선택됨 — 다시 누르면 해제</span>` : '<span>이 트랙 선택</span>'}
      </button>
    </article>`;
  }

  function v5TeacherSectionInner(subj, chip, plats) {
    if (!plats.length) return `<div class="v5-empty">플랫폼을 먼저 골라야 선생님·트랙 후보를 보여드려요.</div>`;
    return plats.map((p) => {
      if (p === 'megastudy' || p === 'mimac') return v5TeacherPlatformHTML(subj, chip, p);
      if (p === 'live') return v5LiveCardsHTML(subj, chip);
      return v5SelfCardHTML(subj, chip);
    }).join('');
  }

  function v5SubjectStepHTML(subj, idx) {
    const chip = findChip(subj, state.chips[subj]);
    if (!chip) return '';
    const time = subjectTimeInfo(subj);
    const isInq = subj === 'social' || subj === 'science';
    const hl = stepHeadline(chip);
    const plats = platformsOf(state.form);
    const plat = plats[0] || '';
    const pathHTML = (chip.path || []).map((p, i) => `<li><span class="ins-step">${i + 1}</span><span>${esc(p)}</span></li>`).join('');
    return `<div class="v5-subject" data-ins-subj="${subj}" data-ins-chip="${chip.id}">
      <section class="card v5-hero">
        <div class="v5-subjrow">
          <span class="subj-mark ${subj}">${SUBJ_MARK[subj]}</span>
          <h2 class="v5-subjname">${esc(SUBJ_NAME[subj])}</h2>
          <span class="v5-band">${esc(chip.label)}</span>
          ${isInq ? '<span class="tag tag-notice">2028 신설 · 공지 확인 필요</span>' : ''}
        </div>
        <div class="v5-platline">
          <span class="v5-platlabel">전 과목 일괄 플랫폼</span>
          <span class="iplat-badge p-${esc(plat)}">${esc(PLATFORM_LABEL[plat] || '미선택')}</span>
          <button type="button" class="v5-platbtn" data-action="go-platform" data-testid="v5-change-platform">플랫폼 바꾸기</button>
        </div>
        <div class="v5-diag ${hl.tight ? 'tight' : ''}" data-testid="v5-diagnosis-${subj}">${esc(hl.text)}</div>
        ${v5GradeBarHTML(subj, chip)}
        <div class="v5-time" data-testid="ins-time-${subj}">
          ${I.clock.replace('<svg', '<svg style="width:18px;height:18px;flex:none;color:var(--blue)"')}
          <b>${esc(time.main)}</b><span>${esc(time.sub)}</span>
          ${chip.time_note ? `<span class="v5-timenote">${esc(chip.time_note)}</span>` : ''}
        </div>
        <details class="v5-more">
          <summary>이 등급 추천 경로 · 추천 교재 · 주의점 펼쳐보기</summary>
          <div class="v5-morebody">
            <div class="v5-more-label">추천 경로</div>
            <ol class="ins-path">${pathHTML}</ol>
            <div class="v5-more-label">추천 교재</div>
            <div class="book-chips">${(chip.books || []).map((b) => `<span class="book-chip">${esc(b)}</span>`).join('')}</div>
            ${(chip.watch || []).length ? `<div class="v5-more-label">주의점</div><div class="tag-row">${chip.watch.map((w) => `<span class="tag tag-coral">${esc(w)}</span>`).join('')}</div>` : ''}
            ${chip.sub ? `<p class="v5-moresub">${esc(chip.sub)}</p>` : ''}
          </div>
        </details>
      </section>
      <section class="v5-tsec" data-testid="v5-candidates-${subj}">
        <div class="v5-tsec-title">${esc(SUBJ_TAB[subj])} 커리큘럼 트랙 후보 — 하나를 고르세요</div>
        <div class="v5-tsec-sub">지금 진단 기준 1순위 추천을 맨 위에 표시했습니다. 카드를 누르면 총정리본·로드맵·주간 체크리스트·인쇄에 바로 반영됩니다.</div>
        ${v5TeacherSectionInner(subj, chip, plats)}
      </section>
    </div>`;
  }

  /* ---------- v5 플랫폼 일괄 선택 화면 ---------- */
  function platformLineupPreview(p) {
    if (p === 'megastudy' || p === 'mimac') {
      return SUBJ_KEYS.map((s) => {
        const ins = teacherListFor(s, p).map((t) => t.instructor);
        return `<div class="pcard-lrow"><b>${SUBJ_TAB[s]}</b><span>${esc(ins.join(' · '))}</span></div>`;
      }).join('');
    }
    if (p === 'live') {
      const prov = Object.values(DB.single_platform_curriculums.live.providers || {}).map((x) => x.name);
      return `<div class="pcard-lrow"><b>운영처</b><span>${esc(prov.join(' · '))}</span></div><div class="pcard-lrow"><b>과목별</b><span>과목 화면에서 운영처·선생님 트랙 카드를 골라요</span></div>`;
    }
    return `<div class="pcard-lrow"><b>국·수·영·통사·통과</b><span>과목별 교재·기출·EBS 연계교재 트랙 (등급별 교재 목록 제공)</span></div>`;
  }

  function renderPlatformPicker() {
    const f = state.form;
    const cur = platformsOf(f);
    const opts = DB.platform_options || [];
    const cards = opts.map((o) => {
      const p = o.value;
      const isCur = cur.length === 1 && cur[0] === p;
      return `<article class="pcard ${isCur ? 'is-cur' : ''}" data-testid="platform-card-${p}">
        <div class="pcard-head">
          <h3 class="pcard-name">${esc(o.label)}</h3>
          <span class="pcard-type">${esc(o.type || '')}</span>
          ${isCur ? '<span class="pcard-cur">입력에서 고른 값</span>' : ''}
        </div>
        <p class="pcard-summary">${esc(o.summary || '')}</p>
        <div class="pcard-lineup">${platformLineupPreview(p)}</div>
        <div class="pcard-best"><b>이런 학생에게</b> ${esc((o.best_for || []).join(' · '))}</div>
        <div class="pcard-price">${esc(o.price_hint || '')}</div>
        <button type="button" class="pcard-btn btn btn-primary" data-action="pick-platform" data-value="${p}" data-testid="pick-platform-${p}">${esc(o.label)}로 전 과목 시작 ${I.arrow}</button>
      </article>`;
    }).join('');
    $('#main').innerHTML = `<div class="v5-flow platform-flow" data-testid="platform-screen">
      <header class="v5-top no-print">
        <div class="v5-progress"><i style="width:100%"></i></div>
        <div class="v5-toprow">
          <button type="button" class="v5-backbtn" data-action="go-input" data-testid="platform-back">${I.back}<span>입력으로</span></button>
          <span class="v5-steplabel">플랫폼 선택</span>
          <span class="v5-steppct">전 과목 일괄</span>
        </div>
      </header>
      <main class="v5-body" id="step-stage">
        <section class="v5-plathead">
          <h1 class="v5-plattitle">어떤 플랫폼으로 갈까요?</h1>
          <p class="v5-platlead">한 번만 고르면 국어·수학·영어·통사·통과 <b>전 과목에 이 플랫폼 하나</b>가 일괄 적용됩니다. 과목마다 따로 묻지 않아요. 선생님은 과목 화면에서 과목별로 바꿀 수 있습니다.</p>
        </section>
        ${cards}
        <div class="v5-platfootnote">EBSi 인강·이투스는 선택지에서 뺐습니다(EBS 수능특강·수완은 교재로만 사용).</div>
      </main>
    </div>`;
  }

  function toast(msg, ms) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), ms || 4600);
  }

  function saveState() {
    try {
      localStorage.setItem('curri_state_v1', JSON.stringify({
        form: state.form, paidPreview: state.paidPreview,
        chips: state.chips, activeSubject: state.activeSubject, platformTab: state.platformTab,
        quarter: state.quarter, subperiod: state.subperiod,
        weekIdx: state.weekIdx, naesinWeekIdx: state.naesinWeekIdx,
        stepIdx: state.stepIdx, flowDone: state.flowDone,
        view: state.view === 'analyzing' ? 'platform' : state.view
      }));
    } catch (e) { /* 저장 막혀도 화면은 돌아감 */ }
  }
  function loadState() {
    try {
      const raw = localStorage.getItem('curri_state_v1');
      if (!raw) return;
      const s = JSON.parse(raw);
      if (s.form && typeof s.form === 'object') {
        const orig = s.form;
        const loaded = Object.assign(clone(DEFAULT_FORM), orig);
        // 기존 문자열 platform 데이터(단일 선택) → platforms 배열로 마이그레이션
        if (Array.isArray(orig.platforms)) loaded.platforms = sanitizePlatforms(orig.platforms, []);
        else if (typeof orig.platform === 'string' && orig.platform) loaded.platforms = sanitizePlatforms([orig.platform], ['megastudy']);
        else loaded.platforms = sanitizePlatforms(loaded.platforms, ['megastudy']);
        delete loaded.platform;
        loaded.grades = Object.assign({}, DEFAULT_FORM.grades, orig.grades || {});
        SUBJ_KEYS.forEach((k) => {
          const n = Number(loaded.grades[k]);
          loaded.grades[k] = (isFinite(n) && n >= 0 && n <= 9) ? Math.round(n) : 0;
        });
        loaded.strong = Array.isArray(orig.strong) ? orig.strong : [];
        loaded.weak = Array.isArray(orig.weak) ? orig.weak : [];
        loaded.academyDays = Array.isArray(orig.academyDays) ? orig.academyDays : [];
        // v5: 과목별 직접 고른 선생님(트랙) — 과목 키별 문자열("platform|선생님")만 유효
        const st = {};
        if (orig.selectedTeachers && typeof orig.selectedTeachers === 'object') {
          SUBJ_KEYS.forEach((k) => { if (typeof orig.selectedTeachers[k] === 'string' && orig.selectedTeachers[k].indexOf('|') > 0) st[k] = orig.selectedTeachers[k]; });
        }
        loaded.selectedTeachers = st;
        loaded.selectedPlatformTrack = {};
        SUBJ_KEYS.forEach((k) => { if (st[k]) { const sp = parseTeacherKey(st[k]); loaded.selectedPlatformTrack[k] = sp; } });
        loaded.weekdayHours = clampHour(loaded.weekdayHours, HOURS_MAX.weekday, 10);
        loaded.weekendHours = clampHour(loaded.weekendHours, HOURS_MAX.weekend, 10);
        state.form = loaded;
      }
      if (typeof s.paidPreview === 'boolean') state.paidPreview = s.paidPreview;
      if (s.chips && typeof s.chips === 'object') state.chips = Object.assign({}, s.chips);
      if (typeof s.activeSubject === 'string' && SUBJ_KEYS.indexOf(s.activeSubject) >= 0) state.activeSubject = s.activeSubject;
      if (typeof s.platformTab === 'string' && PLATFORM_LABEL[s.platformTab]) state.platformTab = s.platformTab;
      if (s.quarter && $quarterById(s.quarter)) state.quarter = s.quarter;
      if (s.subperiod) state.subperiod = s.subperiod;
      if (typeof s.weekIdx === 'number') state.weekIdx = Math.max(0, Math.min(3, s.weekIdx));
      if (typeof s.naesinWeekIdx === 'number') state.naesinWeekIdx = Math.max(0, s.naesinWeekIdx);
      if (typeof s.flowDone === 'boolean') state.flowDone = s.flowDone;
      if (typeof s.stepIdx === 'number') state.stepIdx = Math.max(0, Math.min(STEP_COUNT - 1, s.stepIdx));
      // 저장된 상태 재방문: 이미 분석을 마친 화면(플랫폼 선택·스텝·로드맵·주간)이면 그 화면으로 돌아온다
      if (s.flowDone && typeof s.view === 'string' && ['platform', 'steps', 'roadmap', 'weekly'].indexOf(s.view) >= 0) state.view = s.view;
    } catch (e) { /* 무시 */ }
  }
  function $quarterById(id) { return DB.csat_year_roadmap.quarters.find((q) => q.id === id); }

  function loadProgress() {
    try { progressStore = JSON.parse(localStorage.getItem('curri_progress_v1') || '{}') || {}; } catch (e) { progressStore = {}; }
  }
  function saveProgress() {
    try { localStorage.setItem('curri_progress_v1', JSON.stringify(progressStore)); } catch (e) { /* ignore */ }
  }
  function getProgress(key) {
    if (!progressStore[key]) progressStore[key] = { checked: {}, movedOut: {}, extras: {}, carry: [] };
    const p = progressStore[key];
    if (!p.checked) p.checked = {};
    if (!p.movedOut) p.movedOut = {};
    if (!p.extras) p.extras = {};
    if (!p.carry) p.carry = [];
    return p;
  }

  /* ---------------- 등급 밴드 / 학년 코호트 ---------------- */
  function bandFor(subject, raw) {
    const g = effGrade(raw);
    if (subject === 'english') return g <= 2 ? 'top' : g <= 4 ? 'mid' : 'low';
    return g === 1 ? 'top' : g === 2 ? 'upper' : g <= 4 ? 'mid' : 'low';
  }
  function bandShort(subject, band) {
    if (subject === 'english') return { top: '1~2등급', mid: '3~4등급', low: '5등급 이하' }[band];
    return { top: '1등급', upper: '2등급', mid: '3~4등급', low: '5등급 이하' }[band];
  }
  function cohortInfo(gradeKey) {
    const label = GRADE_LABEL[gradeKey];
    const c = DB.exam_system.cohort_map_2026_12.find((x) => x.school_grade === label) || {};
    const base = { warn: false, chips: [] };
    if (gradeKey === 'high1') {
      return Object.assign(base, {
        main: '2029학년도 수능 대비 세대 · 2022 개정 · 통합형',
        sub: (c.note || '') + ' · 내신 5등급제',
        chips: ['2029 수능 2028년 11월(미공고)', '2022 개정', '내신 5등급제', '통합사회+통합과학']
      });
    }
    if (gradeKey === 'high2') {
      return Object.assign(base, {
        main: '2028학년도 통합형 수능 첫 세대 · 2027-11-18(목)',
        sub: (c.note || '') + ' · 내신 5등급제',
        chips: ['수특 2027-01 말', '수완 2027-04 말', '6평 2027-06', '8월 말 모평', '수능 2027-11-18']
      });
    }
    if (gradeKey === 'high3') {
      return Object.assign(base, {
        warn: true,
        main: '현행 2015 개정 세대 — 2027 수능은 종료(2026-11-19)',
        sub: '재수·반수하면 2028 통합형으로 응시. 국·수 선택과목 폐지, 통합사회+통합과학 모두 응시.',
        chips: ['재수 시 2028 통합형', '2027-11-18', '선택과목 전략 폐기']
      });
    }
    return Object.assign(base, {
      main: '2028학년도 통합형 재응시 · 2027-11-18(목)',
      sub: (c.note || '') + ' · 2027 선택과목 전략 폐기',
      chips: ['수특 2027-01 말', '수완 2027-04 말', '8월 말 모평', '수능 2027-11-18']
    });
  }
  function cohortBadgeHTML(gradeKey) {
    const info = cohortInfo(gradeKey);
    return `<div class="band-badge ${info.warn ? 'warn' : ''}">
      ${info.warn ? I.warn.replace('eb-ico', 'bb-ico') : I.info.replace('eb-ico', 'bb-ico')}
      <div><b>${esc(info.main)}</b><span class="bb-sub">${esc(info.sub)}</span></div>
    </div>`;
  }
  function examBannerHTML(gradeKey) {
    const info = cohortInfo(gradeKey);
    const note = DB.csat_year_roadmap.schedule_note_2028;
    return `<div class="exam-banner ${info.warn ? 'warn' : ''}">
      ${info.warn ? I.warn : I.info}
      <div><b>${esc(info.main)}</b> — ${esc(info.sub)}
        <div class="exam-sched">${info.chips.map((c) => `<span>${esc(c)}</span>`).join('')}</div>
      </div>
    </div>`;
  }

  /* =========================================================
     과목별 하루 시간 계산 (subject_allocation_rules)
     - 출발점: baseline_by_phase (겨울방학 Q1 = 하루 10.0h 베이스라인: 국3.0·수5.0·영1.0·탐1.0)
     - 등급 자동 보정: 1등급 −0.5 / 2등급 −0.5(유지) / 3등급 0 / 4등급 +0.5 / 5등급 이하·모름 +1.0
     - 사용자 강점(−0.5, 1~2등급은 −1.0) / 약점(+0.5)
     - 합계는 항상 base.total에 맞춤(0.5h 단위): 모자라면 가장 약한 과목부터 +0.5h,
       넘치면 가장 강한 과목부터 −0.5h. 하한선 국 1.0h · 수 1.5h · 영 0.5h · 탐 0.5h.
     - 탐구 배분: 1:1 → 한쪽이 낮으면 6:4 / 약점 지정 시 7:8 (탐구 1.0h 이하면 격일 로테이션)
     ========================================================= */
  function computeAllocation(phaseKey, form) {
    const rule = DB.subject_allocation_rules;
    const base = rule.baseline_by_phase.find((p) => p.phase === phaseKey) || rule.baseline_by_phase[0];
    const vacation = VACATION_PHASES.includes(base.phase);
    const strong = form.strong || [];
    const weak = form.weak || [];
    const g = {
      korean: effGrade(form.grades.korean), math: effGrade(form.grades.math), english: effGrade(form.grades.english),
      social: effGrade(form.grades.social), science: effGrade(form.grades.science)
    };
    const keys = ['korean', 'math', 'english', 'inquiry'];
    const labelOf = (k) => (k === 'inquiry' ? '탐구' : SUBJ_NAME[k]);
    const steps = [];
    const delta = {};
    const floor = { korean: 1.0, math: 1.5, english: 0.5, inquiry: 0.5 };
    const userNote = {};

    const gradeDelta = (gr) => (gr === 1 ? -0.5 : gr === 2 ? -0.5 : gr === 4 ? 0.5 : gr >= 5 ? 1.0 : 0);
    const gradeDeltaTxt = (gr) => (gr === 1 ? '유지 −0.5' : gr === 2 ? '유지 −0.5' : gr === 4 ? '+0.5' : gr >= 5 ? '+1.0' : '그대로');

    ['korean', 'math', 'english'].forEach((k) => {
      const gr = g[k];
      let d = gradeDelta(gr);
      const autoTxt = gradeDeltaTxt(gr);
      if (strong.includes(k)) {
        d = gr <= 2 ? -1.0 : -0.5;
        userNote[k] = gr <= 2 ? `강점 지정 → −1.0 (유지 모드)` : `강점 지정 → −0.5`;
      } else if (weak.includes(k)) {
        d = Math.max(d, 0) + 0.5;
        userNote[k] = `약점 지정 → +0.5`;
      }
      delta[k] = d;
      delta[k + '_auto'] = autoTxt;
    });

    const worst = Math.max(g.social, g.science);
    {
      let d = gradeDelta(worst);
      const autoTxt = gradeDeltaTxt(worst);
      if (strong.includes('inquiry')) { d = worst <= 2 ? -1.0 : -0.5; userNote.inquiry = '강점 지정 → −0.5~1.0'; }
      else if (weak.includes('inquiry')) { d = Math.max(d, 0) + 0.5; userNote.inquiry = '약점 지정 → +0.5'; }
      delta.inquiry = d;
      delta.inquiry_auto = autoTxt;
    }

    const v = {};
    keys.forEach((k) => { v[k] = Math.max(floor[k], round1(base[k] + delta[k])); });
    const floored = keys.filter((k) => base[k] + delta[k] < floor[k] - 1e-9);

    // 합계를 base.total에 정확히 맞춘다 (0.5h 단위 재분배).
    const target = round1(base.total);
    let total = round1(v.korean + v.math + v.english + v.inquiry);
    const afterGrade = total;
    const upLog = []; const downLog = [];
    const gradeNum = (k) => (k === 'inquiry' ? worst : g[k]);
    let guard = 0;
    while (total < target - 1e-9 && guard++ < 60) {
      // 모자란 시간은 가장 약한(등급 숫자가 큰) 과목부터 +0.5h. 동률이면 방금 줄인 과목(delta<0)을 피하고 베이스가 큰 과목(국·수) 우선.
      const cand = keys.slice().sort((a, b) =>
        (gradeNum(b) - gradeNum(a)) || ((delta[a] < 0 ? 1 : 0) - (delta[b] < 0 ? 1 : 0)) || (base[b] - base[a]) || (keys.indexOf(a) - keys.indexOf(b)));
      const k = cand[0];
      v[k] = round1(v[k] + 0.5); total = round1(total + 0.5);
      const hit = upLog.find((x) => x.k === k); if (hit) hit.amt = round1(hit.amt + 0.5); else upLog.push({ k, amt: 0.5 });
    }
    while (total > target + 1e-9 && guard++ < 60) {
      // 넘치는 시간은 가장 강한(등급 숫자가 작은) 과목부터 −0.5h. 동률이면 보정이 작은(강점·유지로 덜 늘어난) 과목부터, 그다음 하한선 위 여유가 큰 과목 우선.
      const cand = keys.filter((k) => v[k] - 0.5 >= floor[k] - 1e-9)
        .sort((a, b) => (gradeNum(a) - gradeNum(b)) || (delta[a] - delta[b]) || ((v[b] - floor[b]) - (v[a] - floor[a])) || (keys.indexOf(a) - keys.indexOf(b)));
      if (!cand.length) break;
      const k = cand[0];
      v[k] = round1(v[k] - 0.5); total = round1(total - 0.5);
      const hit = downLog.find((x) => x.k === k); if (hit) hit.amt = round1(hit.amt + 0.5); else downLog.push({ k, amt: 0.5 });
    }

    // 탐구 배분
    const inq = v.inquiry;
    const diff = g.social - g.science; // >0이면 사회가 더 낮음(숫자가 큼)
    let social, science, splitNote;
    if (weak.includes('inquiry') && !strong.includes('inquiry')) {
      if (g.science >= g.social) { social = round1(inq * 7 / 15); science = round1(inq - social); splitNote = '7:8 (통합과학 약점)'; }
      else { science = round1(inq * 7 / 15); social = round1(inq - science); splitNote = '7:8 (통합사회 약점)'; }
    } else if (Math.abs(diff) >= 1 && !strong.includes('inquiry')) {
      if (diff > 0) { social = round1(inq * 0.6); science = round1(inq - social); } else { science = round1(inq * 0.6); social = round1(inq - science); }
      splitNote = '6:4';
    } else {
      social = round1(inq / 2); science = round1(inq - social); splitNote = '1:1';
    }

    // 계산 과정 텍스트
    const gradeOf = (k) => (k === 'inquiry' ? `탐구 ${worst}등급(낮은 쪽)` : (Number(form.grades[k]) ? `${g[k]}등급` : '모름/노베'));
    steps.push({ text: `출발점: ${vacation ? '겨울방학' : '기본'} ${fmt1(base.total)}h — 국어 ${fmt1(base.korean)} · 수학 ${fmt1(base.math)} · 영어 ${fmt1(base.english)} · 탐구 ${fmt1(base.inquiry)}` });
    ['korean', 'math', 'english'].forEach((k) => {
      const u = userNote[k] ? ` · ${userNote[k]}` : '';
      steps.push({ text: `${labelOf(k)} ${gradeOf(k)} → ${delta[k + '_auto']}${u} = ${fmt1(Math.max(floor[k], round1(base[k] + delta[k])))}h` });
    });
    steps.push({ text: `${gradeOf('inquiry')} → ${delta.inquiry_auto}${userNote.inquiry ? ' · ' + userNote.inquiry : ''} = ${fmt1(Math.max(floor.inquiry, round1(base.inquiry + delta.inquiry)))}h → ${splitNote}` });
    steps.push({ text: `통합사회 ${gradeOf('social')} · 통합과학 ${gradeOf('science')} → 통합사회 ${fmt1(social)}h / 통합과학 ${fmt1(science)}h` });
    if (floored.length) steps.push({ text: `하한선 고정: ${floored.map(labelOf).join('·')} (국 1.0h · 수 1.5h · 영 0.5h · 탐 0.5h)` });

    if (upLog.length || downLog.length) {
      const gLabel = (k) => (k === 'inquiry' ? gradeOf(k) : `${labelOf(k)} ${gradeOf(k)}`);
      const plusTxt = keys.filter((k) => delta[k] > 0).map((k) => `${gLabel(k)}(+${fmt1(delta[k])}h)`).join(' · ');
      const minusTxt = keys.filter((k) => delta[k] < 0).map((k) => `${gLabel(k)}(${fmt1(delta[k])}h)`).join(' · ');
      if (downLog.length) {
        const downTxt = downLog.map((x) => `${gLabel(x.k)} −${fmt1(x.amt)}h`).join(' · ');
        steps.push({ text: `등급 보정 후 합계 ${fmt1(afterGrade)}h → ${plusTxt || '증가분'}만큼 넘쳐서 가장 강한 ${downTxt}로 빼서 합계 ${fmt1(target)}h 맞춤`, hi: true });
      }
      if (upLog.length) {
        const upTxt = upLog.map((x) => `${gLabel(x.k)} +${fmt1(x.amt)}h`).join(' · ');
        steps.push({ text: `등급 보정 후 합계 ${fmt1(afterGrade)}h → ${minusTxt || '감소분'}만큼 비어서 가장 약한 ${upTxt}로 채워 합계 ${fmt1(target)}h 맞춤`, hi: true });
      }
    } else {
      steps.push({ text: `등급 보정 후 합계가 이미 ${fmt1(target)}h라 추가 이동 없음`, hi: true });
    }
    steps.push({ text: `최종: 국어 ${fmt1(v.korean)} · 수학 ${fmt1(v.math)} · 영어 ${fmt1(v.english)} · 탐구 ${fmt1(v.inquiry)} = 합계 ${fmt1(total)}h` });
    if (inq <= 1.0 + 1e-9) steps.push({ text: `탐구 ${fmt1(inq)}h ≤ 1.0h → 통사·통과 격일 로테이션(월·수·금 통사 / 화·목·토 통과 / 일 약한 쪽·주간 복습)`, hi: true });
    steps.push({ text: `국·수 비중 ${Math.round((v.korean + v.math) / total * 100)}% (기본 국룰: 겨울방학 국·수 위주)` });

    return {
      phase: base.phase, vacation, base, v, social, science, inquiry: inq, total,
      delta, upLog, downLog, floored, steps, splitNote,
      share: Math.round((v.korean + v.math) / total * 100)
    };
  }

  /* 내신: 주차 weekday_plan에서 평일/주말 과목별 평균 시간 계산 */
  function computeNaesinAlloc(weekObj, form, dayType) {
    const days = weekObj.weekday_plan || [];
    const pool = days.filter((d) => (dayType === 'week' ? !WEEKEND.includes(d.day) : WEEKEND.includes(d.day)));
    const academy = form.academyDays || [];
    const active = pool.filter((d) => !academy.includes(d.day));
    const use = active.length ? active : pool;
    const cats = [
      { key: 'korean', name: '국어' }, { key: 'math', name: '수학' }, { key: 'english', name: '영어' },
      { key: 'inquiry', name: '탐구' }, { key: 'all', name: '전 과목' }, { key: 'review', name: '오답·복습' }
    ];
    const sum = {}; cats.forEach((c) => { sum[c.key] = 0; });
    use.forEach((d) => {
      (d.blocks || []).forEach((b) => {
        let k;
        if (b.subject === '수학') k = 'math';
        else if (b.subject === '국어') k = 'korean';
        else if (b.subject === '영어') k = 'english';
        else if (b.subject.indexOf('탐구') === 0) k = 'inquiry';
        else if (b.subject === '전 과목') k = 'all';
        else k = 'review';
        sum[k] += Number(b.hours) || 0;
      });
    });
    const n = use.length || 1;
    const vals = {}; cats.forEach((c) => { vals[c.key] = round1(sum[c.key] / n); });
    const baseTotal = round1(cats.reduce((a, c) => a + vals[c.key], 0));

    // 강점/약점 ±0.5 후 총량은 그대로 유지되게 비례 재조정
    const adj = clone(vals);
    (form.strong || []).forEach((k) => { if (k in adj) adj[k] = Math.max(0.5, round1(adj[k] - 0.5)); });
    (form.weak || []).forEach((k) => { if (k in adj) adj[k] = round1(adj[k] + 0.5); });
    const adjTotal = round1(cats.reduce((a, c) => a + adj[c.key], 0));
    if (adjTotal > 0 && Math.abs(adjTotal - baseTotal) > 1e-9) {
      const scale = baseTotal / adjTotal;
      cats.forEach((c) => { adj[c.key] = round1(adj[c.key] * scale); });
      // 반올림 오차는 수학 또는 가장 큰 항목에서 보정
      const err = round1(baseTotal - cats.reduce((a, c) => a + adj[c.key], 0));
      if (Math.abs(err) > 1e-9) { const big = cats.slice().sort((a, b) => adj[b.key] - adj[a.key])[0]; adj[big.key] = round1(adj[big.key] + err); }
    }
    const out = cats.map((c) => ({ key: c.key, name: c.name, hours: adj[c.key], base: vals[c.key] })).filter((x) => x.hours > 0 || x.base > 0);
    const total = round1(out.reduce((a, x) => a + x.hours, 0));
    const available = Number(dayType === 'week' ? form.weekdayHours : form.weekendHours);
    return { dayType, items: out, total, baseTotal, available, activeDays: use.map((d) => d.day) };
  }

  /* =========================================================
     공통 조각
     ========================================================= */
  function paidBarHTML() {
    return `<div class="paid-bar ${state.paidPreview ? 'on' : ''}">
      <div class="pb-text">
        <div class="pb-title">유료 전환 미리보기 <span class="tag tag-gray">내신 4,900원 / 수능 9,900원</span></div>
        <div class="pb-sub">${state.paidPreview ? '켜짐 — 1주차만 열리고 2주차부터 잠겨요.' : '켜면 1주차만 열리고 2주차부터 잠기는 화면을 바로 볼 수 있어요.'}</div>
      </div>
      <button class="switch ${state.paidPreview ? 'on' : ''}" data-action="toggle-paid" role="switch" aria-checked="${state.paidPreview}" aria-label="유료 전환 미리보기"></button>
    </div>`;
  }
  function paidPriceText() {
    return state.form.track === 'naesin' ? '내신 4,900원' : '수능 9,900원';
  }
  function lockedWeekHTML(numLabel, title) {
    return `<div class="week-card locked">
      <div class="week-head" aria-disabled="true">
        <span class="week-num">${esc(numLabel)}</span>
        <span class="week-title">${esc(title || '유료 버전에서 열립니다')}</span>
        <span class="week-chev" style="color:#B0B8C1">${I.lock.replace(/<svg/, '<svg style="width:16px;height:16px"')}</span>
      </div>
      <div class="week-lock">
        <div class="lock-blur" aria-hidden="true">
          <div class="lock-sk" style="width:82%"></div>
          <div class="lock-sk" style="width:64%"></div>
          <div class="lock-sk" style="width:74%"></div>
          <div class="lock-sk" style="width:46%"></div>
        </div>
        <div class="lock-box">
          <span class="lock-ico">${I.lock}</span>
          <span class="lock-title">${esc(numLabel)}는 유료 버전</span>
          <span class="lock-sub">${esc(paidPriceText())} — 전체 주차·주간 체크리스트 열림</span>
        </div>
      </div>
    </div>`;
  }

  /* =========================================================
     상단바
     ========================================================= */
  function renderTopbar() {
    const el = $('#topbar');
    const v = state.view;
    let inner;
    if (v === 'input') {
      inner = `<div class="topbar-inner">
        <div class="topbar-title" style="display:flex;align-items:center;gap:9px">
          <span class="brand-mark">${I.logo}</span>
          <span>커리 진단<small>고교 맞춤 커리큘럼 · 수능 1년 · 내신 4주/8주</small></span>
        </div>
      </div>`;
    } else if (v === 'analyzing' || v === 'steps' || v === 'platform') {
      inner = `<div class="topbar-inner"></div>`;
    } else {
      const title = v === 'roadmap' ? '맞춤 학습 로드맵' : '주간 체크리스트';
      const sub = summaryShortText();
      inner = `<div class="topbar-inner">
        <button class="icon-btn" data-action="back" aria-label="뒤로 가기">${I.back}</button>
        <div class="topbar-title">${title}<small>${esc(sub)}</small></div>
        <button class="topbar-paid ${state.paidPreview ? 'on' : ''}" data-action="toggle-paid" aria-pressed="${state.paidPreview}" title="유료 전환 미리보기">
          <span>유료 미리보기</span><span class="switch ${state.paidPreview ? 'on' : ''}"></span>
        </button>
        <button class="topbar-print" data-action="print">${I.print}<span class="tpl-text">PDF 요약</span></button>
      </div>`;
    }
    el.innerHTML = inner;
  }
  function summaryShortText() {
    const f = state.form;
    const dur = f.track === 'csat' ? '수능 1년' : `내신 ${f.naesinDur === '8weeks' ? '8주' : '4주'}`;
    return `${GRADE_LABEL[f.grade]} · ${dur} · ${platformsText(' · ')}`;
  }
  function gradeSummaryText() {
    const g = state.form.grades;
    return `국${subjShortGrade(g.korean)} 수${subjShortGrade(g.math)} 영${subjShortGrade(g.english)} 통사${subjShortGrade(g.social)} 통과${subjShortGrade(g.science)}`;
  }

  /* =========================================================
     VIEW: input
     ========================================================= */
  function timeBlocksHTML(kind, label, val, max) {
    const v = Math.max(0, Math.min(max, Math.round(Number(val) || 0)));
    const idSuffix = kind === 'weekend' ? 'weekend' : 'weekday';
    let cells = '';
    for (let i = 1; i <= max; i++) {
      const on = i <= v;
      cells += `<button type="button" class="tp-block ${on ? 'on' : ''}" data-action="set-hours" data-kind="${idSuffix}" data-val="${i}" aria-pressed="${on}" aria-label="${label} ${i}시간"><span>${i}</span></button>`;
    }
    return `<div class="tp-wrap" data-testid="time-picker-${idSuffix}">
      <div class="tp-row">
        <span class="tp-name">${label}</span>
        <span class="tp-val"><b id="${idSuffix}-out" data-testid="${idSuffix}-out">${v}</b>시간</span>
      </div>
      <div class="tp-blocks cols-${max}" role="group" aria-label="${label} 공부 가능 시간 — 1시간 칸">${cells}</div>
      <div class="tp-scale"><span>0</span><span>${max}시간</span></div>
    </div>`;
  }

  function renderInput() {
    const f = state.form;
    const schema = DB.input_schema;
    const presets = (DB.ui_flow.example_presets || []);
    const isNaesin = f.track === 'naesin';
    const plats = platformsOf(f);
    const noPlatform = plats.length === 0;
    const platformOpts = schema.fields.find((x) => x.id === 'platform').options;

    const main = $('#main');
    main.innerHTML = `
      <section class="hero">
        <span class="eyebrow">맞춤 학습 진단 · 30초</span>
        <h1>처음이면 막막할 때, 30초 진단</h1>
        <p>등급 5칸 넣고 플랫폼을 고르면 끝. 뭘 몇 시간 해야 하는지 오늘 몫까지 여기서 짭니다.</p>
      </section>

      <div class="preset-box" data-testid="preset-box">
        <div class="preset-label">${I.refresh.replace('<svg', '<svg style="width:14px;height:14px"')} 빠른 프리셋 — 1클릭으로 폼 채워보기</div>
        <div class="preset-row">
          ${presets.map((p, i) => `
            <button class="preset-chip" type="button" data-action="preset" data-idx="${i}" data-testid="preset-${i}">
              <span class="p-num">${i + 1}</span>
              <span><span>${esc(p.title)}</span><span class="p-exp" style="display:block">예상: ${esc(cleanExpected(p.expected_hours || ''))}</span></span>
            </button>`).join('')}
        </div>
      </div>

      <section class="card form-card" aria-label="30초 진단 입력">
        <!-- 목표 -->
        <div class="form-block">
          <div class="field-head"><span class="field-label">목표</span><span class="field-hint">수능이면 1년, 내신이면 4주/8주</span></div>
          <div class="seg" role="tablist" aria-label="목표">
            <button type="button" role="tab" aria-selected="${!isNaesin}" class="${!isNaesin ? 'active' : ''}" data-action="set-track" data-value="csat">수능</button>
            <button type="button" role="tab" aria-selected="${isNaesin}" class="${isNaesin ? 'active' : ''}" data-action="set-track" data-value="naesin">내신</button>
          </div>
          <div class="seg-context">${isNaesin ? '내신은 시험 전 4주(벼락) 또는 8주(정석)로 갑니다.' : '수능은 2027-11-18(목)까지 1년. 4분기 → 8개 구간 → 4주 단위로 내려갑니다.'}</div>
        </div>

        <!-- 기간 -->
        <div class="form-block">
          <div class="field-head"><span class="field-label">기간</span><span class="field-hint">${isNaesin ? '시험 범위 잡히면 8주, 급하면 4주' : '고정'}</span></div>
          <div class="pill-row">
            <button type="button" class="pill ${isNaesin && f.naesinDur === '4weeks' ? 'active' : ''}" data-action="set-naesin-dur" data-value="4weeks" ${!isNaesin ? 'disabled style="opacity:.45"' : ''}>내신 4주</button>
            <button type="button" class="pill ${isNaesin && f.naesinDur === '8weeks' ? 'active' : ''}" data-action="set-naesin-dur" data-value="8weeks" ${!isNaesin ? 'disabled style="opacity:.45"' : ''}>내신 8주</button>
            <span class="pill ${!isNaesin ? 'fixed' : ''}">수능 1년 ${!isNaesin ? '✓' : ''}</span>
          </div>
        </div>

        <!-- 학년 -->
        <div class="form-block">
          <div class="field-head"><span class="field-label">학년 / 나이</span><span class="field-hint">2028 통합형 · 현행 체제 배지 자동 표시</span></div>
          <div class="pill-row" role="group" aria-label="학년">
            ${['high1', 'high2', 'high3', 'repeat'].map((k) => `<button type="button" class="pill ${f.grade === k ? 'active' : ''}" data-action="set-grade" data-value="${k}">${GRADE_LABEL[k]}</button>`).join('')}
          </div>
          ${''}
        </div>

        <!-- 플랫폼 (1~4개 멀티 선택) -->
        <div class="form-block">
          <div class="field-head"><span class="field-label">학습 플랫폼</span><span class="field-hint">1~4개 선택 · 패스 2개는 과목을 나눌 때만</span></div>
          <div class="platform-grid" role="group" aria-label="학습 플랫폼 — 최대 4개 선택">
            ${platformOpts.map((o) => {
              const on = plats.indexOf(o.value) >= 0;
              const full = !on && plats.length >= MAX_PLATFORMS;
              return `<button type="button" role="checkbox" aria-checked="${on}" ${full ? 'aria-disabled="true" disabled' : ''} class="platform-opt ${on ? 'active' : ''} ${full ? 'full-disabled' : ''}" data-action="toggle-platform" data-value="${o.value}" data-testid="platform-${o.value}">
                <span class="po-name"><span class="check-box">${on ? I.check : ''}</span>${esc(o.label)}</span>
                <span class="po-note">${esc(o.note.replace('1패스(2028 메가패스)로', '메가패스 1개로').replace('1패스(2028 대성패스)로', '대성패스 1개로'))}</span>
              </button>`;
            }).join('')}
          </div>
          <div class="platform-pick-note ${noPlatform ? 'err' : ''}" data-testid="platform-pick-note">
            ${noPlatform ? '플랫폼을 최소 1개는 골라야 시작할 수 있어요.' : plats.length >= MAX_PLATFORMS ? `4개 모두 선택 — 최대 ${MAX_PLATFORMS}개예요. 과목을 나눠 쓰세요.` : `${plats.length}개 선택 · 최대 ${MAX_PLATFORMS}개까지 고를 수 있어요.`}
          </div>
          <div class="excluded-note">EBSi 인강·이투스는 선택지에서 뺐습니다. EBS 수능특강·수완은 교재로만 씁니다.</div>
        </div>

        <!-- 등급 -->
        <div class="form-block">
          <div class="field-head"><span class="field-label">모의고사 등급</span><span class="field-hint">가장 최근 모의고사 기준. 모르면 모름/노베</span></div>
          <div class="grade-grid">
            ${[['korean', '국어'], ['math', '수학'], ['english', '영어'], ['social', '통사 (탐1)'], ['science', '통과 (탐2)']].map(([k, label]) => {
              const band = bandFor(k, f.grades[k]);
              return `<label class="grade-card">
                <span class="g-label"><span>${label}</span><span class="g-band b-${band}" data-band-for="${k}">${bandShort(k, band)}</span></span>
                <select data-action="grade-select" data-subject="${k}" aria-label="${label} 등급">
                  ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<option value="${n}" ${Number(f.grades[k]) === n ? 'selected' : ''}>${n}등급</option>`).join('')}
                  <option value="0" ${!Number(f.grades[k]) ? 'selected' : ''}>모름/노베</option>
                </select>
              </label>`;
            }).join('')}
          </div>
        </div>

        <!-- 하루 가능 시간: 1시간 칸(블록) 선택 -->
        <div class="form-block">
          <div class="field-head"><span class="field-label">하루 공부 가능 시간</span><span class="field-hint">1시간 칸 · 학교·학원 빼고 순수 자습</span></div>
          ${timeBlocksHTML('weekday', '평일', f.weekdayHours, HOURS_MAX.weekday)}
          ${timeBlocksHTML('weekend', '주말', f.weekendHours, HOURS_MAX.weekend)}
          <div class="tp-help">칸을 탭하면 그 시간까지 채워지고, 마지막 칸을 다시 탭하면 1시간 줄어요. 값은 정수 시간(0~${HOURS_MAX.weekend}시간)이에요.</div>
        </div>

        <!-- 학원 -->
        <div class="form-block">
          <div class="field-head"><span class="field-label">학원·등원 요일</span><span class="field-hint">체크한 요일은 주간 계획에서 자동으로 빕니다</span></div>
          <div class="academy-row" role="group" aria-label="학원 등원 요일">
            ${DAYS.map((d) => {
              const on = f.academyDays.includes(d);
              return `<button type="button" class="academy-day ${on ? 'on' : ''}" data-action="toggle-academy" data-day="${d}" aria-pressed="${on}" aria-label="${d}요일 학원">
                <span>${d}</span><span class="a-check"></span>
              </button>`;
            }).join('')}
          </div>
        </div>

        <!-- 강점/약점 -->
        <div class="form-block">
          <div class="field-head"><span class="field-label">내가 느끼는 강점 · 약점</span><span class="field-hint">강점 −0.5h / 약점 +0.5h</span></div>
          <div class="sw-group">
            <div class="sw-col">
              <div class="sw-col-title"><span class="dot" style="background:var(--green)"></span>강점 과목 — 시간 줄임</div>
              <div class="sw-chips">
                ${SW_KEYS.map((k) => `<button type="button" class="chip-toggle strong ${f.strong.includes(k) ? 'on' : ''}" data-action="toggle-sw" data-kind="strong" data-key="${k}" aria-pressed="${f.strong.includes(k)}">${SW_NAME[k]}</button>`).join('')}
              </div>
            </div>
            <div class="sw-col">
              <div class="sw-col-title"><span class="dot" style="background:var(--coral)"></span>약점 과목 — 시간 늘림</div>
              <div class="sw-chips">
                ${SW_KEYS.map((k) => `<button type="button" class="chip-toggle weak ${f.weak.includes(k) ? 'on' : ''}" data-action="toggle-sw" data-kind="weak" data-key="${k}" aria-pressed="${f.weak.includes(k)}">${SW_NAME[k]}</button>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="cta-sticky no-print">
        ${noPlatform ? `<div class="cta-warn" data-testid="cta-warn">플랫폼을 1개 이상 골라야 시작할 수 있어요.</div>` : ''}
        <button class="btn btn-primary" data-action="submit-plan" data-testid="submit-plan" ${noPlatform ? 'disabled aria-disabled="true"' : ''}>맞춤 커리큘럼 짜기 ${I.arrow}</button>
      </div>
      <div style="height:4px"></div>
      <div class="footer-note">
        <b>기준</b> 2028학년도 통합형 수능(2027-11-18) · 2022 개정 · 내신 5등급제. 가격·개강일·라인업은 2026-12-22 확인 기준이라 바뀔 수 있음. 결제 전 공식 페이지에서 다시 확인.
      </div>
    `;
  }

  /* =========================================================
     로드맵 조각 — 함정 차단 카드
     ========================================================= */
  function platformTipHTML(platforms, f) {
    const infoIcon = I.info.replace('<svg', '<svg style="width:15px;height:15px"');
    // 1개 선택: 기존 플랫폼별 팁 유지
    if (platforms.length === 1) {
      const platform = platforms[0];
      const pc = DB.single_platform_curriculums[platform];
      if (platform === 'megastudy' || platform === 'mimac') {
        const pass = pc.pass || {};
        const priceKey = Object.keys(pass).find((k) => k.indexOf('prices_as_of') === 0);
        const prices = priceKey ? pass[priceKey] : {};
        const priceChips = Object.entries(prices).map(([k, v]) => `<span class="price-chip">${esc(k)} ${esc(v)}</span>`).join('');
        const other = pass.other ? Object.entries(pass.other).map(([k, v]) => `<span class="price-chip">${esc(k)} ${esc(v)}</span>`).join('') : '';
        const lead = platform === 'megastudy' ? '패스 두 개 끊지 마세요. 메가 하나로 끝냅니다.' : '대성패스 하나로 끝냅니다. 환급 조건 보고 끊으세요.';
        const dateMatch = priceKey ? priceKey.replace('prices_as_of_', '').split('_').join('-') : '';
        return `<div class="pass-tip" data-testid="pass-tip-single">
          <div class="pt-title">${infoIcon} 패스 절약 팁</div>
          <div class="pt-body">${lead}<br>${esc(pass.product || '')} · ${esc(pass.period || '')}${dateMatch ? ` · 가격 기준 ${dateMatch}` : ''}</div>
          <div class="price-row">${priceChips}${other}</div>
          <ul>
            <li>${esc(pass.includes || '')}</li>
            <li>${esc((pc.grade_year_fit || {})[f.grade] || '')}</li>
            ${(pc.watch_outs || []).map((w) => `<li>${esc(w)}</li>`).join('')}
          </ul>
        </div>`;
      }
      if (platform === 'live') {
        const cmp = pc.live_vs_indang_criteria.cost_compare_2026_12 || {};
        const chips = Object.entries(cmp).filter(([k]) => k !== 'note').map(([k, v]) => `<span class="price-chip">${esc(k.replace(/_/g, ' '))} ${esc(v)}</span>`).join('');
        return `<div class="pass-tip" data-testid="pass-tip-single">
          <div class="pt-title">${infoIcon} 현강 라이브 비교 팁</div>
          <div class="pt-body">라이브는 강의가 아니라 관리·강제성·실모 콘텐츠를 사는 값입니다. 상위권·N수 아니면 패스가 낫습니다.</div>
          <div class="price-row">${chips}</div>
          <ul>
            <li>${esc(cmp.note || '')}</li>
            ${(pc.live_vs_indang_criteria.choose_live_if || []).slice(0, 2).map((x) => `<li>${esc(x)}</li>`).join('')}
            ${(pc.watch_outs || []).slice(0, 2).map((x) => `<li>${esc(x)}</li>`).join('')}
          </ul>
        </div>`;
      }
      return `<div class="pass-tip" data-testid="pass-tip-single">
        <div class="pt-title">${infoIcon} 독학 비용 팁</div>
        <div class="pt-body">패스 값 0원. 대신 완강률이 무너지면 끝입니다. 주간 체크포인트로 잡아요.</div>
        <ul>
          <li>${esc(pc.how_to_use || '')}</li>
          ${(pc.watch_outs || []).map((w) => `<li>${esc(w)}</li>`).join('')}
        </ul>
      </div>`;
    }

    // 2개 이상 선택: 패스 2개 동시 결제 경고 + 선택 플랫폼 합산 비용·시간 주의
    const passPlats = platforms.filter((p) => p === 'megastudy' || p === 'mimac');
    const hasLive = platforms.indexOf('live') >= 0;
    const hasSelf = platforms.indexOf('self') >= 0;
    const priceChips = [];
    const lines = [];
    platforms.forEach((p) => {
      const pc = DB.single_platform_curriculums[p];
      if (p === 'megastudy' || p === 'mimac') {
        const pass = pc.pass || {};
        const priceKey = Object.keys(pass).find((k) => k.indexOf('prices_as_of') === 0);
        const prices = priceKey ? pass[priceKey] : {};
        Object.entries(prices).forEach(([k, v]) => { priceChips.push(`<span class="price-chip">${esc(PLATFORM_LABEL[p])} ${esc(k)} ${esc(v)}</span>`); });
        lines.push(`${PLATFORM_LABEL[p]} — ${pass.product || '패스'}${pass.period ? ' · ' + pass.period : ''}`);
      } else if (p === 'live') {
        const cmp = pc.live_vs_indang_criteria.cost_compare_2026_12 || {};
        Object.entries(cmp).filter(([k]) => k !== 'note' && /LIVE|라이브/.test(k)).forEach(([k, v]) => { priceChips.push(`<span class="price-chip">${esc(k.replace(/_/g, ' '))} ${esc(v)}</span>`); });
        lines.push('현강 라이브 — 실시간 시간표 고정. 과목 1~2개만 얹는 게 현실적입니다.');
      } else {
        lines.push('독학 — 패스 값 0원. 대신 완강률이 리스크입니다.');
      }
    });
    const costNote = (DB.single_platform_curriculums.live.live_vs_indang_criteria.cost_compare_2026_12 || {}).note || '';
    const liveWatch = ((DB.single_platform_curriculums.live.watch_outs || [])[0]) || '';
    const selfWatch = ((DB.single_platform_curriculums.self.watch_outs || [])[0]) || '';
    return `<div class="pass-tip multi" data-testid="pass-tip-multi">
      <div class="pt-title">${infoIcon} 패스 절약 팁 · 멀티 ${platforms.length}개</div>
      <div class="pt-body"><b>패스 두 개 동시에 끊지 마세요.</b> 메인 1개 + 보조 1개로 과목을 나누거나, 하나는 교재만 쓰세요. 같은 과목에 두 플랫폼 강사를 섞지 말고, 과목별로 한 플랫폼만 맡깁니다.</div>
      <div class="price-row">${priceChips.join('')}</div>
      <ul>
        ${lines.map((x) => `<li>${esc(x)}</li>`).join('')}
        ${passPlats.length >= 2 && costNote ? `<li>${esc(costNote)}</li>` : ''}
        <li>패스가 2개면 강의 시간도 2배로 잡아먹습니다. 주간 체크리스트에 강의 시간까지 넣고 시작하세요.</li>
        ${hasLive && liveWatch ? `<li>${esc(liveWatch)}</li>` : ''}
        ${hasSelf && selfWatch ? `<li>${esc(selfWatch)}</li>` : ''}
      </ul>
    </div>`;
  }

  function renderPitfallCard() {
    const f = state.form;
    const prof = DB.grade_year_profiles[f.grade];
    const platforms = platformsOf(f);

    // "왜 이 순서예요?" — 과목 × 밴드
    const whyItems = SUBJ_KEYS.map((k) => {
      const band = bandFor(k, f.grades[k]);
      return `<div class="why-item"><span class="w-subj">${SUBJ_NAME[k].replace('통합', '')}</span><span class="w-text">${esc(WHY_LINE[k][band])}</span></div>`;
    }).join('');

    // 함정 리스트
    const traps = [];
    const seen = new Set();
    const pushTrap = (tag, text) => {
      const key = String(text).replace(/\s+/g, '').slice(0, 30);
      if (!text || seen.has(key)) return;
      seen.add(key); traps.push({ tag, text });
    };
    SUBJ_KEYS.forEach((k) => {
      const band = bandFor(k, f.grades[k]);
      const b = DB.subjects[k].bands[band];
      (b.pitfalls || []).slice(0, (band === 'mid' || band === 'low') ? 2 : 1).forEach((p) => pushTrap('과목', `${SUBJ_NAME[k]} — ${p}`));
    });
    (prof.pitfalls || []).forEach((p) => pushTrap('학년', p));
    platforms.forEach((pl) => {
      ((DB.pitfalls.by_platform || {})[pl] || []).forEach((p) => pushTrap('플랫폼', `${platforms.length > 1 ? PLATFORM_LABEL[pl] + ' — ' : ''}${p}`));
    });
    (DB.pitfalls.global || []).slice(0, 2).forEach((p) => pushTrap('공통', p));
    const trapHTML = traps.slice(0, 12).map((t) => `<li class="trap-item"><span class="t-x">✕</span><span class="t-tag cat-${t.tag}">${t.tag}</span><span>${esc(t.text)}</span></li>`).join('');

    const tipHTML = platformTipHTML(platforms, f);

    return `<div class="card pitfall-card" data-testid="pitfall-card">
      <div class="card-pad">
        <div class="pit-head">
          <span class="ph-ico">${I.warn}</span>
          <div><div class="pit-title">함정 차단 카드</div><div class="pit-sub">수험생 실전 후기에서 실제로 가장 많이 밟는 함정만 추렸습니다</div></div>
        </div>
        <div class="why-list">${whyItems}</div>
        <div class="divider"></div>
        <div class="section-title" style="font-size:14px;margin-bottom:2px">이거 하면 망해요</div>
        <ul class="trap-list">${trapHTML}</ul>
        ${tipHTML}
      </div>
    </div>`;
  }

  /* =========================================================
     로드맵 조각 — 하루 시간 계산 카드
     ========================================================= */
  function swChipsHTML() {
    const f = state.form;
    return `<div class="sw-group">
      <div class="sw-col">
        <div class="sw-col-title"><span class="dot" style="background:var(--green)"></span>강점 (시간 −0.5h)</div>
        <div class="sw-chips">${SW_KEYS.map((k) => `<button type="button" class="chip-toggle strong ${f.strong.includes(k) ? 'on' : ''}" data-action="toggle-sw" data-kind="strong" data-key="${k}" aria-pressed="${f.strong.includes(k)}">${SW_NAME[k]}</button>`).join('')}</div>
      </div>
      <div class="sw-col">
        <div class="sw-col-title"><span class="dot" style="background:var(--coral)"></span>약점 (시간 +0.5h)</div>
        <div class="sw-chips">${SW_KEYS.map((k) => `<button type="button" class="chip-toggle weak ${f.weak.includes(k) ? 'on' : ''}" data-action="toggle-sw" data-kind="weak" data-key="${k}" aria-pressed="${f.weak.includes(k)}">${SW_NAME[k]}</button>`).join('')}</div>
      </div>
    </div>`;
  }

  function fitChip(need, have) {
    const diff = round1(need - have);
    if (diff > 1e-9) return `<span class="fit-chip over">평일 가능 ${fmtN(have)}h < 계산 ${fmt1(need)}h · ${fmtN(diff)}h 부족</span>`;
    if (diff < -0.5) return `<span class="fit-chip room">가능 ${fmtN(have)}h · 여유 ${fmtN(-diff)}h는 밀림 회수용</span>`;
    return `<span class="fit-chip ok">가능 시간 딱 맞음</span>`;
  }

  function renderCsatAllocCard() {
    const plan = currentCsat();
    const phaseKey = PHASE_BY_SUB[plan.sp.id];
    const alloc = computeAllocation(phaseKey, state.form);
    const inqRot = isInquiryRotation(phaseKey);
    const inqNoteHTML = inqRot ? `<div class="alloc-inq-note" data-testid="alloc-inq-note"><b>탐구 ${fmt1(alloc.inquiry)}h (통사·통과 격일 ${fmt1(alloc.inquiry)}h)</b> — 월·수·금 통합사회 ${fmt1(alloc.inquiry)}h / 화·목·토 통합과학 ${fmt1(alloc.inquiry)}h / 일 약한 쪽·주간 복습 ${fmt1(alloc.inquiry)}h</div>` : '';
    const f = state.form;
    const maxV = Math.max(alloc.v.korean, alloc.v.math, alloc.v.english, alloc.inquiry, 3);
    const barW = (x) => Math.max(x > 0 ? 7 : 0, Math.round(x / maxV * 100)) + '%';
    const phaseOpts = PHASE_LABEL.map((p) => {
      const qid = p.phase.slice(0, 2);
      const spId = Object.keys(PHASE_BY_SUB).find((k) => PHASE_BY_SUB[k] === p.phase);
      return `<option value="${qid}|${spId}" ${(plan.q.id + '|' + plan.sp.id) === (qid + '|' + spId) ? 'selected' : ''}>${esc(p.label)}</option>`;
    }).join('');

    const stepsHTML = alloc.steps.map((s) => `<div class="calc-step ${s.hi ? 'hi' : ''}">${esc(s.text)}</div>`).join('');

    return `<div class="card alloc-card" data-testid="alloc-card">
      <div class="alloc-top">
        <div>
          <div class="section-title">${I.chart} 과목별 하루 시간 <span class="tag tag-gray" style="font-weight:700">실시간 계산</span></div>
          <div class="section-sub">겨울방학은 하루 10.0h 총량 고정 — 등급·강점/약점에 따라 과목 간 시간을 재분배합니다. 누르면 바로 다시 짭니다.</div>
        </div>
        <div class="alloc-phase">
          <span>기준 시기</span>
          <select data-action="phase-select" aria-label="기준 시기">${phaseOpts}</select>
        </div>
      </div>

      <div class="alloc-total-row">
        <span class="alloc-total" id="alloc-total" data-testid="alloc-total">${fmt1(alloc.total)}<small>h / 하루</small></span>
        <span class="alloc-total-meta">국·수 비중 ${alloc.share}% · 계획은 할 수 있는 양의 80%</span>
        <span class="alloc-active" data-testid="alloc-active-subj">강조 · ${SUBJ_TAB[state.activeSubject] || '국어'}</span>
        ${fitChip(alloc.total, Number(f.weekdayHours))}
      </div>

      <div class="bars" role="img" aria-label="과목별 하루 시간 막대 차트">
        <div class="bar-group">
          <div class="bar-row ${activeHl('korean')}" data-subj-row="korean"><span class="bar-label">국어</span><div class="bar-track"><div class="bar-fill" style="width:${barW(alloc.v.korean)};background:${SUBJ_COLOR.korean}"></div></div><span class="bar-val" data-val="korean">${fmt1(alloc.v.korean)}h</span></div>
          <div class="bar-row ${activeHl('math')}" data-subj-row="math"><span class="bar-label">수학</span><div class="bar-track"><div class="bar-fill" style="width:${barW(alloc.v.math)};background:${SUBJ_COLOR.math}"></div></div><span class="bar-val" data-val="math">${fmt1(alloc.v.math)}h</span></div>
          <div class="bar-row ${activeHl('english')}" data-subj-row="english"><span class="bar-label">영어</span><div class="bar-track"><div class="bar-fill" style="width:${barW(alloc.v.english)};background:${SUBJ_COLOR.english}"></div></div><span class="bar-val" data-val="english">${fmt1(alloc.v.english)}h</span></div>
        </div>
        <div class="bar-group">
          <div class="bar-row ${activeHl('inquiry')}" data-subj-row="inquiry"><span class="bar-label">탐구</span><div class="bar-track"><div class="bar-fill" style="width:${barW(alloc.inquiry)};background:linear-gradient(90deg,${SUBJ_COLOR.social},${SUBJ_COLOR.science})"></div></div><span class="bar-val" data-val="inquiry">${fmt1(alloc.inquiry)}h</span></div>
          <div class="bar-row sub ${activeHl('social')}" data-subj-row="social"><span class="bar-label">통합사회</span><div class="bar-track"><div class="bar-fill" data-val-fill="social" style="width:${barW(alloc.social)};background:${SUBJ_COLOR.social}"></div></div><span class="bar-val" data-val="social">${fmt1(alloc.social)}h</span></div>
          <div class="bar-row sub ${activeHl('science')}" data-subj-row="science"><span class="bar-label">통합과학</span><div class="bar-track"><div class="bar-fill" data-val-fill="science" style="width:${barW(alloc.science)};background:${SUBJ_COLOR.science}"></div></div><span class="bar-val" data-val="science">${fmt1(alloc.science)}h</span></div>
        </div>
      </div>
      ${inqNoteHTML}

      <div class="alloc-controls">
        <div class="alloc-controls-title">강점·약점 눌러서 바로 다시 계산 (${esc(plan.sp.label)} 기준)</div>
        ${swChipsHTML()}
      </div>

      <details class="calc-details">
        <summary>계산 과정 보기 — 왜 이 시간이 나왔는지</summary>
        <div class="calc-steps">${stepsHTML}</div>
      </details>
    </div>`;
  }

  function renderNaesinAllocCard() {
    const f = state.form;
    const tpl = DB.naesin_templates[f.naesinDur];
    const week = tpl.weeks[Math.min(state.naesinWeekIdx, tpl.weeks.length - 1)];
    const dayType = state.naesinDayType || 'week';
    const alloc = computeNaesinAlloc(week, f, dayType);
    const maxV = Math.max.apply(null, alloc.items.map((x) => x.hours).concat([3]));
    const colorOf = (k) => SUBJ_COLOR[k] || (k === 'all' ? '#64748B' : '#94A3B8');
    const bars = alloc.items.map((x) => `<div class="bar-row ${activeHl(x.key)}" data-subj-row="${x.key}"><span class="bar-label">${esc(x.name)}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.max(7, Math.round(x.hours / maxV * 100))}%;background:${colorOf(x.key)}"></div></div><span class="bar-val">${fmt1(x.hours)}h</span></div>`).join('');
    const diff = round1(alloc.total - alloc.available);
    const fit = diff > 1e-9 ? `<span class="fit-chip over">가능 ${fmtN(alloc.available)}h < 필요 ${fmt1(alloc.total)}h · ${fmtN(diff)}h 부족</span>`
      : diff < -0.5 ? `<span class="fit-chip room">가능 ${fmtN(alloc.available)}h · 여유 ${fmtN(-diff)}h는 밀림 회수용</span>`
        : `<span class="fit-chip ok">가능 시간 딱 맞음</span>`;

    return `<div class="card alloc-card" data-testid="alloc-card">
      <div class="alloc-top">
        <div>
          <div class="section-title">${I.chart} ${week.week}주차 ${dayType === 'week' ? '평일' : '주말'} 하루 시간 <span class="tag tag-gray" style="font-weight:700">실시간 계산</span></div>
          <div class="section-sub">내신은 학교 자료가 1순위. 요일별 주력 과목을 몰아서 하고, 강점·약점 누르면 비율이 바로 바뀝니다.</div>
        </div>
        <div class="alloc-phase">
          <div class="seg" style="width:auto">
            <button type="button" class="${dayType === 'week' ? 'active' : ''}" data-action="set-naesin-daytype" data-value="week">평일</button>
            <button type="button" class="${dayType === 'weekend' ? 'active' : ''}" data-action="set-naesin-daytype" data-value="weekend">주말</button>
          </div>
        </div>
      </div>
      <div class="alloc-total-row">
        <span class="alloc-total" id="alloc-total" data-testid="alloc-total">${fmt1(alloc.total)}<small>h / 하루</small></span>
        <span class="alloc-total-meta">${esc(alloc.activeDays.join('·'))}요일 기준 · 계획은 할 수 있는 양의 80%</span>
        <span class="alloc-active" data-testid="alloc-active-subj">강조 · ${SUBJ_TAB[state.activeSubject] || '국어'}</span>
        ${fit}
      </div>
      <div class="bars">${bars}</div>
      <div class="alloc-controls">
        <div class="alloc-controls-title">강점·약점 눌러서 바로 다시 계산</div>
        ${swChipsHTML()}
      </div>
      <div class="alloc-controls-title" style="margin-top:12px;font-weight:600;color:var(--sub)">※ 주차별 상세 배분은 아래 '${week.week}주차' 주간 표에 있어요.</div>
    </div>`;
  }

  function renderAllocCard() {
    return state.form.track === 'naesin' ? renderNaesinAllocCard() : renderCsatAllocCard();
  }

  /* =========================================================
     로드맵 조각 — 플랫폼 풀커리(멀티 탭)
     ========================================================= */
  function sourceItems(ids, limit) {
    const seen = new Set(); const out = [];
    (ids || []).forEach((id) => {
      if (seen.has(id)) return; const s = SOURCE_MAP[id]; if (!s) return;
      seen.add(id); out.push(s);
    });
    return out.slice(0, limit || 6);
  }
  function srcDetailsHTML(ids, limit) {
    const list = sourceItems(ids, limit || 6);
    if (!list.length) return '';
    return `<details class="src-details"><summary>출처 링크 ${list.length}개 보기</summary><ul class="src-list">
      ${list.map((s) => `<li><span class="src-org">${esc(s.org || s.type || '출처')}</span>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a>` : `<span>${esc(s.title)}</span>`}${s.date ? ` <span class="muted tiny">(${esc(s.date)})</span>` : ''}</li>`).join('')}
    </ul></details>`;
  }

  function subjCardHTML(platform, subj, band, pb) {
    const sb = DB.subjects[subj].bands[band];
    const comm = (sb.community_notes && sb.community_notes[0]) || null;
    const commText = comm ? comm.text : ((DB.subjects[subj].community_consensus || [])[0] || {}).text;
    const commIds = comm ? [comm.source_id] : [];
    const pc = DB.single_platform_curriculums[platform];
    const ids = commIds.concat((pc.source_ids || []).slice(0, 5));
    return `<div class="subj-card" data-subj-card="${subj}">
      <div class="subj-head">
        <span class="subj-mark ${subj}">${SUBJ_MARK[subj]}</span>
        <span class="subj-name">${SUBJ_NAME[subj]}</span>
        <span class="subj-band">${esc(sb.label)}</span>
        <span class="subj-who">${esc(pb.instructor || '교재·기출')}${pb.hours_per_day ? `<small>하루 ${esc(pb.hours_per_day)}</small>` : ''}</span>
      </div>
      <ul class="track-list">${(pb.track || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="book-chips">${(pb.textbooks || []).map((t) => `<span class="book-chip">${esc(t)}</span>`).join('')}</div>
      <p class="why-line"><b>왜 이 라인?</b> ${esc(pb.why || '')}</p>
      ${(courseBandPlanHTML(subj, platform, band) || (platform === 'self' ? courseSelfPlanHTML(subj, band) : ''))}
      <div class="notes">
        <div class="note-line"><span class="nl-k">선행조건</span><span>${esc((sb.prerequisites || []).join(' → '))}</span></div>
        <div class="note-line"><span class="nl-k">다음 단계</span><span>${esc((sb.next_steps || []).join(' → '))}</span></div>
        ${commText ? `<div class="note-line comm"><span class="nl-k">커뮤니티 한 줄</span><span>${esc(commText)}</span></div>` : ''}
      </div>
      <div class="tag-row">${(sb.pitfalls || []).slice(0, 3).map((p) => `<span class="tag tag-coral">주의 · ${esc(p)}</span>`).join('')}</div>
      ${srcDetailsHTML(ids, 6)}
    </div>`;
  }

  function renderPlatformCard(platform) {
    const f = state.form; const pc = DB.single_platform_curriculums[platform];
    const grade = f.grade;

    if (platform === 'megastudy' || platform === 'mimac') {
      const pass = pc.pass || {};
      const priceKey = Object.keys(pass).find((k) => k.indexOf('prices_as_of') === 0);
      const prices = priceKey ? pass[priceKey] : {};
      const chips = Object.entries(prices).map(([k, v]) => `<span class="price-chip">${esc(k)} ${esc(v)}</span>`).join('');
      return `<div class="card" data-testid="platform-section" data-platform="${platform}">
        <div class="plat-intro">
          <span class="pi-badge">${esc(PLATFORM_LABEL[platform])}</span>
          <div>
            <div class="pi-title">${esc(pc.display_name)} — ${esc(pc.type)}</div>
            <div class="pi-desc">${esc(pc.how_to_use)}<br><b>${esc(grade === 'high1' ? '고1' : grade === 'high2' ? '고2' : grade === 'high3' ? '고3' : 'N수')} 기준</b> · ${esc((pc.grade_year_fit || {})[grade] || '')}</div>
            <div class="price-row" style="display:flex;flex-wrap:wrap;gap:5px;margin-top:7px">${chips}</div>
            <div class="tag-row">${(pc.watch_outs || []).map((w) => `<span class="tag tag-coral">주의 · ${esc(w)}</span>`).join('')}</div>
          </div>
        </div>
        <div class="subj-grid">
          ${['korean', 'math', 'english', 'social', 'science'].map((subj) => {
            const band = bandFor(subj, f.grades[subj]);
            const pb = pc.subjects[subj].bands[band];
            return subjCardHTML(platform, subj, band, pb);
          }).join('')}
        </div>
        <div class="card-pad" style="padding-top:0">${srcDetailsHTML(pc.source_ids, 10)}</div>
      </div>`;
    }

    if (platform === 'live') {
      // 등급 기준: 5과목 중 가장 낮은 등급
      const worst = Math.max.apply(null, SUBJ_KEYS.map((k) => effGrade(f.grades[k])));
      const band = worst <= 1 ? 'top' : worst === 2 ? 'upper' : worst <= 4 ? 'mid' : 'low';
      const lb = pc.live_by_subject_band[band];
      const providers = pc.providers || {};
      const provHTML = Object.keys(providers).map((key) => {
        const p = providers[key];
        const pr = p.price ? (typeof p.price === 'string' ? p.price : (p.price.monthly_estimate ? `${p.price.monthly_estimate} (강의비 ${p.price.lecture_fee || ''})` : JSON.stringify(p.price))) : '';
        return `<div class="provider-card">
          <div class="provider-name">${esc(p.name)}${p.price ? `<span class="price-line">${esc(typeof p.price === 'string' ? p.price : (p.price.monthly_estimate || '가격 확인'))}</span>` : ''}</div>
          <div class="provider-op">${esc(p.operator || '')}</div>
          <div class="provider-how">${esc(p.how || '')}</div>
          ${pr && typeof p.price !== 'string' ? `<div class="provider-how"><b>가격</b> ${esc(pr)}</div>` : ''}
          <div class="pros-cons">
            <div class="pc-col pro"><div class="pc-t">장점</div><ul>${(p.pros || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
            <div class="pc-col con"><div class="pc-t">단점</div><ul>${(p.cons || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
          </div>
          ${p.recommended_for ? `<div class="provider-how"><b>이런 학생에게</b> ${esc(p.recommended_for.join(' · '))}</div>` : ''}
          ${p.instructors ? `<div class="provider-how"><b>강사</b> ${Object.entries(p.instructors).map(([s, arr]) => `${({ korean: '국어', math: '수학', english: '영어', social: '통사', science: '통과' }[s] || s)} ${arr.join(', ')}`).join(' / ')}</div>` : ''}
          ${p.instructors_2026_2027_season ? `<div class="provider-how"><b>강사(2026~2027 시즌)</b> ${Object.entries(p.instructors_2026_2027_season).map(([s, arr]) => `${({ korean: '국어', math: '수학', english: '영어', social: '통사', science: '통과' }[s] || s)} ${arr.join(', ')}`).join(' / ')}</div>` : ''}
          ${p.season_note ? `<div class="provider-how">${esc(p.season_note)}</div>` : ''}
        </div>`;
      }).join('');
      const crit = pc.live_vs_indang_criteria;
      return `<div class="card" data-testid="platform-section" data-platform="live">
        <div class="plat-intro">
          <span class="pi-badge">현강 라이브</span>
          <div>
            <div class="pi-title">${esc(pc.display_name)} — ${esc(pc.type)}</div>
            <div class="pi-desc">${esc(pc.overview || '')}</div>
            <div class="tag-row">${(pc.watch_outs || []).map((w) => `<span class="tag tag-coral">주의 · ${esc(w)}</span>`).join('')}</div>
          </div>
        </div>
        <div class="subj-card">
          <div class="subj-head"><span class="subj-band">${gradefLabelWorst(worst)}</span><span class="subj-name" style="font-size:14.5px">지금 등급 기준 라이브 추천</span></div>
          <ul class="track-list">${(lb.recommended || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <p class="why-line"><b>왜?</b> ${esc(lb.why || '')}</p>
          ${COURSE_SUBJS.map((s) => courseLivePlanHTML(s)).join('')}
          <div class="criteria-grid">
            <div class="criteria-col"><h4>라이브가 맞는 경우</h4><ul>${(crit.choose_live_if || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
            <div class="criteria-col"><h4>인강 패스가 맞는 경우</h4><ul>${(crit.choose_indang_pass_if || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
            <div class="criteria-col"><h4>독학이 맞는 경우</h4><ul>${(crit.choose_self_if || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
          </div>
        </div>
        ${provHTML}
        <div class="card-pad" style="padding-top:0">${srcDetailsHTML(pc.source_ids, 10)}</div>
      </div>`;
    }

    // self
    return `<div class="card" data-testid="platform-section" data-platform="self">
      <div class="plat-intro">
        <span class="pi-badge">독학</span>
        <div>
          <div class="pi-title">${esc(pc.display_name)} — ${esc(pc.type)}</div>
          <div class="pi-desc">${esc(pc.overview || '')}<br>${esc(pc.how_to_use || '')}</div>
          <div class="tag-row">${(pc.watch_outs || []).map((w) => `<span class="tag tag-coral">주의 · ${esc(w)}</span>`).join('')}</div>
        </div>
      </div>
      <div class="subj-grid">
        ${['korean', 'math', 'english', 'social', 'science'].map((subj) => {
          const band = bandFor(subj, f.grades[subj]);
          const pb = pc.subjects[subj].bands[band];
          return subjCardHTML('self', subj, band, pb);
        }).join('')}
      </div>
      <div class="card-pad" style="padding-top:0">
        <div class="notes">
          ${(pc.community_notes || []).map((c) => `<div class="note-line comm"><span class="nl-k">커뮤니티</span><span>${esc(c.text)}</span></div>`).join('')}
        </div>
        ${srcDetailsHTML(pc.source_ids, 8)}
      </div>
    </div>`;
  }

  function renderPlatformSection() {
    const plats = platformsOf(state.form);
    if (!plats.length) return '';
    const active = plats.indexOf(state.platformTab) >= 0 ? state.platformTab : plats[0];
    state.platformTab = active;
    const tabs = plats.length > 1
      ? `<div class="tabs plat-tabs" role="tablist" aria-label="플랫폼 선택" data-testid="platform-tabs">${plats.map((p) => `<button type="button" role="tab" aria-selected="${p === active}" class="tab ${p === active ? 'active' : ''}" data-action="set-platform-tab" data-value="${p}" data-testid="platform-tab-${p}">${esc(PLATFORM_LABEL[p])} <small>${esc(PLATFORM_SHORT[p])}</small></button>`).join('')}</div>`
      : '';
    return `${tabs}${renderPlatformCard(active)}`;
  }
  function gradefLabelWorst(worst) {
    const band = worst <= 1 ? 'top' : worst === 2 ? 'upper' : worst <= 4 ? 'mid' : 'low';
    return { top: '최상위 (1등급)', upper: '상위 (2등급)', mid: '중위 (3~4등급)', low: '하위·노베 (5등급 이하)' }[band];
  }

  /* =========================================================
     로드맵 조각 — 3단 드릴다운 (수능)
     ========================================================= */
  function currentCsat() {
    const q = $quarterById(state.quarter) || DB.csat_year_roadmap.quarters[0];
    const sp = q.subperiods.find((s) => s.id === state.subperiod) || q.subperiods[0];
    return { q, sp };
  }
  function ensureValidDrill() {
    const q = $quarterById(state.quarter) || DB.csat_year_roadmap.quarters[0];
    state.quarter = q.id;
    if (!q.subperiods.find((s) => s.id === state.subperiod)) state.subperiod = q.subperiods[0].id;
    const { sp } = currentCsat();
    if (state.weekIdx < 0 || state.weekIdx >= sp.weeks.length) state.weekIdx = 0;
  }

  function weekHoursBlocksHTML(week, alloc, qid, sp, weekIdx) {
    const taskMap = week.tasks || {};
    const inqRot = sp ? isInquiryRotation(PHASE_BY_SUB[sp.id]) : false;
    const blocks = [
      { key: 'korean', name: '국어', h: alloc.v.korean, task: taskMap.korean },
      { key: 'math', name: '수학', h: alloc.v.math, task: taskMap.math },
      { key: 'english', name: '영어', h: alloc.v.english, task: taskMap.english },
      { key: 'inquiry', name: '탐구', h: alloc.inquiry, task: taskMap.inquiry,
        sub: inqRot ? `탐구 ${fmt1(alloc.inquiry)}h (통사·통과 격일 ${fmt1(alloc.inquiry)}h)` : `통사 ${fmt1(alloc.social)}h · 통과 ${fmt1(alloc.science)}h` }
    ];
    const q = qid ? $quarterById(qid) : null;
    const localStart = (q && sp) ? subperiodLocalStart(q, sp) : 0;
    const slotNo = localStart + (weekIdx | 0) + 1;
    const lineOf = (subj, tag) => (qid ? courseSlotSummaryLines(subj, qid, slotNo, tag) : '');
    return `<div class="hours-grid">${blocks.map((b) => `
      <div class="hour-block ${activeHl(b.key)}" data-subj="${b.key}" data-subj-block="${b.key}">
        <div class="hb-top"><span class="hb-subj">${b.name}${b.sub ? `<span class="muted tiny" style="font-weight:600"> · ${b.sub}</span>` : ''}</span><span class="hb-h">${fmt1(b.h)}h</span></div>
        <div class="hb-task">${esc(b.task || '')}</div>
        ${b.key === 'korean' ? lineOf('korean') : ''}
        ${b.key === 'math' ? lineOf('math') : ''}
        ${b.key === 'english' ? lineOf('english') : ''}
        ${b.key === 'inquiry' ? (lineOf('social', '통사') + lineOf('science', '통과')) : ''}
      </div>`).join('')}</div>`;
  }

  function renderCsatDrilldown() {
    ensureValidDrill();
    const q = DB.csat_year_roadmap;
    const { q: curQ, sp } = currentCsat();
    const f = state.form;
    const alloc = computeAllocation(PHASE_BY_SUB[sp.id], f);

    const qTabs = q.quarters.map((qq) => {
      const active = qq.id === curQ.id;
      return `<button type="button" class="tab ${active ? 'active' : ''}" data-action="set-quarter" data-value="${qq.id}" aria-pressed="${active}">${qq.id} <small>${Q_SHORT[qq.id]}</small></button>`;
    }).join('');

    const subTabs = curQ.subperiods.map((ss) => {
      const active = ss.id === sp.id;
      const isLong = ss.weeks.length && ss.span && ss.span.indexOf('8주') === 0;
      return `<button type="button" class="sub-tab ${active ? 'active' : ''}" data-action="set-subperiod" data-value="${ss.id}" aria-pressed="${active}">${esc(ss.label)} <span class="sub-span">${esc(isLong ? '8주' : (ss.span || ''))}</span></button>`;
    }).join('');

    const weeksHTML = sp.weeks.map((w, idx) => {
      const locked = state.paidPreview && idx >= 1;
      if (locked) return lockedWeekHTML(`${w.week}주차`, w.goal);
      const open = state.weekIdx === idx;
      return `<div class="week-card ${open ? 'open' : ''}" data-week-card="${idx}">
        <button type="button" class="week-head" data-action="toggle-week" data-week="${idx}" aria-expanded="${open}">
          <span class="week-num">${w.week}주차</span>
          <span class="week-title">${esc(w.goal)}</span>
          ${I.chev}
        </button>
        ${open ? `<div class="week-body">
          <div class="week-goal"><b>핵심 목표</b> — ${esc(w.goal)}</div>
          ${weekHoursBlocksHTML(w, alloc, curQ.id, sp, idx)}
          <div class="week-check"><b>체크</b> — ${esc(w.check || '')}</div>
          <div class="week-cta">
            <button type="button" class="btn btn-primary btn-sm" data-action="open-week" data-week="${idx}">이 주차 주간 체크리스트 열기 ${I.arrow}</button>
          </div>
        </div>` : ''}
      </div>`;
    }).join('');

    const plats = platformsOf(f);
    const recHTML = plats.map((p) => {
      const r = sp.recommended ? (sp.recommended[p] || '') : '';
      return r ? `<div class="reco-line" data-reco-platform="${p}"><b>${esc(PLATFORM_LABEL[p])} 추천:</b> ${esc(r)}</div>` : '';
    }).join('');

    return `<div class="section" id="drilldown">
      <div class="section-head">
        <div>
          <div class="section-title">${I.cal} 3단 로드맵 — 분기 → 구간 → 4주</div>
          <div class="section-sub">탭을 내려가면 그 주에 뭘 몇 시간 하는지 나옵니다. 분·문제 번호가 아니라 시간 단위.</div>
        </div>
      </div>
      <div class="tabs" role="tablist" aria-label="분기">${qTabs}</div>
      <div class="tabs tabs-sub" role="tablist" aria-label="구간">${subTabs}</div>

      <div class="card period-card">
        <div class="period-head">
          <span class="period-num ${curQ.id.toLowerCase()}">${curQ.id}</span>
          <div>
            <div class="period-goals">${esc(sp.goal)}</div>
            <div class="period-meta">${esc(curQ.label)} · ${esc(sp.span || '')}${sp.cycle_note ? ' · 4주 사이클 ×2' : ''}</div>
          </div>
        </div>
        <div class="period-body">
          ${sp.cycle_note ? `<div class="cycle-note">${esc(sp.cycle_note)}</div>` : ''}
          <div class="sub-goal">
            <div class="sg-title">${esc(sp.label)} 핵심 과제 <span class="sg-span">${esc(sp.span || '')}</span></div>
            <ul class="k-task-list">${(sp.key_tasks || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
            ${recHTML}
          </div>
          <div style="margin-top:12px">${weeksHTML}</div>
        </div>
      </div>
    </div>`;
  }

  /* =========================================================
     로드맵 조각 — 내신 4주/8주
     ========================================================= */
  function mapNaesinSubj(s) {
    if (s === '수학') return 'math';
    if (s === '국어') return 'korean';
    if (s === '영어') return 'english';
    if (String(s).indexOf('탐구') === 0) return 'inquiry';
    if (s === '전 과목') return 'all';
    return 'review';
  }
  function naesinBandKey(worst) {
    return worst <= 1 ? 'top' : worst === 2 ? 'upper' : worst <= 4 ? 'mid' : 'low';
  }

  function renderNaesinDrilldown() {
    const f = state.form;
    const tpl = DB.naesin_templates[f.naesinDur];
    const weeks = tpl.weeks;
    if (state.naesinWeekIdx < 0 || state.naesinWeekIdx >= weeks.length) state.naesinWeekIdx = 0;
    const worst = Math.max.apply(null, SUBJ_KEYS.map((k) => effGrade(f.grades[k])));
    const bandKey = state.bandView || naesinBandKey(worst);
    const bandInfo = tpl.by_band[bandKey];
    const academy = f.academyDays || [];

    const weekTabs = weeks.map((w, i) => `<button type="button" class="sub-tab ${state.naesinWeekIdx === i ? 'active' : ''}" data-action="open-naesin-week" data-week="${i}" aria-pressed="${state.naesinWeekIdx === i}">${w.week}주차 ${state.paidPreview && i >= 1 ? '🔒' : ''}<span class="sub-span">${esc(w.d_day || '')}</span></button>`).join('');

    const weekHTML = weeks.map((w, idx) => {
      const locked = state.paidPreview && idx >= 1;
      if (locked) return lockedWeekHTML(`${w.week}주차`, `${w.title}`);
      const open = state.naesinWeekIdx === idx;
      const dayRows = (w.weekday_plan || []).map((d) => {
        const isAcademy = academy.includes(d.day);
        if (isAcademy) {
          return `<div class="day-row academy"><span class="dr-day">${d.day}</span><div class="dr-blocks"><span class="dr-academy">학원 (자동 비움) — 이 날은 계획 비움</span></div></div>`;
        }
        return `<div class="day-row ${WEEKEND.includes(d.day) ? 'weekend' : ''}">
          <span class="dr-day">${d.day}</span>
          <div class="dr-blocks">${(d.blocks || []).map((b) => `<div class="dr-block ${activeHl(mapNaesinSubj(b.subject))}" data-subj-block="${mapNaesinSubj(b.subject)}"><span class="db-subj">${esc(b.subject)}</span><span class="db-h">${fmt1(b.hours)}h</span><span class="db-task">${esc(b.task)}</span></div>`).join('')}</div>
        </div>`;
      }).join('');

      return `<div class="week-card ${open ? 'open' : ''}" data-naesin-week-card="${idx}">
        <button type="button" class="week-head" data-action="open-naesin-week" data-week="${idx}" aria-expanded="${open}">
          <span class="week-num">${w.week}주차</span>
          <span class="week-title"><span class="muted tiny" style="display:block;font-weight:600">${esc(w.d_day || '')}</span>${esc(w.title)}</span>
          ${I.chev}
        </button>
        ${open ? `<div class="week-body">
          <div class="week-goal"><b>목표</b> — ${esc(w.goal)}</div>
          <div class="row" style="margin-top:9px">
            <span class="tag tag-gray">평일 하루 ${fmtN(w.daily_hours['평일'])}h</span>
            <span class="tag tag-gray">주말 하루 ${fmtN(w.daily_hours['주말'])}h</span>
            ${academy.length ? `<span class="tag tag-coral">학원 등원 ${academy.join('·')}요일 자동 비움</span>` : ''}
          </div>
          <div class="section-title" style="font-size:13.5px;margin-top:12px">이번 주 필수 과제</div>
          <ul class="k-task-list">${(w.core_tasks || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          <div class="section-title" style="font-size:13.5px;margin-top:12px">월~일 과목 / 시간 배분</div>
          <div class="day-plan">${dayRows}</div>
          <div class="note-block" style="margin-top:10px">${I.note}<div><b>하루 예시</b> — ${esc(w.daily_action_example || '')}</div></div>
          <div class="week-check"><b>체크</b> — ${esc(w.check || '')}</div>
          <div class="week-cta"><button type="button" class="btn btn-primary btn-sm" data-action="open-naesin-weekly" data-week="${idx}">이 주차 주간 체크리스트 열기 ${I.arrow}</button></div>
        </div>` : ''}
      </div>`;
    }).join('');

    return `<div class="section" id="drilldown">
      <div class="section-head">
        <div>
          <div class="section-title">${I.cal} ${esc(tpl.label)}</div>
          <div class="section-sub">${esc(tpl.tagline)}</div>
        </div>
      </div>

      <div class="card card-pad">
        <div class="section-title" style="font-size:14px">내신 원칙 ${tpl.principles.length}개</div>
        <ul class="k-task-list" style="margin-top:8px">${(tpl.principles || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </div>

      <div class="tabs" style="margin-top:12px">${weekTabs}</div>
      ${weekHTML}

      <div class="card card-pad" style="margin-top:14px">
        <div class="section-head" style="margin:0 0 4px">
          <div><div class="section-title" style="font-size:15px">등급별 — 뺄 것 / 집중할 것</div><div class="section-sub">지금 등급(${gradefLabelWorst(worst)}) 기준으로 먼저 보여줍니다</div></div>
        </div>
        <div class="band-tab-row">${['top', 'upper', 'mid', 'low'].map((bk) => `<button type="button" class="chip-toggle ${bandKey === bk ? 'on strong' : ''}" data-action="set-bandview" data-value="${bk}">${esc(tpl.by_band[bk].label)}</button>`).join('')}</div>
        <div class="band-info">
          <div class="band-info-row skip"><span class="bi-k">뺄 것</span><span>${esc(bandInfo.what_to_skip)}</span></div>
          <div class="band-info-row focus"><span class="bi-k">집중</span><span>${esc(bandInfo.what_to_focus)}</span></div>
          <div class="band-info-row time"><span class="bi-k">시간 조정</span><span>${esc(bandInfo.time_adjustment)}</span></div>
          ${(bandInfo.notes || []).map((n) => `<div class="band-info-row"><span class="bi-k muted">메모</span><span>${esc(n)}</span></div>`).join('')}
        </div>
      </div>

      <div class="d-desktop-2col" style="margin-top:14px">
        <div class="card card-pad">
          <div class="section-title" style="font-size:15px">직전 3일 체크리스트</div>
          <ul class="checklist">${(tpl.last3days_checklist || []).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
        </div>
        <div class="card card-pad">
          <div class="section-title" style="font-size:15px">전날 체크리스트</div>
          <ul class="checklist">${(tpl.eve_checklist || []).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>`;
  }

  /* =========================================================
     과목별 스와이프 인사이트 캐러셀
     - DB.subject_insights.subjects[과목].chips → headline/sub/path/books/watch
     - 선택한 플랫폼별 강좌·교재는 subjects.*.bands + single_platform_curriculums 에서 매칭
     - live는 운영처 안내, self는 교재만
     ========================================================= */
  function liveSubjectLines(subj) {
    const pc = DB.single_platform_curriculums.live;
    const out = [];
    Object.keys(pc.providers || {}).forEach((key) => {
      const p = pc.providers[key];
      const insMap = p.instructors || p.instructors_2026_10_representative || p.instructors_2026_2027_season;
      if (insMap && insMap[subj] && insMap[subj].length) {
        out.push({ name: p.name, names: insMap[subj], operator: p.operator || '' });
      }
    });
    return out;
  }

  function insightPlatformBlockHTML(subj, platform, bandKey, chip) {
    const hint = chip.platform_hint && chip.platform_hint[platform];
    const badge = `<span class="iplat-badge p-${platform}">${esc(PLATFORM_LABEL[platform])}</span>`;
    const korRows = courseNowBadgeRows(subj, platform);
    const korBlockHTML = korRows ? `<div class="iplat-kor" data-testid="sum-kor-${subj === 'korean' ? '' : subj + '-'}${platform}">${korRows}</div>` : '';
    if (platform === 'live') {
      const pc = DB.single_platform_curriculums.live;
      const lines = liveSubjectLines(subj);
      const lb = (pc.live_by_subject_band || {})[bandKey] || (pc.live_by_subject_band || {}).mid || {};
      const cmp = (pc.live_vs_indang_criteria || {}).cost_compare_2026_12 || {};
      const liveRows = lines.length
        ? lines.map((l) => `<div class="iplat-live-row"><b>${esc(l.name)}</b> <span>${esc(l.names.join(' · '))}</span></div>`).join('')
        : `<div class="iplat-live-row">${esc((lb.recommended || []).join(' / '))}</div>`;
      const costBits = [cmp['시대인재_LIVE'] ? `시대인재 LIVE ${cmp['시대인재_LIVE']}` : '', cmp['러셀_LIVE_단과'] ? `러셀 LIVE ${cmp['러셀_LIVE_단과']}` : '', cmp['대성인라이브'] ? `대성인라이브 ${cmp['대성인라이브']}` : ''].filter(Boolean).join(' · ');
      return `<div class="iplat live" data-iplat="live">
        <div class="iplat-head">${badge}<span class="iplat-ins">운영처 안내</span></div>
        ${hint ? `<div class="iplat-hint">${esc(hint)}</div>` : ''}
        <div class="iplat-live-list">${liveRows}</div>
        <div class="iplat-why">${esc(lb.why || '')}</div>
        ${costBits ? `<div class="iplat-meta">비용: ${esc(costBits)}</div>` : ''}
        <div class="iplat-meta notice">2028 시즌 라인업·개강·가격은 공지 확인 필요</div>
        ${korBlockHTML}
      </div>`;
    }
    const pc = DB.single_platform_curriculums[platform];
    const subjCur = pc && pc.subjects ? pc.subjects[subj] : null;
    if (!subjCur || !subjCur.bands) return '';
    const bands = subjCur.bands;
    const pb = bands[bandKey] || bands.low || bands[Object.keys(bands)[0]];
    if (!pb) return '';
    if (platform === 'self') {
      const books = pb.textbooks || pb.track || [];
      return `<div class="iplat self" data-iplat="self">
        <div class="iplat-head">${badge}<span class="iplat-ins">교재만</span></div>
        ${hint ? `<div class="iplat-hint">${esc(hint)}</div>` : ''}
        <div class="book-chips">${books.map((b) => `<span class="book-chip">${esc(b)}</span>`).join('')}</div>
        <div class="iplat-why">${esc(pb.why || '')}</div>
        ${korBlockHTML}
      </div>`;
    }
    const selT = selectedTeacherOf(subj);
    const selHere = selT && selT.platform === platform && selT.kind === 'teacher';
    const bandWhy = selHere ? (TEACHER_DESC[selT.instructor] || pb.why || '') : (pb.why || '');
    const trackList = selHere
      ? selT.courses.map((c) => `${c.short || c.name} · 총 ${c.lectures_total}강${c.avg_min ? ` · 평균 ${c.avg_min}분` : ` · 평균 미표시(${KOR_STD_MIN}분 가정)`}`)
      : (pb.track || []);
    const bookList = selHere ? selT.courses.map((c) => c.name) : (pb.textbooks || []);
    return `<div class="iplat" data-iplat="${platform}">
      <div class="iplat-head">${badge}<span class="iplat-ins">${esc(selHere ? selT.instructor : (pb.instructor || '교재'))}</span>${pb.hours_per_day ? `<span class="iplat-h">하루 ${esc(pb.hours_per_day)}</span>` : ''}${selHere ? '<span class="iplat-h">내가 고른 선생님</span>' : ''}</div>
      ${hint ? `<div class="iplat-hint">${esc(hint)}</div>` : ''}
      <ol class="iplat-track">${trackList.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>
      <div class="book-chips">${bookList.map((b) => `<span class="book-chip">${esc(b)}</span>`).join('')}</div>
      <div class="iplat-why">${esc(bandWhy)}</div>
      ${korBlockHTML}
    </div>`;
  }

  /* =========================================================
     분석 결과 스텝 플로 — 과목 5장 + 총정리본 1장
     - 입력 → 분석(1~2초) → 국어·수학·영어·통사·통과·총정리 순서로 한 화면씩
     - 과목 화면은 390×844 한 화면에 맞게 압축해 보여주고,
       전체 내용은 마지막 총정리본에 빠짐없이 모아 보여준다.
     ========================================================= */
  const STEP_COUNT = 6;
  const STEP_TAB = { korean: '국어', math: '수학', english: '영어', social: '통사', science: '통과', summary: '총정리' };

  function sentenceParts(text) {
    const s = String(text || '').trim();
    if (!s) return [];
    const out = [];
    let cur = '';
    for (let i = 0; i < s.length; i++) {
      cur += s[i];
      const ch = s[i];
      // 문장 끝: . ! ? 뒤에 공백이나 문자열 끝이 올 때만 (D.code·1.5h 같은 점은 자르지 않음)
      if ((ch === '.' || ch === '!' || ch === '?') && (i === s.length - 1 || /\s/.test(s[i + 1]))) {
        while (i + 1 < s.length && /[.!?]/.test(s[i + 1])) { i++; cur += s[i]; }
        if (cur.trim()) out.push(cur.trim());
        cur = '';
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  // 앞 문장부터 maxLen 글자 안에서 고른다. 첫 문장이 더 길면 첫 문장을 그대로 쓴다.
  function pickSentences(text, maxLen) {
    const parts = sentenceParts(text);
    if (!parts.length) return '';
    let out = parts[0];
    for (let i = 1; i < parts.length; i++) {
      const cand = out + ' ' + parts[i];
      if (cand.length <= maxLen) out = cand; else break;
    }
    return out;
  }

  // 스텝용 헤드라인: 40자 안에서 앞 문장부터.
  // 첫 문장이 46자를 넘으면 마지막 문장(보통 핵심 지시·경고)을 쓰고, 40자 초과면 tight(작은 글자)로 표시
  function stepHeadline(chip) {
    const full = String(chip.headline || '').trim();
    const parts = sentenceParts(full);
    if (!parts.length) return { text: '', tight: false };
    let out = parts[0];
    if (out.length > 46 && parts.length > 1) {
      const last = parts[parts.length - 1];
      if (last.length <= 46) return { text: last, tight: last.length > 34 };
      return { text: out, tight: true };
    }
    for (let i = 1; i < parts.length; i++) {
      const cand = out + ' ' + parts[i];
      if (cand.length <= 40) out = cand; else break;
    }
    return { text: out, tight: out.length > 40 };
  }

  // 스텝용 플랫폼 매칭 한 줄: 강사명(+하루 시간) + 핵심 한 줄(hint 우선)
  function stepPlatformLine(subj, platform, chip) {
    const hint = chip.platform_hint && chip.platform_hint[platform];
    if (platform === 'live') {
      const lines = liveSubjectLines(subj);
      const pc = DB.single_platform_curriculums.live;
      const lb = (pc.live_by_subject_band || {})[chip.band] || (pc.live_by_subject_band || {}).mid || {};
      const who = lines.length ? lines.map((l) => `${l.name} ${l.names.join('·')}`).join(' / ') : (lb.recommended || []).join(' / ');
      return { platform, main: '운영처 안내', text: hint || who || (lb.why || '') };
    }
    const pc = DB.single_platform_curriculums[platform];
    const sc = pc && pc.subjects ? pc.subjects[subj] : null;
    const pb = sc && sc.bands ? (sc.bands[chip.band] || sc.bands.low || sc.bands[Object.keys(sc.bands)[0]]) : null;
    if (platform === 'self') {
      return { platform, main: '교재만', text: hint || (pb && pb.why) || '기출·EBS 연계·실모 중심 독학 조합' };
    }
    const who = pb ? `${pb.instructor || '교재'}${pb.hours_per_day ? ' · 하루 ' + pb.hours_per_day : ''}` : '교재';
    return { platform, main: who, text: hint || (pb && pb.why) || '' };
  }

  function stepPlatformLineHTML(subj, platform, chip) {
    const l = stepPlatformLine(subj, platform, chip);
    return `<div class="ss-plat-line" data-testid="step-plat-${platform}"><span class="iplat-badge p-${platform}">${esc(PLATFORM_LABEL[platform])}</span><b>${esc(l.main)}</b><span class="ss-plat-text">${esc(l.text)}</span></div>`;
  }

  // 과목별 스텝: 한 플랫폼당 한 줄로 압축(대표 강좌 1개 + 나머지 개수). 전체 목록은 총정리본·플랫폼 카드에.
  function subjectStepHTML(subj, idx) {
    const ins = subjectIns()[subj] || { chips: [] };
    const chip = findChip(subj, state.chips[subj]);
    if (!chip) return '';
    const chips = ins.chips || [];
    const plats = platformsOf(state.form);
    const time = subjectTimeInfo(subj);
    const isInq = subj === 'social' || subj === 'science';
    const hl = stepHeadline(chip);
    const subShort = pickSentences(chip.sub || '', 58);
    const chipsHTML = chips.map((c) => `<button type="button" class="ins-chip ${c.id === chip.id ? 'on' : ''}" data-action="set-chip" data-subj="${subj}" data-chip="${c.id}" data-testid="chip-${subj}-${c.id}" aria-pressed="${c.id === chip.id}">${esc(c.label)}</button>`).join('');
    const pathHTML = (chip.path || []).map((p, i) => `<li><span class="ins-step">${i + 1}</span><span>${esc(p)}</span></li>`).join('');
    const books = (chip.books || []).slice(0, 4);
    const watch = (chip.watch || []).slice(0, 2);
    const platHTML = plats.length
      ? plats.map((p) => stepPlatformLineHTML(subj, p, chip)).join('')
      : `<div class="ss-plat-line"><span class="ss-plat-text">플랫폼을 고르면 강좌·교재를 매칭해 드립니다.</span></div>`;
    return `<div class="step-slide-inner subject-step" data-ins-subj="${subj}" data-ins-chip="${chip.id}">
      <div class="ss-head">
        <span class="subj-mark ${subj}">${SUBJ_MARK[subj]}</span>
        <div class="ss-title">
          <span class="ss-no">STEP ${String(idx + 1).padStart(2, '0')} / 05</span>
          <h2 class="ss-name">${esc(SUBJ_NAME[subj])}</h2>
        </div>
        <span class="ss-chipstate">${esc(chip.label)}</span>
        ${isInq ? `<span class="tag tag-notice ss-inq-tag">2028 신설 · 공지 확인 필요</span>` : ''}
      </div>
      <div class="ss-chips" role="group" aria-label="${esc(SUBJ_NAME[subj])} 현재 상태 선택">${chipsHTML}</div>
      <div class="ss-headline ${hl.tight ? 'tight' : ''}" data-testid="step-headline-${subj}">${esc(hl.text)}</div>
      <p class="ss-sub" data-testid="step-sub-${subj}">${esc(subShort)}</p>
      <div class="ss-path">
        <div class="ss-label">추천 경로</div>
        <ol class="ins-path">${pathHTML}</ol>
      </div>
      <div class="ss-time-row">
        <div class="ss-time-main" data-testid="ins-time-${subj}">${I.clock.replace('<svg', '<svg style="width:16px;height:16px;flex:none;color:var(--blue)"')}<b>${esc(time.main)}</b><span>${esc(time.sub)}</span></div>
        ${chip.time_note ? `<div class="ss-time-note">${esc(chip.time_note)}</div>` : ''}
      </div>
      <div class="ss-books">
        <div class="ss-label">추천 교재</div>
        <div class="book-chips">${books.map((b) => `<span class="book-chip">${esc(b)}</span>`).join('')}</div>
      </div>
      <div class="ss-plats">
        <div class="ss-label">플랫폼 매칭 ${plats.length > 1 ? `<span class="tag tag-gray">${plats.length}개</span>` : ''}</div>
        <div class="ss-plat-lines ${plats.length > 1 ? 'multi' : ''}">${platHTML}</div>
      </div>
      ${stepCourseLineHTML(subj, plats)}
      ${watch.length ? `<div class="tag-row ss-watch">${watch.map((w) => `<span class="tag tag-coral">주의 · ${esc(w)}</span>`).join('')}</div>` : ''}
    </div>`;
  }

  function autoRecommendationLabel(subj, chip) {
    const plats = platformsOf(state.form);
    for (let i = 0; i < plats.length; i++) {
      const p = plats[i];
      if (p === 'megastudy' || p === 'mimac') {
        const r = teacherRanking(subj, p, chip)[0];
        if (r && r.score > 0) return `${r.instructor} · ${PLATFORM_LABEL[p]}`;
      } else if (p === 'live') return '현강 라이브 트랙';
      else if (p === 'self') return '독학 교재·기출 트랙';
    }
    return '';
  }

  function summarySubjectHTML(subj, idx) {
    const ins = subjectIns()[subj] || { chips: [] };
    const chip = findChip(subj, state.chips[subj]);
    if (!chip) return '';
    const plats = platformsOf(state.form);
    const time = subjectTimeInfo(subj);
    const isInq = subj === 'social' || subj === 'science';
    const sel = selectedTeacherOf(subj);
    const pathHTML = (chip.path || []).map((p, i) => `<li><span class="ins-step">${i + 1}</span><span>${esc(p)}</span></li>`).join('');
    const platBlocks = plats.length
      ? plats.map((p) => insightPlatformBlockHTML(subj, p, chip.band, chip)).join('')
      : `<div class="iplat-why">플랫폼을 고르면 강좌·교재를 매칭해 드립니다.</div>`;
    let pickHTML = '';
    if (sel) {
      const who = `${sel.instructor} · ${PLATFORM_LABEL[sel.platform] || sel.platform}`;
      const courseText = sel.kind === 'teacher' ? sel.courses.map((c) => `${c.short || c.name}(${c.lectures_total}강)`).join(' · ') : '';
      pickHTML = `<div class="sum-picked" data-testid="sum-picked-${subj}">
        <div class="sum-picked-line">
          <span class="sum-picked-k">내가 고른 선생님</span>
          <b>${esc(who)}</b>
          <button type="button" class="sum-picked-btn" data-action="step-goto" data-step="${idx}" data-testid="sum-picked-change-${subj}">바꾸기</button>
        </div>
        ${courseText ? `<div class="sum-picked-cur">${esc(courseText)}</div>` : ''}
      </div>`;
    } else {
      const recLabel = autoRecommendationLabel(subj, chip);
      if (recLabel) pickHTML = `<div class="sum-picked auto" data-testid="sum-autopick-${subj}"><div class="sum-picked-line"><span class="sum-picked-k">추천 (아직 직접 고르지 않음)</span><b>${esc(recLabel)}</b><button type="button" class="sum-picked-btn" data-action="step-goto" data-step="${idx}" data-testid="sum-autopick-change-${subj}">고르기</button></div></div>`;
    }
    return `<section class="sum-subj" data-sum-subj="${subj}" data-testid="summary-subj-${subj}">
      <button type="button" class="sum-subj-head" data-action="step-goto" data-step="${idx}" aria-label="${esc(SUBJ_NAME[subj])} 스텝 다시 보기">
        <span class="subj-mark ${subj}">${SUBJ_MARK[subj]}</span>
        <span class="sum-subj-name">${esc(SUBJ_NAME[subj])}</span>
        <span class="ins-band">${esc(chip.label)}</span>
        ${isInq ? `<span class="tag tag-notice">2028 신설</span>` : ''}
        <span class="sum-subj-time">${esc(time.main)}</span>
        <span class="sum-go">${I.next}</span>
      </button>
      <div class="sum-headline">${esc(chip.headline)}</div>
      ${chip.sub ? `<p class="sum-desc">${esc(chip.sub)}</p>` : ''}
      <div class="sum-block">
        <div class="sum-label">추천 경로</div>
        <ol class="ins-path">${pathHTML}</ol>
      </div>
      <div class="sum-block">
        <div class="sum-label">하루 시간</div>
        <div class="sum-time"><b>${esc(time.main)}</b><span>${esc(time.sub)}</span></div>
        ${chip.time_note ? `<div class="sum-time-note">${esc(chip.time_note)}</div>` : ''}
      </div>
      <div class="sum-block">
        <div class="sum-label">추천 교재</div>
        <div class="book-chips">${(chip.books || []).map((b) => `<span class="book-chip">${esc(b)}</span>`).join('')}</div>
      </div>
      <div class="sum-block" data-testid="sum-match-${subj}">
        <div class="sum-label">선택한 플랫폼 · 선생님 매칭 ${plats.length > 1 ? `<span class="tag tag-gray">${plats.length}개</span>` : ''}</div>
        ${pickHTML}
        ${platBlocks}
      </div>
      ${(chip.watch || []).length ? `<div class="tag-row sum-watch">${chip.watch.map((w) => `<span class="tag tag-coral">주의 · ${esc(w)}</span>`).join('')}</div>` : ''}
    </section>`;
  }

  function summaryAllocHTML() {
    const f = state.form;
    if (f.track !== 'naesin') {
      const { sp } = currentCsat();
      const alloc = computeAllocation(PHASE_BY_SUB[sp.id], f);
      const rows = [
        ['국어', alloc.v.korean, SUBJ_COLOR.korean, 'korean'],
        ['수학', alloc.v.math, SUBJ_COLOR.math, 'math'],
        ['영어', alloc.v.english, SUBJ_COLOR.english, 'english'],
        ['통합사회', alloc.social, SUBJ_COLOR.social, 'social'],
        ['통합과학', alloc.science, SUBJ_COLOR.science, 'science']
      ];
      const maxV = Math.max.apply(null, rows.map((r) => r[1]).concat([3]));
      const bars = rows.map(([n, h, c, key]) => `<div class="bar-row" data-subj-row="${key}"><span class="bar-label">${n}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.max(h > 0 ? 7 : 0, Math.round(h / maxV * 100))}%;background:${c}"></div></div><span class="bar-val">${fmt1(h)}h</span></div>`).join('');
      return `<div class="sum-alloc card" data-testid="summary-alloc">
        <div class="sum-alloc-head"><div class="section-title">${I.chart} 하루 시간 배분</div><span class="sum-alloc-phase">${esc(sp.label)} 기준</span></div>
        <div class="alloc-total-row"><span class="alloc-total" data-testid="summary-alloc-total">${fmt1(alloc.total)}<small>h / 하루</small></span><span class="alloc-total-meta">국·수 비중 ${alloc.share}% · 탐구 ${fmt1(alloc.inquiry)}h${isInquiryRotation(PHASE_BY_SUB[sp.id]) ? ` (통사·통과 격일 ${fmt1(alloc.inquiry)}h)` : ''}</span>${fitChip(alloc.total, Number(f.weekdayHours))}</div>
        <div class="bars">${bars}</div>
      </div>`;
    }
    const tpl = DB.naesin_templates[f.naesinDur];
    const week = tpl.weeks[Math.min(state.naesinWeekIdx, tpl.weeks.length - 1)];
    const w = computeNaesinAlloc(week, f, 'week');
    const we = computeNaesinAlloc(week, f, 'weekend');
    const colorOf = (k) => SUBJ_COLOR[k] || (k === 'all' ? '#64748B' : '#94A3B8');
    const maxV = Math.max.apply(null, w.items.map((x) => x.hours).concat([3]));
    const bars = w.items.map((x) => `<div class="bar-row" data-subj-row="${x.key}"><span class="bar-label">${esc(x.name)}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.max(7, Math.round(x.hours / maxV * 100))}%;background:${colorOf(x.key)}"></div></div><span class="bar-val">${fmt1(x.hours)}h</span></div>`).join('');
    return `<div class="sum-alloc card" data-testid="summary-alloc">
      <div class="sum-alloc-head"><div class="section-title">${I.chart} 하루 시간 배분</div><span class="sum-alloc-phase">${esc(week.week)}주차 · 평일 평균</span></div>
      <div class="alloc-total-row"><span class="alloc-total" data-testid="summary-alloc-total">${fmt1(w.total)}<small>h / 평일</small></span><span class="alloc-total-meta">주말 ${fmt1(we.total)}h · ${esc(week.title || '')}</span>${fitChip(w.total, Number(f.weekdayHours))}</div>
      <div class="bars">${bars}</div>
    </div>`;
  }

  function summaryStepHTML() {
    const cards = SUBJ_KEYS.map((k, i) => summarySubjectHTML(k, i)).join('');
    const notices = SUBJ_KEYS.map((k) => (subjectIns()[k] || {}).notice).filter(Boolean);
    const notice = notices.length ? notices[notices.length - 1] : '2028 라인업·개강일·가격은 공지 확인 필요';
    const picked = SUBJ_KEYS.map((k) => { const s = selectedTeacherOf(k); return s ? `${SUBJ_TAB[k]} ${s.instructor}` : null; }).filter(Boolean);
    return `<div class="step-slide-inner summary-step v5-summary" data-testid="step-summary">
      <div class="sum-head">
        <div class="v5-sum-kicker">총정리본</div>
        <h2 class="sum-title">5과목 한 장 총정리</h2>
        <p class="sum-lead">${esc(gradeSummaryText())} · ${esc(platformsText(' · '))} — 이 순서대로 오늘부터 갑니다.</p>
        ${picked.length ? `<div class="v5-sum-picked" data-testid="summary-picked-list"><b>내가 고른 선생님</b> · ${esc(picked.join(' · '))}</div>` : '<div class="v5-sum-picked none">아직 직접 고른 선생님이 없습니다 — 과목 화면에서 고르거나, 아래 자동 추천으로 시작하세요.</div>'}
      </div>
      <div class="sum-card card" data-testid="summary-card">${cards}</div>
      ${summaryAllocHTML()}
      <div class="sum-actions">
        <button type="button" class="btn btn-primary" data-action="summary-to-roadmap" data-testid="summary-roadmap">로드맵 보기 ${I.arrow}</button>
        <button type="button" class="btn btn-ghost" data-action="summary-to-weekly" data-testid="summary-weekly">이번 주 체크리스트</button>
      </div>
      <div class="sum-actions">
        <button type="button" class="btn btn-soft" data-action="go-platform" data-testid="summary-platform">전 과목 플랫폼 다시 고르기</button>
        <button type="button" class="btn btn-ghost" data-action="step-goto" data-step="0" data-testid="summary-restart">국어부터 다시 보기</button>
      </div>
      <div class="ins-foot">${I.info.replace('<svg', '<svg style="width:13px;height:13px;flex:none"')}<span>${esc(notice)} · 근거: curriculum_db.json (${esc(DB.meta.as_of)} 기준)</span></div>
    </div>`;
  }

  function renderStepFlow() {
    const idx = Math.max(0, Math.min(STEP_COUNT - 1, state.stepIdx | 0));
    state.stepIdx = idx;
    const isSummary = idx >= SUBJ_KEYS.length;
    const subj = isSummary ? null : SUBJ_KEYS[idx];
    if (subj) state.activeSubject = subj;
    const dir = state.stepDir;
    state.stepDir = null;
    const label = isSummary ? '총정리본' : `${idx + 1}/5 ${SUBJ_TAB[subj]}`;
    const pct = Math.round((idx + 1) / STEP_COUNT * 100);
    const inner = isSummary ? summaryStepHTML() : v5SubjectStepHTML(subj, idx);
    const nextSub = (!isSummary && idx < SUBJ_KEYS.length - 1) ? SUBJ_TAB[SUBJ_KEYS[idx + 1]] : null;
    $('#main').innerHTML = `<div class="v5-flow" id="step-flow" data-testid="step-flow" data-step="${idx}" data-v5="1">
      <header class="v5-top no-print">
        <div class="v5-progress" role="progressbar" aria-valuemin="1" aria-valuemax="${STEP_COUNT}" aria-valuenow="${idx + 1}" aria-label="진행 상황">
          <i data-testid="step-progress-fill" style="width:${pct}%"></i>
        </div>
        <div class="v5-toprow">
          <span class="v5-steplabel" data-testid="step-label">${esc(label)}</span>
          <span class="v5-steppct">${isSummary ? '완료' : ''}</span>
        </div>
      </header>
      <main class="v5-body" id="step-stage" data-testid="step-stage">
        <div class="v5-anim ${dir === 'next' ? 'from-right' : dir === 'prev' ? 'from-left' : ''}">${inner}</div>
      </main>
      <footer class="v5-foot no-print">
        ${idx === 0
          ? `<button type="button" class="btn btn-ghost v5-prev" data-action="go-input" data-testid="step-prev">${I.prev}<span>입력 수정</span></button>`
          : `<button type="button" class="btn btn-ghost v5-prev" data-action="step-prev" data-testid="step-prev">${I.prev}<span>이전</span></button>`}
        ${isSummary
          ? `<button type="button" class="btn btn-primary v5-next" data-action="summary-to-roadmap" data-testid="step-next">로드맵 보기 ${I.arrow}</button>`
          : `<button type="button" class="btn btn-primary v5-next" data-action="step-next" data-testid="step-next"><span>${nextSub ? '다음 과목' : '총정리본'}</span> ${I.arrow}</button>`}
      </footer>
    </div>`;
  }

  function renderAnalyzing() {
    const lines = [
      ['calc', '입력 등급·시간 계산', '등급 5개 · 하루 가능 시간'],
      ['diagnose', '과목별 약점·우선순위 진단', '과목별 상태 매칭'],
      ['match', '선택한 플랫폼 선생님·실측 커리 매칭', '공식 강좌 실측 DB'],
      ['plan', '최종 시간표·로드맵 조립', '10시간 배분 · 탐구 격일']
    ];
    $('#main').innerHTML = `<div class="analysis-screen" data-testid="analysis-screen" aria-live="polite">
      <div class="an-card card">
        <div class="an-spin"><span class="brand-mark">${I.logo}</span></div>
        <div class="an-title">맞춤 커리큘럼 분석 중</div>
        <div class="an-sub">${esc(gradeSummaryText())} · ${esc(platformsText(' · '))}</div>
        <ol class="an-list" id="analysis-list">
          ${lines.map((l, i) => `<li data-i="${i}" data-testid="analysis-line-${l[0]}"><span class="an-no">${i + 1}</span><span class="an-check">${I.check}</span><span class="an-body"><span class="an-name">${esc(l[1])}</span><span class="an-desc">${esc(l[2])}</span></span></li>`).join('')}
        </ol>
        <div class="an-bar"><i></i></div>
        <div class="an-foot">등급·시간 계산부터 선생님 실측 커리 매칭까지 — 4단계로 짚고 결과로 넘어갑니다.</div>
      </div>
    </div>`;
  }

  function startAnalysis() {
    if (analysisTimer) { clearTimeout(analysisTimer); analysisTimer = null; }
    const t = $('#toast'); if (t) t.classList.remove('show');
    state.view = 'analyzing';
    state.stepIdx = 0;
    render();
    window.scrollTo(0, 0);
    // v5: 4단계 체크 연출 — 약 3.85초 (기존 1.8초 + 2초)
    const total = 4;
    const FIRST_MS = 200;   // 1단계 체크
    const STEP_MS = 880;    // 단계 간격 → 200 / 1080 / 1960 / 2840
    const END_MS = 1010;    // 4단계 후 → 약 3850ms에 결과 화면
    let i = 0;
    const tick = () => {
      if (state.view !== 'analyzing') { analysisTimer = null; return; }
      const el = document.querySelector('#analysis-list li[data-i="' + i + '"]');
      if (el) el.classList.add('done');
      i++;
      if (i < total) analysisTimer = setTimeout(tick, STEP_MS);
      else analysisTimer = setTimeout(finishAnalysis, END_MS);
    };
    analysisTimer = setTimeout(tick, FIRST_MS);
  }

  function finishAnalysis() {
    analysisTimer = null;
    if (state.view !== 'analyzing') return;
    state.flowDone = true;
    state.view = 'platform';
    state.stepIdx = 0;
    state.stepDir = null;
    saveState();
    render();
    window.scrollTo(0, 0);
  }

  function goStep(idx) {
    const n = Math.max(0, Math.min(STEP_COUNT - 1, Number(idx) || 0));
    if (state.view !== 'steps') {
      state.view = 'steps';
      state.stepIdx = n;
      state.stepDir = 'next';
    } else if (n !== state.stepIdx) {
      state.stepDir = n > state.stepIdx ? 'next' : 'prev';
      state.stepIdx = n;
    } else {
      state.stepIdx = n;
    }
    if (state.stepIdx < SUBJ_KEYS.length) state.activeSubject = SUBJ_KEYS[state.stepIdx];
    saveState();
    render();
    window.scrollTo(0, 0);
  }
  function nextStep() { if (state.stepIdx < STEP_COUNT - 1) goStep(state.stepIdx + 1); }
  function prevStep() { if (state.stepIdx > 0) goStep(state.stepIdx - 1); }

  function applySubjectHighlight() {
    $$('[data-subj-row]').forEach((el) => el.classList.toggle('hl', subjMatch(el.getAttribute('data-subj-row'))));
    $$('[data-subj-block]').forEach((el) => el.classList.toggle('hl', subjMatch(el.getAttribute('data-subj-block'))));
  }

  /* 스와이프 한 번 = 스텝 한 장(화면 너비 100%) — 상태 칩 줄에서는 가로 스와이프를 양보한다 */
  function stepSwipeBlocked(target) {
    if (state.view !== 'steps') return true;
    if (!target || !target.closest) return true;
    if (target.closest('.ss-chips')) return true;
    if (target.closest('.step-tabs')) return true;
    if (target.closest('.ss-plat-lines.multi')) return true;
    if (target.closest('.tcard')) return true;
    if (target.closest('.v5-grades')) return true;
    if (target.closest('.v5-more')) return true;
    if (target.closest('.v5-platbtn')) return true;
    if (target.closest('.v5-picked')) return true;
    return false;
  }
  function onStepTouchStart(e) {
    if (state.view !== 'steps' || e.touches.length !== 1) { stepSwipe = null; return; }
    if (stepSwipeBlocked(e.target)) { stepSwipe = null; return; }
    const t = e.touches[0];
    stepSwipe = { x: t.clientX, y: t.clientY, t: Date.now() };
  }
  function onStepTouchEnd(e) {
    if (state.view !== 'steps' || !stepSwipe) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - stepSwipe.x;
    const dy = t.clientY - stepSwipe.y;
    const dt = Date.now() - stepSwipe.t;
    stepSwipe = null;
    if (dt < 900 && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) nextStep(); else prevStep();
    }
  }
  function onStepPointerDown(e) {
    if (state.view !== 'steps' || e.pointerType === 'touch' || e.button !== 0) return;
    if (stepSwipeBlocked(e.target)) { stepMouseDrag = null; return; }
    stepMouseDrag = { x: e.clientX, y: e.clientY, t: Date.now(), moved: false };
  }
  function onStepPointerMove(e) {
    if (!stepMouseDrag) return;
    const dx = e.clientX - stepMouseDrag.x;
    const dy = e.clientY - stepMouseDrag.y;
    if (!stepMouseDrag.moved && Math.abs(dx) > 16 && Math.abs(dx) > Math.abs(dy) * 1.3) stepMouseDrag.moved = true;
  }
  function onStepPointerUp(e) {
    if (!stepMouseDrag) return;
    const d = stepMouseDrag;
    stepMouseDrag = null;
    if (!d.moved) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      const swallow = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
      document.addEventListener('click', swallow, true);
      setTimeout(() => document.removeEventListener('click', swallow, true), 0);
      if (dx < 0) nextStep(); else prevStep();
    }
  }

  function renderRoadmapSummary() {
    const rows = SUBJ_KEYS.map((k, i) => {
      const chip = findChip(k, state.chips[k]);
      if (!chip) return '';
      const hl = stepHeadline(chip);
      const time = subjectTimeInfo(k);
      return `<li><button type="button" class="rs-row" data-action="step-goto" data-step="${i}" data-testid="rs-row-${k}">
        <span class="subj-mark ${k}">${SUBJ_MARK[k]}</span>
        <span class="rs-main"><span class="rs-top"><b>${esc(SUBJ_NAME[k])}</b><span class="ins-band">${esc(chip.label)}</span><span class="rs-time">${esc(time.main)}</span></span><span class="rs-hl">${esc(hl.text)}</span>${courseRoadmapSnippet(k) ? `<span class="rs-kor" data-testid="${k === 'korean' ? 'rs-kor' : 'rs-kor-' + k}">${esc(courseRoadmapSnippet(k))}</span>` : ''}</span>
        <span class="rs-go">${I.next}</span>
      </button></li>`;
    }).join('');
    return `<div class="card rs-card" data-testid="roadmap-summary">
      <div class="rs-head">
        <div class="section-title">${I.insight} 과목별 한 줄 총정리</div>
        <div class="section-sub">스텝 분석을 다시 보거나, 총정리본으로 바로 갑니다.</div>
      </div>
      <ul class="rs-list">${rows}</ul>
      <div class="rs-actions">
        <button type="button" class="btn btn-soft btn-sm" data-action="replay-insights" data-testid="replay-insights">인사이트 다시 보기 (1 / 6)</button>
        <button type="button" class="btn btn-ghost btn-sm" data-action="open-summary" data-testid="open-summary">총정리본 보기 (6 / 6)</button>
      </div>
    </div>`;
  }

  /* =========================================================
     VIEW: roadmap
     ========================================================= */
  function renderRoadmap() {
    ensureValidDrill();
    const f = state.form;
    const isNaesin = f.track === 'naesin';
    const durText = isNaesin ? `내신 ${f.naesinDur === '8weeks' ? '8주' : '4주'}` : '수능 1년';
    const plats = platformsOf(f);
    const main = $('#main');
    const platSub = plats.length > 1
      ? `선택한 플랫폼 ${plats.length}개(${esc(platformsText(' · '))})를 탭으로 전환합니다. 같은 과목의 강사는 한 플랫폼으로만 고르세요.`
      : `${esc(PLATFORM_LABEL[plats[0]] || '')} 안에서 국·수·영·탐을 채웁니다. 과목별 인사이트에서 고른 상태가 그대로 반영됩니다.`;

    main.innerHTML = `
      <div class="summary-bar" data-testid="summary-bar">
        <span class="sum-chip blue"><span class="dot"></span>${GRADE_LABEL[f.grade]}</span>
        <span class="sum-chip">${durText}</span>
        <span class="sum-chip plat" data-testid="summary-platforms">${esc(platformsText(' · '))}</span>
        <span class="sum-chip">${esc(gradeSummaryText())}</span>
        <button class="sum-chip jump" data-action="replay-insights" data-testid="jump-insights">과목별 인사이트 다시 보기 ↺</button>
        <button class="sum-chip" data-action="go-input" style="cursor:pointer;border-style:dashed">입력 수정</button>
      </div>
      ${paidBarHTML()}

      <div class="section" data-testid="roadmap-summary-sec">${renderRoadmapSummary()}</div>
      <div class="section">${renderPitfallCard()}</div>
      <div class="section">${renderAllocCard()}</div>
      ${isNaesin ? renderNaesinDrilldown() : renderCsatDrilldown()}
      <div class="section">
        <div class="section-head">
          <div>
            <div class="section-title">${I.book} ${plats.length > 1 ? '플랫폼별' : ''} 풀커리 · 추천 교재</div>
            <div class="section-sub">${platSub}</div>
          </div>
        </div>
        ${renderPlatformSection()}
      </div>

      <div class="section">
        <div class="section-head"><div><div class="section-title">${I.doc} PDF / 인쇄용 1장 요약</div><div class="section-sub">A4 한 장에 시간표·함정·주차 계획까지 뽑습니다.</div></div></div>
        <div class="row">
          <button class="btn btn-ghost btn-sm" data-action="print">${I.print} PDF / 인쇄용 1장 요약</button>
          <button class="btn btn-soft btn-sm" data-action="open-current-weekly">주간 체크리스트 열기 ${I.arrow}</button>
        </div>
      </div>

      ${paidBarHTML()}

      <div class="footer-note">
        <b>데이터</b> curriculum_db.json v${esc(DB.meta.version)} · 기준일 ${esc(DB.meta.as_of)} · 출처 ${DB.sources.length}개 교차 검증.<br>
        ${esc(DB.meta.disclaimer)}
      </div>

      <div class="cta-sticky no-print">
        <button class="btn btn-ghost" data-action="print">${I.doc} PDF 요약</button>
        <button class="btn btn-primary" data-action="open-current-weekly" data-testid="open-weekly">주간 체크리스트 ${I.arrow}</button>
      </div>
    `;
    applySubjectHighlight();
  }

  /* =========================================================
     VIEW: weekly
     ========================================================= */
  function buildWeekPlan() {
    const f = state.form;
    if (f.track === 'csat') {
      ensureValidDrill();
      const { q, sp } = currentCsat();
      const week = sp.weeks[state.weekIdx] || sp.weeks[0];
      const phaseKey = PHASE_BY_SUB[sp.id];
      const alloc = computeAllocation(phaseKey, f);
      const key = `csat|${q.id}|${sp.id}|${state.weekIdx}`;
      const template = DB.csat_year_roadmap.weekly_routine_template.by_quarter[q.id];
      const academy = f.academyDays || [];
      const inqRot = isInquiryRotation(phaseKey);
      const subjMap = {
        '수학': { key: 'math', subj: 'math', hours: alloc.v.math },
        '국어': { key: 'korean', subj: 'korean', hours: alloc.v.korean },
        '영어': { key: 'english', subj: 'english', hours: alloc.v.english },
        '탐구': { key: 'inquiry', subj: null, hours: alloc.inquiry }
      };
      const days = (template.days || []).map((d) => {
        const isAcademy = academy.includes(d.day);
        const items = []; const notes = [];
        (d.blocks || []).forEach((b, i) => {
          const m = b.match(/^(수학|국어|영어|탐구)\s+([\d.]+(?:~[\d.]+)?)h?\s*[—–-]\s*(.+)$/);
          if (m) {
            const info = subjMap[m[1]];
            let desc = m[3];
            if (m[1] === '탐구') {
              // 탐구 1.0h 이하(겨울방학) → 격일 로테이션: 월·수·금 통합사회 / 화·목·토 통합과학 1.0h 블록만
              if (inqRot) {
                const tSubj = INQUIRY_ROT_DAYS.social.indexOf(d.day) >= 0 ? 'social'
                  : (INQUIRY_ROT_DAYS.science.indexOf(d.day) >= 0 ? 'science' : null);
                if (!tSubj) return;
                const nm = tSubj === 'social' ? '통합사회' : '통합과학';
                const cd = courseDayText(tSubj, d.day) || m[3];
                items.push({
                  id: `${key}|${d.day}|b${i}`, subject: tSubj, subjectLabel: nm, hours: alloc.inquiry,
                  text: `${nm} ${fmt1(alloc.inquiry)}h — [격일] ${cd}`
                });
                return;
              }
              items.push({
                id: `${key}|${d.day}|b${i}`, subject: info.key, subjectLabel: m[1], hours: info.hours,
                text: `${m[1]} ${fmt1(info.hours)}h — ${desc}`
              });
              return;
            }
            const cd = courseDayText(info.subj, d.day);
            if (cd) desc = cd;
            items.push({
              id: `${key}|${d.day}|b${i}`, subject: info.key, subjectLabel: m[1], hours: info.hours,
              text: `${m[1]} ${fmt1(info.hours)}h — ${desc}`
            });
            return;
          }
          if (/회수|오답/.test(b) && /^오전/.test(b)) {
            const hm = b.match(/([\d.]+)\s*h/);
            const hours = hm ? Number(hm[1]) : 2;
            const desc = b.replace(/^오전\s*[—–-]\s*/, '').replace(/\s*[\d.]+\s*h\s*$/, '').trim();
            items.push({ id: `${key}|${d.day}|b${i}`, subject: 'review', subjectLabel: '회복', hours, text: `오전 — ${desc}` });
            return;
          }
          notes.push({ text: b.replace(/\s*\d+\s*분/g, '').replace(/10\s*$/, '').trim() });
        });
        // 일요일: 격일 로테이션일 때 약한 쪽(등급이 낮은 과목) 또는 주간 복습 1.0h
        if (inqRot && d.day === '일') {
          const gs = effGrade(f.grades.social), gsc = effGrade(f.grades.science);
          const h1 = fmt1(alloc.inquiry);
          if (gs > gsc) items.push({ id: `${key}|일|inq`, subject: 'social', subjectLabel: '통합사회', hours: alloc.inquiry, text: `통합사회 ${h1}h — [격일] 일요일: 이번 주 약한 쪽(통합사회) 보강·복습` });
          else if (gsc > gs) items.push({ id: `${key}|일|inq`, subject: 'science', subjectLabel: '통합과학', hours: alloc.inquiry, text: `통합과학 ${h1}h — [격일] 일요일: 이번 주 약한 쪽(통합과학) 보강·복습` });
          else items.push({ id: `${key}|일|inq`, subject: 'inquiry', subjectLabel: '통합사회·통합과학', hours: alloc.inquiry, text: `통합사회·통합과학 주간 복습 ${h1}h — [격일] 일요일: 이번 주 복습` });
        }
        return { day: d.day, academy: isAcademy, items, notes };
      });
      return {
        key, track: 'csat', quarter: q.id, phase: alloc.phase,
        title: `${week.week}주차`, subtitle: `${q.id} · ${sp.label} · ${template.label || ''}`,
        weekLabel: `${week.week}주차 · ${sp.label}`, week, alloc, days, inqRot,
        courseSummaries: COURSE_SUBJS.map((s) => courseWeekSummary(s)).filter(Boolean),
        goalChips: Object.keys(week.tasks || {}).map((k) => `${({ korean: '국어', math: '수학', english: '영어', inquiry: '탐구' }[k] || k)}: ${week.tasks[k]}`),
        weekGoal: week.goal, weekCheck: week.check,
        locked: state.paidPreview && state.weekIdx >= 1,
        priceText: '수능 9,900원'
      };
    }
    // naesin
    const tpl = DB.naesin_templates[f.naesinDur];
    const idx = Math.min(state.naesinWeekIdx, tpl.weeks.length - 1);
    const week = tpl.weeks[idx];
    const key = `naesin|${f.naesinDur}|${idx}`;
    const academy = f.academyDays || [];
    const days = DAYS.map((day) => {
      const d = (week.weekday_plan || []).find((x) => x.day === day) || { day, blocks: [] };
      const isAcademy = academy.includes(day);
      const items = (d.blocks || []).map((b, i) => ({
        id: `${key}|${day}|b${i}`, subject: mapNaesinSubj(b.subject), subjectLabel: b.subject, hours: Number(b.hours) || 0.5,
        text: `${b.subject} ${fmt1(Number(b.hours) || 0.5)}h — ${b.task}`
      }));
      return { day, academy: isAcademy, items, notes: [] };
    });
    return {
      key, track: 'naesin', title: `${week.week}주차`, subtitle: `${tpl.label} · ${week.title}`,
      weekLabel: `${week.week}주차 · ${week.title}`, week, alloc: null, days,
      goalChips: (week.core_tasks || []).slice(0, 4), weekGoal: week.goal, weekCheck: week.check,
      locked: state.paidPreview && idx >= 1,
      priceText: '내신 4,900원'
    };
  }

  function displayedDays(plan, p) {
    return plan.days.map((d) => {
      const base = d.items.filter((it) => !p.movedOut[it.id]);
      const extra = (p.extras[d.day] || []).map((x) => Object.assign({}, x, { moved: true }));
      return { day: d.day, academy: d.academy, notes: d.notes || [], items: base.concat(extra) };
    });
  }

  function renderWeekly() {
    const plan = buildWeekPlan();
    const p = getProgress(plan.key);
    if (state.day === null || state.day === undefined) state.day = todayIdx();
    const disp = displayedDays(plan, p);
    const tIdx = todayIdx();

    if (plan.locked) {
      $('#main').innerHTML = `
        <div class="card card-pad" data-testid="weekly-locked" style="text-align:center;padding:36px 20px">
          <span class="lock-ico" style="margin:0 auto 10px">${I.lock}</span>
          <div class="lock-title" style="font-size:17px">${esc(plan.title)}는 유료 버전</div>
          <div class="lock-sub" style="margin-top:5px">${esc(plan.priceText)} — 1주차만 무료 체험입니다. 위의 '유료 미리보기'를 끄면 다시 열립니다.</div>
          <div style="margin-top:14px"><button class="btn btn-soft btn-sm" data-action="go-roadmap">로드맵으로 돌아가기</button></div>
        </div>`;
      return;
    }

    let total = 0, done = 0;
    disp.forEach((d) => { if (!d.academy) d.items.forEach((it) => { total++; if (p.checked[it.id]) done++; }); });
    const pct = total ? Math.round(done / total * 100) : 0;

    const dayTabs = disp.map((d, i) => {
      const cnt = d.items.length;
      const dn = d.items.filter((it) => p.checked[it.id]).length;
      const allDone = cnt > 0 && dn === cnt;
      const cls = ['day-tab'];
      if (i === state.day) cls.push('active');
      if (d.academy) cls.push('academy');
      if (allDone) cls.push('all-done');
      if (i === tIdx) cls.push('today');
      return `<button type="button" class="${cls.join(' ')}" data-action="set-day" data-day="${i}" aria-pressed="${i === state.day}" data-testid="day-tab-${i}">
        <span>${d.day}</span><span class="dt-count">${d.academy ? '학원' : `${dn}/${cnt}`}</span><span class="dt-dot"></span>
      </button>`;
    }).join('');

    const day = disp[state.day] || disp[0];
    const dayItems = day.items;
    const dayDone = dayItems.filter((it) => p.checked[it.id]).length;
    const dayHours = round1(dayItems.reduce((a, it) => a + (Number(it.hours) || 0), 0));

    let panel;
    if (day.academy) {
      panel = `<div class="academy-block" data-testid="academy-block">${I.clock}<div>학원 (자동 비움)<small>등원일이라 오늘 계획은 자동으로 비웠어요. 남는 시간은 오답·회복으로 쓰세요.</small></div></div>`;
    } else if (!dayItems.length && !(day.notes || []).length) {
      panel = `<div class="empty-day"><b>오늘 계획 비어 있어요</b>학원 간 날이거나 옮긴 항목이 없는 날이에요. 다음 날 탭으로 넘어가세요.</div>`;
    } else {
      panel = `<div class="task-list ${dayItems.length === 1 ? 'single' : ''}" data-testid="task-list">
        ${dayItems.map((it) => {
          const checked = !!p.checked[it.id];
          return `<button type="button" class="task-item ${checked ? 'done' : ''} ${it.moved ? 'moved-in' : ''}" role="checkbox" aria-checked="${checked}" data-action="toggle-task" data-id="${esc(it.id)}" data-testid="task-item">
            <span class="task-check">${I.check}</span>
            <span class="task-body">
              <span class="task-text">${esc(it.text)}</span>
              <span class="task-meta">
                <span class="task-tag">${esc(it.subjectLabel || '')}</span>
                <span class="task-tag h">${fmtN(it.hours || 0)}h</span>
                ${it.moved ? `<span class="task-tag moved">밀림 · ${esc(it.from || '')}요일에서</span>` : ''}
                ${it.compressed ? `<span class="task-tag moved">50% 압축</span>` : ''}
              </span>
            </span>
          </button>`;
        }).join('')}
        ${day.notes.map((n) => `<div class="note-block">${I.note}<div>${esc(n.text)}</div></div>`).join('')}
      </div>`;
    }

    const carryHTML = (p.carry && p.carry.length) ? `<div class="week-extras">
      <div class="ex-title">다음 주 월요일로 넘긴 항목 (${p.carry.length})</div>
      ${p.carry.map((c) => `<div class="note-block" style="margin-bottom:5px">${I.arrow}<div>${esc(c.text)} <span class="muted tiny">(${fmtN(c.hours)}h · ${esc(c.from)}요일에서)</span></div></div>`).join('')}
    </div>` : '';

    $('#main').innerHTML = `
      <div class="weekly-wrap">
        <div>
          <div class="card weekly-hero">
            <div class="weekly-top">
              <div class="weekly-title">${esc(plan.weekLabel)}</div>
              <div class="weekly-pct" id="weekly-pct">${pct}%</div>
            </div>
            <div class="progress-meta">
              <span id="progress-text" data-testid="progress-text"><b>${total}개 중 ${done}개 완료</b></span>
              <span>${done}/${total}</span>
            </div>
            <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="progress-fill" id="progress-fill" style="width:${pct}%"></div></div>
            ${(plan.courseSummaries || []).map((cs) => `<div class="week-kor-plan" data-testid="${cs.subj === 'korean' ? 'weekly-korean-plan' : 'weekly-' + cs.subj + '-plan'}"><span class="wk-tag">${esc(SUBJ_TAB[cs.subj] || cs.subj)}</span><span>${esc(cs.text)}</span></div>`).join('')}
            <div class="day-tabs" role="tablist" aria-label="요일">${dayTabs}</div>
          </div>
          <div class="week-extras">
            <div class="ex-title">이번 주 핵심</div>
            <div class="week-goal">${esc(plan.weekGoal)}</div>
            ${plan.goalChips.length ? `<div class="week-goal-chips">${plan.goalChips.map((c) => `<span>${esc(c)}</span>`).join('')}</div>` : ''}
            ${plan.weekCheck ? `<div class="week-check"><b>주간 체크</b> — ${esc(plan.weekCheck)}</div>` : ''}
          </div>
        </div>

        <div>
          <div class="day-panel" data-testid="day-panel">
            <div class="day-head">
              <span class="day-head-title">${day.day}요일${state.day === tIdx ? ' · 오늘' : ''}</span>
              <span class="day-head-meta">${day.academy ? '학원 (자동 비움)' : `${dayItems.length}개 · ${fmtN(dayHours)}h${dayItems.length ? ` · ${dayDone}/${dayItems.length} 완료` : ''}`}</span>
            </div>
            <div style="margin-top:8px">${panel}</div>
            ${!day.academy ? `<div class="resched-wrap">
              <button type="button" class="btn btn-coral" data-action="reschedule" data-testid="reschedule-btn">${I.refresh} 오늘 못 했어 · 자동 재조정</button>
              <div class="resched-hint">못 한 항목은 남은 요일(주말 포함)로 다시 나눕니다. 수학·영어 최소분은 지키고, 잘라낼 건 먼저 잘라냅니다.</div>
            </div>` : ''}
          </div>
          ${carryHTML}
          <div class="weekly-footer">
            <button class="btn btn-ghost btn-sm" data-action="go-roadmap">${I.back.replace('<svg', '<svg style="width:15px;height:15px"')} 로드맵으로</button>
            <button class="link-btn" data-action="reset-progress" data-testid="reset-progress">이번 주 체크 초기화</button>
          </div>
          <div class="footer-note" style="margin-top:12px">
            <b>재조정 규칙</b> ${esc(DB.reschedule_rules.principle)}<br><b>절대 안 자르는 것</b> ${esc((DB.reschedule_rules.never_cut || []).join(' · '))}
          </div>
        </div>
      </div>
    `;
  }

  /* 체크박스 토글: DOM만 부분 갱신 (스크롤 유지) */
  function toggleTask(id) {
    const plan = buildWeekPlan();
    if (plan.locked) return;
    const p = getProgress(plan.key);
    if (p.checked[id]) delete p.checked[id]; else p.checked[id] = true;
    saveProgress();
    updateWeeklyProgressDOM(plan, p, id);
  }
  function updateWeeklyProgressDOM(plan, p, changedId) {
    const disp = displayedDays(plan, p);
    let total = 0, done = 0;
    disp.forEach((d) => { if (!d.academy) d.items.forEach((it) => { total++; if (p.checked[it.id]) done++; }); });
    const pct = total ? Math.round(done / total * 100) : 0;
    const pctEl = $('#weekly-pct'); if (pctEl) pctEl.textContent = pct + '%';
    const pt = $('#progress-text'); if (pt) pt.innerHTML = `<b>${total}개 중 ${done}개 완료</b>`;
    const pf = $('#progress-fill'); if (pf) pf.style.width = pct + '%';
    const bar = pf ? pf.parentElement : null; if (bar) bar.setAttribute('aria-valuenow', String(pct));
    const meta = $$('.progress-meta span')[1]; if (meta) meta.textContent = `${done}/${total}`;
    // 요일 탭 카운트
    disp.forEach((d, i) => {
      const tab = $(`[data-testid="day-tab-${i}"]`);
      if (!tab) return;
      const cnt = d.items.length; const dn = d.items.filter((it) => p.checked[it.id]).length;
      const c = $('.dt-count', tab); if (c) c.textContent = d.academy ? '학원' : `${dn}/${cnt}`;
      tab.classList.toggle('all-done', cnt > 0 && dn === cnt && !(i === state.day));
    });
    // 현재 날짜 헤더/아이템
    const day = disp[state.day];
    const headMeta = $('.day-head-meta');
    if (day && headMeta && !day.academy) {
      const dh = round1(day.items.reduce((a, it) => a + (Number(it.hours) || 0), 0));
      const dd = day.items.filter((it) => p.checked[it.id]).length;
      headMeta.textContent = `${day.items.length}개 · ${fmtN(dh)}h${day.items.length ? ` · ${dd}/${day.items.length} 완료` : ''}`;
    }
    if (changedId) {
      const btn = $(`[data-action="toggle-task"][data-id="${cssEsc(changedId)}"]`);
      if (btn) { const checked = !!p.checked[changedId]; btn.classList.toggle('done', checked); btn.setAttribute('aria-checked', String(checked)); }
    }
  }
  function cssEsc(s) { return (window.CSS && CSS.escape) ? CSS.escape(s) : String(s).replace(/["\\]/g, '\\$&'); }

  /* ---------------- 오늘 못 했어 · 자동 재조정 ---------------- */
  function doReschedule() {
    const plan = buildWeekPlan();
    if (plan.locked) { toast('이 주차는 유료 버전이에요. 미리보기를 끄면 다시 열립니다.'); return; }
    const p = getProgress(plan.key);
    const disp = displayedDays(plan, p);
    const dayIdx = state.day;
    const day = disp[dayIdx];
    if (!day) return;
    if (day.academy) { toast('오늘은 학원 (자동 비움) 요일이에요. 다음 날 탭으로 넘어가세요.'); return; }

    const missed = day.items.filter((it) => !p.checked[it.id]);
    if (!missed.length) { toast('오늘 거 다 했어요. 넘어가세요.'); return; }

    const f = state.form;
    const prio = (it) => {
      const weak = f.weak || [];
      if (it.subject === 'math') return 1;
      if (weak.includes(it.subject)) return 2;
      if (it.subject === 'korean') return 2;
      if (it.subject === 'english') return 3;
      if (it.subject === 'inquiry' || it.subject === 'social' || it.subject === 'science' || it.subject === 'all') return 4;
      return 5;
    };
    const hoursOf = (it) => Number(it.hours) || 1;

    // 우선순위대로 정렬 (수학 → 약점/국어 → 영어 → 탐구 → 회복·기타)
    const sorted = missed.slice().sort((a, b) => prio(a) - prio(b) || hoursOf(b) - hoursOf(a));
    const totalMissed = round1(sorted.reduce((a, it) => a + hoursOf(it), 0));

    // 1) 잘라낼 것: reschedule_rules.cut_first 문구가 들어간 '추가분'만 먼저 삭제 (수학·영어 최소분은 예외)
    const cutPattern = /N제|사설|플래너|심화|전편|추가|미화/;
    const cutList = sorted.filter((it) => cutPattern.test(it.text) && it.subject !== 'math' && it.subject !== 'english');
    let kept = sorted.filter((it) => cutList.indexOf(it) < 0);
    cutList.forEach((it) => { p.movedOut[it.id] = 1; });
    const cutHours = round1(cutList.reduce((a, it) => a + hoursOf(it), 0));

    if (!kept.length) {
      saveProgress();
      rerender();
      toast('오늘 건 다 잘라냈어요. 괜찮아요 — 하루 쉬고 내일부터 다시 갑니다.');
      return;
    }

    // 2) 4시간 넘게 밀렸으면 R2: 절반 분량으로 압축 (강의 1.5배속·핵심 문제만). 수학·영어는 최소 1.0h 사수
    const keptHoursBefore = round1(kept.reduce((a, it) => a + hoursOf(it), 0));
    const compress = keptHoursBefore > 4;
    const moved = kept.map((it) => {
      if (!compress) return Object.assign({}, it, { compressed: false });
      const minH = (it.subject === 'math' || it.subject === 'english') ? 1.0 : 0.5;
      const half = Math.round((hoursOf(it) / 2) * 2) / 2; // 0.5 단위 반올림
      const nh = Math.max(minH, Math.min(hoursOf(it), half));
      return Object.assign({}, it, { hours: nh, compressed: true, text: retimeText(it.text, nh) });
    });

    // 3) 남은 요일: 오늘 다음 요일부터 일요일까지 (학원 요일 제외)
    const targetDays = [];
    for (let i = dayIdx + 1; i < disp.length; i++) {
      if (!disp[i].academy) targetDays.push(disp[i]);
    }
    if (!targetDays.length) {
      // 남은 날 없음 → 다음 주로 넘김
      moved.forEach((it) => {
        p.movedOut[it.id] = 1;
        p.carry.push({ id: 'carry|' + it.id, subject: it.subject, subjectLabel: it.subjectLabel, hours: hoursOf(it), text: it.text, from: day.day, compressed: !!it.compressed });
      });
      saveProgress();
      rerender();
      toast('이번 주 남은 날이 없어요. 밀린 건 다음 주 월요일로 넘겨뒀습니다.');
      return;
    }

    const added = {};
    targetDays.forEach((d) => { added[d.day] = 0; });
    const usedDays = [];

    moved.forEach((it) => {
      const hasSubj = (d) => d.items.some((x) => x.subject === it.subject);
      let cand = targetDays.filter((d) => hasSubj(d) && added[d.day] < 1.5);
      if (!cand.length) cand = targetDays.filter((d) => added[d.day] < 1.5);
      if (!cand.length) cand = targetDays.slice();
      cand.sort((a, b) => added[a.day] - added[b.day] || DAYS.indexOf(a.day) - DAYS.indexOf(b.day));
      const t = cand[0];
      if (!p.extras[t.day]) p.extras[t.day] = [];
      p.extras[t.day].push({
        id: 'mv|' + it.id, subject: it.subject, subjectLabel: it.subjectLabel,
        hours: hoursOf(it), text: it.text, from: day.day, compressed: !!it.compressed
      });
      added[t.day] = round1(added[t.day] + hoursOf(it));
      if (!usedDays.includes(t.day)) usedDays.push(t.day);
      p.movedOut[it.id] = 1;
    });

    saveProgress();
    rerender();

    const movedHours = round1(moved.reduce((a, it) => a + hoursOf(it), 0));
    const ordered = DAYS.filter((d) => usedDays.includes(d));
    const nextDay = DAYS[dayIdx + 1];
    const parts = []; let weekend = false;
    ordered.forEach((d) => {
      if (d === nextDay && !parts.includes('내일')) parts.push('내일');
      else if (WEEKEND.includes(d)) weekend = true;
      else parts.push(d);
    });
    if (weekend) parts.push('주말');
    const label = parts.length
      ? (weekend ? parts.join('·') : parts.map((x) => (x === '내일' ? '내일' : x + '요일')).join('·'))
      : '남은 날';

    let msg;
    if (compress) {
      msg = `괜찮아요. 밀린 ${fmtN(totalMissed)}시간, 절반으로 압축해서 ${fmtN(movedHours)}시간만 ${label}로 깔끔하게 다시 나눴어요.`;
    } else {
      msg = `괜찮아요. 밀린 ${fmtN(movedHours)}시간 ${label}로 깔끔하게 다시 나눴어요.`;
    }
    if (cutList.length) msg += ` 추가분(${cutList.map((x) => (x.subjectLabel || '') + ' ' + fmtN(hoursOf(x)) + 'h').join(', ')})은 과감히 잘랐어요.`;
    toast(msg, 5600);
  }

  /* =========================================================
     인쇄용 1장 요약
     ========================================================= */
  function buildPrintHTML() {
    const f = state.form;
    const isNaesin = f.track === 'naesin';
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const durText = isNaesin ? `내신 ${f.naesinDur === '8weeks' ? '8주' : '4주'}` : '수능 1년';
    const plan = buildWeekPlan();
    const p = getProgress(plan.key);
    const disp = displayedDays(plan, p);

    // 함정 top
    const traps = [];
    SUBJ_KEYS.forEach((k) => {
      const band = bandFor(k, f.grades[k]);
      (DB.subjects[k].bands[band].pitfalls || []).slice(0, 1).forEach((x) => traps.push(`${SUBJ_NAME[k]} — ${x}`));
    });
    (DB.grade_year_profiles[f.grade].pitfalls || []).forEach((x) => traps.push(`학년 — ${x}`));
    const plats = platformsOf(f);
    plats.forEach((pl) => { ((DB.pitfalls.by_platform || {})[pl] || []).slice(0, plats.length > 1 ? 1 : 2).forEach((x) => traps.push(`${plats.length > 1 ? PLATFORM_SHORT[pl] + ' — ' : '플랫폼 — '}${x}`)); });
    const trapHTML = traps.slice(0, 11).map((t) => `<div class="ps-li coral">${esc(t)}</div>`).join('');

    const whyHTML = SUBJ_KEYS.slice(0, 5).map((k) => {
      const band = bandFor(k, f.grades[k]);
      return `<div class="ps-li"><b>${SUBJ_NAME[k].replace('통합', '')}</b> ${esc(WHY_LINE[k][band])}</div>`;
    }).join('');

    // 시간 배분
    let allocHTML = '';
    if (!isNaesin) {
      const { sp } = currentCsat();
      const alloc = computeAllocation(PHASE_BY_SUB[sp.id], f);
      const rows = [
        ['국어', alloc.v.korean, SUBJ_COLOR.korean], ['수학', alloc.v.math, SUBJ_COLOR.math], ['영어', alloc.v.english, SUBJ_COLOR.english],
        ['통합사회', alloc.social, SUBJ_COLOR.social], ['통합과학', alloc.science, SUBJ_COLOR.science]
      ];
      const maxV = Math.max.apply(null, rows.map((r) => r[1]).concat([3]));
      allocHTML = `<table class="ps-table"><tr><th>과목</th><th>하루</th><th style="width:52%">비중</th></tr>
        ${rows.map(([n, h, c]) => `<tr><td>${n}</td><td class="r">${fmt1(h)}h</td><td><div class="ps-bar"><i style="width:${Math.round(h / maxV * 100)}%;background:${c}"></i></div></td></tr>`).join('')}
      </table>
      <div class="ps-total">하루 합계 ${fmt1(alloc.total)}h · 국·수 ${alloc.share}% · 기준 ${esc(sp.label)} (${esc(PHASE_BY_SUB[sp.id])})</div>`;
    } else {
      const tpl = DB.naesin_templates[f.naesinDur];
      const w = tpl.weeks[Math.min(state.naesinWeekIdx, tpl.weeks.length - 1)];
      const a = computeNaesinAlloc(w, f, 'week');
      const aw = computeNaesinAlloc(w, f, 'weekend');
      allocHTML = `<table class="ps-table"><tr><th>구분</th>${a.items.map((x) => `<th>${esc(x.name)}</th>`).join('')}<th>합계</th></tr>
        <tr><td>평일</td>${a.items.map((x) => `<td class="r">${fmt1(x.hours)}h</td>`).join('')}<td class="r">${fmt1(a.total)}h</td></tr>
        <tr><td>주말</td>${aw.items.map((x) => `<td class="r">${fmt1(x.hours)}h</td>`).join('')}<td class="r">${fmt1(aw.total)}h</td></tr>
      </table><div class="ps-total">${w.week}주차 · ${esc(w.title)} (${esc(w.d_day || '')})</div>`;
    }

    // 플랫폼별 한 줄(선택한 플랫폼 모두 표시) — 라이브는 운영처, 독학은 교재만
    const platHTML = plats.map((pl) => {
      const pc = DB.single_platform_curriculums[pl];
      if (pl === 'live') {
        const worst = Math.max.apply(null, SUBJ_KEYS.map((k) => effGrade(f.grades[k])));
        const band = worst <= 1 ? 'top' : worst === 2 ? 'upper' : worst <= 4 ? 'mid' : 'low';
        const lb = pc.live_by_subject_band[band];
        return `<div class="ps-li"><b>${esc(PLATFORM_LABEL[pl])}</b> ${esc((lb.recommended || []).slice(0, 1).join(' '))}</div>`;
      }
      const parts = ['korean', 'math', 'english', 'social', 'science'].map((subj) => {
        const selP = selectedTeacherOf(subj);
        const nm = SUBJ_NAME[subj].replace('통합', '');
        if (selP && selP.kind === 'teacher' && selP.platform === pl) {
          const cs = selP.courses;
          const names = cs.slice(0, 3).map((c) => `${c.short || c.name}(${c.lectures_total}강)`).join('·') + (cs.length > 3 ? ` 외 ${cs.length - 3}강좌` : '');
          return `${nm} <b>${esc(selP.instructor)}</b> — ${esc(names)}`;
        }
        if (selP && selP.kind === 'live' && pl === 'live') return `${nm} ${esc(selP.instructor)}`;
        if (selP && selP.kind === 'self' && pl === 'self') return `${nm} 독학 교재·기출 트랙`;
        const band = bandFor(subj, f.grades[subj]);
        const pb = pc.subjects[subj].bands[band] || pc.subjects[subj].bands.low;
        if (pl === 'self') return `${nm} ${esc((pb.textbooks || []).slice(0, 2).join(', '))}`;
        return `${nm} ${esc(pb.instructor || '교재')}(${esc((pb.track || []).slice(0, 2).join('→'))})`;
      }).join(' / ');
      return `<div class="ps-li"><b>${esc(PLATFORM_LABEL[pl])}</b> <span class="ps-small">${esc(pc.type || '')}</span> — ${parts}</div>`;
    }).join('');

    // 주차(현재 선택) + 주간 체크
    const weekHTML = `<div class="ps-li"><b>${esc(plan.weekLabel)}</b> — ${esc(plan.weekGoal)}</div>
      ${plan.goalChips.slice(0, 4).map((c) => `<div class="ps-li">${esc(c)}</div>`).join('')}
      ${plan.weekCheck ? `<div class="ps-li">체크: ${esc(plan.weekCheck)}</div>` : ''}`;

    const checkHTML = disp.map((d) => {
      if (d.academy) return `<div class="ps-day"><b>${d.day}</b><span class="ps-small">학원 (자동 비움)</span></div>`;
      return `<div class="ps-day"><b>${d.day}</b><span>${d.items.length ? d.items.map((it) => `${p.checked[it.id] ? '☑' : '☐'} ${esc(it.text.replace(/—/g, '-'))}`).join(' / ') : '계획 없음'}</span></div>`;
    }).join('');

    return `<div class="ps-head">
        <div class="ps-title">${GRADE_LABEL[f.grade]} · ${durText} · ${esc(platformsText(' · '))} — 1장 요약<small>고교 맞춤 커리큘레이터 · ${esc(gradeSummaryText())}</small></div>
        <div class="ps-date">${dateStr}<br>2028 통합형 · ${esc(DB.meta.as_of)} 기준</div>
      </div>
      <div class="ps-chips">
        <span class="ps-chip">${GRADE_LABEL[f.grade]}</span><span class="ps-chip">${durText}</span>
        ${plats.map((pl) => `<span class="ps-chip">${esc(PLATFORM_LABEL[pl])}</span>`).join('')}
        <span class="ps-chip">${esc(gradeSummaryText())}</span><span class="ps-chip">평일 ${fmtN(f.weekdayHours)}h · 주말 ${fmtN(f.weekendHours)}h</span>
        ${(f.academyDays || []).length ? `<span class="ps-chip">학원 ${f.academyDays.join('·')} (자동 비움)</span>` : ''}
      </div>
      <div class="ps-grid">
        <div class="ps-box">
          <div class="ps-h"><span class="n">1</span>과목별 하루 시간 배분</div>
          ${allocHTML}
        </div>
        <div class="ps-box">
          <div class="ps-h coral"><span class="n">!</span>함정 차단 — 이거 하면 망해요</div>
          ${trapHTML}
        </div>
        <div class="ps-box full">
          <div class="ps-h"><span class="n">2</span>왜 이 순서예요?</div>
          ${whyHTML}
        </div>
        <div class="ps-box full">
          <div class="ps-h"><span class="n">3</span>${esc(plats.map((p) => PLATFORM_LABEL[p]).join(' · '))} 풀커리</div>
          ${platHTML}
        </div>
        <div class="ps-box full">
          <div class="ps-h"><span class="n">4</span>지금 주차 — ${esc(plan.title)}</div>
          ${weekHTML}
        </div>
        <div class="ps-box full">
          <div class="ps-h"><span class="n">5</span>주간 체크리스트 (${disp.reduce((a, d) => a + (d.academy ? 0 : d.items.length), 0)}개 중 ${disp.reduce((a, d) => a + (d.academy ? 0 : d.items.filter((it) => p.checked[it.id]).length), 0)}개 완료)</div>
          <div class="ps-week">${checkHTML}</div>
        </div>
      </div>
      <div class="ps-foot">${esc(DB.meta.disclaimer)} · 출처 ${DB.sources.length}개 검증(교육부·평가원·대교협·EBS·각 플랫폼 공식·수험생 실전 후기). 시간 배분은 subject_allocation_rules 기준 자동 계산값이며, 하루 계획은 실제 가능 시간의 80%만 잡는 걸 권장.</div>`;
  }
  function buildPrint() {
    const el = $('#print-sheet');
    if (el) el.innerHTML = buildPrintHTML();
  }
  function doPrint() {
    buildPrint();
    window.print();
  }

  /* =========================================================
     네비게이션
     ========================================================= */
  function go(view) {
    if (analysisTimer) { clearTimeout(analysisTimer); analysisTimer = null; }
    state.view = view;
    if (view === 'weekly') state.day = todayIdx();
    saveState();
    rerender(false);
    window.scrollTo(0, 0);
  }
  function rerender(keepScroll) {
    const y = window.scrollY;
    render();
    if (keepScroll) window.scrollTo(0, y);
  }
  function render() {
    const stepsMode = state.view === 'steps' || state.view === 'analyzing' || state.view === 'platform';
    document.body.classList.toggle('steps-mode', stepsMode);
    renderTopbar();
    if (state.view === 'input') renderInput();
    else if (state.view === 'analyzing') renderAnalyzing();
    else if (state.view === 'platform') renderPlatformPicker();
    else if (state.view === 'steps') renderStepFlow();
    else if (state.view === 'roadmap') renderRoadmap();
    else renderWeekly();
    if (state.view !== 'input' && state.view !== 'analyzing') buildPrint();
  }

  /* =========================================================
     이벤트
     ========================================================= */
  function onToggleSw(kind, key) {
    const f = state.form;
    const arr = kind === 'strong' ? f.strong : f.weak;
    const other = kind === 'strong' ? f.weak : f.strong;
    const i = arr.indexOf(key);
    if (i >= 0) arr.splice(i, 1);
    else { arr.push(key); const j = other.indexOf(key); if (j >= 0) other.splice(j, 1); }
    saveState();
    if (state.view === 'input') rerender(true);
    else rerender(true);
  }

  function onClick(e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const f = state.form;
    switch (action) {
      case 'set-track': {
        f.track = btn.getAttribute('data-value'); saveState(); rerender(true); break;
      }
      case 'set-naesin-dur': {
        if (f.track !== 'naesin') break;
        f.naesinDur = btn.getAttribute('data-value'); state.naesinWeekIdx = 0; saveState(); rerender(true); break;
      }
      case 'set-grade': {
        f.grade = btn.getAttribute('data-value'); saveState(); rerender(true); break;
      }
      case 'toggle-platform': {
        if (!Array.isArray(f.platforms)) f.platforms = platformsOf(f);
        const val = btn.getAttribute('data-value');
        const i = f.platforms.indexOf(val);
        if (i >= 0) {
          f.platforms.splice(i, 1);
        } else {
          if (f.platforms.length >= MAX_PLATFORMS) { toast(`플랫폼은 최대 ${MAX_PLATFORMS}개까지 고를 수 있어요.`); break; }
          f.platforms.push(val);
        }
        f.platforms = sanitizePlatforms(f.platforms, []);
        if (state.platformTab && f.platforms.indexOf(state.platformTab) < 0) state.platformTab = null;
        // 플랫폼이 바뀌면 그 플랫폼에 없던 선생님 선택은 버린다
        SUBJ_KEYS.forEach((k) => {
          const raw = f.selectedTeachers && f.selectedTeachers[k];
          if (!raw) return;
          const pk = parseTeacherKey(raw);
          if (!pk || f.platforms.indexOf(pk.platform) < 0) applyTeacherSelection(k, null);
        });
        saveState(); rerender(true);
        break;
      }
      case 'pick-platform': {
        const p = btn.getAttribute('data-value');
        if (!PLATFORM_LABEL[p]) break;
        // 전 과목 일괄 플랫폼 — 한 개만 남기고, 플랫폼이 바뀔 때만 선생님 선택을 초기화
        const prevPlats = platformsOf(f);
        const samePlat = prevPlats.length === 1 && prevPlats[0] === p;
        f.platforms = [p];
        state.platformTab = p;
        if (!samePlat) clearTeacherSelections();
        state.flowDone = true;
        state.view = 'steps';
        state.stepIdx = 0;
        state.stepDir = 'next';
        state.activeSubject = SUBJ_KEYS[0];
        state.bandView = null;
        saveState();
        render();
        window.scrollTo(0, 0);
        toast(`${PLATFORM_LABEL[p]}로 전 과목 시작 — 과목마다 선생님을 직접 고르세요.`, 3600);
        break;
      }
      case 'go-platform': {
        if (analysisTimer) { clearTimeout(analysisTimer); analysisTimer = null; }
        state.view = 'platform';
        saveState();
        render();
        window.scrollTo(0, 0);
        break;
      }
      case 'pick-teacher': {
        const subj = btn.getAttribute('data-subj');
        const key = btn.getAttribute('data-key');
        if (!subj || !key || SUBJ_KEYS.indexOf(subj) < 0) break;
        const cur = state.form.selectedTeachers ? state.form.selectedTeachers[subj] : null;
        if (cur === key) {
          applyTeacherSelection(subj, null);
          saveState(); rerender(true);
          toast(`${SUBJ_TAB[subj]} 선택 해제 — 자동 추천 커리로 돌아갑니다.`, 2600);
        } else {
          applyTeacherSelection(subj, key);
          saveState(); rerender(true);
          const pk = parseTeacherKey(key);
          const who = pk ? pk.instructor : key;
          toast(`${SUBJ_TAB[subj]} — ${who} 선택. 총정리본·로드맵·주간 체크·인쇄에 바로 반영됩니다.`, 3200);
        }
        break;
      }
      case 'set-hours': {
        const kind = btn.getAttribute('data-kind');
        const val = Number(btn.getAttribute('data-val'));
        const key = kind === 'weekend' ? 'weekendHours' : 'weekdayHours';
        const max = kind === 'weekend' ? HOURS_MAX.weekend : HOURS_MAX.weekday;
        const cur = Math.round(Number(f[key]) || 0);
        f[key] = Math.max(0, Math.min(max, val === cur ? val - 1 : val));
        saveState(); rerender(true);
        break;
      }
      case 'set-platform-tab': {
        state.platformTab = btn.getAttribute('data-value'); saveState(); rerender(true); break;
      }
      case 'set-chip': {
        const subj = btn.getAttribute('data-subj');
        const cid = btn.getAttribute('data-chip');
        const chip = findChip(subj, cid);
        if (!chip) break;
        state.chips[subj] = chip.id;
        state.form.grades[subj] = Number(chip.grade);
        saveState(); rerender(true);
        break;
      }
      case 'step-next': { nextStep(); break; }
      case 'step-prev': { prevStep(); break; }
      case 'step-goto': { goStep(Number(btn.getAttribute('data-step'))); break; }
      case 'replay-insights': { goStep(0); break; }
      case 'open-summary': { goStep(STEP_COUNT - 1); break; }
      case 'summary-to-roadmap': { go('roadmap'); break; }
      case 'summary-to-weekly': { go('weekly'); break; }
      case 'jump-insights': { goStep(0); break; }
      case 'toggle-academy': {
        const d = btn.getAttribute('data-day');
        const i = f.academyDays.indexOf(d);
        if (i >= 0) f.academyDays.splice(i, 1); else f.academyDays.push(d);
        f.academyDays = DAYS.filter((x) => f.academyDays.includes(x));
        saveState(); rerender(true); break;
      }
      case 'toggle-sw': {
        onToggleSw(btn.getAttribute('data-kind'), btn.getAttribute('data-key')); break;
      }
      case 'preset': {
        const idx = Number(btn.getAttribute('data-idx'));
        const pr = PRESETS[idx];
        if (!pr) break;
        state.form = Object.assign(clone(DEFAULT_FORM), clone(pr.form));
        state.form.platforms = sanitizePlatforms(pr.form.platforms || [], ['megastudy']);
        state.form.selectedTeachers = {};
        state.form.selectedPlatformTrack = {};
        delete state.form.platform;
        state.chips = deriveChips(state.form);
        state.platformTab = null;
        state.quarter = pr.quarter; state.subperiod = pr.subperiod; state.weekIdx = 0; state.naesinWeekIdx = 0; state.bandView = null;
        saveState(); rerender(true);
        toast('프리셋 채웠어요. 아래 \'맞춤 커리큘럼 짜기\' 누르면 바로 나옵니다.', 3200);
        break;
      }
      case 'submit-plan': {
        if (!platformsOf(f).length) { toast('플랫폼을 1개 이상 골라야 시작할 수 있어요.'); break; }
        saveState(); startAnalysis(); break;
      }
      case 'back': {
        if (state.view === 'weekly') { state.view = 'roadmap'; saveState(); rerender(false); window.scrollTo(0, 0); }
        else { state.view = 'input'; saveState(); rerender(false); window.scrollTo(0, 0); }
        break;
      }
      case 'go-input': { state.view = 'input'; saveState(); rerender(false); window.scrollTo(0, 0); break; }
      case 'go-roadmap': { state.view = 'roadmap'; saveState(); rerender(false); window.scrollTo(0, 0); break; }
      case 'toggle-paid': {
        state.paidPreview = !state.paidPreview; saveState(); rerender(true); break;
      }
      case 'print': { doPrint(); break; }
      case 'set-quarter': {
        state.quarter = btn.getAttribute('data-value');
        const q = $quarterById(state.quarter);
        state.subperiod = q.subperiods[0].id; state.weekIdx = 0;
        rerender(true); break;
      }
      case 'set-subperiod': {
        state.subperiod = btn.getAttribute('data-value'); state.weekIdx = 0;
        rerender(true); break;
      }
      case 'toggle-week': {
        const w = Number(btn.getAttribute('data-week'));
        state.weekIdx = (state.weekIdx === w) ? -1 : w;
        if (state.weekIdx === -1) state.weekIdx = w; // 아코디언: 항상 하나는 열림
        rerender(true); break;
      }
      case 'open-week': {
        state.weekIdx = Number(btn.getAttribute('data-week')); saveState(); go('weekly'); break;
      }
      case 'open-naesin-week': {
        state.naesinWeekIdx = Number(btn.getAttribute('data-week')); saveState(); rerender(true); break;
      }
      case 'open-naesin-weekly': {
        state.naesinWeekIdx = Number(btn.getAttribute('data-week')); saveState(); go('weekly'); break;
      }
      case 'open-current-weekly': {
        go('weekly'); break;
      }
      case 'set-naesin-daytype': {
        state.naesinDayType = btn.getAttribute('data-value'); rerender(true); break;
      }
      case 'set-bandview': {
        state.bandView = btn.getAttribute('data-value'); rerender(true); break;
      }
      case 'set-day': {
        state.day = Number(btn.getAttribute('data-day')); rerender(true); break;
      }
      case 'toggle-task': {
        toggleTask(btn.getAttribute('data-id')); break;
      }
      case 'reschedule': {
        doReschedule(); break;
      }
      case 'reset-progress': {
        const plan = buildWeekPlan();
        delete progressStore[plan.key]; saveProgress(); rerender(true);
        toast('이번 주 체크를 초기화했어요.');
        break;
      }
      default: break;
    }
  }

  function onChange(e) {
    const el = e.target;
    const action = el.getAttribute && el.getAttribute('data-action');
    if (!action) return;
    if (action === 'grade-select') {
      const subj = el.getAttribute('data-subject');
      const val = Number(el.value);
      state.form.grades[subj] = val;
      state.chips[subj] = chipForGrade(subj, val, state.chips[subj]);
      const band = bandFor(subj, val);
      const chip = $(`[data-band-for="${subj}"]`);
      if (chip) { chip.className = 'g-band b-' + band; chip.textContent = bandShort(subj, band); }
      saveState();
    } else if (action === 'phase-select') {
      const [qid, spid] = el.value.split('|');
      state.quarter = qid; state.subperiod = spid; state.weekIdx = 0;
      rerender(true);
    }
  }

  function onKey(e) {
    if (state.view === 'steps' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End')) {
      const t = e.target;
      const tag = t && t.tagName ? t.tagName : '';
      if (tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        if (e.key === 'ArrowRight') nextStep();
        else if (e.key === 'ArrowLeft') prevStep();
        else if (e.key === 'Home') goStep(0);
        else goStep(STEP_COUNT - 1);
        return;
      }
    }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const t = e.target;
    if (t && t.classList && (t.classList.contains('task-item') || t.tagName === 'BUTTON')) {
      // button은 기본 동작이 click이므로 task-item만 처리
      if (t.classList.contains('task-item')) { e.preventDefault(); t.click(); }
    }
  }

  /* =========================================================
     부트
     ========================================================= */
  async function boot() {
    try {
      const res = await fetch('./data/curriculum_db.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      DB = await res.json();
    } catch (err) {
      $('#main').innerHTML = `<div class="card card-pad" style="margin-top:20px"><div class="section-title">데이터를 못 불러왔어요</div><p class="section-sub">data/curriculum_db.json 경로를 확인하세요. 파일을 직접 열었다면 <b>python3 -m http.server</b>로 띄운 주소로 여세요. (${esc(err.message)})</p></div>`;
      return;
    }
    SOURCE_MAP = {};
    (DB.sources || []).forEach((s) => { SOURCE_MAP[s.id] = s; });
    loadState();
    state.chips = normalizeChips(state.chips, state.form);
    if (!state.platformTab || platformsOf(state.form).indexOf(state.platformTab) < 0) state.platformTab = platformsOf(state.form)[0] || null;
    loadProgress();
    ensureValidDrill();

    document.addEventListener('click', onClick);
    document.addEventListener('change', onChange);
    document.addEventListener('keydown', onKey);
    document.addEventListener('touchstart', onStepTouchStart, { passive: true });
    document.addEventListener('touchend', onStepTouchEnd, { passive: true });
    document.addEventListener('pointerdown', onStepPointerDown);
    document.addEventListener('pointermove', onStepPointerMove);
    document.addEventListener('pointerup', onStepPointerUp);
    window.addEventListener('beforeprint', buildPrint);

    render();

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
    // 테스트/디버그용
    window.__curri = { state, computeAllocation, computeNaesinAlloc, buildWeekPlan, displayedDays, getProgress, platformsOf, platformsText, subjectTimeInfo, findChip, chipForGrade, goStep, renderPlatformPicker, teacherListFor, teacherRanking, selectedTeacherOf, teacherPlanFor, applyTeacherSelection, DB: () => DB };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
