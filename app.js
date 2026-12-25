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
  /* v11 — 실제 달력 날짜 매핑: 월(1~12) → 세부 기간 id (PHASE_BY_SUB의 키와 1:1) */
  const MONTH_TO_SUB = { 12: 'dec', 1: 'jan-feb', 2: 'jan-feb', 3: 'mar-apr', 4: 'mar-apr', 5: 'may', 6: 'jun', 7: 'jul-aug', 8: 'jul-aug', 9: 'sep-oct', 10: 'sep-oct', 11: 'nov' };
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
  const Q_IDS = ['Q1', 'Q2', 'Q3', 'Q4'];
  const Q_META = {
    Q1: { short: '12~2월', theme: '겨울 기반', desc: '겨울방학 기반 · 개념완성·실전개념' },
    Q2: { short: '3~5월', theme: '기출·내신 병행', desc: '3~5월 · 기출 분석·6평 준비' },
    Q3: { short: '6~8월', theme: 'N제·실전 도약', desc: '6~8월 · 6평 분석·여름방학 N제' },
    Q4: { short: '9~11월', theme: '파이널·실모', desc: '9~11월 · 8월 모평 분석·실모·파이널' }
  };
  /* 강사 프로필 사진 — 메가스터디·대성마이맥 공식 페이지에서 확보(2026-12-23, 59명 전원), 320×320 JPEG 로컬 저장 */
  const TEACHER_PHOTOS = {
    'megastudy|강민철': 'assets/teachers/kangmincheol.jpg',
    'megastudy|김동욱': 'assets/teachers/kimdongwook.jpg',
    'megastudy|박석준': 'assets/teachers/parkseokjun.jpg',
    'megastudy|김상훈': 'assets/teachers/kimsanghoon.jpg',
    'megastudy|윤지영': 'assets/teachers/yoongjiyoung.jpg',
    'megastudy|현우진': 'assets/teachers/hyunwoojin.jpg',
    'megastudy|김기현': 'assets/teachers/kimkihyun.jpg',
    'megastudy|민동휘': 'assets/teachers/mindonghwi.jpg',
    'megastudy|엄소연': 'assets/teachers/eomsoyeon.jpg',
    'megastudy|김성은': 'assets/teachers/kimseongeun.jpg',
    'megastudy|김지영': 'assets/teachers/kimjiyoung.jpg',
    'megastudy|김기철': 'assets/teachers/kimkicheol.jpg',
    'megastudy|또선생': 'assets/teachers/ttoseonsaeng.jpg',
    'megastudy|오렌지': 'assets/teachers/orange.jpg',
    'megastudy|김선덕': 'assets/teachers/kimseondeok.jpg',
    'megastudy|최적': 'assets/teachers/choejeok.jpg',
    'megastudy|이다지': 'assets/teachers/leedaji.jpg',
    'megastudy|어준규&이기상': 'assets/teachers/eojungyu-leegisang.jpg',
    'megastudy|윤성훈': 'assets/teachers/yoonseonghun.jpg',
    'megastudy|김종익': 'assets/teachers/kimjongik.jpg',
    'megastudy|NEXtUS': 'assets/teachers/nextus.jpg',
    'megastudy|배기범': 'assets/teachers/baegibeom.jpg',
    'megastudy|한종철': 'assets/teachers/hanjongcheol.jpg',
    'megastudy|장풍': 'assets/teachers/jangpung.jpg',
    'megastudy|고석용': 'assets/teachers/goseokyong.jpg',
    'megastudy|정훈구&백호': 'assets/teachers/jeonghungu-baekho.jpg',
    'megastudy|강민웅': 'assets/teachers/kangminwoong.jpg',
    'megastudy|박지향': 'assets/teachers/parkjihyang.jpg',
    'megastudy|정우정': 'assets/teachers/jeongwoojeong.jpg',
    'megastudy|함석진': 'assets/teachers/hamseokjin.jpg',
    'mimac|김승리': 'assets/teachers/kimseungri.jpg',
    'mimac|유대종': 'assets/teachers/yoodaejong.jpg',
    'mimac|김젬마': 'assets/teachers/kimjemma.jpg',
    'mimac|홍지운': 'assets/teachers/hongjiwoon.jpg',
    'mimac|강주하': 'assets/teachers/kangjooha.jpg',
    'mimac|정석민': 'assets/teachers/jeongseokmin.jpg',
    'mimac|이미지': 'assets/teachers/leeji.jpg',
    'mimac|한석원': 'assets/teachers/hanseokwon.jpg',
    'mimac|정병호': 'assets/teachers/jeongbyeongho.jpg',
    'mimac|정상모': 'assets/teachers/jeongsangmo.jpg',
    'mimac|차영진': 'assets/teachers/chayeongjin.jpg',
    'mimac|주예지': 'assets/teachers/jooyejji.jpg',
    'mimac|손승연': 'assets/teachers/sonseungyeon.jpg',
    'mimac|김범준': 'assets/teachers/kimbeomjoon.jpg',
    'mimac|이명학': 'assets/teachers/leemyunghak.jpg',
    'mimac|션티': 'assets/teachers/ssyontee.jpg',
    'mimac|이영수': 'assets/teachers/leeyoungsoo.jpg',
    'mimac|하지웅': 'assets/teachers/hajiwoong.jpg',
    'mimac|고연승': 'assets/teachers/goyeonseung.jpg',
    'mimac|임정환': 'assets/teachers/limjeonghwan.jpg',
    'mimac|최여름': 'assets/teachers/choeyeoreum.jpg',
    'mimac|최성주': 'assets/teachers/choeseongjoo.jpg',
    'mimac|안현준': 'assets/teachers/anhyunjoon.jpg',
    'mimac|혁명': 'assets/teachers/hyeokmyeong.jpg',
    'mimac|손고운': 'assets/teachers/songowoon.jpg',
    'mimac|홍준용': 'assets/teachers/hongjunyong.jpg',
    'mimac|이훈식': 'assets/teachers/leehoonsik.jpg',
    'mimac|방인혁': 'assets/teachers/banginhyeok.jpg',
    'mimac|엄기은': 'assets/teachers/eomkieun.jpg',
    'mimac|김태영': 'assets/teachers/kimtaeyeong.jpg',
    'mimac|신영철': 'assets/teachers/shinyeongcheol.jpg',
    'mimac|정성태': 'assets/teachers/jeongseongtae.jpg',
    'mimac|정석준': 'assets/teachers/jeongseokjoon.jpg'
  };
  function teacherPhotoOf(platform, instructor) {
    const direct = TEACHER_PHOTOS[platform + '|' + instructor] || '';
    if (direct) return direct;
    if (platform === 'live') { const lp = liveKeyParts(instructor); const t = liveTeacherOf(lp.brandKey, lp.name); if (t && t.photo_local) return t.photo_local; }
    return '';
  }
  /* ---------- v13 현강 라이브 · 독학 시리즈 접근 ---------- */
  function livePc() { return DB.single_platform_curriculums.live || {}; }
  function liveBrands() { return livePc().brands || {}; }
  function liveBrandKeys() { return Object.keys(liveBrands()).sort((a, b) => ((liveBrands()[a].order || 90) - (liveBrands()[b].order || 90))); }
  function liveKeyParts(rest) { const t = String(rest || ''); const i = t.indexOf('|'); return i < 0 ? { brandKey: '', name: t } : { brandKey: t.slice(0, i), name: t.slice(i + 1) }; }
  function liveTeacherOf(brandKey, name) {
    const b = liveBrands()[brandKey];
    if (!b) return null;
    const subs = b.subjects || {};
    for (let i = 0; i < Object.keys(subs).length; i++) {
      const sk = Object.keys(subs)[i];
      const t = (subs[sk].instructors || []).find((x) => x.name === name);
      if (t) return Object.assign({ brandKey: brandKey, brandName: b.short_name || b.name, brandShort: b.short_name || b.name, feeBadge: b.fee_badge || '', referenceOnly: !!b.reference_only, subjectKey: sk, livePhotoKey: brandKey + '|' + name }, t);
    }
    return null;
  }
  function liveTeachersFor(subj) {
    const out = [];
    liveBrandKeys().forEach((bk) => {
      const b = liveBrands()[bk];
      const sv = (b.subjects || {})[subj];
      if (!sv) return;
      (sv.instructors || []).forEach((t) => {
        out.push(Object.assign({ brandKey: bk, brandName: b.short_name || b.name, brandShort: b.short_name || b.name, feeBadge: b.fee_badge || '', referenceOnly: !!b.reference_only, key: teacherKeyOf('live', bk + '|' + t.name) }, t));
      });
    });
    return out;
  }
  function clipText(t, n) { const x = String(t || '').replace(/\s+/g, ' ').trim(); return x.length > n ? x.slice(0, n - 1) + '…' : x; }
  function selfPc() { return DB.single_platform_curriculums.self || {}; }
  function selfSeriesList(subj) { return ((selfPc().series_by_subject || {})[subj]) || []; }
  function selfSeriesByKey(id) {
    const all = selfPc().series_by_subject || {};
    const keys = Object.keys(all);
    for (let i = 0; i < keys.length; i++) { const hit = (all[keys[i]] || []).find((x) => x.id === id); if (hit) return hit; }
    return null;
  }
  function selfSeriesShort(s) { return (s && (s.short_name || s.series_name)) || ''; }
  function selfRevisedLabel(s) {
    if (s && s.is_2028_revised === true) return '2028 개정';
    const raw = String((s && (s.revised_raw || s.is_2028_revised)) || '미확인');
    if (/^예정/.test(raw)) return '2028 개정 예정';
    if (/^미출간/.test(raw)) return '2028 개정 미출간';
    return '2028 개정 미확인';
  }
  function selfRevisedOk(s) { return !!(s && (s.is_2028_revised === true || /^예정/.test(String(s.revised_raw || '')))); }
  function selfSeriesGradeKeys(chip) { const band = (chip && chip.band) || 'mid'; return ({ top: ['1'], upper: ['2'], mid: ['34'], low: ['low'] })[band] || []; }
  function selfSeriesFit(s, chip) {
    if (chip && chip.band === 'unknown') return 1;
    const keys = selfSeriesGradeKeys(chip); const tg = (s && s.target_grades) || [];
    return keys.some((k) => tg.indexOf(k) >= 0) ? 2 : 0;
  }
  function sortedSelfSeries(subj, chip) {
    return selfSeriesList(subj).map((x, i) => ({ x: x, i: i, fit: selfSeriesFit(x, chip) }))
      .sort((a, b) => (b.fit - a.fit) || (a.i - b.i)).map((o) => o.x);
  }
  function priceText(min, max) {
    if (min === null || min === undefined) return '정가 미공개';
    const f = (n) => Number(n).toLocaleString('ko-KR') + '원';
    return (max !== undefined && max !== null && max !== min) ? `정가 ${f(min)}~${f(max)}` : `정가 ${f(min)}`;
  }
  function selfReleaseText(se) {
    const a = se.release_first, b = se.release_last;
    if (!a && !b) return '발행일 미공개';
    const cut = (x) => String(x).slice(0, 10).replace(/-/g, '.');
    if (a && b && cut(a) !== cut(b)) return `발행 ${cut(a)}~${cut(b).slice(5)}`;
    return `발행 ${cut(a || b)}`;
  }
  function selfQuarterCountText(se) {
    const qc = se.quarter_counts || {};
    const parts = Q_IDS.filter((q) => qc[q] > 0).map((q) => `${q} ${qc[q]}권`);
    if (se.pending_count > 0) parts.push(`출간 시기 미공개 ${se.pending_count}권`);
    return parts.join(' · ') || '권수 미공개';
  }
  function selfBookQuarter(b) { return /^Q[1-4]$/.test((b && b.quarter) || '') ? b.quarter : null; }
  function liveCourseShort(c) { return (c && (c.short || c.name)) || ''; }
  function courseTotalLabel(c) { return (c && (c.planned || !(Number(c.lectures_total) > 0))) ? '강수 미공개' : `총 ${c.lectures_total}강`; }
  function courseTotalShort(c) { return (c && (c.planned || !(Number(c.lectures_total) > 0))) ? '미공개' : `${c.lectures_total}강`; }
  function courseAvgLabel(c) {
    if (c && c.avg_min) return `평균 ${c.avg_min}분`;
    if (c && (c.planned || !(Number(c.lectures_total) > 0))) return '개강 예정 · 공식 연간 커리 기준';
    return `평균 시간 미표시(${KOR_STD_MIN}분 가정)`;
  }
  function isPlannedCourse(c) { return !!(c && (c.planned || !(Number(c.lectures_total) > 0))); }
  function qIndex(q) { const i = Q_IDS.indexOf(q); return i < 0 ? 9 : i; }
  function currentCalendarQuarter() { const m = new Date().getMonth() + 1; if (m >= 12 || m <= 2) return 'Q1'; if (m <= 5) return 'Q2'; if (m <= 8) return 'Q3'; return 'Q4'; }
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

  /* =========================================================
     v15 — 향후 로그인 / 유료 전환 게이트 스위치 (지금은 OFF)
     나중에 ACCESS_GATE_CONFIG.enabled = true 로 바꾸면
     guardRoute(view) 가 requireAuthFor 화면(플래너·모고)에서
     renderAccessGateModal() 을 띄우고 진입을 막는다.
     진단('input')은 항상 무료로 열려 있다.
     ========================================================= */
  const ACCESS_GATE_CONFIG = {
    enabled: false,                       // ← 나중에 true 로 바꾸면 즉시 활성화
    requireAuthFor: ['weekly', 'mock'],   // 진단('input')은 무료 오픈, 플래너/모고만 게이트
    paywallEnabled: false,                // 유료 전환 결제 연결 시 true
    loginModalTitle: '로그인이 필요해요',
    loginModalDesc: '진단은 무료로 볼 수 있어요. 플래너와 모고 기록은 로그인 후 1년 내내 이어서 관리할 수 있어요.',
    ctaLabel: '로그인하고 이어서 관리하기',
    freeNote: '진단은 로그인 없이 무료예요.'
  };
  function accessGateNeeded(view) {
    return !!(ACCESS_GATE_CONFIG.enabled && ACCESS_GATE_CONFIG.requireAuthFor.indexOf(view) >= 0);
  }
  function guardRoute(view) {
    if (!accessGateNeeded(view)) return true;
    renderAccessGateModal(view);
    return false;
  }
  function accessGateHTML(view) {
    const why = view === 'weekly'
      ? '플래너는 로그인 후 1년 내내 오늘 체크리스트·밀린 일정을 이어서 관리할 수 있어요.'
      : '모고 관리 기록은 로그인 후 계속 쌓아 두고 추이를 볼 수 있어요.';
    return `<div class="gate-modal-back" data-testid="access-gate-back" role="dialog" aria-modal="true" aria-label="${esc(ACCESS_GATE_CONFIG.loginModalTitle)}">
      <div class="gate-modal" data-testid="access-gate-modal">
        <span class="gate-ico">${I.lock}</span>
        <div class="gate-title" data-testid="gate-title">${esc(ACCESS_GATE_CONFIG.loginModalTitle)}</div>
        <p class="gate-desc" data-testid="gate-desc">${esc(ACCESS_GATE_CONFIG.loginModalDesc)}<br>${esc(why)}</p>
        <div class="gate-actions">
          <button type="button" class="btn btn-primary" data-action="gate-login" data-testid="gate-login">${esc(ACCESS_GATE_CONFIG.ctaLabel)}</button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="gate-free" data-testid="gate-free">${esc(ACCESS_GATE_CONFIG.freeNote)} — 진단으로</button>
        </div>
        <div class="gate-foot">지금은 준비만 된 화면이에요 · ACCESS_GATE_CONFIG.enabled = ${ACCESS_GATE_CONFIG.enabled ? 'true' : 'false'}</div>
      </div>
    </div>`;
  }
  function renderAccessGateModal(view) {
    if ($('#access-gate-modal')) return;
    const div = document.createElement('div');
    div.id = 'access-gate-modal';
    div.innerHTML = accessGateHTML(view);
    document.body.appendChild(div);
  }
  function closeAccessGateModal() {
    const el = $('#access-gate-modal');
    if (el) el.remove();
  }

  const DEFAULT_FORM = {
    track: 'csat', naesinDur: '4weeks', grade: 'high2', platforms: ['megastudy'],
    grades: { korean: 1, math: 3, english: 4, social: 5, science: 3 },
    strong: [], weak: [], weekdayHours: 10, weekendHours: 10, academyDays: [],
    selectedTeachers: {}, selectedPlatformTrack: {},
    customAlloc: null, startQuarter: null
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
      low: '5등급 이하는 EBS 수능개념·개념 강좌로 도식화부터. 암기만 하면 자료 해석에서 터집니다.'
    },
    science: {
      top: '통합과학 1등급은 기출·모의 유지. 역학·중화반응 퍼즐도 꾸준히.',
      upper: '2등급은 개념 구조화 + 기출 4점. 통합사회에 밀리지 마세요.',
      mid: '3~4등급은 개념 강좌 + 기출. 서술형·자료 해석 비중을 늘립니다.',
      low: '5등급 이하는 개념 강좌로 용어 잡기부터. 암기만으론 3등급 위로 못 갑니다.'
    }
  };

  /* v7 — 플랫폼 맞춤 한 줄 진단.
     - megastudy: WHY_LINE(메가 공식 강좌명) 그대로
     - mimac: DB single_platform_curriculums.mimac.subjects.*.course_lectures.courses 실측 공식 강좌명으로
     - live/self/복수 플랫폼: 강좌명 없는 일반 설명 */
  const WHY_LINE_MIMAC = {
    korean: {
      top: '1등급은 유지 모드. 기출·실모로 시간만 다듬고, 강의는 약점 단원만 남깁니다.',
      upper: '2등급은 준킬러에서 갈립니다. 기출 재분석하고 화법과 언어 빼먹지 마세요.',
      mid: '3~4등급은 개념 강좌부터. 김승리 [Frame]·T.1.M 직행하면 3월에 접습니다.',
      low: '5등급 이하는 홍지운 구원의 서막(문해·문학·언어)으로 입구부터. 올오카 [Frame] 직행은 금지예요.'
    },
    math: {
      top: '1등급은 한석원 알파테크닉·정병호 Ace Of Base부터. 개념 강의 다시 듣는 건 시간 낭비예요.',
      upper: '2등급은 준킬러 정복. 정병호 기출 마그마 4점으로 바로 들어갑니다.',
      mid: '4등급이면 알파테크닉부터 바로 가지 마세요. 이미지 세젤쉬·미친개념, 차영진 첫 수 개념 순서로 갑니다.',
      low: '5등급 이하는 알파테크닉·기출 마그마 금지. 이미지 세젤쉬·미친개념 + 교과서부터. 서두르면 3월에 접습니다.'
    },
    english: {
      top: '1~2등급은 유지 모드. 단어·지문은 매일, 강의는 줄이고 기출·실모만.',
      upper: '2등급은 유지 모드. 단어·지문은 매일, 강의는 줄이고 기출·실모만.',
      mid: '3~4등급은 구문·독해 유형 강좌 + 매일 단어. 절대평가라도 하루 1.0h 밑으로 내리지 마세요.',
      low: '5등급 이하는 R`gorithm 직행 금지. 이명학 일리·이영수 0 gram & 0 voca로 단어·구문 기초부터 하루 1.5~2h.'
    },
    social: {
      top: '통합사회 1등급은 기출·모의 유지. 자료 해석은 계속 돌립니다.',
      upper: '2등급은 개념 구조화 + 기출. 통합과학에 밀려서 방치하지 마세요.',
      mid: '3~4등급은 개념 강좌 1회독 + 최여름 BLZA SUMMER 2 기출편. 통합사회·통합과학 둘 다 잡습니다.',
      low: '5등급 이하는 EBS 수능개념·개념 강좌로 도식화부터. 암기만 하면 자료 해석에서 터집니다.'
    },
    science: {
      top: '통합과학 1등급은 기출·모의 유지. 역학·중화반응 퍼즐도 꾸준히.',
      upper: '2등급은 개념 구조화 + 기출 4점. 통합사회에 밀리지 마세요.',
      mid: '3~4등급은 개념 강좌 + 기출. 서술형·자료 해석 비중을 늘립니다.',
      low: '5등급 이하는 개념 강좌로 용어 잡기부터. 암기만으론 3등급 위로 못 갑니다.'
    }
  };
  const WHY_LINE_GENERIC = {
    korean: {
      top: '1등급은 유지 모드. 기출·실모로 시간만 다듬고, 강의는 약점 단원만 남깁니다.',
      upper: '2등급은 준킬러에서 갈립니다. 기출 재분석하고 화법과 언어 빼먹지 마세요.',
      mid: '3~4등급은 개념 강좌부터. 실전 강의로 직행하면 3월에 접습니다.',
      low: '5등급 이하는 실전 강좌 직행 금지. 고전시가 어휘·지문 읽기부터가 먼저예요.'
    },
    math: {
      top: '1등급은 실전 개념·기출부터. 개념 강의 다시 듣는 건 시간 낭비예요.',
      upper: '2등급은 준킬러 정복. 실전 개념·기출 4점으로 바로 들어갑니다.',
      mid: '4등급이면 실전 개념부터 바로 가지 마세요. 기본 개념 강좌·유형서·기출 step1 순서로 갑니다.',
      low: '5등급 이하는 실전 개념·N제 금지. 중학 수학·기본 개념 강좌 + 교과서부터. 서두르면 3월에 접습니다.'
    },
    english: {
      top: '1~2등급은 유지 모드. 단어·지문은 매일, 강의는 줄이고 기출·실모만.',
      upper: '2등급은 유지 모드. 단어·지문은 매일, 강의는 줄이고 기출·실모만.',
      mid: '3~4등급은 구문·독해 유형 강좌 + 매일 단어. 절대평가라도 하루 1.0h 밑으로 내리지 마세요.',
      low: '5등급 이하는 실전 독해 직행 금지. 단어·구문 기초부터 하루 1.5~2h.'
    },
    social: {
      top: '통합사회 1등급은 기출·모의 유지. 자료 해석은 계속 돌립니다.',
      upper: '2등급은 개념 구조화 + 기출. 통합과학에 밀려서 방치하지 마세요.',
      mid: '3~4등급은 개념 강좌 1회독 + 기출. 통합사회·통합과학 둘 다 잡습니다.',
      low: '5등급 이하는 EBS 수능개념·개념 강좌로 도식화부터. 암기만 하면 자료 해석에서 터집니다.'
    },
    science: {
      top: '통합과학 1등급은 기출·모의 유지. 역학·중화반응 퍼즐도 꾸준히.',
      upper: '2등급은 개념 구조화 + 기출 4점. 통합사회에 밀리지 마세요.',
      mid: '3~4등급은 개념 강좌 + 기출. 서술형·자료 해석 비중을 늘립니다.',
      low: '5등급 이하는 개념 강좌로 용어 잡기부터. 암기만으론 3등급 위로 못 갑니다.'
    }
  };
  /* 지금 입력에서 고른 플랫폼 기준 브랜드 모드: megastudy / mimac / generic */
  function brandPlatform() {
    const plats = platformsOf(state.form);
    const mega = plats.indexOf('megastudy') >= 0;
    const mimac = plats.indexOf('mimac') >= 0;
    if (mega && !mimac) return 'megastudy';
    if (mimac && !mega) return 'mimac';
    return 'generic';
  }
  function whyLine(subj, band) {
    const bp = brandPlatform();
    if (bp === 'mimac') return (WHY_LINE_MIMAC[subj] && WHY_LINE_MIMAC[subj][band]) || WHY_LINE_GENERIC[subj][band];
    if (bp === 'generic') return (WHY_LINE_GENERIC[subj] && WHY_LINE_GENERIC[subj][band]) || WHY_LINE[subj][band];
    return WHY_LINE[subj][band];
  }
  /* 함정 문구 중 메가스터디 강좌명이 박힌 것 — 플랫폼에 맞게 치환 */
  const TRAP_TEXT_OVERRIDES = {
    '노베가 강기분·올오카 직행': { mimac: '노베가 올오카 [Frame]·T.1.M 직행', generic: '노베가 실전 강좌 직행' },
    '시발점 수준 안 되고 뉴런': { mimac: '세젤쉬·미친개념 수준 안 되고 알파테크닉', generic: '기본 개념 수준 안 되고 실전 개념' },
    '노베가 뉴런·드릴': { mimac: '노베가 알파테크닉·기출 마그마', generic: '노베가 실전 개념·N제' },
    '시발점이 버거우면 강사 못 바꾸고 방치': { mimac: '세젤쉬·미친개념이 버거우면 강사 못 바꾸고 방치', generic: '기본 개념 강좌가 버거우면 강사 못 바꾸고 방치' },
    '노베가 신택스부터': { mimac: '노베가 R`gorithm·Syntax 1.0부터', generic: '노베가 실전 독해부터' },
    '고1부터 실전 커리(뉴런·강기분)를 무리하게 풀가동': { mimac: '고1부터 실전 커리(알파테크닉·올오카 [Frame])를 무리하게 풀가동', generic: '고1부터 실전 커리를 무리하게 풀가동' },
    '노베가 1타 실전 강의(뉴런·강기분·올오카)로 직행': { mimac: '노베가 1타 실전 강의(알파테크닉·올오카 [Frame])로 직행', generic: '노베가 1타 실전 강의로 직행' },
    "노베가 1타 실전 강의(뉴런·강기분·올오카)로 바로 가는 것이 가장 흔한 '망하는 패턴'.": { mimac: "노베가 1타 실전 강의(알파테크닉·올오카 [Frame])로 바로 가는 것이 가장 흔한 '망하는 패턴'.", generic: "노베가 1타 실전 강의로 바로 가는 것이 가장 흔한 '망하는 패턴'." }
  };
  function adaptBrandText(text) {
    const s = String(text == null ? '' : text);
    const bp = brandPlatform();
    if (bp === 'megastudy') return s;
    const hit = TRAP_TEXT_OVERRIDES[s.trim()];
    if (hit && hit[bp]) return hit[bp];
    return s;
  }

  /* ---------------- 상태 ---------------- */
  const state = {
    view: 'home',
    form: clone(DEFAULT_FORM),
    chips: {},
    activeSubject: 'korean', platformTab: null,
    quarter: 'Q1', subperiod: 'dec', weekIdx: 0, naesinWeekIdx: 0,
    bandView: null, day: null, paidPreview: false, sourcesOpen: {},
    stepIdx: 0, stepDir: null, flowDone: false, summaryEnter: false,
    dayPicked: false, dayStamp: null, deckPos: {}, adminSel: null, adminTab: 'dash',
    lastCalendarDay: null, weekManual: false,
    mockAdjust: null, mockFilter: 'math'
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

  /* ---------------- v11: 실제 달력 날짜 유틸 ---------------- */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function dateKeyOf(d) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
  /* 오늘 날짜 → { quarter, subperiod, weekIdx(0~3), dayIdx(월=0), year, month, date } */
  function calendarPosition(date) {
    const now = date || new Date();
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const month = d.getMonth() + 1;
    const day = d.getDate();
    const subperiod = MONTH_TO_SUB[month] || 'dec';
    const quarter = String(PHASE_BY_SUB[subperiod] || 'Q1_12월').split('_')[0];
    const weekIdx = day <= 7 ? 0 : day <= 14 ? 1 : day <= 21 ? 2 : 3;
    return { quarter, subperiod, weekIdx, dayIdx: (d.getDay() + 6) % 7, year: d.getFullYear(), month, date: day };
  }
  function mondayOfDate(d) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
  function addDaysDate(d, n) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }
  function mdText(d) { return `${d.getMonth() + 1}/${d.getDate()}`; }
  function fullDateText(d) { return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${DAYS[(d.getDay() + 6) % 7]})`; }
  function effGrade(g) { const n = Number(g); return (!n || n < 1 || n > 9) ? 9 : n; }
  function gradeText(subject, raw) { const n = Number(raw); if (!n) return '모름/노베'; return subject === 'english' ? `영어 ${n}등급` : `${n}등급`; }
  function subjShortGrade(raw) { const n = Number(raw); return n ? `${n}` : '?'; }
  function clampHour(v, max, dflt) {
    const n = Math.round(Number(v) * 2) / 2; // v15: 0.5시간 단위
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
  /* v7 — DB 인사이트 칩 문구에 메가스터디 공식 강좌명이 박힌 칩은 고른 플랫폼에 맞게 바꿔 보여준다.
     mimac: DB single_platform_curriculums.mimac.subjects.*.course_lectures.courses 실측 공식 강좌명
     generic: 라이브·독학·복수 플랫폼 → 강좌명 없는 일반 설명 */
  const CHIP_OVERRIDES = {
    korean: {
      low: {
        mimac: {
          headline: '5등급 이하는 올오카 [Frame]·T.1.M 직행 금지. 홍지운 구원의 서막(문해·문학·언어)으로 문학 개념어·고전시가 어휘·지문 읽기부터 잡습니다.',
          watch: ['노베가 올오카 [Frame]·T.1.M 직행', '기출 안 보고 사설부터', '고전시가 포기', '화법과 언어(2028 공통) 방치'],
          platform_hint: { mimac: '홍지운 구원의 서막(문해·문학·언어) 입문. 올오카 [Frame]·T.1.M 직행 금지.' }
        },
        generic: {
          headline: '5등급 이하는 실전 강좌 직행 금지. 문학 개념어·고전시가 어휘·지문 읽기부터 잡습니다.',
          watch: ['노베가 실전 강좌 직행', '기출 안 보고 사설부터', '고전시가 포기', '화법과 언어(2028 공통) 방치']
        }
      },
      unknown: {
        mimac: { watch: ['노베가 올오카 [Frame]·T.1.M 직행', '기출 안 보고 사설부터', '2027 수능용 선택과목 교재 재사용'] },
        generic: { watch: ['노베가 실전 강좌 직행', '기출 안 보고 사설부터', '2027 수능용 선택과목 교재 재사용'] }
      }
    },
    math: {
      solid1: {
        mimac: {
          path: ['실모 주 1~2회 + 오답 회독', '고난도 N제(기출 마그마 등)', '약점 단원만 알파테크닉·Ace Of Base 복습'],
          books: ['평가원 기출(기출 마그마·마더텅)', '고난도 N제', '실모']
        },
        generic: {
          path: ['실모 주 1~2회 + 오답 회독', '고난도 N제', '약점 단원만 개념 복습'],
          books: ['평가원 기출(마더텅 등)', '고난도 N제', '실모']
        }
      },
      weak1: {
        mimac: {
          headline: '약점 단원만 알파테크닉으로 보완하고 Ace Of Base·기출 마그마로 갑니다. 전체 개념 강의를 다시 듣는 건 시간 낭비입니다.',
          path: ['약점 단원만 알파테크닉 보완', 'Ace Of Base·기출 마그마', '기출 4점 조건 해석 체화 + 실모 주 1회'],
          books: ['2028 Ace Of Base', '2028 기출 마그마', '2028 알파테크닉', '마더텅 기출 4점']
        },
        generic: {
          headline: '약점 단원만 기본 개념 강좌로 보완하고 실전 개념·기출로 갑니다. 전체 개념 강의를 다시 듣는 건 시간 낭비입니다.',
          path: ['약점 단원만 기본 개념 보완', '실전 개념·기출 4점', '기출 4점 조건 해석 체화 + 실모 주 1회'],
          books: ['실전 개념 강좌', '기출 4점 문제집', '마더텅 기출 4점']
        }
      },
      '23': {
        mimac: {
          headline: '2~3등급은 알파테크닉·Ace Of Base 직행이 가능합니다. 단 기초 개념이 비면 이미지 세젤쉬·쎈부터 다시 잡으세요.',
          sub: '준킬러(4점) 정복·시간 안배·조건 해석에서 갈리는 구간입니다. 2등급대는 알파테크닉·Ace Of Base로 바로 진입해도 되지만, 기출 4점을 조건 해석까지 못 했다면 실전 개념이 먼저입니다.',
          path: ['기출 4점 조건 해석 훈련', '알파테크닉·Ace Of Base + 기출 마그마 4점', '실모 주 1회'],
          books: ['2028 알파테크닉', '2028 Ace Of Base', '2028 기출 마그마', '마더텅 기출 4점'],
          platform_hint: { mimac: '한석원 알파테크닉 → 기출분석 또는 정병호 Ace Of Base → 기출 마그마. 기초 개념은 이미지 세젤쉬·미친개념.' }
        },
        generic: {
          headline: '2~3등급은 실전 개념 직행이 가능합니다. 단 기초 개념이 비면 기본 개념 강좌·쎈부터 다시 잡으세요.',
          sub: '준킬러(4점) 정복·시간 안배·조건 해석에서 갈리는 구간입니다. 2등급대는 실전 개념으로 바로 진입해도 되지만, 기출 4점을 조건 해석까지 못 했다면 실전 개념이 먼저입니다.',
          path: ['기출 4점 조건 해석 훈련', '실전 개념 + 기출 4점', '실모 주 1회'],
          books: ['실전 개념 강좌', '기출 4점 문제집', '마더텅 기출 4점']
        }
      },
      '45': {
        mimac: {
          headline: '알파테크닉부터 바로 가지 마세요. 이미지 세젤쉬·미친개념·쎈 → 기출 마그마 → 실전 순으로 갑니다.',
          sub: '개념은 알지만 기출 체화·문제 적용이 부족한 상태입니다. 이미지 세젤쉬·미친개념을 건너뛰고 알파테크닉부터 가다가 무너지는 경우가 많습니다.',
          path: ['이미지 세젤쉬·미친개념 + 쎈', '기출 마그마', '알파테크닉·Ace Of Base 병행'],
          books: ['2028 세젤쉬·미친개념', '쎈(또는 개념원리 RPM)', '2028 기출 마그마', '마더텅 기출'],
          watch: ['세젤쉬·미친개념 수준 안 되고 알파테크닉', '기출 1회독 후 방치', '오답노트만 예쁘게 쓰기', '계산 실수 패턴 확인 안 함'],
          platform_hint: { mimac: '이미지 세젤쉬 → 미친개념 + 쎈 → 한석원 알파테크닉·정병호 Ace Of Base → 기출 마그마.' }
        },
        generic: {
          headline: '실전 개념부터 바로 가지 마세요. 기본 개념 강좌·쎈 → 기출 step1 → 실전 개념 순으로 갑니다.',
          sub: '개념은 알지만 기출 체화·문제 적용이 부족한 상태입니다. 기본 개념을 건너뛰고 실전 개념부터 가다가 무너지는 경우가 많습니다.',
          path: ['기본 개념 강좌 + 쎈', '기출 step1', '실전 개념 병행'],
          books: ['기본 개념 강좌', '쎈(또는 개념원리 RPM)', '기출 문제집', '마더텅 기출'],
          watch: ['기본 개념 수준 안 되고 실전 개념', '기출 1회독 후 방치', '오답노트만 예쁘게 쓰기', '계산 실수 패턴 확인 안 함']
        }
      },
      low: {
        mimac: {
          headline: '6등급 이하·노베는 알파테크닉·기출 마그마·N제 금지. 중학 수학·이미지 세젤쉬·미친개념 + 쎈부터 갑니다.',
          path: ['중학 수학·이미지 세젤쉬로 구멍 메우기', '미친개념 + 쎈', '기출 3점 1회독 → 4점'],
          books: ['중학 수학 복습', '2028 세젤쉬', '2028 미친개념', '쎈 B', '마더텅 기출 3점'],
          watch: ['노베가 알파테크닉·기출 마그마', '개념만 6개월 하고 문제 안 풀기', '확률과통계를 뒷전', '미적분Ⅱ·기하 이수 포기(이공계)'],
          platform_hint: { mimac: '이미지 세젤쉬·미친개념(노베 친화) / 차영진 첫 수 개념 → 주예지 레디·오픈런.' }
        },
        generic: {
          headline: '6등급 이하·노베는 실전 개념·N제 금지. 중학 수학·기본 개념 강좌 + 쎈부터 갑니다.',
          path: ['중학 수학·기본 개념으로 구멍 메우기', '기본 개념 강좌 + 쎈', '기출 3점 1회독 → 4점'],
          books: ['중학 수학 복습', '기본 개념 강좌', '쎈 B', '마더텅 기출 3점'],
          watch: ['노베가 실전 개념·N제', '개념만 6개월 하고 문제 안 풀기', '확률과통계를 뒷전', '미적분Ⅱ·기하 이수 포기(이공계)']
        }
      }
    },
    english: {
      low: {
        mimac: {
          headline: '5등급 이하는 R`gorithm·Syntax 1.0 직행 금지. 이명학 일리·이영수 0 gram & 0 voca로 중학 어휘·문장 성분·기본 구문부터 잡고 하루 1.5~2시간을 고정하세요.',
          watch: ['노베가 R`gorithm·Syntax 1.0부터', '단어 안 외우고 문제 풀기', '중학 어휘 건너뛰기', '듣기 포기'],
          platform_hint: { mimac: '이명학 ALL NEW 일리 → Syntax 1.0 또는 이영수 0 gram & 0 voca → 구문 20수 Air. R`gorithm 직행 금지.' }
        },
        generic: {
          headline: '5등급 이하는 실전 독해 직행 금지. 중학 어휘·문장 성분·기본 구문부터 잡고 하루 1.5~2시간을 고정하세요.',
          watch: ['노베가 실전 독해부터', '단어 안 외우고 문제 풀기', '중학 어휘 건너뛰기', '듣기 포기']
        }
      },
      unknown: {
        mimac: { watch: ['노베가 R`gorithm·Syntax 1.0부터', '단어 안 외우고 문제 풀기', '중학 어휘 건너뛰기'] },
        generic: { watch: ['노베가 실전 독해부터', '단어 외우지 않고 문제 풀기', '중학 어휘 건너뛰기'] }
      }
    },
    social: {
      '34': {
        mimac: {
          headline: '3~4등급은 개념 강좌 1회독 + 최여름 BLZA SUMMER 2 기출편입니다. 통합사회·통합과학 둘 다 잡아야 합니다.',
          platform_hint: { mimac: '최여름 BLZA SUMMER 1 개념편 → 2 기출편 또는 임정환 LIM IT 통합사회 50강.' }
        },
        generic: {
          headline: '3~4등급은 개념 강좌 1회독 + 기출입니다. 통합사회·통합과학 둘 다 잡아야 합니다.'
        }
      }
    }
  };
  function chipView(subj, chip) {
    if (!chip) return chip;
    const bp = brandPlatform();
    if (bp === 'megastudy') return chip;
    const ov = CHIP_OVERRIDES[subj] && CHIP_OVERRIDES[subj][String(chip.id)];
    if (!ov) return chip;
    const v = ov[bp];
    if (!v) return chip;
    const out = Object.assign({}, chip, v);
    if (v.platform_hint) out.platform_hint = Object.assign({}, chip.platform_hint || {}, v.platform_hint);
    return out;
  }
  function viewChip(subj, id) { return chipView(subj, findChip(subj, id)); }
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
        '단원 복습 — EBS 수능개념 통합사회 해당 단원',
        '실모 1회차 + 오답 분석'
      ],
      Q2: [
        '개념 1회독 — 통합사회 단원 1개 정리',
        '기출·예시문항 10문항 + 오답',
        '자료 해석 훈련 — 도표·그래프 1세트',
        '기출 2회차 + 오답 선지 분석',
        '단원 복습 — EBS 수능개념 통합사회 해당 단원'
      ],
      Q3: [
        '기출·N제 — 10문항 + 오답',
        '오답 — 자료 해석·선지 근거 정리',
        '약점 단원 개념 복습 + 문제 1세트',
        '실모 1회차 (6평·9평 대비) + 오답',
        '단원 총정리 — EBS 수능개념 통합사회'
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
        '단원 복습 — EBS 수능개념 통합과학 해당 단원',
        '실모 1회차 + 오답 분석'
      ],
      Q2: [
        '개념 1회독 — 통합과학 단원 1개 정리',
        '기출·예시문항 10문항 + 오답',
        '자료 해석 훈련 — 그래프·실험 1세트',
        '기출 2회차 + 오답 선지 분석',
        '단원 복습 — EBS 수능개념 통합과학 해당 단원'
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
  function courseRangeText(from, to) { if (from === null || from === undefined || to === null || to === undefined) return '강수 미공개'; return from === to ? `${from}강` : `${from}~${to}강`; }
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
      q, sp, base, dbl, wIdx, localSlot1, localSlot2: dbl ? localSlot1 + base : null,
      globalSlot1: off + localSlot1, globalSlot2: dbl ? off + localSlot1 + base : null
    };
  }
  // 1년 커리큘럼(4분기 × 최대 12주 슬롯)을 순서대로 시뮬레이션해
  // 각 주 슬롯이 어떤 강좌의 몇 강~몇 강인지 계산한다.
  function simulateCourseYear(subj, platformKey) {
    const platform = platformKey || planPlatformFor(subj);
    if (!platform || platform === 'live' || platform === 'self') return null;
    const qs = DB.csat_year_roadmap.quarters || [];
    const offsets = quarterOffsets();
    const map = subjCourseMap(subj, platform);
    const plans = subjCoursePlans(subj, platform);
    const chipId = subjChipId(subj);
    // v9 — 고른 선생님(없으면 그 과목 1순위)의 공식 연간 커리큘럼 표 기준 quarters를 그대로 쓴다.
    const sel = selectedTeacherOf(subj);
    let tPlan = null, teacherName = null;
    if (sel && sel.kind === 'teacher' && sel.platform === platform) {
      tPlan = teacherPlanFor(subj, platform, sel.instructor); teacherName = sel.instructor;
    }
    if (!tPlan) {
      const chip = viewChip(subj, chipId);
      const ranked = teacherRanking(subj, platform, chip);
      if (ranked && ranked[0]) { tPlan = teacherPlanFor(subj, platform, ranked[0].instructor); teacherName = ranked[0].instructor; }
    }
    const plan = tPlan || plans[chipId] || plans.low || plans.unknown || {};
    const plannedByQ = {};
    const slots = {};
    let queue = [], ci = 0, next = 1;
    qs.forEach((q) => {
      // v9 — 분기마다 그 분기의 공식 연간 커리 강좌로 새로 시작한다.
      // (이전 분기 강좌가 다음 분기 공식 강좌를 밀어내 '새기분이 6월'처럼 보이던 문제 제거)
      queue = []; ci = 0; next = 1;
      plannedByQ[q.id] = [];
      (((plan.quarters || {})[q.id]) || []).forEach((id) => {
        const c = map[id]; if (!c) return;
        if (isPlannedCourse(c)) plannedByQ[q.id].push(c); else queue.push(c);
      });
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
              const total = Number(c.lectures_total) || 0;
              if (!total) { ci++; next = 1; continue; }
              const take = Math.min(need, total - next + 1);
              if (take > 0) segs.push({ c, from: next, to: next + take - 1 });
              next += take; need -= take;
              if (next > total) { ci++; next = 1; }
            }
          }
          // 공식 연간 커리 표에만 있고 아직 미개강/강수 미공개인 강좌 — 강 번호를 지어내지 않고 병행 루틴으로 표시
          (plannedByQ[q.id] || []).forEach((c) => segs.push({ c, from: null, to: null, planned: true }));
          return { day, segs };
        });
        slots[gslot] = { gslot, qid: q.id, info, hours: h, byDay, days, planned: plannedByQ[q.id] || [] };
      });
    });
    return { subj, platform, chipId, style: plan.style || 'course', label: plan.label || '', teacher: plan.teacher || teacherName, slots, plannedByQ };
  }

  /* v9 — 1년 전체(48주) 강좌 시작·완강 주차 인덱스 */
  function gslotMetaMap() {
    if (gslotMetaMap._cache && gslotMetaMap._cacheKey === DB.meta.version) return gslotMetaMap._cache;
    const out = {};
    const offs = quarterOffsets();
    (DB.csat_year_roadmap.quarters || []).forEach((q) => {
      quarterSlotInfos(q).forEach((info) => {
        const g = offs[q.id].offset + info.slot;
        const w = (info.sp.weeks || [])[info.cycleWeek - 1];
        out[g] = { gslot: g, qid: q.id, sp: info.sp, slot: info.slot, cycle: info.cycle, cycleWeek: info.cycleWeek, weekLabel: w ? w.week : info.cycleWeek };
      });
    });
    gslotMetaMap._cache = out; gslotMetaMap._cacheKey = DB.meta.version;
    return out;
  }
  function slotPlaceText(meta) {
    if (!meta) return '';
    const cyc = meta.cycle === 2 ? ' (2회전)' : '';
    return `${meta.sp.label} ${meta.weekLabel}주차${cyc}`;
  }
  /* 과목별 1년 강좌 스케줄: 강좌 id → 시작/완강 주차, 주간 목표(강), 완강까지 걸리는 주 수 */
  function annualScheduleFor(subj, platform, instructor) {
    const p = platform || planPlatformFor(subj);
    if (!p || p === 'live' || p === 'self') return {};
    const plan = instructor ? teacherPlanFor(subj, p, instructor) : null;
    const sim = simulateCourseYear(subj, p);
    if (!sim) return {};
    const metas = gslotMetaMap();
    const out = {};
    Object.keys(sim.slots).forEach((gs) => {
      const slot = sim.slots[Number(gs)];
      const meta = metas[Number(gs)];
      if (!slot || !meta) return;
      const daysN = slot.days.length || 5;
      slot.byDay.forEach((d) => d.segs.forEach((sg) => {
        const id = sg.c.id;
        const perDay = coursePerDay(slot.hours, sg.c.avg_min);
        if (!out[id]) out[id] = { course: sg.c, qid: meta.qid, first: meta, last: meta, firstG: meta.gslot, lastG: meta.gslot, perDay, days: daysN, weekly: perDay * daysN, planned: !!sg.planned };
        if (meta.gslot < out[id].firstG) { out[id].first = meta; out[id].firstG = meta.gslot; }
        if (meta.gslot > out[id].lastG) { out[id].last = meta; out[id].lastG = meta.gslot; }
        if (subj === 'social' || subj === 'science') { out[id].days = slot.days.length; out[id].weekly = out[id].perDay * slot.days.length; }
      }));
    });
    Object.keys(out).forEach((id) => {
      const x = out[id];
      x.weeks = x.lastG - x.firstG + 1;
      x.startText = slotPlaceText(x.first);
      x.endText = slotPlaceText(x.last);
    });
    return out;
  }

  function courseSlotSegs(slot) {
    const uniq = [];
    if (!slot) return uniq;
    slot.byDay.forEach((d) => d.segs.forEach((sg) => {
      const planned = !!(sg.planned || isPlannedCourse(sg.c));
      const f = uniq.find((u) => u.course.id === sg.c.id);
      if (f) { if (!f.planned) { f.from = Math.min(f.from, sg.from); f.to = Math.max(f.to, sg.to); } }
      else uniq.push({ course: sg.c, from: sg.from, to: sg.to, planned });
    }));
    return uniq;
  }
  function selfCourseBand(subj) {
    const chip = viewChip(subj, subjChipId(subj));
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
        const planned = !!(u.planned || isPlannedCourse(u.course));
        const perDay = planned ? 0 : coursePerDay(h, u.course.avg_min);
        const avgMin = Number(u.course.avg_min) || KOR_STD_MIN;
        return {
          course: u.course, from: u.from, to: u.to, planned, perDay, weekly: planned ? 0 : perDay * dayCount, days: dayCount,
          reviewH: planned ? 0 : Math.max(0, round1(h - perDay * avgMin / 60))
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
      return now.items.map((it) => it.planned ? `<div class="kor-row kor-row-planned" data-testid="kor-course-${esc(platform)}-${esc(it.course.id)}">
        <span class="kor-badge units">${esc(it.course.quarter || '')} · 개강 예정</span>
        <span class="kor-name">${esc(it.course.name)}</span>
        <span class="kor-pace">강수 미공개 — 복습·기출 회독·실모 루틴</span>
        <span class="kor-basis">공식 연간 커리 기준${esc(rotTag)}</span>
      </div>` : `<div class="kor-row" data-testid="kor-course-${esc(platform)}-${esc(it.course.id)}">
        <span class="kor-badge">${esc(courseTotalLabel(it.course))}</span>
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
      const selL = selectedTeacherOf(subj);
      const cq = courseWeekContext().q.id;
      let nm = `현강 라이브 ${now.slot}회차 · 주 1회 수업`;
      let basisL = `하루 ${fmt1(now.hours)}h 기준`;
      if (selL && selL.kind === 'live') {
        const cur = (selL.courses || []).find((c) => c.quarter === cq) || null;
        nm = `${selL.brandName} · ${selL.instructor}${cur ? ' — ' + (cur.short || cur.name) : ''}`;
        if (cur) basisL = `${cur.recommended_period || ''} · 하루 ${fmt1(now.hours)}h`;
      }
      return `<div class="kor-row" data-testid="kor-live-${esc(platform)}">
        <span class="kor-badge units">회차</span>
        <span class="kor-name">${esc(nm)}</span>
        <span class="kor-pace">1주 1회차 + 복습·과제</span>
        <span class="kor-basis">${esc(basisL)}</span>
      </div>`;
    }
    const selS = selectedTeacherOf(subj);
    let selfName = SELF_UNIT[subj].label;
    let selfBasis = `${SELF_UNIT[subj].one}${rotTag} · 하루 ${fmt1(now.hours)}h`;
    if (selS && selS.kind === 'self') {
      const cq = courseWeekContext().q.id;
      const qb = (selS.series.books || []).filter((b) => b.quarter === cq);
      selfName = `${selfSeriesShort(selS.series)} · ${qb.length ? qb.map((b) => b.short || b.title).slice(0, 2).join(' / ') : '출간 시기 미공개 교재 제외'}`;
      selfBasis = `${selS.series.publisher || ''} · ${selfRevisedLabel(selS.series)} · 하루 ${fmt1(now.hours)}h`;
    }
    return `<div class="kor-row" data-testid="kor-self-${esc(platform)}">
      <span class="kor-badge units">${esc(SELF_UNIT[subj].unit)}</span>
      <span class="kor-name">${esc(selfName)}</span>
      <span class="kor-pace">1주 ${now.weekly}${esc(SELF_UNIT[subj].unit)} (하루 ${now.perDay}개)</span>
      <span class="kor-basis">${esc(selfBasis)}</span>
    </div>`;
  }

  function courseDayTextAt(subj, qid, sp, weekIdx, day) {
    const platform = planPlatformFor(subj);
    if (!platform || !qid || !sp) return null;
    const q = $quarterById(qid);
    if (!q) return null;
    const localSlot1 = subperiodLocalStart(q, sp) + (weekIdx | 0) + 1;
    const globalSlot1 = quarterOffsets()[qid].offset + localSlot1;
    const phaseKey = PHASE_BY_SUB[sp.id];
    const h = subjHoursAtPhase(subj, phaseKey);
    const days = courseDaysForQuarter(subj, qid);
    const dayIdx = days.indexOf(day);
    if (dayIdx < 0) return null;
    const rotDays = (subj === 'social' || subj === 'science') ? inquiryRotationDays(subj, phaseKey) : null;
    if (platform === 'self') {
      const per = Math.max(1, Math.round(h / 0.75));
      const unitS = SELF_UNIT[subj].unit;
      const selS = selectedTeacherOf(subj);
      if (selS && selS.kind === 'self') {
        const se = selS.series;
        const qbooks = (se.books || []).filter((b) => b.quarter === qid);
        if (qbooks.length) {
          const bb = qbooks[dayIdx % qbooks.length];
          const bshort = bb.short || bb.title;
          const cycS = subj === 'korean' ? [bshort + ` 지문 ${per}개 + 오답`, 'EBS 수능특강 문학 1세트 + 오답', '주간 오답 정리 + 지문 다시 보기']
            : subj === 'math' ? [bshort + ` 문제 ${per}세트 + 오답`, '기출 4점 10문항 + 오답', '오답 회독 — 조건 해석·계산 실수 점검']
            : subj === 'english' ? [bshort + ` 지문 ${per}개 + 오답`, '단어 20분 + 어휘 테스트', '주간 오답 정리 + 지문 다시 보기']
            : [bshort + ` 단원 1개 정리 + 문제 ${per}세트`, '기출·예시문항 10문항 + 오답', '주간 오답 정리 + 단원 복습'];
          return `[독학] ${selfSeriesShort(se)} ${cycS[(dayIdx + localSlot1) % cycS.length]} · 1${unitS} 45분 가정`;
        }
        return `[독학] ${selfSeriesShort(se)} — 이 분기 출간 시기 미공개 교재 제외 · 기출·EBS 병행 (하루 ${per}${unitS})`;
      }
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
      return `[독학] ${cyc[(dayIdx + localSlot1) % cyc.length]} · 1${unit} 45분 가정`;
    }
    if (platform === 'live') {
      const cyc = [
        `현강 라이브 ${localSlot1}회차 수업 복습 + 과제`,
        `현강 ${localSlot1}회차 과제 2세트 + 오답`,
        '기출 1세트 + 오답 정리',
        `현강 ${localSlot1}회차 약점 파트 복습`,
        '기출 오답 + 주간 정리',
        '실모 1회차 (수능 시간표) + 오답'
      ];
      const selL = selectedTeacherOf(subj);
      if (selL && selL.kind === 'live') {
        const cur = (selL.courses || []).find((c) => c.quarter === qid) || null;
        const head = `${selL.brandName} ${selL.instructor}${cur ? ' — ' + (cur.short || cur.name) : ''}`;
        return `[현강 라이브] ${head} · ${cyc[dayIdx % cyc.length]}`;
      }
      return `[현강 라이브] ${cyc[dayIdx % cyc.length]}`;
    }
    const sim = simulateCourseYear(subj, platform);
    const slot = sim && sim.slots[globalSlot1];
    if (slot && slot.byDay) {
      const d = slot.byDay.find((x) => x.day === day);
      if (d && d.segs.length) {
        const real = d.segs.filter((sg) => !(sg.planned || isPlannedCourse(sg.c)));
        const pl = d.segs.filter((sg) => sg.planned || isPlannedCourse(sg.c));
        const parts = [];
        if (real.length) {
          const avgMin = Number(real[0].c.avg_min) || KOR_STD_MIN;
          const per = coursePerDay(h, real[0].c.avg_min);
          const reviewH = Math.max(0, round1(h - per * avgMin / 60));
          const rtext = real.map((sg) => `${sg.c.short || sg.c.name} ${courseRangeText(sg.from, sg.to)}`).join(' → ');
          parts.push(`${rtext} · ${REVIEW_LABEL[subj]} ${fmt1(reviewH)}h`);
        }
        if (pl.length) {
          const ptext = pl.map((sg) => `${sg.c.short || sg.c.name}(개강 예정·강수 미공개)`).join(' · ');
          parts.push(real.length ? `병행: ${ptext}` : `${ptext} — 복습·기출 회독·실모 루틴`);
        }
        return parts.join(' / ');
      }
    }
    const cyc = (SUBJ_UNIT_CYCLE[subj] && SUBJ_UNIT_CYCLE[subj][qid]) || (SUBJ_UNIT_CYCLE[subj] && SUBJ_UNIT_CYCLE[subj].Q1) || ['기출 1세트 + 오답'];
    const pick = cyc[(dayIdx + localSlot1) % cyc.length];
    const prefix = sim && sim.chipId === 'weak1' ? '약점 보강 — ' : '';
    return `${prefix}${pick}`;
  }
  function courseDayText(subj, day) {
    const ctx = courseWeekContext();
    return courseDayTextAt(subj, ctx.q.id, ctx.sp, ctx.wIdx, day);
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
    if (platform === 'live') {
      const selL = selectedTeacherOf(subj);
      if (selL && selL.kind === 'live') {
        const cur = (selL.courses || []).find((c) => c.quarter === qid) || null;
        return `<span class="hb-kor" data-testid="hb-${subj}-${qid}">${tagHTML}<b>${esc(selL.brandName)} ${esc(selL.instructor)}</b> ${cur ? esc(cur.short || cur.name) + ' · ' + esc(cur.recommended_period || '') : '연간 커리큘럼'} <span class="hb-kor-sub">하루 ${fmt1(h)}h</span></span>`;
      }
      return `<span class="hb-kor" data-testid="hb-${subj}-${qid}">${tagHTML}<b>현강 라이브 ${localSlot}회차</b> · 주 1회 + 복습·과제 <span class="hb-kor-sub">하루 ${fmt1(h)}h</span></span>`;
    }
    if (platform === 'self') {
      const per = Math.max(1, Math.round(h / 0.75));
      const days = courseDaysForQuarter(subj, qid).length || 5;
      const unit = SELF_UNIT[subj].unit;
      const selS = selectedTeacherOf(subj);
      if (selS && selS.kind === 'self') {
        const qb = (selS.series.books || []).filter((b) => b.quarter === qid);
        const names = qb.map((b) => b.short || b.title);
        return `<span class="hb-kor" data-testid="hb-${subj}-${qid}">${tagHTML}<b>${esc(selfSeriesShort(selS.series))}</b> ${esc(clipText(names.join(' / ') || '출간 시기 미공개 교재 제외', 44))} <span class="hb-kor-sub">1${esc(unit)} 45분 가정 · 하루 ${fmt1(h)}h</span></span>`;
      }
      return `<span class="hb-kor" data-testid="hb-${subj}-${qid}">${tagHTML}<b>교재·기출 ${unit} 1주 ${per * days}${unit}</b> (하루 ${per}개) <span class="hb-kor-sub">1${unit} 45분 가정 · 하루 ${fmt1(h)}h</span></span>`;
    }
    const off = quarterOffsets()[qid].offset;
    const sim = simulateCourseYear(subj, platform);
    const s = sim && sim.slots[off + localSlot];
    const segs = courseSlotSegs(s);
    if (segs.length) {
      const real = segs.filter((u) => !u.planned);
      const pl = segs.filter((u) => u.planned);
      const tReal = real.map((u) => `<b>${esc(u.course.short || u.course.name)} ${courseRangeText(u.from, u.to)}</b>`).join(' → ');
      const tPl = pl.map((u) => `<b>${esc(u.course.short || u.course.name)}</b> <span class="hb-planned">개강 예정·강수 미공개</span>`).join(' → ');
      const main = [tReal, tPl].filter(Boolean).join(' + ');
      if (real.length) {
        const per = coursePerDay(h, real[0].course.avg_min);
        const avgMin = Number(real[0].course.avg_min) || KOR_STD_MIN;
        const reviewH = Math.max(0, round1(h - per * avgMin / 60));
        return `<span class="hb-kor" data-testid="hb-${subj}-${qid}">${tagHTML}${main} <span class="hb-kor-sub">하루 ${per}강 · ${REVIEW_LABEL[subj]} ${fmt1(reviewH)}h${esc(rotText)}</span></span>`;
      }
      return `<span class="hb-kor" data-testid="hb-${subj}-${qid}">${tagHTML}${main} <span class="hb-kor-sub">복습·기출 회독·실모 루틴 · 하루 ${fmt1(h)}h${esc(rotText)}</span></span>`;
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
    let text = '', main = '', chips = [];
    const selT = selectedTeacherOf(subj);
    const pickName = selT ? (selT.kind === 'teacher' ? selT.instructor : (selT.kind === 'self' ? selfSeriesShort(selT.series) : selT.instructor)) : '';
    if (now.kind === 'course') {
      const real = now.items.filter((it) => !it.planned);
      const pl = now.items.filter((it) => it.planned);
      const parts = now.items.map((it) => it.planned ? `${it.course.name} (개강 예정 · 강수 미공개)` : `${it.course.short || it.course.name} ${courseRangeText(it.from, it.to)} (총 ${it.course.lectures_total}강 · ${it.course.basis})`);
      const p0 = real[0] || now.items[0];
      const pace = real.length ? `하루 ${p0.perDay}강 + ${REVIEW_LABEL[subj]} ${fmt1(p0.reviewH)}h` : '복습·기출 회독·실모 루틴';
      text = `${parts.join(' → ')} · ${pace}${rotTag}`;
      main = now.items.map((it) => it.planned ? `${it.course.short || it.course.name}` : `${it.course.short || it.course.name} ${courseRangeText(it.from, it.to)}`).join(' · ');
      if (real.length) { chips.push(`하루 ${p0.perDay}강`); chips.push(`${REVIEW_LABEL[subj]} ${fmt1(p0.reviewH)}h`); }
      if (pl.length) chips.push('개강 예정 · 강수 미공개');
    } else if (now.kind === 'units') {
      const label = (now.style === 'units' || now.style === 'units_plus')
        ? (now.style === 'units_plus' ? '기출·실모 회차 + 약점 보강 특강' : '인강 스킵 — 기출·EBS·실모 회차 단위')
        : '기출·복습 병행 (강좌 완주 후)';
      text = `${label} · 하루 ${fmt1(now.hours)}h${rotTag}`;
      main = label; chips = [`하루 ${fmt1(now.hours)}h`];
    } else if (now.kind === 'live') {
      if (selT && selT.kind === 'live') {
        const cur = (selT.courses || []).find((c) => c.quarter === ctx.q.id) || null;
        text = `${selT.brandName} ${selT.instructor}${cur ? ' — ' + (cur.short || cur.name) + ' (' + (cur.recommended_period || '') + ')' : ' · 연간 커리큘럼'} · 주 1회 + 복습·과제 · 하루 ${fmt1(now.hours)}h`;
        main = `${selT.brandName}${cur ? ' · ' + (cur.short || cur.name) : ' · 연간 커리큘럼'}`; chips = ['주 1회 수업', `하루 ${fmt1(now.hours)}h`];
      } else {
        text = `현강 라이브 ${ctx.localSlot1}회차 · 주 1회 수업 + 복습·과제 · 하루 ${fmt1(now.hours)}h`;
        main = `현강 라이브 ${ctx.localSlot1}회차`; chips = ['주 1회 수업', `하루 ${fmt1(now.hours)}h`];
      }
    } else {
      const unit = SELF_UNIT[subj].unit;
      if (selT && selT.kind === 'self') {
        const qb = (selT.series.books || []).filter((b) => b.quarter === ctx.q.id);
        text = `${selfSeriesShort(selT.series)} — ${qb.length ? qb.map((b) => b.short || b.title).slice(0, 2).join(' / ') : '출간 시기 미공개 교재 제외'} · 1주 ${now.weekly}${unit} · 하루 ${fmt1(now.hours)}h${rotTag}`;
        main = `1주 ${now.weekly}${unit}${qb.length ? ' · ' + clipText(qb.map((b) => b.short || b.title)[0], 18) : ''}`; chips = [`하루 ${now.perDay}개`, `하루 ${fmt1(now.hours)}h`];
      } else {
        text = `교재·기출 ${unit} ${now.perDay}개/일 · 1주 ${now.weekly}${unit} (1${unit} 45분 가정) · 하루 ${fmt1(now.hours)}h${rotTag}`;
        main = `교재·기출 ${unit} 1주 ${now.weekly}${unit}`; chips = [`하루 ${now.perDay}개`, `하루 ${fmt1(now.hours)}h`];
      }
    }
    if (ctx.dbl) {
      if (platform === 'live') { text += ` · 2회전: 현강 ${ctx.localSlot2}회차`; chips.push('2회전'); }
      else if (platform === 'self') { text += ` · 2회전: 같은 ${SELF_UNIT[subj].unit} 수로 1회독 더`; chips.push('2회전'); }
      else {
        const sim = simulateCourseYear(subj, platform);
        const segs2 = courseSlotSegs(sim && sim.slots[ctx.globalSlot2]);
        if (segs2.length) text += ` · 2회전(같은 주차 반복): ${segs2.map((u) => `${u.course.short || u.course.name} ${courseRangeText(u.from, u.to)}`).join(' → ')}`;
        else text += ` · 2회전(같은 주차 반복): 기출·오답 회독`;
        chips.push('2회전');
      }
    }
    if (now.rotDays && now.rotDays.length) chips.push(`격일 ${now.rotDays.join('·')}`);
    const label = pickName ? `선택 ${pickName}` : ((platformsOf(state.form) || []).length > 1 ? KOR_TAG[platform] : '');
    return { subj, platform, now, text, main, chips, label, pickName };
  }
  function courseRoadmapSnippet(subj) {
    const p = planPlatformFor(subj);
    if (!p) return '';
    const now = courseNow(subj, p);
    if (!now) return '';
    const sel = selectedTeacherOf(subj);
    const pick = sel ? (sel.kind === 'teacher' ? `[선택 ${sel.instructor}] ` : (sel.kind === 'self' ? `[선택 ${selfSeriesShort(sel.series)}] ` : `[선택 ${sel.instructor}] `)) : '';
    const rotTag = now.rotDays && now.rotDays.length ? ` · 격일(${now.rotDays.join('·')})` : '';
    if (now.kind === 'course') {
      const it = now.items[0];
      const extra = now.items.length > 1 ? ` 외 ${now.items.length - 1}강좌` : '';
      if (it.planned) return `${pick}[${KOR_TAG[p]}] ${it.course.short || it.course.name}${extra} · 개강 예정 · 강수 미공개 — 복습·기출 회독·실모 루틴${rotTag}`;
      return `${pick}[${KOR_TAG[p]}] ${it.course.short || it.course.name}${extra} · ${courseTotalLabel(it.course)} · 하루 ${it.perDay}강 · ${it.course.basis}${rotTag}`;
    }
    if (now.kind === 'units') {
      const isWeak = now.style === 'units_plus';
      if (now.style === 'units' || isWeak) return `${pick}[${KOR_TAG[p]}] ${isWeak ? '기출·실모 회차 + 약점 보강' : '인강 스킵 — 기출·EBS·실모 회차'} · 하루 ${fmt1(now.hours)}h`;
      return `${pick}[${KOR_TAG[p]}] 기출·복습 병행 · 하루 ${fmt1(now.hours)}h`;
    }
    if (now.kind === 'live') {
      if (sel && sel.kind === 'live') {
        const cur = (sel.courses || []).find((c) => c.quarter === state.quarter) || null;
        return `${pick}[현강 라이브 ${sel.brandName}] ${cur ? (cur.short || cur.name) + ' (' + (cur.recommended_period || '') + ')' : '연간 커리큘럼'} · 하루 ${fmt1(now.hours)}h`;
      }
      return `${pick}[현강 라이브] ${now.slot}회차 · 주 1회 수업 · 하루 ${fmt1(now.hours)}h`;
    }
    const unit = SELF_UNIT[subj].unit;
    if (sel && sel.kind === 'self') {
      const qb = (sel.series.books || []).filter((b) => b.quarter === state.quarter);
      return `${pick}[독학] ${qb.length ? clipText(qb.map((b) => b.short || b.title).slice(0, 2).join(' / '), 30) + ' · ' : ''}1주 ${now.weekly}${unit} · 하루 ${fmt1(now.hours)}h`;
    }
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
        <span class="kor-badge">${esc(courseTotalLabel(r.c))}</span>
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
    if (now.kind === 'course' && !now.items[0].planned) {
      const it = now.items[0];
      const extra = now.items.length > 1 ? ` 외 ${now.items.length - 1}강좌` : '';
      const rotTag = now.rotDays && now.rotDays.length ? ` · 격일 ${now.rotDays.join('·')}` : '';
      return `<div class="kor-row" data-testid="kor-step-${esc(platform)}" title="${esc(it.course.why || '')}">
        <span class="kor-badge">${esc(courseTotalLabel(it.course))}</span>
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
    '김범준': 'Starting Block → KICE Anatomy → The Hurdling으로 개념·기출·문제풀이를 3단으로 끊는 정석 풀이 커리(2027 시즌 모바일 강좌 페이지 실측 12강좌, 평균 강의시간 미표시). 풀이를 정석으로 세우고 싶은 1~3등급에게 맞아. 2028 시즌 강좌 구성은 공식 페이지에서 확인이 필요해.',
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

  /* v8 — 과목 화면 선생님 카드용 1~2줄 핵심 설명.
     TEACHER_DESC(실측 커리·공식 강좌명 근거)를 카드용으로 줄인 것: s = 수업 스타일 한 줄, f = 추천 등급·이유(+주의).
     자세한 강좌 목록은 과목 화면에서 빼고 총정리본 책 덱(한 권씩)에서 보여준다. */
  const TEACHER_BRIEF = {
    /* 국어 · 메가스터디 */
    '강민철': { s: '기출 분석 3부작 → 새기분, 기출 중심 커리', f: '지문에 기준을 남기고 싶은 학생 · 5등급 이하 금지' },
    '김동욱': { s: '수국김 → 반응 SWITCH ON → CHECKMATE, 중위권 상승 커리', f: '독해 태도를 잡고 싶은 3~4등급·노베 · 수국김 건너뛰기 금지' },
    '김상훈': { s: 'UNESKO+α 독서·산문·운문, 5강씩 짧은 특강형', f: '문학이 발목 잡는 1~2등급 보강용 · 노베 시작 금지' },
    '박석준': { s: '기출 시작 [독·작]·[문학]·[화·언], 입문 기출 커리', f: '기출을 처음 제대로 돌리는 3~5등급 · 1등급은 불필요' },
    '윤지영': { s: '수능개념구축 독서 12강, 개념 구멍 압축 단강', f: '독서 개념이 빈 5등급 이하 입구 · 단독으로 국어 전체 불가' },
    /* 국어 · 대성마이맥 */
    '김승리': { s: '올오카 Origin → Frame → T.1.M, 행동 강령형 독해 커리', f: '독해 틀을 하나로 고정하고 싶은 2~4등급 · 강령만 외우면 소용없음' },
    '유대종': { s: '국치독 → 인셉션·총론 → 스코프 파노라마 → O.V.S → 유대종의 미, STEP 커리', f: '2~4등급 · STEP 0은 노베 전용, 개념 있으면 STEP 1부터' },
    '김젬마': { s: '쉬바국 → 봄봄 개념 → 별 헤는 밤 → 선지 강화 → FINAL, 패턴 커리', f: '2~4등급 문학·독서를 패턴으로 · 강좌 많아 단계별 1개만' },
    '홍지운': { s: '구원의 서막 문해·문학·언어, 국어 입구 입문 커리', f: '올오카 전 노베 입구 · 1년 단독 커리는 아님' },
    '강주하': { s: '시그널 → 신드롬 → 포커스·E-싱크 → 하이재커 → 피스메이커', f: '2~3등급 · 2028 신규 강사라 OT 확인 후 선택' },
    '정석민': { s: '문학 개념의 정석 → 비문학 독해의 원리 → 실전의 독해, 정석국어', f: '2~4등급 · 시즌3(5~7월)·시즌4(7~10월) 겹침 주의' },
    /* 수학 · 메가스터디 */
    '현우진': { s: 'NOBAE·시발점 → 수분감·뉴런·드릴제로 풀커리', f: '실전 개념·기출 4점을 정복하려는 1~3등급 · 5등급 이하 직행 금지' },
    '김기현': { s: 'FOUNDATION·KICK-OFF → IDEA → 기출생각집 4점', f: '조건 해석을 체화하고 싶은 2~4등급 · 1등급 기초 재수강 비효율' },
    '민동휘': { s: 'FOLLOW·RUNUP → 동휘보감, 대수 단원 커리', f: '대수 기초가 흔들리는 3~4등급 · 미적·확통은 병행 필요' },
    '엄소연': { s: 'MONO → TRI → 닷제로백, 대수 3단 커리', f: '대수 개념은 있는데 문제에서 막히는 2~3등급 · 대수 전용' },
    '김성은': { s: '불꽃개념 → 무불개 → 기출100제, 대수 입구 커리', f: '대수 개념이 처음인 4~5등급 · 미적·확통 별도' },
    /* 수학 · 대성마이맥 */
    '한석원': { s: '알파테크닉 → 생각의질서, 정석 풀이 커리', f: '풀이를 정석으로 세우고 싶은 1~3등급 · 진도 느림' },
    '이미지': { s: '세젤쉬 → 미친개념, 친절한 개념 라인', f: '개념 설명이 필요한 3~5등급 · 강좌 수 많아 주의' },
    '정병호': { s: 'Ace Of Base → 기출 마그마, 수식·논리 중심', f: '계산·논리를 실전으로 올리고 싶은 1~2등급 · 개념 없으면 어려움' },
    '정상모': { s: 'Reborn·NEW All in One → NEW 기출력 (+첫수학 공통1·2)', f: '약점 단원을 집중 보완하려는 2~4등급 · 강좌 11개, 1년 계획 필요' },
    '차영진': { s: '첫 수 개념 → 수읽기, 문제 읽는 법까지', f: '개념을 다시 세우는 4~5등급 · 수읽기 80강, 시간 배분 주의' },
    '주예지': { s: '오픈런·레디, 공통·대수·미적Ⅰ·확통 노베 커리', f: '중학 수학부터 다시 세워야 하는 5등급 이하' },
    '손승연': { s: '손바닥 → 절대개념 [손절], 대수 단기 개념', f: '대수 한 단원이 급한 학생 · 보조용' },
    '김범준': { s: 'Starting Block → KICE Anatomy → The Hurdling, 정석 풀이 3단 커리', f: '풀이를 정석으로 세우고 싶은 1~3등급 · 2028 구성 확인 필요' },
    /* 영어 · 메가스터디 */
    '김지영': { s: 'V 올인원·베이직 → V 단어, 어휘·구문 커리', f: '2등급 경계에서 어휘·구문을 유지하고 싶은 학생 · 주간 실모 병행' },
    '김기철': { s: 'NO BASE → 문장 해석의 완성, 구문 커리', f: '문장이 잘 안 읽히는 3~5등급 · 독해 유형은 병행' },
    '또선생': { s: 'VOCA → 구문 → 점진적 독해 → 매뉴얼 유형 8강좌', f: '어휘·구문·유형을 한 줄로 밟고 싶은 3~4등급 · VOCA 6분 루틴' },
    '오렌지': { s: 'OST·VOCAful·G.PT → REMASTER 수능 독해', f: '기출 독해를 처음 돌리는 2~4등급 · 실전 모의는 별도' },
    '김선덕': { s: '읽 → 해석학 기본·해석학 → 도슨트, 해석 커리', f: '긴 문장 해석이 약한 2~4등급 · 유형은 실모로' },
    /* 영어 · 대성마이맥 */
    '이명학': { s: '일리 → Syntax 1.0 → R`gorithm → 수능루틴 풀커리', f: '구문에서 문제 해결력까지 올리고 싶은 1~4등급 · 등급에 따라 입구 조절' },
    '션티': { s: 'KISSTART·KISSAVE·Frequency·ABPS VOCA 어휘·구문 반복', f: '매일 루틴과 반복 암기를 지킬 수 있는 학생 · 분량 큼' },
    '이영수': { s: '0 gram & 0 voca → 유베 가는 길 → 구문 20수 Air', f: '노베·4~5등급 입구 · 상위 등급엔 느림' },
    '하지웅': { s: 'Pre 구문 시그널 → 구문 시그널 → Reading Base', f: '구문이 처음인 4~5등급 · 1년 전체엔 양 적음' },
    '고연승': { s: 'Surfing Starter → Consensus → Push-Up [기본편]', f: '3~4등급이 기초를 단단히 하고 싶을 때 · 파이널 없음' },
    /* 통합사회 · 메가스터디 */
    '최적': { s: '과학적 통합사회의 시작 → SKILLER 개념완성, 도식화 커리', f: '개념을 도식으로 정리해 기출·N제로 넘어가려는 1~3등급 · 5등급 이하 바로 시작 금지' },
    '이다지': { s: '핵심테마7 다지기 → 이다지도 끌리는 개념완성', f: '개념 뼈대를 친절하게 잡아야 하는 2~4등급 · 문제 풀이는 별도' },
    '어준규&이기상': { s: '이것이 시작이다 → 이것이 진짜 개념이다, 융합형 개념', f: '융합형을 보완하려는 3~4등급 · 기출은 별도' },
    '윤성훈': { s: '불후의 명강 개념완성 → 명불허전 N제특강', f: 'N제로 변별 단원을 잡으려는 1~2등급 · 노베는 개념이 얇아져' },
    '김종익': { s: '잘 생긴 개념완성 42강 → 스피드 33한 개념 28강', f: '개념 1회독을 돌리려는 3~4등급 · 15분 짧은 강, 복습 필수' },
    'NEXtUS': { s: 'NEXtUS 개념완성 TRIIINITY → 기초 특강_경제', f: '입문용으로 쓰기 좋은 5등급 이하 · 특강은 경제만' },
    /* 통합사회 · 대성마이맥 */
    '임정환': { s: 'LIM IT 통합사회 50강, 개념 한 바퀴 커리', f: '개념을 한 번에 정리하는 입문·중위권 · 강좌 1개' },
    '최여름': { s: 'BLZA SUMMER 1 개념편 → 2 기출편', f: '개념 뒤 바로 기출을 밀고 싶은 3~4등급 · 개념 없이 기출편 금지' },
    '최성주': { s: '개념 SOS → 문제포착 → 통린이 구조대 3단 커리', f: '개념이 흔들리고 문제 적용이 안 되는 3~5등급 · 양 꽤 됨' },
    '안현준': { s: '수능 통합사회, 첫맛 35강, 입문 커리', f: '통합사회를 처음 시작하는 노베 · 다음 강의 필수' },
    '혁명': { s: '22개정 통합사회 1·2 개념혁명 (29강·57강)', f: '개념을 꼼꼼히 다지고 싶은 3~5등급 · 기출·N제 병행 필요' },
    '손고운': { s: 'SET-UP 통합사회 → TRINITY 통합사회 50강', f: '개념 입구를 잡아야 하는 5등급 이하 · 문제 풀이는 별도' },
    /* 통합과학 · 메가스터디 */
    '배기범': { s: 'AXIS 기본개념 → 기범적 출제N Vol.1 → 기범적 사고', f: '개념 1회독 뒤 변별 단원을 잡으려는 1~2등급 · 노베는 강도 셈' },
    '한종철': { s: 'BRIDGE → PRIMER 70강 → SPARK 20강', f: '자료 해석을 올리고 싶은 2~4등급 · 개념만으로 분량 있음' },
    '장풍': { s: 'ZPedia 기본·압축개념 → ZPattern N제 → BUILD UP', f: '개념이 처음인 3~5등급 · 모의는 5강뿐' },
    '고석용': { s: '베테랑의 개념완성 60강, 개념 한 번에 정리', f: '개념 1회독을 돌리려는 3~4등급 · 기출·N제는 별도' },
    '정훈구&백호': { s: 'J&B 마스터 개념완성 80강 → 스피드 개념완성 50강', f: '처음 배우는 3~5등급 · 둘 다 들으면 분량 큼' },
    '강민웅': { s: 'STARTER → BOOSTER → SPEED PACK 3단 커리', f: '개념 뒤 실전으로 올리고 싶은 2~4등급 · 마감 페이스 미리 계산' },
    '박지향': { s: '박지향의 개념끝장 56강, 개념 단강', f: '개념을 한 번에 끝내고 싶은 3~5등급 · 기출·N제는 별도' },
    '정우정': { s: '비긴 개념편 45강, 입문 커리', f: '용어부터 잡아야 하는 5등급 이하·노베 · 문제 풀이는 별도' },
    '함석진': { s: '겨울방학 4대 주제 정복 9강, 방학 특강', f: '겨울방학에 감만 잡고 싶은 5등급 이하 · 1년 커리는 아님' },
    /* 통합과학 · 대성마이맥 */
    '홍준용': { s: 'The GUIDANCE 80강, 개념 한 번에 정리', f: '개념을 빠르게 끝내고 실전으로 갈 1~2등급 · N제·실모는 별도' },
    '이훈식': { s: '개념 테크트리 → 개념×기출 테크트리', f: '자료 해석을 올리고 싶은 2~4등급 · 개념 60강+기출 100강' },
    '방인혁': { s: 'The Fundamentals 70강, 개념완성 커리', f: '개념 1회독을 돌리려는 3~4등급 · 기출·도식은 별도' },
    '엄기은': { s: 'WORD 154강 → CONTEXT 80강, 단어부터 개념까지', f: '용어·문장부터 잡아야 하는 5등급 이하 · WORD 분량 큼' },
    '김태영': { s: '통과몰입 개념완성 50강', f: '개념 입구로 쓰기 좋은 5등급 이하 · 기출·모의는 별도' },
    '신영철': { s: 'BACKBONE 78강 → BACKBONE TRAINING 40강', f: '개념·적용을 같이 가져가려는 노베 · 118강 페이스 설계' },
    '정성태': { s: 'Visual Schema 개념완성 → 기출의 도식 28강', f: '자료 해석을 도식으로 잡으려는 3~4등급 · 개념 없이 기출 금지' },
    '정석준': { s: '생각 SEASON ZERO → ENCODE 기본개념 → CROSS OUT 심화개념', f: '개념을 처음부터 밟는 3~5등급 · SEASON ZERO는 입구용' }
  };
  function teacherBriefOf(instructor) {
    const b = TEACHER_BRIEF[instructor];
    if (b) return b;
    // 누락 시 TEACHER_DESC 첫 두 문장에서 안전하게 만든다
    const parts = sentenceParts(TEACHER_DESC[instructor] || '');
    const s = (parts[0] || '').replace(/\s*\([^)]*\)\s*/g, ' ').trim();
    const fRaw = parts.find((p) => /에게 맞아|때 맞아/.test(p)) || parts[1] || '';
    return { s, f: fRaw.replace(/\.\s*$/, '') };
  }

  /* DB 등록순이 곧 커리 순서가 아닌 선생님만 공식 라벨·트랙 순서대로 정렬 */
  const TEACHER_COURSE_ORDER = {
    '한종철': ['hjc_bridge', 'hjc_primer', 'hjc_spark'],
    '정석준': ['jsj_zero', 'jsj_encode', 'jsj_crossout'],
    '어준규&이기상': ['aj_start', 'aj_concept'],
    '주예지': ['jyj_openrun_gong1', 'jyj_openrun_dae', 'jyj_ready_dae', 'jyj_ready_mi', 'jyj_ready_hw'],
    '김범준': ['kbf_sb_math1', 'kbf_sb_math2', 'kbf_sb_hw', 'kbf_ka_math1', 'kbf_ka_math2', 'kbf_ka_hw', 'kbf_th_math1', 'kbf_th_math2', 'kbf_th_hw']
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
    const ranked = teachers.map((t, i) => ({ platform, instructor: t.instructor, courses: t.courses, score: score[t.instructor] || 0, idx: i }))
      .sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
    // v7 — 대성마이맥(mimac) 수학 화면: 사용자 요청으로 김범준 선생님을 1순위(맨 위)로
    if (platform === 'mimac' && subj === 'math') {
      const ki = ranked.findIndex((x) => x.instructor === '김범준');
      if (ki > 0) ranked.unshift(ranked.splice(ki, 1)[0]);
    }
    return ranked;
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
    if (p.platform === 'live') {
      const lp = liveKeyParts(p.instructor);
      const t = liveTeacherOf(lp.brandKey, lp.name);
      if (!t) return null;
      return { key: raw, platform: 'live', instructor: lp.name, brandKey: lp.brandKey, brandName: t.brandName, brandShort: t.brandShort, kind: 'live', liveTeacher: t, courses: t.courses || [] };
    }
    if (p.platform === 'self') {
      const se = selfSeriesByKey(p.instructor);
      if (!se) return null;
      return { key: raw, platform: 'self', instructor: se.series_name, series: se, kind: 'self' };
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

  /* v9 — 고른 선생님의 공식 연간 커리큘럼 표 기준 분기 배치.
     v8의 균등 분할(i/total)을 제거하고, DB의 course.quarter(공식 표/이미지 실측 교정값)를 그대로 따른다.
     quarter가 없는 옛 데이터는 강좌명·단계 키워드로 정석 시기를 추정한다. */
  function courseQuarterOf(c) {
    if (c && /^Q[1-4]$/.test(c.quarter || '')) return c.quarter;
    const s = String((c && (c.short || c.name)) || '');
    if (/파이널|FINAL|모의고사|모의|킬링|실모|시즌\s*[4-9]|아수라|다상다독|무제/.test(s)) return 'Q4';
    if (/N제|드릴|심화|Hurdling|기출\s*마그마|수읽기|기출력|기출100|기출생각집/.test(s)) return 'Q3';
    if (/기출\s*분석|기출분석|실력완성|수분감|새기분|프레임|Frame|기출시작|기출시작|기출완성|기출스탯/.test(s)) return 'Q2';
    return 'Q1';
  }
  function orderedTeacherCourses(t) {
    if (!t || !t.courses) return [];
    // 같은 강좌의 2027/2028 중복(예: 김승리 올오카 Origin)은 2028 공식 한 강좌만 남긴다
    return dedupeBookCourses(t.courses);
  }
  function teacherPlanFor(subj, platform, instructor) {
    const t = teacherListFor(subj, platform).find((x) => x.instructor === instructor);
    if (!t || !t.courses.length) return null;
    const courses = orderedTeacherCourses(t);
    const quarters = { Q1: [], Q2: [], Q3: [], Q4: [] };
    courses.forEach((c) => { const q = courseQuarterOf(c); if (quarters[q]) quarters[q].push(c.id); });
    return { style: 'course', label: courses.map((c) => c.short || c.name).join(' → '), teacher: instructor, quarters, source: 'official_annual_curriculum' };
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

  /* =========================================================
     v7 — 카드 전체 클릭 선택 · 가로 스와이프 덱 · 커리큘럼 책 카드
     ========================================================= */

  /* 공식 교재/강좌 표지 이미지(공개 웹에서 확인한 URL). 없으면 CSS 책 표지로 대체한다. */
  const COURSE_COVERS = {};

  /* 강좌 한 줄 소개 — DB에 있는 공식 강좌명·강수·단계만 근거로 쓴 짧은 안내.
     등록된 강좌가 없으면 공식 강좌명 토큰으로 만든 기본 안내를 쓴다. */
  const COURSE_BLURBS = {
    kmr_2028_origin: '올오카 입문 단계 — 독해 감각을 잡는 2028 시즌 시작점.',
    kmr_2027_predator_dokseo: '올오카 본편 독서(독작) — 독서 지문을 읽는 틀을 잡는 강좌.',
    kmr_2027_predator_munhak: '올오카 본편 문학 — 문학 지문 독해 틀을 잡는 강좌.',
    kmr_2027_predator_wow: '독서 W.O.W — 독서 지문 독해력을 따로 밀어주는 강좌.',
    kmr_2027_t1m: 'T.1.M — 배운 독해 틀을 기출에 적용하는 훈련 단계.',
    kmr_2027_select_hwa: '선택 화작 시즌1 — 화법과 작문 선택 대비 강좌.',
    hji_2028_guwon_munhae: '구원의 서막 문해 — 문해 기초만 짧게 잡는 입문 강좌.',
    hji_2028_guwon_munhak: '구원의 서막 문학 — 문학 기초만 짧게 잡는 입문 강좌.',
    hji_2028_guwon_eonae: '구원의 서막 언어 — 언어(문법) 기초만 짧게 잡는 입문 강좌.',
    kbf_sb_math1: 'Starting Block 수학Ⅰ — 개념을 정석 풀이로 잡는 개념 강좌.',
    kbf_sb_math2: 'Starting Block 수학Ⅱ — 개념을 정석 풀이로 잡는 개념 강좌.',
    kbf_sb_mi: 'Starting Block 미적분Ⅱ — 진로선택 미적분Ⅱ 개념 강좌(2027ver.).',
    kbf_sb_hw: 'Starting Block 확률과 통계 — 확률과 통계 개념 강좌.',
    kbf_ka_math1: 'KICE Anatomy 수학Ⅰ — 기출 문제의 개념·논리를 뜯어보는 기출 해설 강좌.',
    kbf_ka_math2: 'KICE Anatomy 수학Ⅱ — 기출 문제의 개념·논리를 뜯어보는 기출 해설 강좌.',
    kbf_ka_mi: 'KICE Anatomy 미적분Ⅱ — 진로선택 미적분Ⅱ 기출 해설 강좌(2027ver.).',
    kbf_ka_hw: 'KICE Anatomy 확률과 통계 — 확률과 통계 기출 해설 강좌.',
    kbf_th_math1: 'The Hurdling 수학Ⅰ — 문제풀이로 실전 감각을 올리는 문제풀이 강좌.',
    kbf_th_math2: 'The Hurdling 수학Ⅱ — 문제풀이로 실전 감각을 올리는 문제풀이 강좌.',
    kbf_th_mi: 'The Hurdling 미적분Ⅱ — 진로선택 미적분Ⅱ 문제풀이 강좌(2027ver.).',
    kbf_th_hw: 'The Hurdling 확률과 통계 — 확률과 통계 문제풀이 강좌.',
    hs_alpha_dae: '교과서적 정석 풀이를 훈련하는 한석원 대표 개념 강좌(대수).',
    hs_alpha_mi: '교과서적 정석 풀이를 훈련하는 한석원 대표 개념 강좌(미적분Ⅰ).',
    hs_saenggak_dae: '문제를 읽는 생각의 순서를 잡는 개념 강좌(대수).',
    hs_saenggak_mi: '문제를 읽는 생각의 순서를 잡는 개념 강좌(미적분1).',
    hs_saenggak_hw: '문제를 읽는 생각의 순서를 잡는 개념 강좌(확률과 통계).',
    jbh_aob_dae: '수식·논리 중심으로 개념을 밀어붙이는 정병호 개념 강좌(대수).',
    jbh_aob_mi: '수식·논리 중심으로 개념을 밀어붙이는 정병호 개념 강좌(미적분Ⅰ).',
    jbh_aob_hw: '수식·논리 중심으로 개념을 밀어붙이는 정병호 개념 강좌(확률과 통계).',
    jbh_magma_dae: '기출을 수식·논리로 정복하는 기출 강좌(대수).',
    jbh_magma_mi: '기출을 수식·논리로 정복하는 기출 강좌(미적분Ⅰ).',
    jbh_magma_hw: '기출을 수식·논리로 정복하는 기출 강좌(확률과 통계).',
    img_sejel_dae: '노베도 따라가는 친절한 개념 입문 강좌(대수).',
    img_sejel_mi: '노베도 따라가는 친절한 개념 입문 강좌(미적분Ⅰ).',
    img_sejel_hw: '노베도 따라가는 친절한 개념 입문 강좌(확률과통계).',
    img_michin_dae: '개념을 반복 설명으로 체화시키는 이미지 개념 강좌(대수).',
    img_michin_mi: '개념을 반복 설명으로 체화시키는 이미지 개념 강좌(미적분Ⅰ).',
    img_michin_hw: '개념을 반복 설명으로 체화시키는 이미지 개념 강좌(확률과통계).',
    jsm_reborn_dae: '정상모 Reborn — 개념을 새로 세우는 개념 강좌(대수).',
    jsm_reborn_mi: '정상모 Reborn — 개념을 새로 세우는 개념 강좌(미적분Ⅰ).',
    jsm_reborn_hw: '정상모 Reborn — 개념을 새로 세우는 개념 강좌(확률과 통계).',
    jsm_allinone_dae: 'NEW All in One — 개념을 한 번에 정리하는 통합 개념 강좌(대수).',
    jsm_allinone_mi: 'NEW All in One — 개념을 한 번에 정리하는 통합 개념 강좌(미적분Ⅰ).',
    jsm_allinone_hw: 'NEW All in One — 개념을 한 번에 정리하는 통합 개념 강좌(확률과 통계).',
    jsm_gichul_dae: 'NEW 기출력 — 기출 문제 반복 훈련 강좌(대수).',
    jsm_gichul_mi: 'NEW 기출력 — 기출 문제 반복 훈련 강좌(미적분Ⅰ).',
    jsm_gichul_hw: 'NEW 기출력 — 기출 문제 반복 훈련 강좌(확률과 통계).',
    cyj_first_dae: '개념을 처음부터 읽어내는 차영진 첫 수 개념(대수).',
    cyj_first_mi: '개념을 처음부터 읽어내는 차영진 첫 수 개념(미적분Ⅰ).',
    cyj_first_hw: '개념을 처음부터 읽어내는 차영진 첫 수 개념(확률과 통계).',
    cyj_suilki_dae: '문제를 읽는 힘을 기르는 수읽기(대수) — 80강 대형 강좌.',
    cyj_suilki_mi: '문제를 읽는 힘을 기르는 수읽기(미적분Ⅰ) — 80강 대형 강좌.',
    cyj_suilki_hw: '문제를 읽는 힘을 기르는 수읽기(확률과통계) — 대형 강좌.',
    jyj_ready_dae: '개념을 천천히 준비하는 주예지 레디 단계(대수).',
    jyj_ready_mi: '개념을 천천히 준비하는 주예지 레디 단계(미적분Ⅰ).',
    jyj_ready_hw: '개념을 천천히 준비하는 주예지 레디 단계(확률과 통계).',
    jyj_openrun_dae: '주예지 오픈런 — 대수를 밟는 개념 강좌.',
    jyj_openrun_gong1: '주예지 오픈런 — 공통수학1부터 다시 밟는 개념 강좌.',
    ssy_sonbadak_dae: '대수 핵심을 손바닥에 담는 단기 개념 강좌.',
    ssy_sonjeol_dae: '손승연의 절대개념 [손절] — 대수 단기 개념 강좌.',
    lmh_illi: '이명학 일리 — 영어 문법 기초를 잡는 입문 강좌.',
    lmh_syntax: 'Syntax 1.0 — 구문(문장 구조) 기초 강좌.',
    lmh_rgorithm: 'R`gorithm — 구문에서 독해로 넘어가는 연결 강좌.',
    lmh_rnl_blank: 'Read N` Logic [빈칸완성] — 빈칸완성 유형 집중 강좌.',
    lmh_rnl_order: 'Read N` Logic [순서/삽입] — 순서/삽입 유형 집중 강좌.',
    lmh_final: 'F!NAL 그럼에도 불구하고 — 파이널 실전 마무리 강좌.',
    lmh_mock: '이명학 실전 모의고사 — 실전 모의고사 강좌.',
    lmh_routine: '수능루틴 — 매일 루틴으로 독해를 유지하는 강좌.',
    st_kisstart: '션티 KISSTART — 시작 단계 어휘·구문 강좌.',
    st_kissave: '션티 KISSAVE — 어휘·구문을 반복하는 강좌.',
    st_kiss: '매달 KISS — 매달 반복하는 100강 분량 루틴 강좌.',
    st_frequency: 'Frequency — 빈출 어휘·표현 반복 강좌.',
    st_abps: 'ABPS VOCA — 어휘 반복 암기 강좌.',
    lys_0gram: '이영수 0 gram & 0 voca — 어휘·문법을 처음부터 잡는 입문 강좌.',
    lys_yube: '유베 가는 길 — 구문으로 넘어가는 징검다리 강좌.',
    lys_gumun20: '구문 20수 Air — 구문을 20일 흐름으로 잡는 강좌.',
    hjw_pre: 'Pre 구문 시그널 — 구문 입문 단계 강좌.',
    hjw_signal: '구문 시그널 — 구문 기초 강좌.',
    hjw_base: 'Reading Base — 구문에서 지문 읽기로 가는 강좌.',
    gys_surfing: 'Surfing Starter — 어휘·개념 입문 강좌.',
    gys_consensus: 'Consensus — 개념·유형 정리 강좌.',
    gys_pushup: 'Push-Up [기본편] — 유형 기본편 강좌.',
    ijh_limit: '임정환 LIM IT 통합사회 — 개념을 한 바퀴 도는 개념 강좌(50강).',
    cyl_summer1: 'BLZA SUMMER 1 개념편 — 개념을 먼저 정리하는 강좌.',
    cyl_summer2: 'BLZA SUMMER 2 기출편 — 개념과 같은 순서로 기출을 붙이는 강좌.',
    csj_sos: '최성주 개념 SOS — 개념을 구조화하는 강좌.',
    csj_catch: '문제포착 — 문제 적용을 잡는 강좌.',
    csj_structure: '통린이 구조대 — 구조 잡기를 돕는 보충 강좌.',
    ahj_first: '수능 통합사회, 첫맛 — 통합사회를 처음 맛보는 입문 강좌.',
    hm_concept1: '22개정 통합사회 1 개념혁명 — 개념 1편.',
    hm_concept2: '22개정 통합사회 2 개념혁명 — 개념 2편(57강).',
    sgo_setup: 'SET-UP 통합사회 — 개념 입문 강좌.',
    sgo_trinity: 'TRINITY 통합사회 — 개념 완성 강좌(50강).',
    hjy_guidance: '개념완성 The GUIDANCE — 통합과학 개념을 한 번에 정리하는 80강 개념 강좌.',
    lhs_tech: '개념 테크트리 — 통합과학 개념 강좌(60강).',
    lhs_tech_gichul: '개념 테크트리×기출 테크트리 — 개념·기출을 붙이는 100강 강좌.',
    bih_fundamentals: '개념완성 The Fundamentals — 통합과학 개념 강좌(70강).',
    eke_word: 'WORD : 단어가 읽힌다 — 용어·단어부터 잡는 입문 강좌(154강).',
    eke_context: 'CONTEXT : 개념이 읽힌다 — 단어 다음 개념으로 가는 강좌(80강).',
    kty_molmip: '통과몰입 개념완성 — 개념 입구용 강좌(50강).',
    syc_backbone: 'BACKBONE — 개념 1단계 강좌(78강).',
    syc_training: 'BACKBONE TRAINING — 개념 훈련 2단계 강좌(40강).',
    jst_visual_concept: 'Visual Schema 개념완성 — 개념을 도식화하는 강좌(59강).',
    jst_visual_gichul: 'Visual Schema 기출의 도식 — 도식으로 기출에 붙이는 강좌(28강).',
    jsj_zero: '생각 SEASON ZERO — 입구용 짧은 감각 강좌(15강).',
    jsj_encode: 'ENCODE 기본개념 — 통합과학 기본개념 강좌(39강).',
    jsj_crossout: 'CROSS OUT 심화개념 — 통합과학 심화개념 강좌(39강).',
    kmc_2028_giboon_dokseo: '강기분 [독서] — 기출 분석 독서 파트(50강).',
    kmc_2028_giboon_munhak: '강기분 [문학] — 기출 분석 문학 파트(50강).',
    kmc_2028_giboon_hwa: '강기분 [화·작·언] — 기출 분석 화법·작문·언어 파트(50강).',
    kmc_2027_saegiboon_dokseo: '새기분 [독서] — 기출 분석 다음 단계 독서 파트.',
    kmc_2027_saegiboon_munhak: '새기분 [문학] — 기출 분석 다음 단계 문학 파트.',
    kdw_2028_sugukgim: '수국김 — 김동욱 입문 강좌(18강).',
    kdw_banneung: '반응 SWITCH ON — 독해 태도를 잡는 강좌.',
    kdw_checkmate_dokseo: 'CHECKMATE 독서 — 기출 체화 독서 파트.',
    kdw_checkmate_munhak: 'CHECKMATE 문학 — 기출 체화 문학 파트.',
    pys_2028_gichul_dokseo: '기출 시작 [독·작] — 기출을 처음 손대는 독서 파트.',
    pys_2028_gichul_munhak: '기출 시작 [문학] — 기출을 처음 손대는 문학 파트.',
    pys_2028_gichul_hwa: '기출 시작 [화·언] — 기출을 처음 손대는 화법·언어 파트.',
    kse_unesko_alpha_dokseo: 'UNESKO+α 독서 — 5강씩 끊어 약점만 긁는 특강형.',
    kse_unesko_alpha_munhak_sanmun: 'UNESKO+α 산문 — 5강씩 끊어 약점만 긁는 특강형.',
    kse_unesko_alpha_munhak_unmun: 'UNESKO+α 운문 — 5강씩 끊어 약점만 긁는 특강형.',
    yjy_2027_gaenyeom_dokseo: '수능개념구축 독서 — 독서 개념만 12강으로 압축한 단강.',
    wj_nobae_gong1: '현우진 NOBAE — 도형 가이드·공통수학 입문 강좌.',
    wj_sib_gong1: '현우진 시발점 공통수학1 — 기초 개념 강좌.',
    wj_sib_dae: '현우진 시발점 대수 — 기초 개념 강좌.',
    wj_sib_mi: '현우진 시발점 미적분Ⅰ — 기초 개념 강좌(84강).',
    wj_sib_hw: '현우진 시발점 확률과통계 — 기초 개념 강좌.',
    wj_subun_dae: '현우진 수분감 대수 — 기출 적용 강좌.',
    wj_subun_mi: '현우진 수분감 미적분Ⅰ — 기출 적용 강좌.',
    wj_subun_hw: '현우진 수분감 확률과통계 — 기출 적용 강좌.',
    wj_neuron_dae: '2028 현우진 뉴런 대수 — 실전 개념 강좌.',
    wj_neuron_mi: '2028 현우진 뉴런 미적분Ⅰ — 실전 개념 강좌.',
    wj_neuron_hw: '2028 현우진 뉴런 확률과통계 — 실전 개념 강좌.',
    wj_zero1_dae: '현우진 드릴제로1 대수 — N제 입문 강좌.',
    wj_zero1_mi: '현우진 드릴제로1 미적분Ⅰ — N제 입문 강좌.',
    wj_zero1_hw: '현우진 드릴제로1 확률과통계 — N제 입문 강좌.',
    kh_found_dae: 'FOUNDATION 대수 — 개념 기초 강좌.',
    kh_found_mi: 'FOUNDATION 미적분Ⅰ — 개념 기초 강좌.',
    kh_found_hw: 'FOUNDATION 확률과통계 — 개념 기초 강좌.',
    kh_kick_dae: '수능 KICK-OFF 대수 — 개념 다음 단계 강좌.',
    kh_kick_mi: '수능 KICK-OFF 미적분Ⅰ — 개념 다음 단계 강좌.',
    kh_kick_hw: '수능 KICK-OFF 확률과통계 — 개념 다음 단계 강좌.',
    kh_idea_dae: '2028 IDEA 대수 — 실전 개념 강좌.',
    kh_idea_mi: '2028 IDEA 미적분Ⅰ — 실전 개념 강좌.',
    kh_idea_hw: '2028 IDEA 확률과통계 — 실전 개념 강좌.',
    kh_gichul4_dae: '기출생각집 4점 대수 — 기출 4점 훈련 강좌.',
    kh_gichul4_mi: '기출생각집 4점 미적분Ⅰ — 기출 4점 훈련 강좌.',
    kh_gichul4_hw: '기출생각집 4점 확률과통계 — 기출 4점 훈련 강좌.',
    jy_v_all: '김지영 V 올인원 — 어휘·구문·독해 올인원 강좌.',
    jy_v_basic: 'V 올인원 베이직 — 어휘·구문 입문 강좌.',
    jy_v_voca: '2028 V 단어 — 어휘 반복 강좌.',
    kc_nobase: 'NO BASE 문장 해석 끝내기 — 문장 뼈대부터 세우는 구문 강좌.',
    kc_munhak: '문장 해석의 완성 — 구문 마무리 강좌.',
    dd_voca: '또선생 VOCA — 6분 짧은 어휘 루틴 강좌.',
    dd_gumun: '또선생 구문 — 구문 강좌.',
    dd_dokhae: '점진적 독해 — 독해 체화 강좌.',
    dd_manual_nobe: '매뉴얼 노베 — 노베용 독해 매뉴얼.',
    dd_manual_core: '매뉴얼 코어 — 독해 핵심 매뉴얼.',
    dd_manual_topic: '매뉴얼 주제/제목 — 주제·제목 유형 강좌.',
    dd_manual_order: '매뉴얼 순서/삽입 — 순서·삽입 유형 강좌.',
    dd_manual_blank: '매뉴얼 빈칸 — 빈칸 유형 강좌.',
    org_ost: '오렌지 OST — 어휘·구문 입문 강좌.',
    org_vocaful: '오렌지 VOCAful — 어휘 강좌.',
    org_gpt: '오렌지 G.PT — 구문 강좌.',
    org_remaster: '오렌지 REMASTER 수능 독해 — 독해 강좌.',
    sd_read: '2028 김선덕 읽 — 지문 읽기 강좌.',
    sd_haeseok_basic: '해석학 기본 — 해석 기초 강좌.',
    sd_haeseok: '해석학 — 해석 심화 강좌.',
    sd_docent: '도슨트 — 독해 안내 강좌.',
    cj_start: '과학적 통합사회의 시작 — 통합사회 입문 강좌(3강).',
    cj_skiller: 'SKILLER 개념완성 — 구조화·도식화 개념 강좌(36강).',
    ldj_theme7: '핵심테마7 다지기 — 핵심 테마 입문 강좌.',
    ldj_concept: '이다지도 끌리는 통합사회 개념완성 — 개념 강좌.',
    aj_concept: '이것이 진짜 개념이다 — 융합형 개념 강좌.',
    aj_start: '이것이 시작이다 — 융합형 개념 입문 강좌.',
    ysh_concept: '불후의 명강 개념완성 — 개념 강좌.',
    ysh_nje: '명불허전 N제특강 — 변별 단원 N제 강좌.',
    kjy_concept: '잘 생긴 개념완성 — 개념 1회독 강좌.',
    kjy_speed33: '스피드 33한 개념 — 15분 짧은 개념 강좌.',
    nextus_trinity: 'NEXtUS 개념완성 TRIIINITY — 개념 완성 강좌.',
    nextus_econ: 'NEXtUS 기초 특강_경제 — 경제 단원 특강.',
    bkb_axis: '배기범 AXIS 기본개념 — 통합과학 기본개념 강좌(65강).',
    bkb_naeje: '기범적 출제N Vol.1 — 변별 단원 N제 강좌.',
    bkb_sago: '기범적 사고 — 사고력 보충 강좌(6강).',
    hjc_bridge: '한종철 BRIDGE — 개념 입구 강좌.',
    hjc_primer: '한종철 PRIMER — 개념 강좌(70강).',
    hjc_spark: '한종철 SPARK — 개념·자료 해석 강좌(20강).',
    jp_zpedia_basic: 'ZPedia 기본개념 — 개념 강좌(50강).',
    jp_zpedia_compact: 'ZPedia 압축개념 — 개념 압축 강좌(28강).',
    jp_zpattern: 'ZPattern N제 — N제 강좌(30강).',
    jp_buildup: 'BUILD UP 모의고사 — 모의고사 강좌(5강).',
    ksy_concept: '베테랑의 개념완성 — 개념 강좌(60강).',
    jb_master: 'J&B 마스터 개념완성 — 개념 강좌(80강).',
    jb_speed: 'J&B 스피드 개념완성 — 개념 강좌(50강).',
    kmw_starter: 'STARTER PACK — 개념 1단계 강좌(60강).',
    kmw_booster: 'BOOSTER PACK — 실전 2단계 강좌(30강).',
    kmw_speed: 'SPEED PACK — 정리 3단계 강좌(25강).',
    pjh_concept: '박지향의 개념끝장 — 개념 완성 강좌(56강).',
    jwj_begin: '비긴 개념편 — 입문 개념 강좌(45강).',
    hsj_4topics: '겨울방학 4대 주제 정복 — 방학용 주제 특강(9강).'
  };
  function courseBlurb(c, subj) {
    if (COURSE_BLURBS[c.id]) return COURSE_BLURBS[c.id];
    if (isPlannedCourse(c)) return `${SUBJ_NAME[subj] || ''} 공식 연간 커리큘럼 표에 올라 있는 ${c.quarter || ''} ${c.stage || ''} 단계 — 아직 개강 전(강수 미공개), 복습·기출 회독·실모 루틴으로 빈칸을 채웁니다.`;
    // 기본 문구: DB에 있는 공식 강좌명·강수·기준만 사실대로 (없는 내용은 지어내지 않음)
    const avg = c.avg_min ? `평균 ${c.avg_min}분` : `평균 시간 미표시(${KOR_STD_MIN}분 가정)`;
    return `${SUBJ_NAME[subj] || ''} 공식 강좌 · 총 ${c.lectures_total}강 · ${avg}.`;
  }
  /* 책 덱용: 같은 이름의 2027/2028 중복 강좌는 2028 공식을 우선해 한 권만 보여준다 */
  function dedupeBookCourses(courses) {
    const out = [];
    const pos = {};
    (courses || []).map((c, i) => ({ c, i, q: courseQuarterOf(c) })).sort((a, b) => qIndex(a.q) - qIndex(b.q) || a.i - b.i).forEach((x) => {
      const c = x.c;
      const key = String(c.short || c.name).replace(/\s*\(2027\)\s*$/, '').replace(/\s+/g, ' ').trim();
      if (pos[key] === undefined) { pos[key] = out.length; out.push(c); }
      else {
        const prev = out[pos[key]];
        const prevIs2028 = /2028/.test(prev.basis || '') || prev.planned;
        const curIs2028 = /2028/.test(c.basis || '') || c.planned;
        if (!prevIs2028 && curIs2028) out[pos[key]] = c;
      }
    });
    return out;
  }
  function courseQuarterMap(subj, platform, instructor) {
    const plan = teacherPlanFor(subj, platform, instructor);
    const map = {};
    if (plan) Object.keys(plan.quarters || {}).forEach((q) => (plan.quarters[q] || []).forEach((id) => { map[id] = q; }));
    return map;
  }

  /* ---------- 가로 스와이프 덱 공통 ---------- */
  function v7DotHTML(n) {
    let s = '';
    for (let i = 0; i < n; i++) s += `<i class="v7-dot ${i === 0 ? 'on' : ''}"></i>`;
    return s;
  }
  function v7DeckHTML(deckId, slides, opts) {
    const o = opts || {};
    const n = slides.length;
    return `<div class="v7-deckwrap ${esc(o.className || '')}" data-deck-wrap data-deck="${esc(deckId)}" data-testid="${esc(o.testid || ('deck-' + deckId))}">
      <div class="v7-deckhead">
        <span class="v7-decklabel">${esc(o.label || '')}</span>
        <span class="v7-deckcount" data-deck-count data-testid="${esc(o.countTestid || ('deck-count-' + deckId))}">1 / ${n}</span>
      </div>
      <div class="v7-deck" data-deck-track>${slides.map((s) => `<div class="v7-slide" data-slide>${s}</div>`).join('')}</div>
      <div class="v7-deckfoot">
        <button type="button" class="v7-deckbtn" data-action="deck-move" data-dir="-1" aria-label="이전 장">${I.prev}</button>
        <div class="v7-dots" data-deck-dots>${v7DotHTML(n)}</div>
        <button type="button" class="v7-deckbtn" data-action="deck-move" data-dir="1" aria-label="다음 장">${I.next}</button>
      </div>
    </div>`;
  }

  /* ---------- v7 커리큘럼 책 카드 덱 ---------- */
  function bookCoverTextHTML(c, i, total) {
    const short = c.short || c.name;
    return `<div class="v7-cover-fallback">
      <span class="v7-cover-kicker">${esc(isPlannedCourse(c) ? '공식 연간 커리' : (c.basis || '공식 강좌'))}</span>
      <span class="v7-cover-title">${esc(short)}</span>
      <span class="v7-cover-sub">${esc(c.instructor || '')} · ${i + 1}/${total}</span>
    </div>`;
  }
  function courseCoverHTML(c, i, total) {
    const cover = COURSE_COVERS[c.id] || '';
    if (!cover) return bookCoverTextHTML(c, i, total);
    return `<img class="v7-cover-img" src="${esc(cover)}" alt="${esc(c.short || c.name)} 표지" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="v7-cover-fallback" style="display:none"><span class="v7-cover-kicker">${esc(c.basis || '공식 강좌')}</span><span class="v7-cover-title">${esc(c.short || c.name)}</span><span class="v7-cover-sub">${esc(c.instructor || '')} · ${i + 1}/${total}</span></div>`;
  }
  function scheduleTextFor(sched, c) {
    const info = sched && sched[c.id];
    if (!info) return isPlannedCourse(c) ? '개강 예정 · 공식 연간 커리 기준(강수 미공개)' : '';
    if (info.planned) return `${info.qid} ${Q_SHORT[info.qid] || ''} · 개강 예정 · 강수 미공개 — 복습·기출 회독·실모 루틴`;
    const wk = info.weekly ? `주 ${info.weekly}강` : '주간 페이스 계산 전';
    return `${info.startText} → ${info.endText} 완강 · ${wk} · ${info.weeks}주`;
  }
  function bookDeckHTML(subj, platform, instructor, opts) {
    const t = teacherListFor(subj, platform).find((x) => x.instructor === instructor);
    if (!t || !t.courses.length) return '';
    const o = opts || {};
    const qMap = courseQuarterMap(subj, platform, instructor);
    const sched = annualScheduleFor(subj, platform, instructor);
    const courses = dedupeBookCourses(t.courses);
    const total = courses.length;
    const wrapId = `${o.idPrefix || 'books'}-${subj}-${platform}-${instructor}`;
    const slides = courses.map((c, i) => {
      const q = qMap[c.id] || courseQuarterOf(c);
      const qLabel = q ? `${q} · ${Q_SHORT[q] || ''}` : '기간 미배정';
      const stage = `${i + 1}단계 / ${total}`;
      const coverHTML = courseCoverHTML(c, i, total);
      return `<div class="v7-bookslide" data-book-id="${esc(c.id)}" data-testid="${esc((o.testSuffix ? o.testSuffix + '-' : '') + 'book-' + subj + '-' + i)}">
        <div class="v7-cover" data-theme="${(i % 5) + 1}">${coverHTML}</div>
        <div class="v7-bookinfo">
          <div class="v7-bookperiod"><span class="v7-bookq">${esc(qLabel)}</span><span class="v7-bookstage">${esc(stage)}</span></div>
          <div class="v7-bookname" data-testid="book-name-${subj}-${i}">${esc(c.name)}</div>
          <div class="v7-bookstats"><span class="tcourse-badge">${esc(isPlannedCourse(c) ? '강수 미공개' : `총 ${esc(c.lectures_total)}강`)}</span><span>${esc(courseAvgLabel(c))}</span><span class="tcourse-basis">${esc(c.basis || '')}</span></div>
          <div class="v7-booksched">${esc(scheduleTextFor(sched, c))}</div>
          <p class="v7-bookblurb">${esc(courseBlurb(c, subj))}</p>
        </div>
      </div>`;
    });
    return v7DeckHTML(wrapId, slides, {
      className: 'v7-bookdeck',
      label: `${instructor} 커리큘럼 책 — 옆으로 넘기기`,
      testid: `bookdeck-${subj}${o.testSuffix ? '-' + o.testSuffix : ''}`,
      countTestid: `bookdeck-count-${subj}${o.testSuffix ? '-' + o.testSuffix : ''}`
    });
  }

  /* ---------- 선생님 · 트랙 카드(전체 클릭 선택 · v9: 사진 + 공식 강좌 미니 리스트) ---------- */
  function teacherProfileHTML(platform, instructor, subj, tid, photoKey) {
    const url = teacherPhotoOf(platform, photoKey || instructor);
    const color = SUBJ_COLOR[subj] || '#2563EB';
    const initials = String(instructor || 'T').replace(/[^가-힣A-Za-z0-9]/g, '').slice(0, 2) || 'T';
    const monoHidden = url ? ' style="display:none"' : '';
    return `<div class="tprofile" data-testid="teacher-photo-${esc(tid)}" style="--tc:${color}">
      ${url ? `<img src="${esc(url)}" alt="${esc(instructor)} 프로필 사진" loading="eager" data-testid="teacher-img-${esc(tid)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">` : ''}
      <span class="tprofile-mono"${monoHidden}><b>${esc(initials)}</b></span>
    </div>`;
  }
  function courseMiniListHTML(subj, platform, instructor, t, i) {
    const ordered = orderedTeacherCourses(t);
    const sched = annualScheduleFor(subj, platform, instructor);
    const realCount = ordered.filter((c) => !isPlannedCourse(c)).length;
    const plannedCount = ordered.length - realCount;
    const byQ = { Q1: [], Q2: [], Q3: [], Q4: [] };
    ordered.forEach((c) => { const q = courseQuarterOf(c); if (byQ[q]) byQ[q].push(c); });
    const shown = []; const used = {};
    Q_IDS.forEach((q) => { if (byQ[q].length) { const c = byQ[q][0]; shown.push(c); used[c.id] = 1; } });
    let fi = 0;
    while (shown.length < 5 && fi < ordered.length) { const c = ordered[fi++]; if (!used[c.id]) { shown.push(c); used[c.id] = 1; } }
    shown.sort((a, b) => qIndex(courseQuarterOf(a)) - qIndex(courseQuarterOf(b)) || ordered.indexOf(a) - ordered.indexOf(b));
    const rows = shown.map((c, k) => {
      const q = courseQuarterOf(c);
      const info = sched[c.id];
      const meta = isPlannedCourse(c) ? '강수 미공개' : `${c.lectures_total}강${info && info.weeks ? ` · ${info.weeks}주` : ''}`;
      return `<li class="tcl-row" data-q="${q}" data-testid="tcl-${subj}-${platform}-${i}-${k}"><span class="qbadge q-${q.toLowerCase()}">${q}</span><span class="tcl-name">${esc(c.short || c.name)}</span><span class="tcl-meta">${esc(meta)}</span></li>`;
    }).join('');
    const more = ordered.length > shown.length ? `<div class="tcl-more" data-testid="tcl-more-${subj}-${platform}-${i}">+${ordered.length - shown.length}개 총정리에서 보기</div>` : '';
    return `<div class="tcard-courselist" data-testid="teacher-courses-${subj}-${platform}-${i}">
      <div class="tcl-head"><span>공식 강좌 ${realCount}개${plannedCount ? ` · 연간 예정 ${plannedCount}개` : ''}</span><span class="tcl-flow">Q1 → Q2 → Q3 → Q4</span></div>
      <ul class="tcl-list">${rows}</ul>${more}
    </div>`;
  }
  function v5TeacherCardHTML(subj, platform, t, i, isRec, isSel) {
    const key = teacherKeyOf(platform, t.instructor);
    const brief = teacherBriefOf(t.instructor);
    const tid = `${subj}-${platform}-${i}`;
    return `<article class="tcard tcard-brief tcard-photo pickable ${isSel ? 'is-selected' : ''}" role="button" tabindex="0" aria-pressed="${isSel}" data-action="pick-teacher" data-subj="${subj}" data-key="${esc(key)}" data-idx="${i}" data-instructor="${esc(t.instructor)}" data-testid="teacher-card-${subj}-${platform}-${i}">
      <div class="tcard-head">
        <div class="tcard-who">
          <h3 class="tcard-name">${esc(t.instructor)}</h3>
          <span class="iplat-badge p-${platform}">${esc(PLATFORM_LABEL[platform])}</span>
          ${isRec ? `<span class="tcard-rec" data-testid="rec-${subj}-${platform}-${i}">1순위 추천</span>` : ''}
        </div>
        ${isSel ? `<span class="tcard-mark" data-testid="selected-mark-${subj}-${platform}-${i}">${I.check}<span>선택됨</span></span>` : ''}
      </div>
      <div class="tcard-main">
        <div class="tcard-hero">
          ${teacherProfileHTML(platform, t.instructor, subj, tid)}
          <div class="tcard-herotext">
            <p class="tcard-brief-s" data-testid="teacher-brief-${subj}-${platform}-${i}">${esc(brief.s)}</p>
            ${brief.f ? `<p class="tcard-brief-f"><span class="tcard-fit-tag">추천</span><span>${esc(brief.f)}</span></p>` : ''}
          </div>
        </div>
        ${courseMiniListHTML(subj, platform, t.instructor, t, i)}
      </div>
      <div class="tcard-pick ${isSel ? 'on' : ''}" data-testid="pick-teacher-${subj}-${platform}-${i}" aria-hidden="true">
        ${isSel ? `${I.check}<span>선택됨 — 다시 누르면 해제</span>` : '<span>카드 아무 곳이나 누르면 선택</span>'}
      </div>
    </article>`;
  }

  function v5TeacherPlatformCards(subj, chip, platform) {
    const out = { notes: [], cards: [] };
    const ranked = teacherRanking(subj, platform, chip);
    const rec = ranked[0] || null;
    const sel = selectedTeacherOf(subj);
    const selectedKey = (sel && sel.platform === platform) ? sel.key : null;
    const plans = subjCoursePlans(subj, platform);
    const plan = plans ? plans[chip.id] : null;
    const isSkip = plan && (plan.style === 'units' || plan.style === 'units_plus');
    if (isSkip) out.notes.push(`<div class="v5-tnote" data-testid="v5-skip-note-${subj}">지금 진단(${esc(chip.label)})은 ${plan.style === 'units' ? '인강 스킵 — 기출·EBS·실모 회차' : '기출·실모 + 약점 보강 특강'}가 1순위 추천입니다. 인강을 들어야 한다면 아래 선생님 중 한 명을 고르세요.</div>`);
    if (platform === 'megastudy' && subj === 'english') out.notes.push(`<div class="v5-tnote" data-testid="v5-jojs-note">조정식은 2028 온라인 강좌 운영 중단 — 교재(월간 조정식·TDYD)만 판매 중이라 공식 강좌 카드에서 빠집니다.</div>`);
    ranked.forEach((t, i) => {
      out.cards.push(v5TeacherCardHTML(subj, platform, t, i, !!rec && rec.instructor === t.instructor, selectedKey === teacherKeyOf(platform, t.instructor)));
    });
    return out;
  }

  function liveCardRowsHTML(t, subj, i) {
    const courses = (t.courses || []).slice();
    const byQ = { Q1: [], Q2: [], Q3: [], Q4: [] };
    let miss = 0;
    courses.forEach((c) => { if (/^Q[1-4]$/.test(c.quarter || '')) byQ[c.quarter].push(c); else miss++; });
    const shown = []; const used = {};
    Q_IDS.forEach((q) => { if (byQ[q].length) { const c = byQ[q][0]; shown.push(c); used[c.name + '|' + c.quarter] = 1; } });
    let fi = 0;
    while (shown.length < 5 && fi < courses.length) { const c = courses[fi++]; const k = c.name + '|' + c.quarter; if (!used[k]) { shown.push(c); used[k] = 1; } }
    const orderOf = (c) => (/^Q[1-4]$/.test(c.quarter || '') ? Q_IDS.indexOf(c.quarter) : 9);
    shown.sort((a, b) => orderOf(a) - orderOf(b));
    const rows = shown.map((c, k) => {
      const q = /^Q[1-4]$/.test(c.quarter || '') ? c.quarter : null;
      const per = q ? clipText(c.recommended_period || '', 22) : '개강 시기 미공개';
      return `<li class="tcl-row" data-q="${q || 'none'}" data-testid="tcl-${subj}-live-${i}-${k}"><span class="qbadge ${q ? 'q-' + q.toLowerCase() : 'q-none'}">${q || '개강 시기 미공개'}</span><span class="tcl-name">${esc(c.short || c.name)}</span><span class="tcl-meta">${esc(per)}</span></li>`;
    }).join('');
    const more = courses.length > shown.length ? `<div class="tcl-more" data-testid="tcl-more-${subj}-live-${i}">+${courses.length - shown.length}개 총정리에서 보기</div>` : '';
    return `<div class="tcard-courselist" data-testid="teacher-courses-${subj}-live-${i}">
      <div class="tcl-head"><span>LIVE 강좌 ${courses.length}개${miss ? ` · 시기 미공개 ${miss}개` : ''}</span><span class="tcl-flow">Q1 → Q2 → Q3 → Q4</span></div>
      <ul class="tcl-list">${rows}</ul>${more}
    </div>`;
  }

  function v5LiveCards(subj, chip) {
    const out = { notes: [], cards: [] };
    const pc = livePc();
    const lb = (pc.live_by_subject_band || {})[chip.band] || (pc.live_by_subject_band || {}).mid || {};
    const recText = (lb.recommended || []).join(' ');
    const sel = selectedTeacherOf(subj);
    out.notes.push(`<div class="v5-tnote" data-testid="v5-live-band-${subj}"><b>현강 라이브</b> — ${esc(lb.why || '')}</div>`);
    if (/비추천/.test(recText)) out.notes.push(`<div class="v5-tnote">지금 진단(${esc(chip.label)})은 라이브 비추천 — 인강 패스·교재 중심이 1순위입니다. 그래도 라이브를 고른다면 아래 강사 중 한 명을 고르세요.</div>`);
    const teachers = liveTeachersFor(subj);
    if (!teachers.length) { out.notes.push('<div class="v5-tnote">이 과목에 등록된 현강 라이브 강사가 없습니다.</div>'); return out; }
    const keywords = { russel_live: '러셀', sdij_live: '시대인재', dugak_live: '두각', daesung_live: '대성인라이브' };
    const recBrandKey = Object.keys(keywords).find((k) => recText.indexOf(keywords[k]) >= 0) || '';
    const seenBrand = {};
    teachers.forEach((t, i) => {
      const key = t.key;
      const on = !!(sel && sel.key === key);
      const tid = `${subj}-live-${i}`;
      const isRef = !!t.referenceOnly;
      const isRec = !isRef && t.brandKey === recBrandKey && !seenBrand[t.brandKey];
      seenBrand[t.brandKey] = true;
      const briefS = clipText(t.brief_style || '', 74);
      const sched = clipText(t.schedule_note || '', 46);
      const fee = clipText(t.fee_note || t.feeBadge || '', 46);
      out.cards.push(`<article class="tcard tcard-brief tcard-photo live-card pickable ${on ? 'is-selected' : ''}" role="button" tabindex="0" aria-pressed="${on}" data-action="pick-teacher" data-subj="${subj}" data-key="${esc(key)}" data-idx="${i}" data-instructor="${esc(t.name)}" data-brand="${esc(t.brandKey)}" data-testid="teacher-card-${subj}-live-${i}">
        <div class="tcard-head">
          <div class="tcard-who">
            <h3 class="tcard-name tcard-name-sm">${esc(t.name)}</h3>
            <span class="iplat-badge p-live live-brand-badge">${esc(t.brandName)}</span>
            ${isRef ? `<span class="tcard-rec live-ref" data-testid="live-ref-${subj}-${i}">2027 시즌 참고 · 2028 미공개</span>` : (isRec ? `<span class="tcard-rec" data-testid="rec-${subj}-live-${i}">추천 브랜드</span>` : '')}
          </div>
          ${on ? `<span class="tcard-mark" data-testid="selected-mark-${subj}-live-${i}">${I.check}<span>선택됨</span></span>` : ''}
        </div>
        <div class="tcard-main">
          <div class="tcard-hero">
            ${teacherProfileHTML('live', t.name, subj, tid, t.brandKey + '|' + t.name)}
            <div class="tcard-herotext">
              <p class="tcard-brief-s" data-testid="teacher-brief-${subj}-live-${i}">${esc(briefS)}</p>
              <p class="tcard-meta-line" data-testid="live-sched-${subj}-${i}"><span class="tcard-fit-tag">일정</span><span>${esc(sched)}</span></p>
              <p class="tcard-meta-line" data-testid="live-fee-${subj}-${i}"><span class="tcard-fit-tag">수강료</span><span>${esc(fee)}</span></p>
            </div>
          </div>
          ${liveCardRowsHTML(t, subj, i)}
        </div>
        <div class="tcard-pick ${on ? 'on' : ''}" data-testid="pick-teacher-${subj}-live-${i}" aria-hidden="true">
          ${on ? `${I.check}<span>선택됨 — 다시 누르면 해제</span>` : '<span>카드 아무 곳이나 누르면 선택</span>'}
        </div>
      </article>`);
    });
    return out;
  }

  function selfCardRowsHTML(se, subj, i) {
    const books = (se.books || []).map((b, j) => ({ b: b, j: j }))
      .sort((x, y) => (qIndex(selfBookQuarter(x.b) || 'Q9') - qIndex(selfBookQuarter(y.b) || 'Q9')) || (x.j - y.j));
    const shown = []; const used = {};
    Q_IDS.forEach((q) => { const hit = books.find((x) => selfBookQuarter(x.b) === q); if (hit) { shown.push(hit); used[hit.b.id] = 1; } });
    let fi = 0;
    while (shown.length < 5 && fi < books.length) { const x = books[fi++]; if (!used[x.b.id]) { shown.push(x); used[x.b.id] = 1; } }
    shown.sort((x, y) => qIndex(selfBookQuarter(x.b) || 'Q9') - qIndex(selfBookQuarter(y.b) || 'Q9'));
    const rows = shown.map((x, k) => {
      const b = x.b; const q = selfBookQuarter(b);
      const meta = q ? clipText(`${b.recommended_period || Q_SHORT[q]}${b.price_krw ? ' · ' + Number(b.price_krw).toLocaleString('ko-KR') + '원' : ''}`, 24) : '출간 시기 미공개';
      return `<li class="tcl-row" data-q="${q || 'none'}" data-testid="tcl-${subj}-self-${i}-${k}"><span class="qbadge ${q ? 'q-' + q.toLowerCase() : 'q-none'}">${q || '출간 시기 미공개'}</span><span class="tcl-name">${esc(b.short || b.title)}</span><span class="tcl-meta">${esc(meta)}</span></li>`;
    }).join('');
    const more = (se.books || []).length > shown.length ? `<div class="tcl-more" data-testid="tcl-more-${subj}-self-${i}">+${se.books.length - shown.length}권 총정리에서 보기</div>` : '';
    return `<div class="tcard-courselist" data-testid="teacher-courses-${subj}-self-${i}">
      <div class="tcl-head"><span>${esc(selfQuarterCountText(se))}</span><span class="tcl-flow">Q1 → Q2 → Q3 → Q4</span></div>
      <ul class="tcl-list">${rows}</ul>${more}
    </div>`;
  }

  function v5SelfCard(subj, chip) {
    const out = { notes: [], cards: [] };
    const list = sortedSelfSeries(subj, chip);
    const sel = selectedTeacherOf(subj);
    out.notes.push(`<div class="v5-tnote" data-testid="v5-self-band-${subj}"><b>독학(교재 위주)</b> — 지금 등급(${esc(chip.label)})에 맞는 대표 시리즈부터 보여드립니다. 카드를 누르면 총정리 책 덱·로드맵에 그 시리즈가 들어갑니다.</div>`);
    if (!list.length) { out.notes.push('<div class="v5-tnote">이 과목에 등록된 독학 시리즈가 없습니다.</div>'); return out; }
    list.forEach((se, i) => {
      const key = teacherKeyOf('self', se.id);
      const on = !!(sel && sel.key === key && sel.platform === 'self');
      const tid = `${subj}-self-${i}`;
      const fit = selfSeriesFit(se, chip);
      const revLabel = selfRevisedLabel(se);
      const revBadge = `<span class="tcard-rec self-rev ${selfRevisedOk(se) ? '' : 'off'}" data-testid="self-rev-${subj}-${i}">${esc(revLabel)}</span>`;
      out.cards.push(`<article class="tcard tcard-brief tcard-photo self-card pickable ${on ? 'is-selected' : ''}" role="button" tabindex="0" aria-pressed="${on}" data-action="pick-teacher" data-subj="${subj}" data-key="${esc(key)}" data-idx="${i}" data-instructor="${esc(se.series_name)}" data-testid="teacher-card-${subj}-self-${i}">
        <div class="tcard-head">
          <div class="tcard-who">
            <h3 class="tcard-name tcard-name-sm">${esc(selfSeriesShort(se))}</h3>
            <span class="iplat-badge p-self">독학</span>
            ${revBadge}
            ${fit === 2 ? `<span class="tcard-rec" data-testid="rec-${subj}-self-${i}">추천</span>` : ''}
          </div>
          ${on ? `<span class="tcard-mark" data-testid="selected-mark-${subj}-self-${i}">${I.check}<span>선택됨</span></span>` : ''}
        </div>
        <div class="tcard-main">
          <div class="tcard-hero">
            <div class="tprofile tprofile-self" data-testid="teacher-photo-${esc(tid)}" style="--tc:${SUBJ_COLOR[subj] || '#64748B'}"><span class="tprofile-mono"><b>${esc(selfSeriesShort(se).slice(0, 2))}</b></span></div>
            <div class="tcard-herotext">
              <p class="tcard-brief-s" data-testid="teacher-brief-${subj}-self-${i}">${esc(clipText(se.brief_style || se.series_name, 68))}</p>
              <p class="tcard-meta-line" data-testid="self-pub-${subj}-${i}"><span class="tcard-fit-tag">출판</span><span>${esc(clipText(`${se.publisher || '출판사 미공개'} · ${se.author || '저자 미공개'}`, 44))}</span></p>
              <p class="tcard-meta-line" data-testid="self-meta-${subj}-${i}"><span class="tcard-fit-tag">정가</span><span>${esc(clipText(`${priceText(se.price_min, se.price_max)} · ${selfReleaseText(se)}${se.pending_count ? ` · 미공개 ${se.pending_count}권` : ''}`, 52))}</span></p>
            </div>
          </div>
          ${selfCardRowsHTML(se, subj, i)}
        </div>
        <div class="tcard-pick ${on ? 'on' : ''}" data-testid="pick-teacher-${subj}-self-${i}" aria-hidden="true">
          ${on ? `${I.check}<span>선택됨 — 다시 누르면 해제</span>` : '<span>카드 아무 곳이나 누르면 선택</span>'}
        </div>
      </article>`);
    });
    return out;
  }

  function v7TeacherDeckHTML(subj, chip, plats) {
    if (!plats.length) return `<div class="v5-empty">플랫폼을 먼저 골라야 선생님·트랙 후보를 보여드려요.</div>`;
    const notes = [];
    const cards = [];
    plats.forEach((p) => {
      let res;
      if (p === 'megastudy' || p === 'mimac') res = v5TeacherPlatformCards(subj, chip, p);
      else if (p === 'live') res = v5LiveCards(subj, chip);
      else res = v5SelfCard(subj, chip);
      (res.notes || []).forEach((n) => notes.push(n));
      (res.cards || []).forEach((c) => cards.push(c));
    });
    if (!cards.length) return notes.join('') + `<div class="v5-empty">선택한 플랫폼에 이 과목 카드가 없습니다.</div>`;
    return `${notes.join('')}${v7DeckHTML('teachers-' + subj, cards, {
      label: `${SUBJ_TAB[subj]} 선생님·트랙 — 카드 누르면 선택 · 옆으로 넘기기`,
      testid: `teacher-deck-${subj}`,
      countTestid: `teacher-deck-count-${subj}`
    })}`;
  }

  function v5SubjectStepHTML(subj, idx) {
    const chip = viewChip(subj, state.chips[subj]);
    if (!chip) return '';
    const time = subjectTimeInfo(subj);
    const isInq = subj === 'social' || subj === 'science';
    const hl = stepHeadline(chip);
    const plats = platformsOf(state.form);
    const pathHTML = (chip.path || []).map((p, i) => `<li><span class="ins-step">${i + 1}</span><span>${esc(p)}</span></li>`).join('');
    const sel = selectedTeacherOf(subj);
    // v8 — 과목 화면에서는 선택해도 책 덱으로 바뀌지 않는다. 카드 덱 유지 + 선택 카드에 파란 테두리·체크(선택됨)만.
    //      커리큘럼 책은 총정리본에서 과목×강좌 한 권씩 넘겨본다.
    const deckHTML = v7TeacherDeckHTML(subj, chip, plats);
    return `<div class="v5-subject v7-subject" data-ins-subj="${subj}" data-ins-chip="${chip.id}">
      <section class="card v5-hero v7-hero">
        <div class="v5-subjrow">
          <span class="subj-mark ${subj}">${SUBJ_MARK[subj]}</span>
          <h2 class="v5-subjname">${esc(SUBJ_NAME[subj])}</h2>
          <span class="v5-band">${esc(chip.label)}</span>
          ${isInq ? '<span class="tag tag-notice">2028 신설 · 공지 확인 필요</span>' : ''}
          <span class="v7-herotime" data-testid="ins-time-${subj}">${I.clock.replace('<svg', '<svg style="width:15px;height:15px;flex:none;color:var(--blue)"')}<b>${esc(time.main)}</b></span>
        </div>
        <div class="v5-platline v7-platline">
          <span class="v5-platlabel">입력에서 고른 플랫폼</span>
          ${plats.length ? plats.map((p) => `<span class="iplat-badge p-${esc(p)}">${esc(PLATFORM_LABEL[p] || '미선택')}</span>`).join('') : '<span class="iplat-badge">미선택</span>'}
          <button type="button" class="v5-platbtn" data-action="go-input" data-testid="v5-change-platform">입력에서 바꾸기</button>
        </div>
        <div class="v5-diag ${hl.tight ? 'tight' : ''}" data-testid="v5-diagnosis-${subj}">${esc(hl.text)}</div>
        ${v5GradeBarHTML(subj, chip)}
        <div class="v7-herotime-sub">${esc(time.sub)}${chip.time_note ? ` · ${esc(chip.time_note)}` : ''}</div>
        <details class="v5-more v7-more">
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
      <section class="v5-tsec v7-tsec" data-testid="v5-candidates-${subj}">
        <div class="v7-tsec-title"><span>${esc(SUBJ_TAB[subj])} 커리큘럼 트랙 후보</span>${sel ? `<span class="v8-selpill" data-testid="v8-selpill-${subj}">${I.check}<span>${esc(sel.instructor)} 선택됨</span></span>` : ''}</div>
        ${deckHTML}
      </section>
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
        lastCalendarDay: state.lastCalendarDay, weekManual: !!state.weekManual,
        stepIdx: state.stepIdx, flowDone: state.flowDone,
        mockAdjust: state.mockAdjust || null,
        view: state.view === 'analyzing' ? 'steps' : state.view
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
        // v15: 과목별 직접 시간 조절(슬라이더/토글) 저장값
        const ca = {};
        if (orig.customAlloc && typeof orig.customAlloc === 'object') {
          Object.keys(orig.customAlloc).forEach((pk) => {
            const c = orig.customAlloc[pk];
            if (!c || typeof c !== 'object' || !c.v) return;
            const v = {};
            ['korean', 'math', 'english', 'inquiry'].forEach((k) => {
              const n = Number(c.v[k]);
              v[k] = isFinite(n) ? Math.max(0, Math.min(12, Math.round(n * 2) / 2)) : 0;
            });
            const off = Array.isArray(c.off) ? c.off.filter((k) => ['korean', 'math', 'english', 'inquiry'].indexOf(k) >= 0) : [];
            ca[pk] = { v, off };
          });
        }
        loaded.customAlloc = Object.keys(ca).length ? ca : null;
        loaded.startQuarter = (typeof orig.startQuarter === 'string' && ['Q1', 'Q2', 'Q3', 'Q4'].indexOf(orig.startQuarter) >= 0) ? orig.startQuarter : null;
        // v7 — 입력 화면은 수능 1년 고정: 저장된 내신 상태는 수능으로 강제
        loaded.track = 'csat';
        loaded.naesinDur = '4weeks';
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
      if (typeof s.lastCalendarDay === 'string') state.lastCalendarDay = s.lastCalendarDay;
      if (typeof s.weekManual === 'boolean') state.weekManual = s.weekManual;
      if (typeof s.flowDone === 'boolean') state.flowDone = s.flowDone;
      // v17 — 자동 순연(밀린 일정 캐리오버)은 항상 켜짐: 예전에 꺼 둔 저장값(autoCarry:false 포함)은 읽지 않는다.
      if (s.mockAdjust && typeof s.mockAdjust === 'object' && s.mockAdjust.active) state.mockAdjust = s.mockAdjust;
      if (typeof s.stepIdx === 'number') state.stepIdx = Math.max(0, Math.min(STEP_COUNT - 1, s.stepIdx));
      // 저장된 상태 재방문: 이미 분석을 마친 화면(스텝·로드맵·주간)·플래너(주간·로드맵)이면 그 화면으로 돌아온다
      if (typeof s.view === 'string' && (s.flowDone ? ['steps', 'roadmap', 'weekly'] : ['roadmap', 'weekly']).indexOf(s.view) >= 0) { state.view = s.view; state.savedView = s.view; }
      else if (s.flowDone && s.view === 'platform') { state.view = 'steps'; state.savedView = 'steps'; }
      else if (s.view === 'home') state.view = 'home';
      else if (s.view === 'input') state.view = 'input';
      else if (s.view === 'mock') state.view = 'mock';
      // v17 — 예전 저장본에 남아 있는 autoCarry 값은 무시하고 저장본에서도 지운다.
      if ('autoCarry' in s) saveState();
    } catch (e) { /* 무시 */ }
  }
  function $quarterById(id) { return DB.csat_year_roadmap.quarters.find((q) => q.id === id); }

  function loadProgress() {
    try { progressStore = JSON.parse(localStorage.getItem('curri_progress_v1') || '{}') || {}; } catch (e) { progressStore = {}; }
    // v7 마이그레이션: 기존 checked → mark('done')로 옮기고 저장
    let migrated = false;
    Object.keys(progressStore).forEach((k) => {
      const before = JSON.stringify(progressStore[k]);
      getProgress(k);
      if (JSON.stringify(progressStore[k]) !== before) migrated = true;
    });
    if (migrated) saveProgress();
  }
  function saveProgress() {
    try { localStorage.setItem('curri_progress_v1', JSON.stringify(progressStore)); } catch (e) { /* ignore */ }
  }
  function getProgress(key) {
    if (!progressStore[key]) progressStore[key] = { checked: {}, mark: {}, partial: {}, movedOut: {}, extras: {}, carry: [] };
    const p = progressStore[key];
    if (!p.checked) p.checked = {};
    if (!p.mark) p.mark = {};
    if (!p.partial) p.partial = {};
    // v7 마이그레이션: 기존 p.checked[id] → p.mark[id]='done'
    Object.keys(p.checked).forEach((id) => { if (p.checked[id] && !p.mark[id]) p.mark[id] = 'done'; });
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
  function computeAllocationAuto(phaseKey, form) {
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

  /* =========================================================
     v15 — 토글/슬라이더 직접 시간 배분 (form.customAlloc[phaseKey])
     - 값이 없으면 기존 자동 배분(computeAllocationAuto) 그대로.
     - 있으면 {v:{korean,math,english,inquiry}, off:[...]} 로 덮어쓴다.
     - '추천 배분으로 자동 맞춤' → customAlloc[phaseKey] 삭제.
     ========================================================= */
  const ALLOC_KEYS = ['korean', 'math', 'english', 'inquiry'];
  const ALLOC_GROUP_META = {
    korean: { name: '국어', color: '#2563EB' },
    math: { name: '수학', color: '#7C3AED' },
    english: { name: '영어', color: '#0EA5E9' },
    inquiry: { name: '탐구', color: '#10B981' }
  };
  function applyCustomAlloc(auto, custom) {
    const off = (custom && custom.off) || [];
    const v = {};
    ALLOC_KEYS.forEach((k) => {
      const on = off.indexOf(k) < 0;
      const raw = custom && custom.v ? Number(custom.v[k]) : NaN;
      if (!on) { v[k] = 0; return; }
      const n = (isFinite(raw) && raw > 0) ? raw : auto.v[k];
      v[k] = Math.max(0.5, round1(n));
    });
    const total = round1(ALLOC_KEYS.reduce((a, k) => a + v[k], 0));
    if (total <= 0) return auto;
    const inq = v.inquiry;
    let social = 0, science = 0;
    if (inq > 0) {
      if (auto.inquiry > 0) { social = round1(inq * auto.social / auto.inquiry); science = round1(inq - social); }
      else { social = round1(inq / 2); science = round1(inq - social); }
    }
    const share = Math.round((v.korean + v.math) / total * 100);
    const offTxt = off.length ? ` · ${off.map((k) => ALLOC_GROUP_META[k].name).join('·')} 끔` : '';
    const steps = auto.steps.concat([{
      text: `v15 직접 조절: 국어 ${fmt1(v.korean)} · 수학 ${fmt1(v.math)} · 영어 ${fmt1(v.english)} · 탐구 ${fmt1(v.inquiry)} = 합계 ${fmt1(total)}h${offTxt}`, hi: true
    }]);
    return Object.assign({}, auto, { v, social, science, inquiry: inq, total, share, steps, custom: true, off: off.slice() });
  }
  function computeAllocation(phaseKey, form) {
    const auto = computeAllocationAuto(phaseKey, form);
    if (!form || !form.customAlloc) return auto;
    const custom = form.customAlloc[phaseKey];
    if (!custom) return auto;
    return applyCustomAlloc(auto, custom);
  }
  function allocEnsureCustom(phaseKey) {
    const f = state.form;
    if (!f.customAlloc) f.customAlloc = {};
    if (!f.customAlloc[phaseKey]) {
      const cur = computeAllocation(phaseKey, f);
      const v = {};
      const off = [];
      ALLOC_KEYS.forEach((k) => {
        if (cur.v[k] > 0) v[k] = cur.v[k]; else { v[k] = 0.5; off.push(k); }
      });
      f.customAlloc[phaseKey] = { v, off };
    }
    return f.customAlloc[phaseKey];
  }
  function allocSlidersHTML(phaseKey) {
    const f = state.form;
    const cur = computeAllocation(phaseKey, f);
    const custom = f.customAlloc && f.customAlloc[phaseKey];
    const off = custom ? (custom.off || []) : [];
    const maxAvail = Number(f.weekdayHours) || 10;
    const maxSubj = Math.max(6, Math.min(12, Math.ceil(maxAvail)));
    const rows = ALLOC_KEYS.map((k) => {
      const meta = ALLOC_GROUP_META[k];
      const isOff = off.indexOf(k) >= 0 || !(cur.v[k] > 0);
      const val = isOff ? ((custom && custom.v && custom.v[k]) ? custom.v[k] : 0.5) : cur.v[k];
      const pct = Math.max(0, Math.min(100, Math.round((val - 0.5) / (maxSubj - 0.5) * 100)));
      const sharePct = cur.total > 0 ? Math.round(cur.v[k] / cur.total * 100) : 0;
      return `<div class="asl-row ${isOff ? 'off' : ''}" data-subj-row="${k}" data-testid="alloc-row-${k}">
        <div class="asl-head">
          <span class="asl-name"><i class="asl-dot" style="background:${meta.color}"></i>${meta.name}<small data-share="${k}">${sharePct}%</small></span>
          <span class="asl-val"><b data-alloc-val="${k}" data-testid="alloc-val-${k}">${fmt1(isOff ? 0 : cur.v[k])}</b>h</span>
          <button type="button" class="switch asl-sw ${isOff ? '' : 'on'}" role="switch" aria-checked="${!isOff}" data-action="alloc-toggle" data-subj="${k}" data-phase="${esc(phaseKey)}" data-testid="alloc-toggle-${k}" aria-label="${meta.name} 하루 시간 켜기 끄기"><span class="asl-sw-knob"></span></button>
        </div>
        <input type="range" class="asl-range${isOff ? ' is-off' : ''}" min="0.5" max="${maxSubj}" step="0.5" value="${val}" data-action="alloc-slider" data-subj="${k}" data-phase="${esc(phaseKey)}" data-testid="alloc-slider-${k}" aria-label="${meta.name} 하루 시간 — 0.5시간 단위" ${isOff ? 'disabled' : ''} style="--c:${meta.color};--pct:${pct}%">
      </div>`;
    }).join('');
    const totalPct = Math.max(0, Math.min(100, Math.round(cur.total / Math.max(1, maxAvail) * 100)));
    const over = cur.total > maxAvail + 1e-9;
    return `<div class="asl-wrap" data-testid="alloc-sliders" data-alloc-phase="${esc(phaseKey)}">
      <div class="asl-gauge" data-testid="alloc-gauge">
        <div class="asl-gauge-head">
          <span class="asg-k">하루 총합</span>
          <b class="asg-total" data-testid="alloc-gauge-total">${fmt1(cur.total)}h</b>
          <span class="asg-cap">/ 가능 ${fmtN(maxAvail)}h</span>
          <span class="asg-fit ${over ? 'over' : 'ok'}" data-testid="alloc-gauge-fit">${over ? `+${fmt1(cur.total - maxAvail)}h 초과` : '가능 시간 안'}</span>
        </div>
        <div class="asl-gauge-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${totalPct}"><i data-testid="alloc-gauge-fill" style="width:${totalPct}%"></i></div>
      </div>
      <div class="asl-rows">${rows}</div>
      <div class="asl-foot">
        <span class="asl-note">${custom ? '직접 조절 중 — 슬라이더 0.5h 단위 · 토글로 과목 끄기' : `등급 기반 자동 배분 (국·수 비중 ${cur.share}%) — 슬라이더로 직접 바꿀 수 있어요`}</span>
        <button type="button" class="asl-auto ${custom ? 'on' : ''}" data-action="alloc-auto" data-phase="${esc(phaseKey)}" data-testid="alloc-auto">${I.refresh.replace('<svg', '<svg style="width:13px;height:13px;flex:none"')} 추천 배분으로 자동 맞춤</button>
      </div>
    </div>`;
  }
  function refreshAllocWrap(wrap) {
    if (!wrap) return;
    const phaseKey = wrap.getAttribute('data-alloc-phase');
    const cur = computeAllocation(phaseKey, state.form);
    const maxAvail = Number(state.form.weekdayHours) || 10;
    ALLOC_KEYS.forEach((k) => {
      const custom = state.form.customAlloc && state.form.customAlloc[phaseKey];
      const isOff = custom ? ((custom.off || []).indexOf(k) >= 0) : !(cur.v[k] > 0);
      const valEl = wrap.querySelector(`[data-alloc-val="${k}"]`);
      if (valEl) valEl.textContent = fmt1(isOff ? 0 : cur.v[k]);
      const shareEl = wrap.querySelector(`[data-share="${k}"]`);
      if (shareEl) shareEl.textContent = (cur.total > 0 ? Math.round(cur.v[k] / cur.total * 100) : 0) + '%';
      const range = wrap.querySelector(`.asl-range[data-subj="${k}"]`);
      if (range) {
        range.disabled = isOff;
        range.classList.toggle('is-off', isOff);
        const offVal = (custom && custom.v && custom.v[k]) ? custom.v[k] : 0.5;
        range.value = String(isOff ? offVal : cur.v[k]);
        const max = Number(range.max) || 8;
        const pct = Math.max(0, Math.min(100, Math.round((Number(range.value) - 0.5) / (max - 0.5) * 100)));
        range.style.setProperty('--pct', pct + '%');
      }
      const row = wrap.querySelector(`.asl-row[data-subj-row="${k}"]`);
      if (row) row.classList.toggle('off', isOff);
      const sw = wrap.querySelector(`.asl-sw[data-subj="${k}"]`);
      if (sw) { sw.classList.toggle('on', !isOff); sw.setAttribute('aria-checked', String(!isOff)); }
    });
    const gaugeTotal = wrap.querySelector('[data-testid="alloc-gauge-total"]');
    if (gaugeTotal) gaugeTotal.textContent = fmt1(cur.total) + 'h';
    const fill = wrap.querySelector('[data-testid="alloc-gauge-fill"]');
    if (fill) fill.style.width = Math.max(0, Math.min(100, Math.round(cur.total / Math.max(1, maxAvail) * 100))) + '%';
    const fit = wrap.querySelector('[data-testid="alloc-gauge-fit"]');
    if (fit) {
      const over = cur.total > maxAvail + 1e-9;
      fit.textContent = over ? `+${fmt1(cur.total - maxAvail)}h 초과` : '가능 시간 안';
      fit.classList.toggle('over', over); fit.classList.toggle('ok', !over);
    }
    const note = wrap.querySelector('.asl-note');
    if (note) note.textContent = cur.custom ? '직접 조절 중 — 슬라이더 0.5h 단위 · 토글로 과목 끄기' : `등급 기반 자동 배분 (국·수 비중 ${cur.share}%) — 슬라이더로 직접 바꿀 수 있어요`;
    const autoBtn = wrap.querySelector('.asl-auto');
    if (autoBtn) autoBtn.classList.toggle('on', !!cur.custom);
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
     관리자 비밀번호 잠금(1105) — 로그인/회원가입 게이트는 제거(v10)
     ========================================================= */
  const ADMIN_SESS_KEY = 'curri_admin_unlocked';
  const ADMIN_PW_SHA256 = '47c5fbf51c636da0b48309ad799e2e4d0443b9c25b055c6b762d6b6f6d95fc52';
  function sha256Hex(text) {
    return new Promise((resolve) => {
      const fallback = () => {
        let h = 2166136261 >>> 0;
        const str = String(text);
        for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
        resolve('fnv_' + h.toString(16));
      };
      try {
        if (window.crypto && window.crypto.subtle && window.TextEncoder) {
          window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text)))
            .then((buf) => resolve(Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('')))
            .catch(fallback);
        } else fallback();
      } catch (e) { fallback(); }
    });
  }
  function openAdminModal() {
    if ($('#admin-pw-modal')) return;
    const div = document.createElement('div');
    div.id = 'admin-pw-modal'; div.className = 'pw-modal-back'; div.setAttribute('data-testid', 'admin-pw-modal');
    div.innerHTML = `<div class="pw-modal" role="dialog" aria-modal="true" aria-label="관리자 비밀번호 확인">
      <div class="pw-modal-title">관리자 확인</div>
      <p class="pw-modal-sub">관리자 탭은 비밀번호가 필요합니다.</p>
      <input type="password" id="admin-pw-input" class="pw-input" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="비밀번호" data-testid="admin-pw-input">
      <div class="pw-error" id="admin-pw-error" data-testid="admin-pw-error" hidden>비밀번호가 맞지 않아요.</div>
      <div class="pw-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-action="admin-pw-close" data-testid="admin-pw-close">취소</button>
        <button type="button" class="btn btn-primary btn-sm" data-action="admin-pw-submit" data-testid="admin-pw-submit">열기</button>
      </div>
    </div>`;
    document.body.appendChild(div);
    setTimeout(() => { const inp = $('#admin-pw-input'); if (inp) inp.focus(); }, 30);
  }
  function closeAdminModal() { const m = $('#admin-pw-modal'); if (m) m.remove(); }
  function requestAdminAccess() {
    try { if (sessionStorage.getItem(ADMIN_SESS_KEY) === '1') { state.view = 'admin'; saveState(); rerender(false); window.scrollTo(0, 0); return; } } catch (e) { /* ignore */ }
    openAdminModal();
  }
  async function submitAdminPassword() {
    const inp = $('#admin-pw-input');
    const pw = (inp && inp.value || '').trim();
    const hash = await sha256Hex(pw);
    if (hash === ADMIN_PW_SHA256 || (hash.indexOf('fnv_') === 0 && pw === '1105')) {
      try { sessionStorage.setItem(ADMIN_SESS_KEY, '1'); } catch (e) { /* ignore */ }
      closeAdminModal();
      state.view = 'admin'; saveState(); rerender(false); window.scrollTo(0, 0);
    } else {
      const err = $('#admin-pw-error');
      if (err) { err.textContent = '비밀번호가 맞지 않아요.'; err.hidden = false; }
      if (inp) { inp.value = ''; inp.focus(); }
    }
  }
  function jumpWeekQuarter(qid) {
    const flat = yearFlatWeeks();
    const f = flat.find((x) => x.qid === qid);
    if (!f) return;
    state.quarter = f.qid; state.subperiod = f.spid; state.weekIdx = f.weekIdx;
    state.weekManual = true;
    state.dayPicked = false; state.day = null;
    ensureValidDrill(); saveState();
    rerender(false); window.scrollTo(0, 0);
    toast(`${f.qid} ${Q_SHORT[f.qid]} · ${f.spLabel} ${f.weekNo}주차로 이동`, 1800);
  }
  function navWeek(dir) {
    const flat = yearFlatWeeks();
    if (!flat.length) return;
    let idx = flat.findIndex((x) => x.qid === state.quarter && x.spid === state.subperiod && x.weekIdx === state.weekIdx);
    if (idx < 0) idx = 0;
    const next = Math.max(0, Math.min(flat.length - 1, idx + dir));
    if (next === idx) return;
    const f = flat[next];
    state.quarter = f.qid; state.subperiod = f.spid; state.weekIdx = f.weekIdx;
    state.weekManual = true;
    state.dayPicked = false; state.day = null;
    ensureValidDrill(); saveState();
    if (state.view === 'weekly') { rerender(false); window.scrollTo(0, 0); }
    else rerender(true);
    toast(`${f.label}로 이동`, 1800);
  }

  /* =========================================================
     상단바
     ========================================================= */
  function renderTopbar() {
    const el = $('#topbar');
    const v = state.view;
    let inner;
    if (v === 'login') {
      inner = '';
    } else if (v === 'home') {
      inner = `<div class="topbar-inner">
        <div class="topbar-title home-brand" data-testid="topbar-home"><span class="brand-mark">${I.logo}</span>
          <span>고교 맞춤 커리큘럼<small>2028 통합형 수능 · 수능 1년</small></span>
        </div>
        <div class="topbar-right"><button class="topbar-admin" data-action="go-admin" data-testid="topbar-admin" aria-label="관리자 화면">관리자</button></div>
      </div>`;
    } else if (v === 'input') {
      inner = `<div class="topbar-inner">
        <div class="topbar-title" style="display:flex;align-items:center;gap:9px">
          <span class="brand-mark">${I.logo}</span>
          <button type="button" class="topbar-link" data-action="go-home" data-testid="topbar-home" aria-label="홈으로"><span>커리 진단<small>고교 맞춤 커리큘럼 · 수능 1년</small></span></button>
        </div>
        <div class="topbar-right"><button class="topbar-admin" data-action="go-admin" data-testid="topbar-admin" aria-label="관리자 화면">관리자</button></div>
      </div>`;
    } else if (v === 'analyzing' || v === 'steps') {
      inner = `<div class="topbar-inner"></div>`;
    } else if (v === 'admin') {
      inner = `<div class="topbar-inner">
        <button class="icon-btn" data-action="back" aria-label="뒤로 가기">${I.back}</button>
        <div class="topbar-title">관리자<small>DB 탐색 · 상태 보기 · 메모</small></div>
      </div>`;
    } else {
      const title = v === 'roadmap' ? '맞춤 학습 로드맵' : v === 'mock' ? '모고 관리' : '주간 체크리스트';
      const sub = summaryShortText();
      // v16 — 하단 탭(홈·플래너·진단·모고)이 있는 화면(weekly·mock)에서는 상단 왼쪽 뒤로가기를 뺀다.
      // (로드맵은 하단 탭이 없으므로 기존 뒤로가기 유지)
      const showBack = !(v === 'weekly' || v === 'mock');
      inner = `<div class="topbar-inner">
        ${showBack ? `<button class="icon-btn" data-action="back" data-testid="topbar-back" aria-label="뒤로 가기">${I.back}</button>` : ''}
        <button type="button" class="topbar-title topbar-link" data-action="go-home" data-testid="topbar-home" aria-label="홈으로">${title}<small>${esc(sub)}</small></button>
        <div class="topbar-right">
        <button class="topbar-admin" data-action="go-admin" data-testid="topbar-admin" aria-label="관리자 화면">관리자</button>
        ${v !== 'mock' ? `<button class="topbar-paid ${state.paidPreview ? 'on' : ''}" data-action="toggle-paid" aria-pressed="${state.paidPreview}" title="유료 전환 미리보기">
          <span>유료 미리보기</span><span class="switch ${state.paidPreview ? 'on' : ''}"></span>
        </button>
        <button class="topbar-print" data-action="print">${I.print}<span class="tpl-text">PDF 요약</span></button>` : ''}
        </div>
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
     VIEW: home (v15 벤토 클린 — D-day · 진단하기 · 플래너 · 모고 관리 · 연간/밀림/스트릭)
     ========================================================= */
  const EXAM_DATE = { y: 2027, m: 10, d: 18, label: '2027년 11월 18일 (목) 예정' };
  function ddayInfo(now) {
    const src = now || new Date();
    const today = new Date(src.getFullYear(), src.getMonth(), src.getDate());
    const exam = new Date(EXAM_DATE.y, EXAM_DATE.m, EXAM_DATE.d);
    const days = Math.round((exam - today) / 86400000);
    const label = days > 0 ? `D-${days}` : days === 0 ? 'D-DAY' : `D+${-days}`;
    return { days, label, exam, today };
  }
  const MOCK_STORE_KEY = 'curri_mocks_v1';
  function loadMocks() {
    try {
      const a = JSON.parse(localStorage.getItem(MOCK_STORE_KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }
  function saveMocks(arr) {
    try { localStorage.setItem(MOCK_STORE_KEY, JSON.stringify(arr)); } catch (e) { /* ignore */ }
  }
  function mockSorted() {
    return loadMocks().slice().sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')) || ((a.createdAt || 0) - (b.createdAt || 0)));
  }
  const MOCK_SUBJ_KEYS = ['korean', 'math', 'english', 'social', 'science'];
  const MOCK_SUBJ_LABEL = { korean: '국어', math: '수학', english: '영어', social: '통합사회', science: '통합과학' };
  const MOCK_PRESETS = ['3월 학평', '4월 학평', '6월 모평', '7월 학평', '하반기 모평(8월 말)', '10월 학평', '사설 실모'];
  const MOCK_REASONS = ['실수·계산', '시간 부족', '개념·이해 부족', '독해·자료 미숙', '컨디션·긴장'];
  function mockLatestBadge() {
    const arr = mockSorted();
    if (!arr.length) return { has: false, name: '기록 0건 · 첫 모고 추가', stat: '추이 그래프 · 이유별 분석', trend: '', trendDir: '' };
    const last = arr[arr.length - 1];
    const prev = arr.length > 1 ? arr[arr.length - 2] : null;
    let trend = '', trendDir = '';
    for (const k of MOCK_SUBJ_KEYS) {
      const g = last.scores && last.scores[k] ? Number(last.scores[k].grade) : 0;
      if (!g) continue;
      const pg = prev && prev.scores && prev.scores[k] ? Number(prev.scores[k].grade) : 0;
      if (pg) {
        const d = g - pg; // 등급 숫자가 작아지면 상승
        if (d < 0) { trend = `${MOCK_SUBJ_LABEL[k]} ↑${-d}`; trendDir = 'up'; }
        else if (d > 0) { trend = `${MOCK_SUBJ_LABEL[k]} ↓${d}`; trendDir = 'down'; }
        else { trend = `${MOCK_SUBJ_LABEL[k]} −`; trendDir = 'flat'; }
        break;
      }
    }
    const gradeBits = MOCK_SUBJ_KEYS.map((k) => (last.scores && last.scores[k] && last.scores[k].grade ? `${MOCK_SUBJ_LABEL[k]} ${last.scores[k].grade}` : null)).filter(Boolean).slice(0, 2).join(' · ');
    return {
      has: true,
      name: `${last.name || '모고'} · ${String(last.date || '').slice(5)}`,
      stat: gradeBits || '기록됨',
      trend, trendDir
    };
  }
  function mockAdjustNoticeHTML() {
    const a = state.mockAdjust;
    if (!a || !a.active) return '';
    return `<div class="mock-adjust-bar" data-testid="mock-adjust-bar">
      <span class="mab-badge">모고 분석 반영됨</span>
      <span class="mab-text" data-testid="mock-adjust-text">${esc(a.summary || '')}</span>
      <button type="button" class="mab-undo" data-action="mock-undo-adjust" data-testid="mock-adjust-undo">되돌리기</button>
    </div>`;
  }
  /* =========================================================
     v17 — 목표 대학 설정: 메인 홈 D-day 카드 컬러 배너 + 대학 프리셋/직접 입력 시트
     · localStorage `curri_goal_univ_v1` · 외부 이미지 없이 자체 SVG 실드/워터마크만 사용
     ========================================================= */
  const GOAL_UNIV_KEY = 'curri_goal_univ_v1';
  const UNIV_DEFAULT_COLOR = '#1E40AF';
  const UNIV_PRESETS = [
    { id: 'snu', name: '서울대학교', short: 'SNU', color: '#0F0F70', logo: 'assets/univ/snu.svg' },
    { id: 'yonsei', name: '연세대학교', short: 'YONSEI', color: '#003876', logo: 'assets/univ/yonsei.png' },
    { id: 'korea', name: '고려대학교', short: 'KOREA UNIV.', color: '#862633', logo: 'assets/univ/korea.svg' },
    { id: 'kaist', name: 'KAIST', short: 'KAIST', color: '#004191', logo: 'assets/univ/kaist.svg' },
    { id: 'postech', name: 'POSTECH', short: 'POSTECH', color: '#C80150', logo: 'assets/univ/postech.png' },
    { id: 'sogang', name: '서강대학교', short: 'SOGANG', color: '#B00020', logo: 'assets/univ/sogang.png' },
    { id: 'skku', name: '성균관대학교', short: 'SKKU', color: '#0C4F38', logo: 'assets/univ/skku.png' },
    { id: 'hanyang', name: '한양대학교', short: 'HANYANG', color: '#0E4A84', logo: 'assets/univ/hanyang.png' },
    { id: 'cau', name: '중앙대학교', short: 'CAU', color: '#1B4E9B', logo: 'assets/univ/cau.svg' },
    { id: 'khu', name: '경희대학교', short: 'KHU', color: '#8C1D28', logo: 'assets/univ/khu.png' },
    { id: 'hufs', name: '한국외국어대학교', short: 'HUFS', color: '#005F6A', logo: 'assets/univ/hufs.svg' },
    { id: 'uos', name: '서울시립대학교', short: 'UOS', color: '#004F9F', logo: 'assets/univ/uos.svg' },
    { id: 'konkuk', name: '건국대학교', short: 'KONKUK', color: '#036B3F', logo: 'assets/univ/konkuk.png' },
    { id: 'dongguk', name: '동국대학교', short: 'DONGGUK', color: '#CB6015', logo: 'assets/univ/dongguk.png' },
    { id: 'pnu', name: '부산대학교', short: 'PNU', color: '#0056A3', logo: 'assets/univ/pnu.svg' },
    { id: 'knu', name: '경북대학교', short: 'KNU', color: '#C8102E', logo: 'assets/univ/knu.png' },
    { id: 'ewha', name: '이화여자대학교', short: 'EWHA', color: '#00664F', logo: 'assets/univ/ewha.png' }
  ];
  let goalUniv = null;
  let goalSheet = null;
  /* v19 — 17개 대학 공식 학과·학부 목록(data/univ_departments.json): 부트에서 병렬 로드 + 시트 열 때 지연 로드 */
  let UNIV_DEPT_DB = null;
  let univDeptPromise = null;
  let univDeptFailed = false;
  function loadUnivDepts() {
    if (UNIV_DEPT_DB) return Promise.resolve(UNIV_DEPT_DB);
    if (univDeptPromise) return univDeptPromise;
    univDeptFailed = false;
    univDeptPromise = fetch('./data/univ_departments.json', { cache: 'no-cache' })
      .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then((d) => {
        UNIV_DEPT_DB = (d && d.universities && typeof d.universities === 'object') ? d.universities : {};
        return UNIV_DEPT_DB;
      })
      .catch(() => { univDeptFailed = true; univDeptPromise = null; return null; });
    return univDeptPromise;
  }
  function univDeptList(uid) {
    const u = UNIV_DEPT_DB && UNIV_DEPT_DB[uid];
    if (!u || !Array.isArray(u.colleges)) return null;
    const items = [];
    u.colleges.forEach((c) => {
      (c.departments || []).forEach((d) => items.push({ dept: String(d), college: String(c.college || '') }));
    });
    return items;
  }
  const HANGUL_CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  function chosungOf(str) {
    let out = '';
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      if (c >= 0xAC00 && c <= 0xD7A3) out += HANGUL_CHO.charAt(Math.floor((c - 0xAC00) / 588));
      else out += s.charAt(i);
    }
    return out;
  }
  function deptMatches(dept, q) {
    const nq = String(q || '').trim().toLowerCase().replace(/\s+/g, '');
    if (!nq) return true;
    const norm = String(dept || '').toLowerCase().replace(/\s+/g, '');
    if (norm.indexOf(nq) >= 0) return true;
    if (/[ㄱ-ㅎ]/.test(nq)) return chosungOf(norm).indexOf(nq) >= 0;
    return false;
  }
  function goalDeptInList(uid, dept) {
    const items = univDeptList(uid);
    if (!items || !dept) return false;
    for (let i = 0; i < items.length; i++) if (items[i].dept === dept) return true;
    return false;
  }
  function goalSheetDept(g) {
    if (!g) return '';
    if (g.sel === 'custom') return String(g.deptCustom || '');
    if (g.deptMode === 'custom') return String(g.deptCustom || '');
    if (g.deptSel) return String(g.deptSel);
    if (g.deptPending) return String(g.deptPending);
    if (g.sel && !univDeptList(g.sel)) return String(g.deptCustom || ''); /* v19 — 목록 로드 실패 시 직접 입력 폴백 */
    return '';
  }
  function univLighten(hex, amt) {
    const m = /^#?([0-9a-fA-F]{6})$/.exec(String(hex || ''));
    if (!m) return '#2F4BB5';
    const n = parseInt(m[1], 16);
    const f = (c) => Math.round(c + (255 - c) * amt);
    return '#' + [f((n >> 16) & 255), f((n >> 8) & 255), f(n & 255)].map((c) => c.toString(16).padStart(2, '0')).join('');
  }
  function customUnivShort(name) {
    const s = String(name || '').trim();
    const latin = (s.match(/[A-Za-z]/g) || []).join('').toUpperCase();
    if (latin.length >= 2) return latin.slice(0, 12);
    const compact = s.replace(/\s+/g, '');
    return (compact || 'MY UNIV.').slice(0, 6);
  }
  function univById(id) { return UNIV_PRESETS.filter((p) => p.id === id)[0] || null; }
  function loadGoalUniv() {
    try {
      const raw = localStorage.getItem(GOAL_UNIV_KEY);
      if (!raw) { goalUniv = null; return; }
      const o = JSON.parse(raw);
      if (!o || typeof o !== 'object' || !o.name) { goalUniv = null; return; }
      const id = String(o.id || 'custom');
      const pre = univById(id);
      goalUniv = {
        id: pre ? pre.id : 'custom',
        name: String(o.name).slice(0, 24),
        short: (pre ? pre.short : String(o.short || customUnivShort(o.name))).slice(0, 16),
        color: pre ? pre.color : (/^#[0-9a-fA-F]{6}$/.test(o.color || '') ? o.color : UNIV_DEFAULT_COLOR),
        dept: String(o.dept || '').slice(0, 40)
      };
    } catch (e) { goalUniv = null; }
  }
  function saveGoalUniv() {
    try {
      if (goalUniv) localStorage.setItem(GOAL_UNIV_KEY, JSON.stringify(goalUniv));
      else localStorage.removeItem(GOAL_UNIV_KEY);
    } catch (e) { /* 저장 막혀도 화면은 돌아감 */ }
  }
  function univWatermarkSize(short) {
    const n = String(short || '').length;
    return n <= 4 ? 84 : n <= 6 ? 66 : n <= 9 ? 52 : 42;
  }
  function univCrestSVG(u) {
    const ch = (String(u.short || u.name || 'U').trim().charAt(0) || 'U').toUpperCase();
    return `<svg viewBox="0 0 64 74" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true">
      <path d="M32 3 L59 12 V35 C59 51 47 63 32 71 C17 63 5 51 5 35 V12 Z" fill="rgba(255,255,255,.07)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M32 10 L52 17 V35 C52 47 43 57 32 63 C21 57 12 47 12 35 V17 Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2.5"/>
      <circle cx="32" cy="19" r="2.4" fill="currentColor"/>
      <text x="32" y="45" text-anchor="middle" font-size="23" font-weight="800" font-family="Georgia, 'Times New Roman', serif" fill="currentColor">${esc(ch)}</text>
    </svg>`;
  }
  /* v18 — 실제 대학 로고(assets/univ/*) 렌더링 헬퍼. 로고가 없거나 실패하면 기존 실드로 폴백. */
  function univLogoOf(u) {
    const p = u && univById(u.id);
    return (p && p.logo) ? p.logo : '';
  }
  function univPickLogoHTML(p) {
    if (!p.logo) return `<span class="gs-dot" style="background:${p.color}"></span>`;
    return `<span class="gs-logo" data-logo="${esc(p.id)}"><img src="${esc(p.logo)}" alt="" draggable="false" loading="lazy" onerror="this.style.display='none';this.parentNode.classList.add('broken')"></span>`;
  }
  function univBadgeHTML(u) {
    const logo = univLogoOf(u);
    const fb = `<span class="bd-univ-fb" data-testid="home-goal-crest">${univCrestSVG(u)}</span>`;
    if (logo) {
      return `<div class="bd-univ-badge" data-testid="home-goal-logo">
          <img class="bd-univ-logo" data-testid="home-goal-logo-img" src="${esc(logo)}" alt="" draggable="false" onerror="this.parentNode.classList.add('fallback');this.remove()">
          ${fb}
        </div>`;
    }
    return `<div class="bd-univ-badge fallback" data-testid="home-goal-logo">${fb}</div>`;
  }
  function univGhostHTML(u) {
    const logo = univLogoOf(u);
    if (!logo) return '';
    return `<span class="bd-univ-ghost" data-testid="home-goal-ghost"><img src="${esc(logo)}" alt="" draggable="false"></span>`;
  }
  function goalUnivRowHTML() {
    if (!goalUniv) {
      return `<button type="button" class="bd-goal-btn" data-action="goal-open" data-testid="home-goal-set">
        <span class="bdg-plus" aria-hidden="true">+</span><span>목표 대학 설정</span>
      </button>`;
    }
    const full = `${goalUniv.name}${goalUniv.dept ? ' ' + goalUniv.dept : ''}`;
    const logo = univLogoOf(goalUniv);
    const lead = logo
      ? `<span class="bdg-logo" data-testid="home-goal-bar-logo"><img src="${esc(logo)}" alt="" draggable="false" onerror="this.style.display='none';this.parentNode.classList.add('broken')"></span>`
      : `<span class="bdg-emoji" aria-hidden="true">🎯</span>`;
    return `<div class="bd-goal-bar" data-testid="home-goal-bar">
      <button type="button" class="bdg-main" data-action="goal-open" data-testid="home-goal-change">
        ${lead}
        <span class="bdg-name" data-testid="home-goal-name" title="${esc(full)}">${esc(full)}</span>
        <span class="bdg-change">변경</span>
      </button>
      <button type="button" class="bdg-clear" data-action="goal-clear" data-testid="home-goal-clear">설정 해제</button>
    </div>`;
  }
  function goalCollegeChipsHTML(uid, g) {
    const items = univDeptList(uid) || [];
    const cols = [];
    items.forEach((it) => { if (it.college && cols.indexOf(it.college) < 0) cols.push(it.college); });
    const chip = (label, val, tid) => `<button type="button" class="gs-chip${g.deptCollege === val ? ' on' : ''}" data-action="goal-college" data-college="${esc(val)}" data-testid="${tid}" aria-pressed="${g.deptCollege === val}">${esc(label)}</button>`;
    return chip('전체', '전체', 'goal-college-all') + cols.map((c) => chip(c, c, 'goal-college-chip')).join('');
  }
  function goalDeptCurrentHTML(g) {
    if (g.deptSel) {
      return `<div class="gs-dept-current has" data-testid="goal-dept-current">
        <span class="gs-dc-tx">선택: <b data-testid="goal-dept-current-name">${esc(g.deptSel)}</b></span>
        <button type="button" class="gs-dc-none" data-action="goal-dept-clear" data-testid="goal-dept-none">선택 안 함</button>
      </div>`;
    }
    return `<div class="gs-dept-current" data-testid="goal-dept-current"><span class="gs-dc-tx muted">아직 학과를 고르지 않았어요</span></div>`;
  }
  function goalDeptBodyHTML(uid, g) {
    const items = univDeptList(uid) || [];
    const q = String(g.deptQ || '').trim();
    const col = g.deptCollege || '전체';
    let rows;
    if (q) rows = items.filter((it) => deptMatches(it.dept, q));
    else if (col !== '전체') rows = items.filter((it) => it.college === col);
    else rows = items;
    const showCol = !!q || col === '전체';
    const countText = q ? `검색 결과 ${rows.length}개` : (col !== '전체' ? `${col} · ${rows.length}개` : `전체 ${rows.length}개`);
    if (!rows.length) {
      return `<div class="gs-dept-count" data-testid="goal-dept-count">${esc(countText)}</div>
        <div class="gs-dept-empty" data-testid="goal-dept-empty">검색 결과가 없어요. 다른 검색어를 쓰거나 <b>직접 입력</b>으로 적어 주세요.</div>`;
    }
    const list = rows.map((it) => {
      const on = g.deptSel === it.dept;
      return `<button type="button" class="gs-dept-item${on ? ' on' : ''}" data-action="goal-dept-pick" data-dept="${esc(it.dept)}" data-testid="goal-dept-item" aria-pressed="${on}">
          <span class="gs-di-name">${esc(it.dept)}</span>${showCol ? `<span class="gs-di-col">${esc(it.college)}</span>` : ''}
        </button>`;
    }).join('');
    return `<div class="gs-dept-count" data-testid="goal-dept-count">${esc(countText)}</div>
      <div class="gs-dept-list" data-testid="goal-dept-list" role="group" aria-label="학과 목록">${list}</div>`;
  }
  function goalDeptPickerHTML(uid, g) {
    const items = univDeptList(uid);
    const customOn = g.deptMode === 'custom';
    const head = `<div class="gs-dept-head">
        <span class="gs-label" id="goal-dept-label">학과·학부 (선택)</span>
        <button type="button" class="gs-mode-btn${customOn ? ' on' : ''}" data-action="goal-dept-mode" data-mode="${customOn ? 'list' : 'custom'}" data-testid="goal-dept-mode" aria-pressed="${customOn}">${customOn ? '목록에서 선택' : '직접 입력'}</button>
      </div>`;
    if (customOn) {
      return `<div class="gs-dept gs-dept-picker" data-testid="goal-dept-picker">
        ${head}
        <input type="text" id="goal-dept-input" class="gs-input" data-testid="goal-dept-input" maxlength="40" autocomplete="off" placeholder="예: 기계공학부 · 자유전공학부" value="${esc(g.deptCustom || '')}">
      </div>`;
    }
    if (!items) {
      if (!univDeptFailed && !UNIV_DEPT_DB) {
        return `<div class="gs-dept gs-dept-picker" data-testid="goal-dept-picker">${head}<div class="gs-dept-loading" data-testid="goal-dept-loading">학과 목록 불러오는 중…</div></div>`;
      }
      return `<div class="gs-dept gs-dept-picker" data-testid="goal-dept-picker">
        ${head}
        <div class="gs-dept-note" data-testid="goal-dept-fallback-note">학과 목록을 불러오지 못했어요. 직접 입력해 주세요.</div>
        <input type="text" id="goal-dept-input" class="gs-input" data-testid="goal-dept-input" maxlength="40" autocomplete="off" placeholder="예: 기계공학부" value="${esc(g.deptCustom || '')}">
      </div>`;
    }
    return `<div class="gs-dept gs-dept-picker" data-testid="goal-dept-picker">
      ${head}
      <input type="search" id="goal-dept-search" class="gs-input gs-search" data-testid="goal-dept-search" autocomplete="off" enterkeyhint="search" aria-labelledby="goal-dept-label" placeholder="학과 검색 — 예: 기계, 컴퓨터, 의예, ㄱㄱ" value="${esc(g.deptQ || '')}">
      <div class="gs-college-chips" id="goal-college-chips" data-testid="goal-college-chips" role="group" aria-label="단과대 필터">${goalCollegeChipsHTML(uid, g)}</div>
      <div id="goal-dept-current-host">${goalDeptCurrentHTML(g)}</div>
      <div class="gs-dept-body" id="goal-dept-body" data-testid="goal-dept-body">${goalDeptBodyHTML(uid, g)}</div>
    </div>`;
  }
  function goalSheetHTML() {
    const g = goalSheet || { sel: null, customName: '', deptSel: '', deptCustom: '', deptMode: 'list', deptQ: '', deptCollege: '전체', gridOpen: true };
    const pre = g.sel && g.sel !== 'custom' ? univById(g.sel) : null;
    const customOn = g.sel === 'custom';
    const gridOpen = !g.sel || !!g.gridOpen;
    const cards = UNIV_PRESETS.map((p) => `<button type="button" class="gs-pick${g.sel === p.id ? ' on' : ''}" data-action="goal-pick" data-id="${p.id}" data-testid="goal-pick-${p.id}" aria-pressed="${g.sel === p.id}">
        ${univPickLogoHTML(p)}
        <span class="gs-nm">${esc(p.name)}</span>
        <span class="gs-ab" style="color:${p.color}">${esc(p.short)}</span>
      </button>`).join('');
    const gridHTML = `<div class="gs-grid" role="group" aria-label="대학 선택" data-testid="goal-grid"${gridOpen ? '' : ' hidden'}>
          ${cards}
          <button type="button" class="gs-pick gs-custom-pick${customOn ? ' on' : ''}" data-action="goal-pick" data-id="custom" data-testid="goal-pick-custom" aria-pressed="${customOn}">
            <span class="gs-logo gs-logo-plus" style="color:${UNIV_DEFAULT_COLOR}" aria-hidden="true">+</span>
            <span class="gs-nm">직접 입력</span>
            <span class="gs-ab" style="color:${UNIV_DEFAULT_COLOR}">MY UNIV.</span>
          </button>
        </div>`;
    const selRow = !gridOpen ? `<div class="gs-selected" data-testid="goal-selected">
          ${pre ? univPickLogoHTML(pre) : `<span class="gs-logo gs-logo-plus" style="color:${UNIV_DEFAULT_COLOR}" aria-hidden="true">+</span>`}
          <span class="gs-sel-tx"><span class="gs-sel-k">${pre ? '선택한 대학' : '직접 입력'}</span><b class="gs-sel-nm" data-testid="goal-selected-name">${esc(pre ? pre.name : (g.customName || '대학명을 입력해 주세요'))}</b></span>
          <button type="button" class="gs-mode-btn" data-action="goal-grid-open" data-testid="goal-grid-open">대학 변경</button>
        </div>` : '';
    let deptBox = '';
    if (!gridOpen || !g.sel) {
      if (customOn) {
        deptBox = `<div class="gs-dept">
          <label class="gs-label" for="goal-dept-input">학과·목표 (선택)</label>
          <input type="text" id="goal-dept-input" class="gs-input" data-testid="goal-dept-input" maxlength="40" autocomplete="off" placeholder="예: 기계공학부" value="${esc(g.deptCustom || '')}">
        </div>`;
      } else if (pre) {
        deptBox = goalDeptPickerHTML(pre.id, g);
      } else {
        deptBox = `<div class="gs-dept-hint" data-testid="goal-dept-hint">대학을 고르면 그 대학의 공식 학과·학부 목록에서 고를 수 있어요.</div>`;
      }
    }
    return `<div class="goal-back" id="goal-back" data-goalback="1" data-testid="goal-back">
      <div class="goal-sheet" role="dialog" aria-modal="true" aria-label="목표 대학 설정" data-testid="goal-sheet">
        <div class="gs-head">
          <div class="gs-headtx"><b class="gs-title">목표 대학 설정</b><span class="gs-sub">고르면 수능 D-day 카드가 그 대학 컬러 배너로 바뀌어요.</span></div>
          <button type="button" class="gs-x" data-action="goal-close" data-testid="goal-close" aria-label="닫기">✕</button>
        </div>
        ${gridHTML}
        ${selRow}
        ${customOn && !gridOpen ? `<div class="gs-custom" data-testid="goal-custom-box">
          <label class="gs-label" for="goal-name-input">대학명</label>
          <input type="text" id="goal-name-input" class="gs-input" data-testid="goal-name-input" maxlength="24" autocomplete="off" placeholder="예: 한국해양대학교" value="${esc(g.customName || '')}">
        </div>` : ''}
        ${deptBox}
        <div class="gs-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="goal-close" data-testid="goal-cancel">취소</button>
          <button type="button" class="btn btn-primary btn-sm" data-action="goal-save" data-testid="goal-save">이 배너로 설정</button>
        </div>
      </div>
    </div>`;
  }
  function captureGoalSheetInputs() {
    if (!goalSheet) return;
    const nameEl = $('#goal-name-input'); if (nameEl) goalSheet.customName = nameEl.value;
    const deptEl = $('#goal-dept-input'); if (deptEl) goalSheet.deptCustom = deptEl.value;
    const qEl = $('#goal-dept-search'); if (qEl) goalSheet.deptQ = qEl.value;
  }
  function refreshGoalDeptBody() {
    if (!goalSheet || !goalSheet.sel || goalSheet.sel === 'custom') return;
    const uid = goalSheet.sel;
    const chips = $('#goal-college-chips'); if (chips) chips.innerHTML = goalCollegeChipsHTML(uid, goalSheet);
    const cur = $('#goal-dept-current-host'); if (cur) cur.innerHTML = goalDeptCurrentHTML(goalSheet);
    const body = $('#goal-dept-body'); if (body) body.innerHTML = goalDeptBodyHTML(uid, goalSheet);
  }
  function openGoalSheet() {
    const isPreset = goalUniv && univById(goalUniv.id);
    const sel = goalUniv ? (isPreset ? goalUniv.id : 'custom') : null;
    const savedDept = goalUniv ? String(goalUniv.dept || '') : '';
    goalSheet = {
      sel,
      customName: goalUniv && !isPreset ? goalUniv.name : '',
      deptSel: '', deptCustom: '', deptMode: 'list', deptQ: '', deptCollege: '전체', deptPending: '',
      gridOpen: !sel
    };
    if (sel === 'custom') {
      goalSheet.deptCustom = savedDept;
    } else if (sel && savedDept) {
      if (univDeptList(sel)) {
        if (goalDeptInList(sel, savedDept)) goalSheet.deptSel = savedDept;
        else { goalSheet.deptCustom = savedDept; goalSheet.deptMode = 'custom'; }
      } else {
        goalSheet.deptPending = savedDept; goalSheet.deptCustom = savedDept;
      }
    }
    renderGoalSheet();
  }
  function closeGoalSheet() {
    goalSheet = null;
    const h = $('#goal-sheet-host');
    if (h) h.innerHTML = '';
  }
  function renderGoalSheet() {
    if (!goalSheet) return;
    if (goalSheet.deptPending && goalSheet.sel && goalSheet.sel !== 'custom' && univDeptList(goalSheet.sel)) {
      const pd = goalSheet.deptPending; goalSheet.deptPending = '';
      if (goalDeptInList(goalSheet.sel, pd)) { goalSheet.deptSel = pd; goalSheet.deptCustom = ''; goalSheet.deptMode = 'list'; }
      else { goalSheet.deptCustom = pd; goalSheet.deptMode = 'custom'; }
    }
    let host = $('#goal-sheet-host');
    if (!host) { host = document.createElement('div'); host.id = 'goal-sheet-host'; document.body.appendChild(host); }
    const prevSheet = host.querySelector('.goal-sheet');
    const prevScroll = prevSheet ? prevSheet.scrollTop : 0;
    host.innerHTML = goalSheetHTML();
    const sheetEl = host.querySelector('.goal-sheet');
    if (sheetEl && prevScroll) sheetEl.scrollTop = prevScroll;
    const needLoad = goalSheet.sel && goalSheet.sel !== 'custom' && !UNIV_DEPT_DB && !univDeptList(goalSheet.sel) && !univDeptFailed && goalSheet.deptMode !== 'custom';
    if (needLoad) loadUnivDepts().then(() => { if (goalSheet) renderGoalSheet(); });
  }
  function saveGoalFromSheet() {
    if (!goalSheet) return;
    captureGoalSheetInputs();
    const dept = String(goalSheetDept(goalSheet) || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    if (goalSheet.sel === 'custom') {
      const name = String(goalSheet.customName || '').trim().replace(/\s+/g, ' ');
      if (!name) { toast('대학명을 입력해 주세요.'); const nameEl = $('#goal-name-input'); if (nameEl) nameEl.focus(); return; }
      goalUniv = { id: 'custom', name: name.slice(0, 24), short: customUnivShort(name), color: UNIV_DEFAULT_COLOR, dept };
    } else if (goalSheet.sel) {
      const p = univById(goalSheet.sel);
      if (!p) { toast('대학을 하나 골라 주세요.'); return; }
      goalUniv = { id: p.id, name: p.name, short: p.short, color: p.color, dept };
    } else {
      toast('대학을 하나 골라 주세요.'); return;
    }
    saveGoalUniv();
    closeGoalSheet();
    rerender(true);
    toast('목표 대학 배너를 설정했어요.', 2200);
  }
  function renderHome() {
    const now = new Date();
    const dd = ddayInfo(now);
    const diagnosed = !!state.flowDone;
    let s = null;
    try { s = todaySnapshot(); } catch (e) { s = null; }
    const annual = annualProgress();
    const streak = studyStreak();
    const latest = mockLatestBadge();
    const missN = s ? (s.misses || 0) : 0;
    const partN = s ? (s.partials || 0) : 0;
    const shiftNormal = (missN + partN) === 0;
    const cp = calendarPosition(now);
    const weekBadge = s ? s.weekLabel : `${cp.quarter} · ${Q_SHORT[cp.quarter]}`;
    const plannerStat = s ? `오늘 ${fmt1(s.totalH)}h · 완료 ${fmt1(s.doneH)}h · ✕${missN}${partN ? ` △${partN}` : ''}` : '오늘 체크리스트 열기';
    const gu = goalUniv;
    const heroVars = gu ? ` style="--uv:${esc(gu.color)};--uv-l:${esc(univLighten(gu.color, 0.16))}"` : '';
    const heroArt = gu ? `<div class="bd-univ-art" aria-hidden="true">
          <span class="bd-univ-wm" data-testid="home-goal-watermark" style="font-size:${univWatermarkSize(gu.short)}px">${esc(gu.short)}</span>
          ${univGhostHTML(gu)}
          ${univBadgeHTML(gu)}
        </div>` : '';

    let summaryHTML = '';
    if (diagnosed && s) {
      summaryHTML = `<div class="home-summary bento-summary" data-testid="home-summary">
        <div class="hs-top"><span class="hs-dot"></span><b data-testid="home-summary-when">${esc(s.weekLabel)}</b><span class="hs-badge" data-testid="home-summary-grade">${esc(GRADE_LABEL[state.form.grade])} · ${esc(platformShortText('·'))}</span></div>
        <div class="hs-stats">
          <div class="hs-stat"><span>오늘 공부</span><b data-testid="home-today-hours">${fmt1(s.totalH)}h</b></div>
          <div class="hs-stat"><span>완료</span><b data-testid="home-today-done">${fmt1(s.doneH)}h</b></div>
          <div class="hs-stat"><span>✕ 순연</span><b data-testid="home-carry-count">${missN}건</b></div>
        </div>
        <div class="home-chips" data-testid="home-chips">
          <span class="hc-chip">오늘 할 일 <b data-testid="home-today-count">${s.itemCount}개</b></span>
          <span class="hc-chip">연속 학습 <b data-testid="home-streak">${streak}일</b></span>
          <span class="hc-chip ${shiftNormal ? 'ok' : 'amber'}" data-testid="home-shift-chip">${shiftNormal ? '✓ 밀림 없음' : `✕ ${missN} · △ ${partN}`}</span>
        </div>
      </div>`;
    } else {
      summaryHTML = `<div class="home-summary bento-summary pre" data-testid="home-summary">
        <div class="hs-top"><span class="hs-dot"></span><b>아직 진단 전이에요</b></div>
        <div class="hs-pre-text">진단하면 내 등급·강사 기준으로 바로 맞아요. 지금도 기본 추천 플랜으로 플래너를 쓸 수 있어요.</div>
      </div>`;
    }

    $('#main').innerHTML = `
      <div class="home-wrap bento" data-testid="home">
        <section class="bento-dday${gu ? ' has-univ' : ''}" data-testid="home-hero"${heroVars}>
          ${heroArt}
          <div class="bd-top">
            <span class="home-today" data-testid="home-today">${esc(fullDateText(now))}</span>
            <span class="home-pill">2028 통합형 수능</span>
          </div>
          <div class="bd-main" data-testid="home-dday">
            <div class="bd-left">
              <span class="bd-k">2028학년도 수능까지</span>
              <span class="bd-date" data-testid="home-dday-date">${esc(EXAM_DATE.label)}</span>
            </div>
            <span class="home-dday-num" data-testid="home-dday-badge">${esc(dd.label)}</span>
          </div>
          <div class="bd-bottom">
            <span class="bd-weekpill" data-testid="home-week-badge">${esc(weekBadge)}</span>
            <div class="bd-annual">
              <div class="bd-annual-head"><span>연간 완주율</span><b data-testid="home-annual-pct">${annual.pct}%</b></div>
              <div class="bd-annual-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${annual.pct}"><i style="width:${annual.pct}%"></i></div>
              <span class="bd-annual-sub" data-testid="home-annual-count">완료 ${fmtN(annual.done)} / 전체 ${annual.total}강</span>
            </div>
          </div>
        </section>
        ${goalUnivRowHTML()}

        <div class="bento-actions">
          <button type="button" class="bento-tile primary" data-action="go-input" data-testid="home-start">
            <span class="bt-ico">${I.insight}</span>
            <span class="bt-body"><span class="bt-title">진단하기</span><span class="bt-sub">등급·플랫폼 넣고 1년 커리 받기</span></span>
            <span class="bt-arrow">${I.arrow}</span>
          </button>
          <div class="bento-two">
            <button type="button" class="bento-tile" data-action="go-weekly" data-testid="home-planner">
              <span class="bt-top"><span class="bt-ico blue">${I.cal}</span><span class="bt-title">플래너</span></span>
              <span class="bt-sub">오늘 체크리스트</span>
              <span class="bt-stat" data-testid="home-planner-stat">${esc(plannerStat)}</span>
            </button>
            <button type="button" class="bento-tile" data-action="go-mock" data-testid="home-mock">
              <span class="bt-top"><span class="bt-ico mint">${I.chart.replace('<svg', '<svg style="stroke:#10B981"')}</span><span class="bt-title">모고 관리</span></span>
              <span class="bt-sub" data-testid="home-mock-sub">${esc(latest.name)}</span>
              <span class="bt-stat" data-testid="home-mock-stat">${esc(latest.stat)}</span>
              ${latest.trend ? `<span class="bt-trend ${latest.trendDir}" data-testid="home-mock-trend">${esc(latest.trend)}</span>` : ''}
            </button>
          </div>
        </div>

        ${mockAdjustNoticeHTML()}
        ${summaryHTML}

        <div class="bento-stats">
          <div class="bento-stat" data-testid="home-stat-annual"><span class="bs-k">연간 진행</span><b class="bs-v" data-testid="home-annual-stat">${annual.pct}%</b><span class="bs-s">완료 ${fmtN(annual.done)} / ${annual.total}강</span></div>
          <div class="bento-stat" data-testid="home-stat-shift"><span class="bs-k">밀림 현황</span><b class="bs-v ${shiftNormal ? 'mint' : 'amber'}" data-testid="home-shift-status">${shiftNormal ? '일정 정상' : `✕ ${missN} · △ ${partN}`}</b><span class="bs-s">${shiftNormal ? '밀린 일정 없음' : (s && s.totalMiss ? `누적 ✕ ${s.totalMiss}건` : '이번 주 기준')}</span></div>
          <div class="bento-stat" data-testid="home-stat-streak"><span class="bs-k">연속 기록</span><b class="bs-v" data-testid="home-streak-days">${streak}일 연속</b><span class="bs-s">${streak > 0 ? '오늘도 이어서' : '첫 체크로 시작'}</span></div>
        </div>
        <div class="home-foot">기준 2028학년도 통합형 수능(2027-11-18 예정) · 2022 개정 · 2026-12-24 확인 기준</div>
      </div>`;
  }
  function renderBottomNav() {
    const el = $('#bottomnav');
    if (!el) return;
    const v = state.view;
    const show = ['home', 'weekly', 'mock', 'input'].indexOf(v) >= 0;
    el.hidden = !show;
    if (!show) { el.innerHTML = ''; return; }
    /* v17 — 하단 탭 순서: 홈 · 플래너 · 진단 · 모고 (모고 ↔ 진단 위치 교체) */
    const items = [
      ['home', '홈', I.logo, 'go-home', 'bottom-nav-home'],
      ['weekly', '플래너', I.cal, 'go-weekly', 'bottom-nav-weekly'],
      ['input', '진단', I.insight, 'go-input', 'bottom-nav-input'],
      ['mock', '모고', I.chart, 'go-mock', 'bottom-nav-mock']
    ];
    el.className = 'bottom-nav no-print';
    el.innerHTML = `<div class="bn-inner">${items.map(([key, label, icon, action, tid]) => `<button type="button" class="bn-item ${v === key ? 'on' : ''}" data-action="${action}" data-testid="${tid}" aria-pressed="${v === key}">${icon.replace('<svg', '<svg class="bn-ico"')}<span>${label}</span></button>`).join('')}</div>`;
  }

  /* =========================================================
     VIEW: input
     ========================================================= */
  /* v15 — 1시간 블록 칸 → 0.5시간 단위 세그먼트 슬라이더 */
  function timeSliderHTML(kind, label, val, max) {
    const v = Math.max(0, Math.min(max, Math.round((Number(val) || 0) * 2) / 2));
    const idSuffix = kind === 'weekend' ? 'weekend' : 'weekday';
    const pct = Math.round(v / max * 100);
    return `<div class="tp-wrap v15-tp" data-testid="time-picker-${idSuffix}">
      <div class="tp-row">
        <span class="tp-name">${label}</span>
        <span class="tp-val"><b id="${idSuffix}-out" data-testid="${idSuffix}-out">${fmtN(v)}</b>시간</span>
      </div>
      <input type="range" class="asl-range tp-range" min="0" max="${max}" step="0.5" value="${v}" data-action="hours-slider" data-kind="${idSuffix}" data-testid="time-slider-${idSuffix}" aria-label="${label} 공부 가능 시간 — 0.5시간 단위" style="--c:#2563EB;--pct:${pct}%">
      <div class="tp-scale"><span>0</span><span>${fmtN(max / 2)}</span><span>${fmtN(max)}시간</span></div>
    </div>`;
  }
  function timeBlocksHTML(kind, label, val, max) { return timeSliderHTML(kind, label, val, max); }

  function renderInput() {
    const f = state.form;
    const schema = DB.input_schema;
    // v7 — 입력 화면은 수능 1년 고정(내신 목표·기간·빠른 프리셋 제거)
    f.track = 'csat';
    const plats = platformsOf(f);
    const noPlatform = plats.length === 0;
    const platformOpts = schema.fields.find((x) => x.id === 'platform').options;

    const main = $('#main');
    main.innerHTML = `
      <section class="hero">
        <span class="eyebrow">맞춤 학습 진단 · 30초 · 수능 1년 고정</span>
        <h1>처음이면 막막할 때, 30초 진단</h1>
        <p>등급 5칸 넣고 플랫폼을 고르면 끝. 2027-11-18(목) 수능까지 1년, 뭘 몇 시간 해야 하는지 오늘 몫까지 여기서 짭니다.</p>
      </section>

      <section class="card form-card" aria-label="30초 진단 입력">
        <!-- 학년 -->
        <div class="form-block">
          <div class="field-head"><span class="field-label">학년 / 나이</span><span class="field-hint">2028 통합형 · 현행 체제 배지 자동 표시</span></div>
          <div class="pill-row" role="group" aria-label="학년">
            ${['high1', 'high2', 'high3', 'repeat'].map((k) => `<button type="button" class="pill ${f.grade === k ? 'active' : ''}" data-action="set-grade" data-value="${k}">${GRADE_LABEL[k]}</button>`).join('')}
          </div>
          ${''}
        </div>

        <!-- v15 시작 시기 -->
        <div class="form-block">
          <div class="field-head"><span class="field-label">시작 시기</span><span class="field-hint">현재(자동) = ${esc(calendarPosition().quarter)} · 지난 분기는 핵심만 압축</span></div>
          <div class="pill-row startq-row" role="group" aria-label="시작 시기">
            <button type="button" class="pill ${!f.startQuarter ? 'active' : ''}" data-action="set-start-quarter" data-value="" data-testid="startq-auto">현재(자동) · ${esc(calendarPosition().quarter)}</button>
            ${Q_IDS.map((q) => `<button type="button" class="pill ${f.startQuarter === q ? 'active' : ''}" data-action="set-start-quarter" data-value="${q}" data-testid="startq-${q}"><b>${q}</b> ${esc(Q_SHORT[q])}</button>`).join('')}
          </div>
          ${f.startQuarter ? `<div class="startq-note" data-testid="startq-preview">${esc(startQuarterNote())}</div>` : ''}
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

        <!-- 하루 가능 시간: 0.5시간 단위 슬라이더 -->
        <div class="form-block">
          <div class="field-head"><span class="field-label">하루 공부 가능 시간</span><span class="field-hint">0.5시간 슬라이더 · 학교·학원 빼고 순수 자습</span></div>
          ${timeSliderHTML('weekday', '평일', f.weekdayHours, HOURS_MAX.weekday)}
          ${timeSliderHTML('weekend', '주말', f.weekendHours, HOURS_MAX.weekend)}
          <div class="tp-help">슬라이더를 움직이면 0.5시간 단위로 바로 바뀌어요 (평일 0~${HOURS_MAX.weekday}시간 · 주말 0~${HOURS_MAX.weekend}시간).</div>
        </div>

        <!-- v15 과목별 토글·슬라이더 시간 배분 -->
        <div class="form-block alloc-input-block">
          <div class="field-head"><span class="field-label">과목별 하루 시간</span><span class="field-hint">토글로 켜고 끄기 · 슬라이더 0.5h 단위 · 총합 실시간</span></div>
          ${allocSlidersHTML(PHASE_BY_SUB[currentCsat().sp.id])}
          ${state.mockAdjust && state.mockAdjust.active ? mockAdjustNoticeHTML() : ''}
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
        <b>기준</b> 2028학년도 통합형 수능(2027-11-18) · 2022 개정 · 수능 1년 고정. 가격·개강일·라인업은 2026-12-24 확인 기준이라 바뀔 수 있음. 결제 전 공식 페이지에서 다시 확인.
        <div style="margin-top:8px"><button type="button" class="link-btn admin-link" data-action="go-admin" data-testid="go-admin">관리자 — DB·상태 보기</button></div>
      </div>
    `;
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
      ${allocSlidersHTML(PHASE_BY_SUB[plan.sp.id])}
      ${startQuarterNote() ? `<div class="startq-note">${esc(startQuarterNote())}</div>` : ''}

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
      <div class="tag-row">${(sb.pitfalls || []).slice(0, 3).map((p) => `<span class="tag tag-coral">주의 · ${esc(adaptBrandText(p))}</span>`).join('')}</div>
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
          ${weekDayPlanHTML(curQ.id, sp, idx)}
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
          <div class="section-title">${I.cal} 1년 완주 상세 — 분기 → 세부 기간 → 주차 → 요일</div>
          <div class="section-sub">4분기 어디를 눌러도 세부 기간 → 1~4주차 → 요일별 몇 강~몇 강까지 끊김 없이 이어집니다.</div>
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
    const out = [];
    liveBrandKeys().forEach((bk) => {
      const b = liveBrands()[bk];
      const sv = (b.subjects || {})[subj];
      if (sv && (sv.instructors || []).length) {
        out.push({ key: bk, name: b.short_name || b.name, names: sv.instructors.map((t) => t.name), operator: b.operator || '', referenceOnly: !!b.reference_only });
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
      ? orderedTeacherCourses(selT).map((c) => isPlannedCourse(c) ? `${c.short || c.name} · ${c.quarter} 개강 예정(강수 미공개 · 공식 연간 커리 기준)` : `${c.short || c.name} · ${c.quarter} · 총 ${c.lectures_total}강${c.avg_min ? ` · 평균 ${c.avg_min}분` : ` · 평균 미표시(${KOR_STD_MIN}분 가정)`}`)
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
      const who = lines.length ? lines.map((l) => `${l.name} ${l.names.slice(0, 3).join('·')}${l.names.length > 3 ? ' 외 ' + (l.names.length - 3) + '명' : ''}`).join(' / ') : (lb.recommended || []).join(' / ');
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
    const chip = viewChip(subj, state.chips[subj]);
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

  /* =========================================================
     v8 — 총정리본: 과목×강좌 책 덱
     - 국어 → 수학 → 영어 → 통사 → 통과 순서로, 각 과목에서 고른 선생님
       (없으면 그 과목 1순위 추천)의 실측 강좌를 "한 장에 한 권" 크게 넘긴다.
     - 마지막 장은 하루 시간 배분 + 로드맵 보기·이번 주 체크리스트·입력에서 다시 고르기.
     ========================================================= */
  /* v15 — 시작 시기(현재 자동 = 오늘 달력 분기) 기준 현재/지난/예정 분기 강조 */
  function startQuarterValue() {
    const sq = state.form && state.form.startQuarter;
    return (sq && Q_IDS.indexOf(sq) >= 0) ? sq : calendarPosition().quarter;
  }
  function quarterEmphasis(q) {
    const cur = startQuarterValue();
    const qi = Q_IDS.indexOf(q), ci = Q_IDS.indexOf(cur);
    return qi < ci ? 'past' : qi === ci ? 'now' : 'future';
  }
  function qEmphasisBadge(q) {
    const e = quarterEmphasis(q);
    if (e === 'now') return '<span class="qeb now" data-testid="qbadge-' + q + '">지금 시작</span>';
    if (e === 'past') return '<span class="qeb past" data-testid="qbadge-' + q + '">지난 시기 · 핵심만 압축</span>';
    return '<span class="qeb future" data-testid="qbadge-' + q + '">예정</span>';
  }
  function startQuarterNote() {
    const cur = startQuarterValue();
    const ci = Q_IDS.indexOf(cur);
    if (ci <= 0) return '';
    const past = Q_IDS.slice(0, ci).join('·');
    return `${cur} 시작 — ${past}는 지난 시기라 핵심만 압축해서 건너뜁니다.`;
  }

  function summaryPlanFor(subj) {
    const chip = viewChip(subj, state.chips[subj]);
    if (!chip) return null;
    const plats = platformsOf(state.form);
    const sel = selectedTeacherOf(subj);
    if (sel && sel.kind === 'teacher') {
      const t = teacherListFor(subj, sel.platform).find((x) => x.instructor === sel.instructor);
      const courses = t ? dedupeBookCourses(t.courses) : [];
      if (courses.length) return { kind: 'teacher', platform: sel.platform, instructor: sel.instructor, courses, chosen: true, chip };
    }
    if (sel && sel.kind === 'live') {
      return { kind: 'track', platform: 'live', instructor: sel.instructor, chosen: true, chip, liveSel: sel };
    }
    if (sel && sel.kind === 'self') {
      return { kind: 'selfseries', platform: 'self', instructor: selfSeriesShort(sel.series), series: sel.series, courses: sel.series.books || [], chosen: true, chip };
    }
    const tp = plats.filter((p) => p === 'megastudy' || p === 'mimac')[0];
    if (tp) {
      const r = teacherRanking(subj, tp, chip)[0];
      const courses = r ? dedupeBookCourses(r.courses) : [];
      if (courses.length) return { kind: 'teacher', platform: tp, instructor: r.instructor, courses, chosen: false, chip };
    }
    if (plats.indexOf('live') >= 0) {
      const lines = liveSubjectLines(subj);
      return { kind: 'track', platform: 'live', instructor: lines.length ? lines.map((l) => l.name).join(' / ') : '현강 라이브', chosen: false, chip };
    }
    if (plats.indexOf('self') >= 0) {
      const first = sortedSelfSeries(subj, chip)[0];
      if (first) return { kind: 'selfseries', platform: 'self', instructor: selfSeriesShort(first), series: first, courses: first.books || [], chosen: false, chip };
      return { kind: 'track', platform: 'self', instructor: '교재·기출 트랙', chosen: false, chip };
    }
    return null;
  }

  function summaryCoverHTML(c, i, total) {
    return courseCoverHTML(c, i, total);
  }
  /* v9 — 4분기 미니 타임라인 (현재 책의 분기 + 이번 달 분기 표시) */
  function qMiniHTML(q, testid, suffix) {
    const cur = currentCalendarQuarter();
    return `<div class="v9-qmini" data-testid="${esc(testid)}">${Q_IDS.map((qq) => `<span class="v9-qm ${qq === q ? 'on' : ''} ${qq === cur ? 'now' : ''}" data-q="${qq}"><b>${qq}</b><i>${esc(Q_SHORT[qq])}</i>${qq === cur ? '<em>이번 달</em>' : ''}</span>`).join('')}</div>`;
  }
  function summaryYearMapHTML(subj, plan, qcur, idx) {
    const byQ = { Q1: [], Q2: [], Q3: [], Q4: [] };
    plan.courses.forEach((c) => { const q = courseQuarterOf(c); if (byQ[q]) byQ[q].push(c); });
    return `<div class="v9-yearmap" data-testid="summary-yearmap-${subj}-${idx}">${Q_IDS.map((q) => {
      const arr = byQ[q] || [];
      const names = arr.map((c) => c.short || c.name);
      const s = names.length ? `${names[0]}${names.length > 1 ? ` +${names.length - 1}` : ''}` : '복습·기출';
      const planned = arr.length > 0 && arr.every((c) => isPlannedCourse(c));
      return `<div class="v9-ym ${q === qcur ? 'on' : ''}" data-q="${q}" title="${esc(names.join(' · '))}"><b>${q}</b><span>${esc(s)}</span>${planned ? '<i>예정</i>' : ''}</div>`;
    }).join('')}</div>`;
  }
  function summaryBookSlideHTML(subj, plan, c, i, total, qMap, sched) {
    const q = qMap[c.id] || courseQuarterOf(c);
    const qLabel = q ? `${q} · ${Q_SHORT[q] || ''}` : '기간 미배정';
    const stage = `${i + 1}단계 / ${total}`;
    const planned = isPlannedCourse(c);
    return `<div class="v8-bookcard v9-bookcard" data-testid="summary-book-${subj}-${i}" data-book-id="${esc(c.id)}">
      <div class="v8-bookhead">
        <span class="subj-mark ${subj}">${SUBJ_MARK[subj]}</span>
        <span class="v8-booksubj" data-testid="summary-book-subj-${subj}-${i}">${esc(SUBJ_NAME[subj])} · ${esc(plan.instructor)}</span>
        <span class="v8-booklocal" data-testid="summary-book-local-${subj}-${i}">${i + 1} / ${total}</span>
      </div>
      ${qMiniHTML(q, `summary-qmini-${subj}-${i}`, subj + i)}
      ${summaryYearMapHTML(subj, plan, q, i)}
      <div class="v8-coverwrap">
        <div class="v7-cover v8-cover" data-theme="${(i % 5) + 1}">${summaryCoverHTML(c, i, total)}</div>
      </div>
      <div class="v8-bookmeta">
        <span class="v7-bookq" data-testid="summary-book-period-${subj}-${i}">${esc(qLabel)}</span>
        <span class="v7-bookstage">${esc(stage)}</span>
      </div>
      <div class="v8-bookname" data-testid="summary-book-name-${subj}-${i}">${esc(c.name)}</div>
      <div class="v7-bookstats v8-bookstats">
        <span class="tcourse-badge">${esc(planned ? '강수 미공개' : `총 ${esc(c.lectures_total)}강`)}</span>
        <span>${esc(courseAvgLabel(c))}</span>
        <span class="tcourse-basis">${esc(c.basis || '')}</span>
      </div>
      <div class="v9-booksched" data-testid="summary-book-sched-${subj}-${i}">${esc(scheduleTextFor(sched, c))}</div>
      <p class="v8-bookblurb" data-testid="summary-book-blurb-${subj}-${i}">${esc(courseBlurb(c, subj))}</p>
    </div>`;
  }

  /* v13 — 독학 시리즈 책 슬라이드 */
  function summarySelfYearMapHTML(subj, plan, qcur, idx) {
    const byQ = { Q1: [], Q2: [], Q3: [], Q4: [] };
    (plan.courses || []).forEach((b) => { const q = selfBookQuarter(b); if (byQ[q]) byQ[q].push(b); });
    const pendNames = (plan.courses || []).filter((b) => !selfBookQuarter(b)).map((b) => b.short || b.title);
    return `<div class="v9-yearmap" data-testid="summary-yearmap-${subj}-${idx}">${Q_IDS.map((q) => {
      const arr = byQ[q] || [];
      const names = arr.map((b) => b.short || b.title);
      const s = names.length ? `${names[0]}${names.length > 1 ? ` +${names.length - 1}` : ''}` : (q === 'Q1' && pendNames.length ? '출간 시기 미공개' : '복습·기출');
      const title = names.length ? names.join(' · ') : (q === 'Q1' ? pendNames.join(' · ') : '');
      return `<div class="v9-ym ${q === qcur ? 'on' : ''}" data-q="${q}" title="${esc(title)}"><b>${q}</b><span>${esc(s)}</span></div>`;
    }).join('')}</div>`;
  }
  function summarySelfSlideHTML(subj, plan, b, i, total) {
    const se = plan.series;
    const q = selfBookQuarter(b);
    const qLabel = q ? `${q} · ${b.recommended_period || Q_SHORT[q]}` : '출간 시기 미공개';
    const stage = `${i + 1}권 / ${total}권`;
    const rev = selfRevisedLabel(se);
    const stats = [priceText(b.price_krw, null), b.pages_or_units || '쪽수 미공개', b.release_date ? String(b.release_date).slice(0, 10).replace(/-/g, '.') : (b.release_status || '출간 시기 미공개')].filter(Boolean).join(' · ');
    return `<div class="v8-bookcard v9-bookcard v13-selfbook" data-testid="summary-self-${subj}-${i}" data-book-id="${esc(b.id)}">
      <div class="v8-bookhead">
        <span class="subj-mark ${subj}">${SUBJ_MARK[subj]}</span>
        <span class="v8-booksubj" data-testid="summary-book-subj-${subj}-${i}">${esc(SUBJ_NAME[subj])} · ${esc(selfSeriesShort(se))}${plan.chosen ? '' : ' (자동 추천)'}</span>
        <span class="v8-booklocal" data-testid="summary-book-local-${subj}-${i}">${i + 1} / ${total}</span>
      </div>
      ${q ? qMiniHTML(q, `summary-qmini-${subj}-${i}`, subj + i) : `<div class="v13-pending-pill" data-testid="summary-qmini-${subj}-${i}"><b>출간 시기 미공개</b><span>분기 자동 배치에서 제외 — 발행일 공개 후 배치</span></div>`}
      ${summarySelfYearMapHTML(subj, plan, q, i)}
      <div class="v8-coverwrap">
        <div class="v7-cover v8-cover" data-theme="${(i % 5) + 1}"><div class="v7-cover-fallback"><span class="v7-cover-kicker">${esc(se.publisher || '독학 교재')}</span><span class="v7-cover-title">${esc(b.short || b.title)}</span><span class="v7-cover-sub">${esc(selfSeriesShort(se))} · ${i + 1}/${total}</span></div></div>
      </div>
      <div class="v8-bookmeta">
        <span class="v7-bookq" data-testid="summary-book-period-${subj}-${i}">${esc(qLabel)}</span>
        <span class="v7-bookstage">${esc(stage)}</span>
      </div>
      <div class="v8-bookname" data-testid="summary-book-name-${subj}-${i}">${esc(b.title)}</div>
      <div class="v7-bookstats v8-bookstats">
        <span class="tcourse-badge">${esc(rev)}</span>
        <span>${esc(priceText(b.price_krw, null))}</span>
        <span class="tcourse-basis">${esc(clipText(stats, 64))}</span>
      </div>
      <div class="v9-booksched" data-testid="summary-book-sched-${subj}-${i}">${esc(q ? `${b.volume_note ? b.volume_note + ' · ' : ''}${b.release_status || ''}` : `출간 시기 미공개 — ${b.release_status || '발행일 미공개'}`)}</div>
      <p class="v8-bookblurb" data-testid="summary-book-blurb-${subj}-${i}">${esc(clipText(se.brief_style || '', 90))}</p>
    </div>`;
  }

  /* 현강 라이브·독학 트랙을 고른 과목은 실측 강좌가 없어 트랙 한 장으로 보여준다 */
  function summaryTrackSlideHTML(subj, plan) {
    const chip = plan.chip || viewChip(subj, state.chips[subj]);
    const time = subjectTimeInfo(subj);
    let s = '', f = '', lines = [], listLabel = '추천 교재';
    if (plan.platform === 'live') {
      const selL = plan.liveSel;
      if (selL && selL.kind === 'live') {
        const t = selL.liveTeacher || {};
        s = clipText(t.brief_style || '실시간 라이브 수업', 90);
        f = `${selL.brandName} · ${clipText(t.schedule_note || '', 44)} · ${clipText(t.fee_note || '', 36)}`;
        listLabel = 'LIVE 커리큘럼';
        lines = (selL.courses || []).map((c) => `${/^Q[1-4]$/.test(c.quarter || '') ? c.quarter : '개강 시기 미공개'} · ${c.short || c.name} (${c.recommended_period || '시기 미공개'})`);
        if (!lines.length) lines = ['등록된 커리큘럼 없음'];
      } else {
        const ls = liveSubjectLines(subj);
        s = '실시간 고정 시간표 · 출결·과제·복습 TEST 관리형';
        f = '관리·강제성이 필요한 학생 · 지역 캠퍼스 없으면 이용 불가';
        listLabel = '운영처 라인업';
        lines = ls.length ? ls.map((l) => `${l.name} — ${(l.names || []).join(' · ')}`) : ['운영처 안내 확인 필요'];
      }
    } else {
      const pc = DB.single_platform_curriculums.self;
      const bands = (pc.subjects && pc.subjects[subj] && pc.subjects[subj].bands) || {};
      const pb = bands[chip.band] || bands.mid || bands.low || bands[Object.keys(bands)[0]] || {};
      s = '패스 없이 교재·기출·EBS 연계교재로 혼자 돌리는 트랙';
      f = '자기주도가 되고 비용을 최소화하고 싶은 학생 · 완강률이 무너지면 흐지부지';
      lines = pb.textbooks || pb.track || [];
    }
    return `<div class="v8-bookcard v8-trackslide" data-testid="summary-track-${subj}">
      <div class="v8-bookhead">
        <span class="subj-mark ${subj}">${SUBJ_MARK[subj]}</span>
        <span class="v8-booksubj">${esc(SUBJ_NAME[subj])} · ${esc(PLATFORM_LABEL[plan.platform])}</span>
        <span class="v8-booklocal">트랙</span>
      </div>
      <div class="v8-tracktitle">${esc(plan.liveSel ? `${plan.liveSel.brandName} · ${plan.instructor}` : (plan.instructor || PLATFORM_LABEL[plan.platform]))}</div>
      <p class="tcard-brief-s">${esc(s)}</p>
      <p class="tcard-brief-f"><span class="tcard-fit-tag">추천</span><span>${esc(f)}</span></p>
      <div class="v8-tracklist">
        <div class="v8-tracklist-k">${esc(listLabel)}</div>
        <ol>${lines.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
      </div>
      <div class="v8-bookmeta"><span class="v7-bookq">${esc(time.main)}</span><span class="v7-bookstage">${esc(chip ? chip.label : '')}</span></div>
    </div>`;
  }

  function summaryAllocSlideHTML() {
    const picked = SUBJ_KEYS.map((k) => { const s = selectedTeacherOf(k); return s ? `${SUBJ_TAB[k]} ${s.instructor}` : null; }).filter(Boolean);
    const notices = SUBJ_KEYS.map((k) => (subjectIns()[k] || {}).notice).filter(Boolean);
    const notice = notices.length ? notices[notices.length - 1] : '2028 라인업·개강일·가격은 공지 확인 필요';
    const allocFoot = state.form.track === 'naesin' ? '내신 주차별 평일·주말 배분입니다.' : '겨울방학 기준 과목별 하루 배정 시간입니다. 등급·강점/약점에 따라 자동 재계산됩니다.';
    const pickedHTML = picked.length
      ? `<div class="v5-sum-picked" data-testid="summary-picked-list"><b>내가 고른 선생님</b> · ${esc(picked.join(' · '))}</div>`
      : '<div class="v5-sum-picked none" data-testid="summary-picked-list">아직 직접 고른 선생님이 없습니다 — 과목 화면에서 고르거나, 자동 추천으로 시작하세요.</div>';
    return `<div class="v8-allocwrap" data-testid="summary-alloc-slide">
      <div class="v8-bookhead">
        <span class="subj-mark alloc">배</span>
        <span class="v8-booksubj">시간 배분 — 토글로 켜고 슬라이더로 조절</span>
        <span class="v8-booklocal">5 / 5</span>
      </div>
      ${summaryAllocHTML()}
      <p class="v8-allocfoot">${esc(allocFoot)}</p>
      ${pickedHTML}
      <div class="sum-actions v8-allocactions">
        <button type="button" class="btn btn-primary" data-action="summary-to-roadmap" data-testid="summary-roadmap">로드맵 보기 ${I.arrow}</button>
        <button type="button" class="btn btn-ghost" data-action="summary-to-weekly" data-testid="summary-weekly">이번 주 체크리스트</button>
        <button type="button" class="btn btn-soft" data-action="go-input" data-testid="summary-platform">입력에서 다시 고르기</button>
      </div>
      <div class="ins-foot">${I.info.replace('<svg', '<svg style="width:13px;height:13px;flex:none"')}<span>${esc(notice)} · 근거: curriculum_db.json (${esc(DB.meta.as_of)} 기준)</span></div>
    </div>`;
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
        ${allocSlidersHTML(PHASE_BY_SUB[sp.id])}
        ${startQuarterNote() ? `<div class="startq-note">${esc(startQuarterNote())}</div>` : ''}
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

  /* =========================================================
     v15 — 총정리본: 과목별 1장(총 5장) — 국어 → 수학 → 영어 → 탐구 → 시간 배분
     개별 책 41장 넘기기를 없애고, 과목마다 시기별(Q1~Q4) 교재 표 + 설명 한 장.
     ========================================================= */
  function summaryProfileHTML(subj, plan) {
    if (!plan) return '';
    const chip = viewChip(subj, state.chips[subj]);
    let photo = '';
    let name = plan.instructor || '';
    let sub2 = '';
    if (plan.kind === 'teacher') {
      photo = teacherPhotoOf(plan.platform, plan.instructor) || '';
      sub2 = PLATFORM_LABEL[plan.platform] || '';
    } else if (plan.kind === 'selfseries') {
      name = selfSeriesShort(plan.series);
      sub2 = (plan.series.publisher || '독학 교재') + ' · 독학 시리즈';
    } else if (plan.platform === 'live') {
      if (plan.liveSel && plan.liveSel.liveTeacher) {
        photo = plan.liveSel.liveTeacher.photo_local || '';
        name = `${plan.liveSel.brandShort || plan.liveSel.brandName || ''} · ${plan.instructor}`;
      } else name = plan.instructor || '현강 라이브';
      sub2 = '현강 라이브';
    } else {
      sub2 = '독학 트랙';
    }
    const init = String(name || SUBJ_NAME[subj]).replace(/\s/g, '').slice(0, 1);
    const photoHTML = photo
      ? `<img class="sc-photo" src="${esc(photo)}" alt="${esc(name)} 프로필 사진" width="40" height="40" loading="lazy">`
      : `<span class="sc-photo mono" aria-hidden="true">${esc(init)}</span>`;
    return `<div class="sc-profile" data-testid="summary-profile-${subj}">
      ${photoHTML}
      <div class="sc-pinfo">
        <b class="sc-pname">${esc(name)}</b>
        <span class="sc-psub">${esc(sub2)}${plan.chosen === false ? ' · 자동 추천' : ''}</span>
      </div>
      <span class="sc-band">${esc(chip ? chip.label : '')}</span>
    </div>`;
  }
  function summaryCourseRows(subj, plan) {
    const byQ = { Q1: [], Q2: [], Q3: [], Q4: [] };
    if (plan.kind === 'teacher') {
      const qMap = courseQuarterMap(subj, plan.platform, plan.instructor);
      plan.courses.forEach((c) => { const q = qMap[c.id] || courseQuarterOf(c); if (byQ[q]) byQ[q].push(c); });
      return Q_IDS.map((q) => {
        const arr = byQ[q];
        const names = arr.map((c) => c.short || c.name);
        const real = arr.filter((c) => !isPlannedCourse(c));
        const planned = arr.filter((c) => isPlannedCourse(c));
        const lect = real.reduce((a, c) => a + (Number(c.lectures_total) || 0), 0);
        let badge = '';
        if (arr.length) badge = lect ? `총 ${lect}강${planned.length ? ` +예정 ${planned.length}` : ''}` : (planned.length ? '강수 미공개' : '');
        return { q, names, badge, empty: !arr.length };
      });
    }
    if (plan.kind === 'selfseries') {
      const pend = [];
      (plan.courses || []).forEach((b) => { const q = selfBookQuarter(b); if (byQ[q]) byQ[q].push(b); else pend.push(b); });
      return Q_IDS.map((q) => {
        const arr = byQ[q];
        if (!arr.length && q === 'Q1' && pend.length) {
          return { q, names: pend.map((b) => b.short || b.title), badge: '출간 시기 미공개', empty: false };
        }
        const names = arr.map((b) => b.short || b.title);
        let badge = '';
        if (arr.length) {
          const unknownRel = arr.some((b) => !b.release_date || /미출간|미공개/.test(String(b.release_status || '')));
          badge = unknownRel ? `총 ${arr.length}권 · 출간 시기 미공개` : `총 ${arr.length}권`;
        }
        return { q, names, badge, empty: !arr.length };
      });
    }
    if (plan.platform === 'live') {
      const src = (plan.liveSel && plan.liveSel.courses) || [];
      src.forEach((c) => { const q = /^Q[1-4]$/.test(c.quarter || '') ? c.quarter : 'Q1'; if (byQ[q]) byQ[q].push(c); });
      if (!src.length) {
        const ls = liveSubjectLines(subj);
        return Q_IDS.map((q) => ({
          q,
          names: q === 'Q1' ? [ls.length ? ls.map((l) => l.name).join(' · ') : '현강 라이브 운영처 안내'] : ['주 1회 수업 복습 + 과제·기출 병행'],
          badge: q === 'Q1' ? '트랙' : '', empty: false
        }));
      }
      return Q_IDS.map((q) => ({
        q, names: byQ[q].map((c) => c.short || c.name),
        badge: byQ[q].length ? (byQ[q][0].recommended_period || '트랙') : '', empty: !byQ[q].length
      }));
    }
    const pb = selfCourseBand(subj) || {};
    const books = (pb.textbooks || pb.track || []).slice(0, 4);
    return Q_IDS.map((q) => ({
      q,
      names: q === 'Q1' ? (books.length ? books : ['기출 교재']) : ['기출·EBS·실모 회차 + 오답'],
      badge: q === 'Q1' ? '교재' : '루틴', empty: false
    }));
  }
  function summaryTableHTML(subj, plan) {
    const rows = summaryCourseRows(subj, plan);
    return `<div class="sc-table" data-testid="summary-table-${subj}">
      ${rows.map((r) => {
        const em = quarterEmphasis(r.q);
        const names = r.empty ? ['복습·기출 회독·실모 루틴'] : r.names;
        const shown = em === 'past' && names.length > 1 ? names.slice(0, 1) : names;
        const nameTxt = (em === 'past' ? '핵심: ' : '') + shown.join(' · ') + (em === 'past' && names.length > 1 ? ` +${names.length - 1} 압축` : '');
        const badgeHTML = em === 'past'
          ? '<span class="sc-badge past">핵심만 압축</span>'
          : (r.badge ? `<span class="sc-badge">${esc(r.badge)}</span>` : '');
        return `<div class="sc-row ${em}" data-q="${r.q}" data-testid="summary-row-${subj}-${r.q}">
          <div class="sc-q"><b>${r.q}</b><i>${esc(Q_SHORT[r.q])}</i></div>
          <div class="sc-c"><span class="sc-names">${esc(nameTxt)}</span>${badgeHTML}</div>
          <div class="sc-eb">${qEmphasisBadge(r.q)}</div>
        </div>`;
      }).join('')}
    </div>`;
  }
  function summarySubjectExplain(subj, plan) {
    const chip = viewChip(subj, state.chips[subj]);
    const out = [];
    if (chip && chip.headline) out.push(clipText(chip.headline, 112));
    if (chip && chip.sub) out.push(pickSentences(chip.sub, 96));
    if (chip && chip.time_note) out.push(chip.time_note);
    if (out.length < 2 && chip && chip.path && chip.path.length) out.push(chip.path[0]);
    return out.slice(0, 3);
  }
  function summarySubjectSlideHTML(subj) {
    const plan = summaryPlanFor(subj);
    const chip = viewChip(subj, state.chips[subj]);
    const time = subjectTimeInfo(subj);
    if (!plan) {
      return `<div class="sc-card" data-testid="summary-card-${subj}"><div class="sc-empty">${esc(SUBJ_NAME[subj])} 정보를 불러오지 못했어요.</div></div>`;
    }
    const lines = summarySubjectExplain(subj, plan);
    return `<div class="sc-card" data-testid="summary-card-${subj}">
      <div class="sc-head">
        <span class="subj-mark ${subj}">${SUBJ_MARK[subj]}</span>
        <div class="sc-htitle"><b>${esc(SUBJ_NAME[subj])}</b><small>${esc(time.main)}</small></div>
        <span class="sc-hband">${esc(chip ? chip.label : '')}</span>
      </div>
      ${summaryProfileHTML(subj, plan)}
      <div class="sc-tabletitle">시기별 교재·강좌 <span>${esc(startQuarterValue())} 시작 기준</span></div>
      ${summaryTableHTML(subj, plan)}
      <div class="sc-explain">
        <div class="sc-ex-k">이 과목 핵심</div>
        ${lines.map((l, i) => `<p class="${i === 0 ? 'lead' : ''}">${esc(l)}</p>`).join('')}
      </div>
      <div class="sc-foot">
        <button type="button" class="btn btn-ghost btn-sm" data-action="step-goto" data-step="${SUBJ_KEYS.indexOf(subj)}" data-testid="summary-edit-${subj}">${esc(SUBJ_NAME[subj])} 분석 다시 보기</button>
      </div>
    </div>`;
  }
  function summaryInquirySlideHTML() {
    const blocks = ['social', 'science'].map((sj) => {
      const plan = summaryPlanFor(sj);
      const time = subjectTimeInfo(sj);
      const lines = plan ? summarySubjectExplain(sj, plan) : [];
      return `<div class="sc-inq-sec" data-testid="summary-inq-${sj}">
        <div class="sc-head sc-head-sub">
          <span class="subj-mark ${sj}">${SUBJ_MARK[sj]}</span>
          <div class="sc-htitle"><b>${esc(SUBJ_NAME[sj])}</b><small>${esc(time.main)}</small></div>
        </div>
        ${plan ? summaryProfileHTML(sj, plan) : ''}
        ${plan ? summaryTableHTML(sj, plan) : ''}
        <div class="sc-explain">
          ${lines.map((l, i) => `<p class="${i === 0 ? 'lead' : ''}">${esc(l)}</p>`).join('')}
        </div>
      </div>`;
    }).join('');
    return `<div class="sc-card sc-inq" data-testid="summary-card-inquiry">
      <div class="sc-head">
        <span class="subj-mark social">사</span><span class="subj-mark science">과</span>
        <div class="sc-htitle"><b>탐구 — 통합사회 · 통합과학</b><small>2028 통합형 · 두 과목을 한 장에서</small></div>
      </div>
      ${blocks}
      <div class="sc-foot">
        <button type="button" class="btn btn-ghost btn-sm" data-action="step-goto" data-step="3" data-testid="summary-edit-social">통합사회 분석 다시 보기</button>
        <button type="button" class="btn btn-ghost btn-sm" data-action="step-goto" data-step="4" data-testid="summary-edit-science">통합과학 분석 다시 보기</button>
      </div>
    </div>`;
  }
  function summaryStepHTML() {
    const slides = [];
    ['korean', 'math', 'english'].forEach((subj) => { slides.push({ subj, html: summarySubjectSlideHTML(subj) }); });
    slides.push({ subj: 'inquiry', html: summaryInquirySlideHTML() });
    slides.push({ subj: 'alloc', html: summaryAllocSlideHTML() });
    const total = slides.length;
    const firstIdx = {};
    slides.forEach((s, i) => { if (firstIdx[s.subj] === undefined) firstIdx[s.subj] = i; });
    const jumpDefs = [['korean', '국어'], ['math', '수학'], ['english', '영어'], ['inquiry', '탐구'], ['alloc', '배분']];
    const jumps = jumpDefs.filter(([k]) => firstIdx[k] !== undefined).map(([k, label]) =>
      `<button type="button" class="v8-jump${k === 'inquiry' ? ' wide' : ''}" data-action="sum-jump" data-slide="${firstIdx[k]}" data-jump="${k}" data-testid="summary-jump-${k}" aria-pressed="false">${label}</button>`
    ).join('');
    const deckSlides = slides.map((s, i) =>
      `<div class="v7-slide v8-slide v15-sum-slide" data-slide data-slide-subj="${s.subj}" data-slide-idx="${i}" data-testid="summary-slide-${i}">${s.html}</div>`
    ).join('');
    return `<div class="step-slide-inner summary-step v5-summary v7-summary v8-summary v15-summary" data-testid="step-summary">
      <div class="sum-head v7-sumhead v8-sumhead">
        <div class="v7-sumhead-row">
          <div>
            <div class="v5-sum-kicker">총정리본 · 과목별 1장</div>
            <h2 class="sum-title">과목별 1장 커리 — 시기별 교재 한눈에</h2>
          </div>
          <span class="v7-sumpagetag" data-testid="summary-page-counter">1 / ${total}</span>
        </div>
        <p class="sum-lead">${esc(gradeSummaryText())} · ${esc(platformsText(' · '))} — 국어 → 수학 → 영어 → 탐구 → 시간 배분, 과목마다 한 장씩 넘겨보세요.</p>
      </div>
      <div class="v7-sumdeck v8-sumdeck" data-deck-wrap data-deck="summary" data-testid="summary-deck">
        <div class="v7-deck v7-sumtrack v8-sumtrack" data-deck-track>${deckSlides}</div>
        <div class="v8-jumps" data-testid="summary-jumps" role="group" aria-label="과목 빠른 이동">${jumps}</div>
        <div class="v7-deckfoot v7-sumfoot v8-sumfoot">
          <button type="button" class="v7-deckbtn" data-action="deck-move" data-dir="-1" aria-label="이전 과목">${I.prev}</button>
          <span class="v7-deckcount" data-deck-count data-testid="summary-deck-count">1 / ${total}</span>
          <button type="button" class="v7-deckbtn" data-action="deck-move" data-dir="1" aria-label="다음 과목">${I.next}</button>
        </div>
      </div>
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
    // v8 — 총정리본에 들어오는 순간에만 커튼 + 확대·페이드 전환(.62s)
    const sumEnter = isSummary && !!state.summaryEnter;
    state.summaryEnter = false;
    const nextSub = (!isSummary && idx < SUBJ_KEYS.length - 1) ? SUBJ_TAB[SUBJ_KEYS[idx + 1]] : null;
    $('#main').innerHTML = `<div class="v5-flow ${sumEnter ? 'v8-sum-enter' : ''}" id="step-flow" data-testid="step-flow" data-step="${idx}" data-v5="1">
      <header class="v5-top no-print">
        <div class="v5-progress" role="progressbar" aria-valuemin="1" aria-valuemax="${STEP_COUNT}" aria-valuenow="${idx + 1}" aria-label="진행 상황">
          <i data-testid="step-progress-fill" style="width:${pct}%"></i>
        </div>
        <div class="v5-toprow">
          <span class="v5-steplabel" data-testid="step-label">${esc(label)}</span>
          ${isSummary ? `<button type="button" class="v5-steppct v5-donebtn" data-action="summary-done" data-testid="summary-done" aria-label="총정리본 완료하고 홈으로">완료</button>` : ''}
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
      ${sumEnter ? `<div class="v8-curtain no-print" data-testid="summary-transition" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8.5 7h7M8.5 11h5"/></svg><span>총정리본</span><small>과목별 1장 정리로 넘어갑니다</small></div>` : ''}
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
    // v11 — 입력 화면에서 새로 '맞춤 커리큘럼 짜기'로 진입하면 오늘 날짜 기준 주차·요일이 기본
    applyCalendarToday();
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
    state.view = 'steps';
    state.stepIdx = 0;
    state.stepDir = 'next';
    state.activeSubject = SUBJ_KEYS[0];
    saveState();
    render();
    window.scrollTo(0, 0);
  }

  function goStep(idx) {
    const n = Math.max(0, Math.min(STEP_COUNT - 1, Number(idx) || 0));
    let enterSummary = false;
    if (state.view !== 'steps') {
      state.view = 'steps';
      state.stepIdx = n;
      state.stepDir = 'next';
      enterSummary = n === SUBJ_KEYS.length;
    } else if (n !== state.stepIdx) {
      state.stepDir = n > state.stepIdx ? 'next' : 'prev';
      state.stepIdx = n;
      enterSummary = n === SUBJ_KEYS.length;
    } else {
      state.stepIdx = n;
    }
    state.summaryEnter = enterSummary;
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

  /* v7 — 가로 스와이프 덱(선생님 카드 · 커리큘럼 책 · 총정리본 페이지) */
  function deckCounterUpdate(wrap) {
    const track = wrap.querySelector('[data-deck-track]');
    if (!track) return;
    const n = track.children.length;
    if (!n) return;
    const w = track.clientWidth || 1;
    const idx = Math.max(0, Math.min(n - 1, Math.round(track.scrollLeft / w)));
    wrap.setAttribute('data-index', String(idx));
    const c = wrap.querySelector('[data-deck-count]');
    if (c) c.textContent = `${idx + 1} / ${n}`;
    if (wrap.getAttribute('data-deck') === 'summary') {
      const tag = $('[data-testid="summary-page-counter"]');
      if (tag) tag.textContent = `${idx + 1} / ${n}`;
      const slide = track.children[idx];
      const s = slide ? slide.getAttribute('data-slide-subj') : '';
      wrap.querySelectorAll('[data-jump]').forEach((b) => {
        const on = b.getAttribute('data-jump') === s;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    wrap.querySelectorAll('[data-deck-dots] .v7-dot').forEach((d, i) => d.classList.toggle('on', i === idx));
  }
  function deckMove(btn) {
    const wrap = btn.closest('[data-deck-wrap]');
    if (!wrap) return;
    const track = wrap.querySelector('[data-deck-track]');
    if (!track) return;
    const dir = Number(btn.getAttribute('data-dir')) || 0;
    const n = track.children.length;
    const w = track.clientWidth || 1;
    const cur = Math.round(track.scrollLeft / w);
    const next = Math.max(0, Math.min(n - 1, cur + dir));
    track.scrollTo({ left: next * w, behavior: 'smooth' });
  }
  function initDecks() {
    $$('[data-deck-wrap]').forEach((wrap) => {
      const track = wrap.querySelector('[data-deck-track]');
      if (!track) return;
      deckCounterUpdate(wrap);
      if (track.dataset.deckInit === '1') return;
      track.dataset.deckInit = '1';
      let raf = null;
      track.addEventListener('scroll', () => {
        if (raf) return;
        raf = requestAnimationFrame(() => { raf = null; deckCounterUpdate(wrap); });
      }, { passive: true });
      wrap.querySelectorAll('[data-deck-dots] .v7-dot').forEach((dot, i) => {
        dot.addEventListener('click', (ev) => {
          ev.stopPropagation();
          track.scrollTo({ left: i * (track.clientWidth || 1), behavior: 'smooth' });
        });
      });
      let drag = null;
      track.addEventListener('pointerdown', (ev) => {
        if (ev.pointerType === 'touch' || ev.button !== 0) return;
        if (ev.target.closest('button, a, input, select, textarea')) return;
        drag = { x: ev.clientX, left: track.scrollLeft, moved: false };
      });
      track.addEventListener('pointermove', (ev) => {
        if (!drag) return;
        const dx = ev.clientX - drag.x;
        if (!drag.moved && Math.abs(dx) > 6) {
          drag.moved = true;
          track.classList.add('dragging');
          try { track.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
        }
        if (drag.moved) track.scrollLeft = drag.left - dx;
      });
      const endDrag = () => {
        if (!drag) return;
        const d = drag; drag = null;
        track.classList.remove('dragging');
        if (!d.moved) return;
        const w = track.clientWidth || 1;
        const cur = Math.round(track.scrollLeft / w);
        track.scrollTo({ left: cur * w, behavior: 'smooth' });
        const swallow = (e2) => { e2.stopPropagation(); e2.preventDefault(); };
        document.addEventListener('click', swallow, true);
        setTimeout(() => document.removeEventListener('click', swallow, true), 0);
      };
      track.addEventListener('pointerup', endDrag);
      track.addEventListener('pointercancel', endDrag);
    });
    // 선택 토글 후 재렌더 시 같은 카드 위치로 복원
    if (state.deckPos) {
      Object.keys(state.deckPos).forEach((subj) => {
        const wrap = $(`[data-deck-wrap][data-deck="teachers-${subj}"]`);
        if (!wrap) return;
        const track = wrap.querySelector('[data-deck-track]');
        if (!track || !track.children.length) return;
        const idx = Math.max(0, Math.min(track.children.length - 1, state.deckPos[subj] | 0));
        track.scrollLeft = idx * (track.clientWidth || 1);
        deckCounterUpdate(wrap);
      });
    }
  }

  /* 스와이프 한 번 = 스텝 한 장(화면 너비 100%) — 상태 칩 줄·가로 덱 안에서는 가로 스와이프를 양보한다 */
  function stepSwipeBlocked(target) {
    if (state.view !== 'steps') return true;
    if (!target || !target.closest) return true;
    if (target.closest('.v7-deckwrap, [data-deck-wrap], .v7-deck, .v7-sumdeck')) return true;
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

  /* =========================================================
     v9 — 수능 1년 · 4분기(Q1~Q4) 완주 로드맵 + 요일별 실행 계획
     ========================================================= */
  function subjYearPlanInfo(subj) {
    const plan = summaryPlanFor(subj);
    if (!plan) return null;
    const sched = plan.kind === 'teacher' ? annualScheduleFor(subj, plan.platform, plan.instructor) : {};
    return { subj, plan, sched };
  }
  function quarterCoursesOf(info, qid) {
    if (!info || !info.plan) return { real: [], planned: [] };
    if (info.plan.kind === 'selfseries') {
      const arr = (info.plan.courses || []).filter((b) => selfBookQuarter(b) === qid);
      return { real: [], planned: [], all: arr, self: true };
    }
    if (info.plan.kind !== 'teacher') return { real: [], planned: [], track: true };
    const arr = info.plan.courses.filter((c) => courseQuarterOf(c) === qid);
    return { real: arr.filter((c) => !isPlannedCourse(c)), planned: arr.filter((c) => isPlannedCourse(c)), all: arr };
  }
  function renderYearRoadmap() {
    const infos = SUBJ_KEYS.map(subjYearPlanInfo).filter(Boolean);
    const cur = currentCalendarQuarter();
    const qData = DB.csat_year_roadmap.quarters || [];
    const cards = Q_IDS.map((qid) => {
      const q = qData.find((x) => x.id === qid) || {};
      const active = state.quarter === qid;
      let rows = '', totalLect = 0, plannedCnt = 0;
      infos.forEach((info) => {
        const qc = quarterCoursesOf(info, qid);
        const subj = info.subj;
        if (qc.track) {
          rows += `<li><span class="yq-subj subj-${subj}">${SUBJ_TAB[subj]}</span><span class="yq-courses">${esc(info.plan.instructor || PLATFORM_LABEL[info.plan.platform] || '트랙')} · ${qid === 'Q1' ? '기초·개념' : qid === 'Q2' ? '기출·내신 병행' : qid === 'Q3' ? '심화·N제' : '실모·파이널'}</span><span class="yq-cnt">트랙</span></li>`;
          return;
        }
        if (qc.self) {
          const bnames = (qc.all || []).map((b) => b.short || b.title);
          const blabel = bnames.length ? bnames.join(' · ') : '출간 시기 미공개 교재 제외';
          rows += `<li><span class="yq-subj subj-${subj}">${SUBJ_TAB[subj]}</span><span class="yq-courses" title="${esc(bnames.join(' · '))}">${esc(blabel)}</span><span class="yq-cnt">${bnames.length ? bnames.length + '권' : '—'}</span></li>`;
          return;
        }
        const names = (qc.all || []).map((c) => c.short || c.name);
        const realN = qc.real.reduce((a, c) => a + (Number(c.lectures_total) || 0), 0);
        totalLect += realN; plannedCnt += qc.planned.length;
        const label = names.length ? names.join(' · ') : '복습·기출 회독·실모 루틴';
        const cnt = realN ? `${realN}강${qc.planned.length ? ' +예정' : ''}` : (qc.planned.length ? '개강 예정' : '루틴');
        rows += `<li><span class="yq-subj subj-${subj}">${SUBJ_TAB[subj]}</span><span class="yq-courses" title="${esc(label)}">${esc(label)}</span><span class="yq-cnt">${esc(cnt)}</span></li>`;
      });
      const em = quarterEmphasis(qid);
      return `<button type="button" class="year-qcard q-${qid.toLowerCase()} em-${em} ${active ? 'active' : ''} ${qid === cur ? 'now' : ''}" data-action="set-quarter" data-value="${qid}" data-from="year" data-testid="year-q-${qid}" aria-pressed="${active}">
        <div class="yq-head">
          <span class="yq-badge">${qid}</span>
          <div class="yq-title"><b>${esc(Q_META[qid].theme)}</b><small>${esc(Q_SHORT[qid])} · ${em === 'now' ? '지금 시작하는 분기' : em === 'past' ? '지난 시기 · 핵심만 압축' : '예정'}${qid === cur && em !== 'now' ? ' · 이번 달 포함' : ''}</small></div>
          ${qEmphasisBadge(qid)}
          <span class="yq-go">${I.next}</span>
        </div>
        <div class="yq-goal">${esc(pickSentences(q.goal || Q_META[qid].desc, 52))}</div>
        <ul class="yq-list">${rows}</ul>
        <div class="yq-foot"><span>완주 강좌 총 ${totalLect}강${totalLect ? ` · 주 약 ${Math.max(1, Math.round(totalLect / Math.max(1, quarterOffsets()[qid].count)))}강 페이스` : (plannedCnt ? `개강 예정 ${plannedCnt}개 · 파이널 루틴` : '복습·기출 루틴')}</span><span>${active ? '지금 보는 분기' : '눌러서 세부 기간 보기'}</span></div>
      </button>`;
    }).join('');
    return `<div class="section v9-yearroadmap" data-testid="year-roadmap">
      <div class="section-head">
        <div>
          <div class="section-title">${I.cal} 수능 1년 · 4분기 로드맵</div>
          <div class="section-sub">Q1(12~2월) → Q2(3~5월) → Q3(6~8월) → Q4(9~11월). 끊기지 않고 1년을 쭉 타는 전체 커리 — 분기를 누르면 세부 기간 → 주차 → 요일 순서로 내려갑니다.</div>
        </div>
      </div>
      <div class="year-flowline" aria-hidden="true"><span>Q1</span><i></i><span>Q2</span><i></i><span>Q3</span><i></i><span>Q4</span></div>
      <div class="year-grid" role="group" aria-label="수능 1년 4분기 로드맵">${cards}</div>
    </div>`;
  }

  function weekDayPlanHTML(qid, sp, weekIdx) {
    const acad = (state.form && state.form.academyDays) || [];
    const cards = DAYS.map((day) => {
      if (acad.indexOf(day) >= 0) return `<div class="wdp-day academy"><div class="wdp-dh">${day}</div><div class="wdp-acad">학원 (자동 비움)</div></div>`;
      const lines = [];
      SUBJ_KEYS.forEach((subj) => {
        const t = courseDayTextAt(subj, qid, sp, weekIdx, day);
        if (t) lines.push(`<li><span class="wdp-tag subj-${subj}">${SUBJ_TAB[subj]}</span><span class="wdp-text">${esc(t)}</span></li>`);
      });
      if (day === '일' && isInquiryRotation(PHASE_BY_SUB[sp.id])) {
        const gs = effGrade(state.form.grades.social), gsc = effGrade(state.form.grades.science);
        const which = gs > gsc ? '통합사회' : gsc > gs ? '통합과학' : '통합사회·통합과학';
        lines.push(`<li><span class="wdp-tag subj-inq">탐구</span><span class="wdp-text">${which} 주간 복습 · 약한 쪽 보강 (격일)</span></li>`);
      }
      if (!lines.length) lines.push('<li><span class="wdp-tag subj-rest">휴식</span><span class="wdp-text">오답 정리·주간 복습</span></li>');
      return `<div class="wdp-day"><div class="wdp-dh">${day}</div><ul class="wdp-list">${lines.join('')}</ul></div>`;
    }).join('');
    return `<div class="v9-weekdays" data-testid="week-days-${qid}-${sp.id}-${weekIdx}">
      <div class="v9-weekdays-head">요일별 실행 계획 — <b>몇 강~몇 강</b> / 복습·실모</div>
      <div class="wdp-grid">${cards}</div>
    </div>`;
  }

  function renderRoadmapSummary() {
    const rows = SUBJ_KEYS.map((k, i) => {
      const chip = viewChip(k, state.chips[k]);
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

      ${isNaesin ? '' : renderYearRoadmap()}
      <div class="section" data-testid="roadmap-summary-sec">${renderRoadmapSummary()}</div>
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
        <div class="section-head"><div><div class="section-title">${I.doc} PDF / 인쇄용 1장 요약</div><div class="section-sub">A4 한 장에 시간표·주차 계획까지 뽑습니다.</div></div></div>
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
            if (!info || !(Number(info.hours) > 0)) return;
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
        if (inqRot && d.day === '일' && alloc.inquiry > 0) {
          const gs = effGrade(f.grades.social), gsc = effGrade(f.grades.science);
          const h1 = fmt1(alloc.inquiry);
          if (gs > gsc) items.push({ id: `${key}|일|inq`, subject: 'social', subjectLabel: '통합사회', hours: alloc.inquiry, text: `통합사회 ${h1}h — [격일] 일요일: 이번 주 약한 쪽(통합사회) 보강·복습` });
          else if (gsc > gs) items.push({ id: `${key}|일|inq`, subject: 'science', subjectLabel: '통합과학', hours: alloc.inquiry, text: `통합과학 ${h1}h — [격일] 일요일: 이번 주 약한 쪽(통합과학) 보강·복습` });
          else items.push({ id: `${key}|일|inq`, subject: 'inquiry', subjectLabel: '통합사회·통합과학', hours: alloc.inquiry, text: `통합사회·통합과학 주간 복습 ${h1}h — [격일] 일요일: 이번 주 복습` });
        }
        return { day: d.day, academy: isAcademy, items, notes };
      });
      const csatPlan = {
        key, track: 'csat', quarter: q.id, phase: alloc.phase,
        title: `${week.week}주차`, subtitle: `${q.id} · ${sp.label} · ${template.label || ''}`,
        weekLabel: `${week.week}주차 · ${sp.label}`, week, alloc, days, inqRot,
        courseSummaries: COURSE_SUBJS.map((s) => courseWeekSummary(s)).filter(Boolean),
        goalChips: Object.keys(week.tasks || {}).map((k) => `${({ korean: '국어', math: '수학', english: '영어', inquiry: '탐구' }[k] || k)}: ${week.tasks[k]}`),
        weekGoal: week.goal, weekCheck: week.check,
        locked: state.paidPreview && state.weekIdx >= 1,
        priceText: '수능 9,900원'
      };
      return applyDominoToPlan(csatPlan);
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

  /* =========================================================
     v14/v15 — 도미노(순서 유지) 자동 순연 + △ 부분 수강 스트림 재편성
     - 과목별 1년 큐(강의 토큰 스트림)를 하루 소화량만큼 순서대로 소비한다.
     - ✕(못 들음): e=0 → 남은 강의가 다음 과목일 한 칸씩 연쇄 순연.
     - △(일부): "3강까지 들음" → 그날은 3강 완료·4~5강 이월,
       다음 날부터는 소비한 강수만큼 당겨져 1강도 빠지거나 겹치지 않게 연속 재편성.
     - 강의 번호가 없는 항목(독학·현강·복습 등)은 완료 비율(%)로 남은 분량만 다음 날 이월.
     ========================================================= */
  let dominoCache = null;
  function dominoSignature() {
    const f = state.form;
    return JSON.stringify([DB.meta.version, platformsOf(f), f.grades, f.strong, f.weak, f.selectedTeachers, f.academyDays, state.chips, f.customAlloc, todayStamp()]);
  }
  function calendarDatesForWeek(qid, spid, weekIdx) {
    const src = new Date();
    const today = new Date(src.getFullYear(), src.getMonth(), src.getDate());
    const cp = calendarPosition(today);
    const anchorIdx = yearFlatIndex(cp.quarter, cp.subperiod, cp.weekIdx);
    const idx = yearFlatIndex(qid, spid, weekIdx);
    const delta = (anchorIdx >= 0 && idx >= 0) ? (idx - anchorIdx) : 0;
    const monday = addDaysDate(mondayOfDate(today), delta * 7);
    return { monday, days: DAYS.map((_, i) => addDaysDate(monday, i)) };
  }
  function markOfSlot(slot) {
    const p = progressStore[slot.weekKey];
    if (!p) return 'none';
    if (p.mark && p.mark[slot.itemId]) return p.mark[slot.itemId];
    if (p.checked && p.checked[slot.itemId]) return 'done';
    return 'none';
  }
  function partialOfSlot(slot) {
    const p = progressStore[slot.weekKey];
    if (!p || !p.partial) return null;
    return p.partial[slot.itemId] || null;
  }
  function partialOfProgress(p, id) {
    if (!p || !p.partial) return null;
    return p.partial[id] || null;
  }
  function taskFractionOf(p, id) {
    const m = taskMarkOf(p, id);
    if (m === 'done') return 1;
    if (m !== 'half') return 0;
    const part = partialOfProgress(p, id);
    if (!part) return 0.5;
    if (part.mode === 'lecture') {
      const cap = Number(part.cap) || 0;
      return cap > 0 ? Math.max(0, Math.min(1, (Number(part.doneCount) || 0) / cap)) : 0.5;
    }
    return Math.max(0, Math.min(1, Number(part.ratio) || 0.5));
  }
  /* 강의 번호가 있는 과목(메가·대미)의 그날 강의 세그먼트를 토큰으로 뽑는다 */
  function courseDayPlanAt(subj, qid, sp, weekIdx, day) {
    const platform = planPlatformFor(subj);
    if (platform !== 'megastudy' && platform !== 'mimac') return null;
    const q = $quarterById(qid); if (!q) return null;
    const localSlot1 = subperiodLocalStart(q, sp) + (weekIdx | 0) + 1;
    const globalSlot1 = quarterOffsets()[qid].offset + localSlot1;
    const phaseKey = PHASE_BY_SUB[sp.id];
    const h = subjHoursAtPhase(subj, phaseKey);
    const sim = simulateCourseYear(subj, platform);
    const slot = sim && sim.slots[globalSlot1];
    if (!slot || !slot.byDay) return null;
    const d = slot.byDay.find((x) => x.day === day);
    if (!d || !d.segs.length) return null;
    const real = d.segs.filter((sg) => !(sg.planned || isPlannedCourse(sg.c)));
    const pl = d.segs.filter((sg) => sg.planned || isPlannedCourse(sg.c));
    const plannedNames = pl.map((sg) => `${sg.c.short || sg.c.name}(개강 예정·강수 미공개)`);
    if (!real.length) return { tokens: [], plannedNames, reviewH: 0 };
    const avgMin = Number(real[0].c.avg_min) || KOR_STD_MIN;
    const per = coursePerDay(h, real[0].c.avg_min);
    const reviewH = Math.max(0, round1(h - per * avgMin / 60));
    const tokens = [];
    real.forEach((sg) => {
      const shortName = sg.c.short || sg.c.name;
      for (let n = sg.from; n <= sg.to; n++) tokens.push({ cid: sg.c.id, short: shortName, n });
    });
    return { tokens, plannedNames, reviewH };
  }
  function queuePush(queues, subj, slot) {
    if (!queues.tokensBySubj) queues.tokensBySubj = {};
    if (!queues.tokensBySubj[subj]) queues.tokensBySubj[subj] = [];
    const arr = queues.tokensBySubj[subj];
    slot.tStart = arr.length;
    slot.cap = slot.tokens.length;
    for (let i = 0; i < slot.tokens.length; i++) arr.push(slot.tokens[i]);
    queues[subj].push(slot);
  }
  function dominoQueues() {
    const sig = dominoSignature();
    if (dominoCache && dominoCache.sig === sig) return dominoCache;
    const f = state.form;
    const queues = { korean: [], math: [], english: [], social: [], science: [] };
    const flat = yearFlatWeeks();
    const SUBJ3 = ['korean', 'math', 'english'];
    flat.forEach((fw) => {
      const q = $quarterById(fw.qid);
      if (!q) return;
      const sp = (q.subperiods || []).find((x) => x.id === fw.spid);
      if (!sp) return;
      const weekIdx = fw.weekIdx;
      const tpl = (DB.csat_year_roadmap.weekly_routine_template.by_quarter || {})[fw.qid] || {};
      const tplDays = tpl.days || [];
      const weekKey = `csat|${fw.qid}|${fw.spid}|${weekIdx}`;
      const dates = calendarDatesForWeek(fw.qid, fw.spid, weekIdx);
      const phaseKey = PHASE_BY_SUB[sp.id];
      const alloc = computeAllocation(phaseKey, f);
      const academy = f.academyDays || [];
      SUBJ3.forEach((subj) => {
        const re = SUBJ_BLOCK_RE[subj];
        const days = courseDaysForQuarter(subj, fw.qid);
        const h = subjHoursAtPhase(subj, phaseKey);
        if (!(h > 0)) return;
        days.forEach((day) => {
          const dTpl = tplDays.find((d) => d.day === day);
          if (!dTpl) return;
          const bi = (dTpl.blocks || []).findIndex((b) => re.test(b));
          if (bi < 0) return;
          const cd = courseDayTextAt(subj, fw.qid, sp, weekIdx, day);
          if (!cd) return;
          const di = DAYS.indexOf(day);
          const dObj = dates.days[di] || dates.monday;
          const label = SUBJ_NAME[subj];
          const baseText = `${label} ${fmt1(h)}h — ${cd}`;
          const plan = courseDayPlanAt(subj, fw.qid, sp, weekIdx, day);
          let tokens, course = false, reviewH = 0, plannedNames = [];
          if (plan && plan.tokens.length) {
            tokens = plan.tokens; course = true; reviewH = plan.reviewH; plannedNames = plan.plannedNames || [];
          } else if (plan && plan.plannedNames && plan.plannedNames.length) {
            tokens = [{ generic: true, chunkText: baseText, hours: h, subjectLabel: label }];
          } else {
            tokens = [{ generic: true, chunkText: baseText, hours: h, subjectLabel: label }];
          }
          queuePush(queues, subj, {
            subj, baseSubj: subj, qid: fw.qid, spid: fw.spid, weekIdx, day, weekKey,
            itemId: `${weekKey}|${day}|b${bi}`,
            date: dObj, dateKey: dateKeyOf(dObj),
            subjectLabel: label, hours: h, text: baseText,
            head: `${label} ${fmt1(h)}h — `,
            course, tokens, reviewH, plannedNames
          });
        });
      });
      // 탐구 격일 로테이션(1.0h 이하)일 때만 통합사회·통합과학도 과목 큐로 순연한다
      if (isInquiryRotation(phaseKey)) {
        const hInq = alloc.inquiry;
        ['social', 'science'].forEach((subj) => {
          if (!(hInq > 0)) return;
          const days = INQUIRY_ROT_DAYS[subj].filter((d) => academy.indexOf(d) < 0);
          days.forEach((day) => {
            const dTpl = tplDays.find((d) => d.day === day);
            if (!dTpl) return;
            const bi = (dTpl.blocks || []).findIndex((b) => /^탐구\s/.test(b));
            if (bi < 0) return;
            const cd = courseDayTextAt(subj, fw.qid, sp, weekIdx, day);
            if (!cd) return;
            const di = DAYS.indexOf(day);
            const dObj = dates.days[di] || dates.monday;
            const label = SUBJ_NAME[subj];
            const baseText = `${label} ${fmt1(hInq)}h — [격일] ${cd}`;
            const plan = courseDayPlanAt(subj, fw.qid, sp, weekIdx, day);
            let tokens, course = false, reviewH = 0, plannedNames = [];
            if (plan && plan.tokens.length) {
              tokens = plan.tokens; course = true; reviewH = plan.reviewH; plannedNames = plan.plannedNames || [];
            } else {
              tokens = [{ generic: true, chunkText: baseText, hours: hInq, subjectLabel: label }];
            }
            queuePush(queues, subj, {
              subj, baseSubj: subj, qid: fw.qid, spid: fw.spid, weekIdx, day, weekKey,
              itemId: `${weekKey}|${day}|b${bi}`,
              date: dObj, dateKey: dateKeyOf(dObj),
              subjectLabel: label, hours: hInq, text: baseText,
              head: `${label} ${fmt1(hInq)}h — [격일] `,
              course, tokens, reviewH, plannedNames
            });
          });
        });
        const gs = effGrade(f.grades.social), gsc = effGrade(f.grades.science);
        const sSubj = gs > gsc ? 'social' : gsc > gs ? 'science' : null;
        if (sSubj && hInq > 0) {
          const nm = SUBJ_NAME[sSubj];
          const h1 = fmt1(alloc.inquiry);
          const sun = dates.days[6] || dates.monday;
          const sunText = gs > gsc ? `${nm} ${h1}h — [격일] 일요일: 이번 주 약한 쪽(통합사회) 보강·복습` : `${nm} ${h1}h — [격일] 일요일: 이번 주 약한 쪽(통합과학) 보강·복습`;
          queuePush(queues, sSubj, {
            subj: sSubj, baseSubj: sSubj, qid: fw.qid, spid: fw.spid, weekIdx, day: '일', weekKey,
            itemId: `${weekKey}|일|inq`,
            date: sun, dateKey: dateKeyOf(sun),
            subjectLabel: nm, hours: alloc.inquiry, text: sunText,
            head: '',
            course: false, tokens: [{ generic: true, chunkText: sunText, hours: alloc.inquiry, subjectLabel: nm }], reviewH: 0, plannedNames: []
          });
        }
      }
    });
    const slotIndex = {};
    Object.keys(queues).forEach((subj) => {
      if (!Array.isArray(queues[subj])) return;
      queues[subj].forEach((slot, k) => { slotIndex[slot.itemId] = { subj, k }; });
    });
    dominoCache = { sig, queues, slotIndex };
    return dominoCache;
  }
  function groupLectureParts(tokens) {
    const parts = [];
    let cur = null;
    (tokens || []).forEach((tk) => {
      if (!tk || tk.generic) return;
      if (cur && cur.cid === tk.cid && tk.n === cur.to + 1) { cur.to = tk.n; return; }
      cur = { cid: tk.cid, short: tk.short, from: tk.n, to: tk.n };
      parts.push(cur);
    });
    return parts;
  }
  function groupLectureTokens(tokens) {
    return groupLectureParts(tokens).map((p) => `${p.short} ${courseRangeText(p.from, p.to)}`).join(' → ');
  }
  /* 완료분 뒤에 이어지는 남은 강의 텍스트 — 같은 강좌면 강좌명을 반복하지 않는다 */
  function restAfterParts(restTokens, doneParts) {
    const rp = groupLectureParts(restTokens);
    if (!rp.length) return '';
    const lastDone = doneParts && doneParts.length ? doneParts[doneParts.length - 1] : null;
    if (rp.length === 1 && lastDone && rp[0].short === lastDone.short) return courseRangeText(rp[0].from, rp[0].to);
    return rp.map((p) => `${p.short} ${courseRangeText(p.from, p.to)}`).join(' → ');
  }
  function slotCourseSuffix(slot) {
    const lbl = REVIEW_LABEL[slot.baseSubj] || REVIEW_LABEL[slot.subj] || '복습';
    let out = ` · ${lbl} ${fmt1(slot.reviewH)}h`;
    if (slot.plannedNames && slot.plannedNames.length) out += ` / 병행: ${slot.plannedNames.join(' · ')}`;
    return out;
  }
  function courseWindowText(slot, win) {
    const real = (win || []).filter((tk) => tk && !tk.generic);
    if (!real.length) return slot.text;
    return slot.head + groupLectureTokens(real) + slotCourseSuffix(slot);
  }
  function tokenSourceIndex(q, tokenIdx) {
    for (let i = 0; i < q.length; i++) {
      if (q[i].cap > 0 && tokenIdx >= q[i].tStart && tokenIdx < q[i].tStart + q[i].cap) return i;
    }
    return -1;
  }
  /* 과목 큐의 각 슬롯 상태(✕ / △ 부분 / 밀림 / 순연)와 재편성된 콘텐츠를 계산한다 */
  function dominoKindsFor(queues, subj) {
    const q = queues[subj] || [];
    const stream = (queues.tokensBySubj && queues.tokensBySubj[subj]) || [];
    const out = [];
    let cursor = 0;
    let prevDeficit = null;   // { slot, e, kind, start }
    let pendingCarry = null;  // 비율 △로 남은 분량 { slot, ratio, hours }
    for (let k = 0; k < q.length; k++) {
      const slot = q[k];
      const own = markOfSlot(slot);
      const part = partialOfSlot(slot);
      const cap = slot.cap;
      const start = cursor;
      const win = stream.slice(start, start + cap);
      let kind = null;
      let e = cap;
      let content = { text: slot.text, hours: slot.hours, subjectLabel: slot.subjectLabel };

      if (slot.course) {
        if (own === 'miss') {
          e = 0; kind = 'miss';
        } else if (own === 'half' && part && part.mode !== 'ratio') {
          const doneCount = Math.max(1, Math.min(Math.max(1, cap - 1), Number(part.doneCount) || Math.floor(cap / 2)));
          e = doneCount;
          if (e < cap) {
            kind = 'partial';
            const doneParts = groupLectureParts(win.slice(0, e));
            const doneFull = doneParts.map((p) => `${p.short} ${courseRangeText(p.from, p.to)}`).join(' → ');
            const doneShort = doneParts.map((p) => courseRangeText(p.from, p.to)).join(' → ');
            const restTxt = restAfterParts(win.slice(e), doneParts);
            content = {
              text: slot.head + `${doneFull} 완료 · ${restTxt} 이월` + slotCourseSuffix(slot),
              hours: slot.hours, subjectLabel: slot.subjectLabel,
              partialBadge: `${doneShort} 완료 · ${restTxt} 이월`, partialRange: restTxt
            };
          }
        } else if (own === 'half' && part && part.mode === 'ratio') {
          const ratio = Math.max(0.05, Math.min(0.95, Number(part.ratio) || 0.5));
          const pct = Math.round(ratio * 100);
          kind = 'partial';
          content = {
            text: slot.text + ` · ${pct}% 완료 · ${100 - pct}% 이월`,
            hours: slot.hours, subjectLabel: slot.subjectLabel,
            partialBadge: `${pct}% 완료 · ${100 - pct}% 이월`, ratioPartial: true
          };
          pendingCarry = { slot, ratio, hours: slot.hours };
        } else if (own === 'half' && !part) {
          const dc = Math.floor(cap / 2);
          e = dc; kind = 'partial';
          const doneParts = groupLectureParts(win.slice(0, dc));
          const doneFull = doneParts.map((p) => `${p.short} ${courseRangeText(p.from, p.to)}`).join(' → ');
          const doneShort = doneParts.map((p) => courseRangeText(p.from, p.to)).join(' → ');
          const restTxt = restAfterParts(win.slice(dc), doneParts);
          content = {
            text: slot.head + `${doneFull} 완료 · ${restTxt} 이월` + slotCourseSuffix(slot),
            hours: slot.hours, subjectLabel: slot.subjectLabel,
            partialBadge: `${doneShort} 완료 · ${restTxt} 이월`
          };
        }
      } else {
        if (own === 'miss') { e = 0; kind = 'miss'; }
        else if (own === 'half') {
          const ratio = part && part.mode === 'ratio' ? Math.max(0.05, Math.min(0.95, Number(part.ratio) || 0.5)) : 0.5;
          const pct = Math.round(ratio * 100);
          kind = 'partial';
          content = {
            text: slot.text + ` · ${pct}% 완료 · ${100 - pct}% 이월`,
            hours: slot.hours, subjectLabel: slot.subjectLabel,
            partialBadge: `${pct}% 완료 · ${100 - pct}% 이월`, ratioPartial: true
          };
          pendingCarry = { slot, ratio, hours: slot.hours };
        }
      }

      if (!kind && cap > 0) {
        if (prevDeficit && start < prevDeficit.slot.tStart + prevDeficit.slot.cap && start >= prevDeficit.slot.tStart) {
          const src = prevDeficit.slot;
          kind = 'moved';
          if (slot.course) content = { text: courseWindowText(slot, win), hours: slot.hours, subjectLabel: slot.subjectLabel };
          else if (win[0] && win[0].generic) content = { text: win[0].chunkText, hours: win[0].hours, subjectLabel: win[0].subjectLabel || slot.subjectLabel };
          const dmg = prevDeficit.kind === 'partial' ? '이월' : '밀림';
          let fromExtra = '';
          if (prevDeficit.kind === 'partial' && src.course) {
            const rest = stream.slice(src.tStart + prevDeficit.e, src.tStart + src.cap);
            const srcParts = groupLectureParts(stream.slice(src.tStart, src.tStart + src.cap));
            fromExtra = ` · ${restAfterPartsFromParts(groupLectureParts(rest), srcParts)} 이월`;
          } else if (prevDeficit.kind === 'partial') {
            const ratio = prevDeficit.ratio || 0.5;
            fromExtra = ` · ${Math.round((1 - ratio) * 100)}% 분량 이월`;
          }
          content.dominoLabel = dmg;
          content.dominoFrom = `${src.day}요일(${mdText(src.date)})에서${fromExtra}`;
        } else if (start !== slot.tStart) {
          const si = tokenSourceIndex(q, start);
          const src = q[si] || slot;
          if (si >= 0 && si < k) {
            kind = 'shifted';
            if (slot.course) content = { text: courseWindowText(slot, win), hours: slot.hours, subjectLabel: slot.subjectLabel };
            else if (win[0] && win[0].generic) content = { text: win[0].chunkText, hours: win[0].hours, subjectLabel: win[0].subjectLabel || slot.subjectLabel };
            content.dominoLabel = '순연';
            content.dominoFrom = `${src.day}요일(${mdText(src.date)})에서`;
          }
        }
      }

      if (pendingCarry && kind !== 'partial' && kind !== 'miss') {
        const prev = pendingCarry;
        const remPct = Math.round((1 - prev.ratio) * 100);
        const shortPrev = prev.slot.text.replace(/^.*?—\s*/, '');
        if (kind !== 'moved' && kind !== 'shifted') kind = 'moved';
        content.text = `△ 이월 ${remPct}% (${prev.slot.day}요일): ${shortPrev} → ${content.text}`;
        content.hours = round1((Number(content.hours) || 0) + (Number(prev.hours) || 0) * (1 - prev.ratio));
        content.dominoLabel = content.dominoLabel || '이월';
        content.dominoFrom = content.dominoFrom || `${prev.slot.day}요일(${mdText(prev.slot.date)})에서 · ${remPct}% 분량 이월`;
        pendingCarry = null;
      }

      out.push({ slot, own, kind, content, e, start });

      if (kind === 'miss') {
        prevDeficit = { slot, e: 0, kind: 'miss', start, ratio: null };
      } else if (kind === 'partial' && slot.course && !content.ratioPartial) {
        prevDeficit = { slot, e, kind: 'partial', start, ratio: null };
      } else if (kind === 'partial') {
        prevDeficit = null;
      } else if (kind === null) {
        prevDeficit = null;
      } else if (prevDeficit && !(start + e < prevDeficit.slot.tStart + prevDeficit.slot.cap && start + e >= prevDeficit.slot.tStart)) {
        prevDeficit = null;
      }
      cursor = start + e;
    }
    return out;
  }
  function applyDominoToPlan(plan) {
    if (!plan || plan.track !== 'csat') return plan;
    const dc = dominoQueues();
    const kinds = {};
    Object.keys(dc.queues).forEach((subj) => { kinds[subj] = dominoKindsFor(dc.queues, subj); });
    plan.days.forEach((d) => {
      (d.items || []).forEach((it) => {
        const ref = dc.slotIndex[it.id];
        if (!ref) return;
        const e = kinds[ref.subj] && kinds[ref.subj][ref.k];
        if (!e) return;
        if (e.content) {
          it.text = e.content.text;
          it.hours = e.content.hours;
          if (e.content.subjectLabel) it.subjectLabel = e.content.subjectLabel;
        }
        if (e.kind === 'miss') {
          const nextSlot = (dc.queues[ref.subj] || [])[ref.k + 1] || null;
          it.domino = 'miss';
          it.movedOut = true;
          it.dominoLabel = nextSlot ? `→ ${mdText(nextSlot.date)}(${nextSlot.day})로 밀림` : '→ 다음 과목날로 밀림';
        } else if (e.kind === 'partial') {
          it.domino = 'partial';
          it.partialBadge = e.content.partialBadge || '일부 완료 · 나머지 이월';
        } else if (e.kind === 'moved') {
          it.domino = 'moved';
          it.dominoLabel = e.content.dominoLabel || '밀림';
          it.dominoFrom = e.content.dominoFrom || '';
        } else if (e.kind === 'shifted') {
          it.domino = 'shifted';
          it.dominoLabel = e.content.dominoLabel || '순연';
          it.dominoFrom = e.content.dominoFrom || '';
        }
      });
    });
    /* v15 — 과목 큐에 없는 항목(탐구 일일 블록·회복·복습 등): 비율 △면 남은 분량을 같은 과목의 다음 날 앞에 붙인다 */
    const pCur = progressStore[plan.key];
    if (pCur && pCur.partial) {
      const carryQueue = [];
      plan.days.forEach((d, di) => {
        (d.items || []).forEach((it) => {
          if (dc.slotIndex[it.id]) return;
          const part = pCur.partial[it.id];
          if (taskMarkOf(pCur, it.id) !== 'half' || !part) return;
          const ratio = part.mode === 'lecture' ? 0.5 : Math.max(0.05, Math.min(0.95, Number(part.ratio) || 0.5));
          const pct = Math.round(ratio * 100);
          const badge = `${pct}% 완료 · ${100 - pct}% 이월`;
          it.domino = 'partial';
          it.partialBadge = badge;
          if (it.text.indexOf('% 완료') < 0) it.text = `${it.text} · ${badge}`;
          carryQueue.push({
            dayIdx: di, subject: it.subject, hourPart: round1((Number(it.hours) || 0) * (1 - ratio)),
            pct, srcDay: d.day, body: it.text.replace(/^.*?—\s*/, '').replace(new RegExp(' · ' + pct + '% 완료.*$'), '')
          });
        });
      });
      carryQueue.forEach((c) => {
        for (let dj = c.dayIdx + 1; dj < plan.days.length; dj++) {
          const d2 = plan.days[dj];
          if (d2.academy) continue;
          const targets = (d2.items || []).filter((x) => !x.movedOut && x.subject === c.subject && !dc.slotIndex[x.id]);
          if (!targets.length) continue;
          const t = targets[0];
          if (t.domino === 'moved' || t.domino === 'shifted') break;
          t.text = `△ 이월 ${100 - c.pct}% (${c.srcDay}요일): ${c.body} → ${t.text}`;
          t.hours = round1((Number(t.hours) || 0) + c.hourPart);
          t.domino = 'moved';
          t.dominoLabel = '이월';
          t.dominoFrom = `${c.srcDay}요일에서 · ${100 - c.pct}% 분량 이월`;
          break;
        }
      });
    }
    return plan;
  }
  /* 주간 상태바용 집계: 이번 주 ✕/△ 수 · 이번 주·다음 주 순연 수 · 전체 ✕/△ 수 */
  function dominoSummary(plan) {
    const out = { thisWeekMiss: 0, thisWeekPartial: 0, thisWeekShift: 0, nextWeekShift: 0, totalMiss: 0, totalPartial: 0, active: true };
    if (!plan || plan.track !== 'csat' || !DB) return out;
    const dc = dominoQueues();
    const flat = yearFlatWeeks();
    const curIdx = flat.findIndex((x) => `csat|${x.qid}|${x.spid}|${x.weekIdx}` === plan.key);
    const nextFlat = (curIdx >= 0 && curIdx + 1 < flat.length) ? flat[curIdx + 1] : null;
    const nextKey = nextFlat ? `csat|${nextFlat.qid}|${nextFlat.spid}|${nextFlat.weekIdx}` : null;
    Object.keys(dc.queues).forEach((subj) => {
      if (!Array.isArray(dc.queues[subj])) return;
      const list = dominoKindsFor(dc.queues, subj);
      list.forEach((e) => {
        if (e.own === 'miss') {
          out.totalMiss++;
          if (e.slot.weekKey === plan.key) out.thisWeekMiss++;
        }
        if (e.own === 'half' && partialOfSlot(e.slot) && e.kind === 'partial') {
          out.totalPartial++;
          if (e.slot.weekKey === plan.key) out.thisWeekPartial++;
        }
        if (e.slot.weekKey === plan.key && (e.kind === 'moved' || e.kind === 'shifted')) out.thisWeekShift++;
        if (nextKey && e.slot.weekKey === nextKey && (e.kind === 'moved' || e.kind === 'shifted')) out.nextWeekShift++;
      });
    });
    return out;
  }
  function carryUndoAll() {
    let n = 0;
    Object.keys(progressStore || {}).forEach((k) => {
      const p = progressStore[k];
      if (!p || !p.mark) return;
      Object.keys(p.mark).forEach((id) => {
        const hasPart = p.partial && p.partial[id];
        if (p.mark[id] === 'miss' || (p.mark[id] === 'half' && hasPart)) { delete p.mark[id]; n++; }
        if (hasPart) delete p.partial[id];
      });
      if (p.movedOut && Object.keys(p.movedOut).length) { p.movedOut = {}; p.extras = {}; p.carry = []; }
    });
    if (n > 0) saveProgress();
    return n;
  }
  /* v15 — 연간 완주율: 전체 강의 토큰 중 완료(○ 100% · △ 비율)한 강수 */
  function annualProgress() {
    if (!DB) return { pct: 0, done: 0, total: 0, totalSlots: 0, doneSlots: 0 };
    let done = 0, total = 0, doneSlots = 0, totalSlots = 0;
    let dc = null;
    try { dc = dominoQueues(); } catch (e) { dc = null; }
    if (!dc) return { pct: 0, done: 0, total: 0, totalSlots: 0, doneSlots: 0 };
    ['korean', 'math', 'english', 'social', 'science'].forEach((subj) => {
      const q = dc.queues[subj] || [];
      q.forEach((slot) => {
        const cap = slot.course ? slot.cap : 1;
        total += cap; totalSlots += 1;
        const p = progressStore[slot.weekKey];
        if (!p) return;
        const frac = taskFractionOf(p, slot.itemId);
        if (frac > 0) { done += cap * frac; doneSlots += frac >= 1 ? 1 : 0; }
      });
    });
    const d = Math.round(done * 10) / 10;
    return { pct: total > 0 ? Math.round(done / total * 100) : 0, done: d, total, totalSlots, doneSlots };
  }
  /* v15 — 연속 학습(스트릭): 오늘(아직 안 했으면 어제)부터 거꾸로 ○/△ 기록이 이어진 날 수 */
  function studyStreak() {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    let streak = 0;
    for (let i = 0; i < 400; i++) {
      const d = addDaysDate(today, -i);
      const cp = calendarPosition(d);
      const wk = `csat|${cp.quarter}|${cp.subperiod}|${cp.weekIdx}`;
      const p = progressStore[wk];
      const dayName = DAYS[cp.dayIdx];
      let active = false;
      if (p && p.mark) {
        Object.keys(p.mark).forEach((id) => {
          if (id.indexOf(`|${dayName}|`) >= 0) {
            const m = p.mark[id];
            if (m === 'done' || m === 'half') active = true;
          }
        });
      }
      if (active) streak++;
      else if (i === 0) continue;
      else break;
    }
    return streak;
  }
  /* v15 — 이번 주 밀림 현황(✕ N · △ M)과 정상 여부 */
  function weekShiftStatus(plan) {
    const dom = dominoSummary(plan);
    const miss = dom.thisWeekMiss || 0, part = dom.thisWeekPartial || 0;
    return { miss, part, total: miss + part, normal: (miss + part) === 0 };
  }

  /* 오늘 기준 요약(홈 화면용). 현재 탐색 위치(state)는 건드리지 않는다. */
  function todaySnapshot() {
    const cp = calendarPosition();
    const q = $quarterById(cp.quarter);
    const sp = q && q.subperiods.find((x) => x.id === cp.subperiod);
    const saved = {
      quarter: state.quarter, subperiod: state.subperiod, weekIdx: state.weekIdx,
      day: state.day, dayPicked: state.dayPicked, dayStamp: state.dayStamp
    };
    state.quarter = cp.quarter; state.subperiod = cp.subperiod; state.weekIdx = cp.weekIdx;
    state.day = cp.dayIdx; state.dayPicked = true; state.dayStamp = todayStamp();
    const plan = buildWeekPlan();
    const p = getProgress(plan.key);
    const disp = displayedDays(plan, p);
    const day = disp[cp.dayIdx] || disp[0] || { items: [] };
    const activeItems = (day.items || []).filter((it) => !it.movedOut);
    const totalH = round1(activeItems.reduce((a, it) => a + (Number(it.hours) || 0), 0));
    let doneH = 0, doneCount = 0;
    activeItems.forEach((it) => {
      const fr = taskFractionOf(p, it.id);
      doneH += (Number(it.hours) || 0) * fr;
      if (fr > 0) doneCount++;
    });
    doneH = round1(doneH);
    const lc = calendarDatesForWeek(cp.quarter, cp.subperiod, cp.weekIdx);
    const week = (sp && sp.weeks && (sp.weeks[cp.weekIdx] || sp.weeks[0])) || { week: cp.weekIdx + 1 };
    const dom = dominoSummary(plan);
    const snap = {
      qid: cp.quarter, spid: cp.subperiod, weekIdx: cp.weekIdx, dayIdx: cp.dayIdx,
      weekLabel: `${cp.quarter} · ${sp ? sp.label : ''} ${week.week}주차 · ${DAYS[cp.dayIdx]}`,
      day: DAYS[cp.dayIdx], date: lc.days[cp.dayIdx] || lc.monday,
      totalH, doneH, itemCount: activeItems.length, doneCount,
      misses: dom.thisWeekMiss, partials: dom.thisWeekPartial,
      totalMiss: dom.totalMiss, totalPartial: dom.totalPartial
    };
    state.quarter = saved.quarter; state.subperiod = saved.subperiod; state.weekIdx = saved.weekIdx;
    state.day = saved.day; state.dayPicked = saved.dayPicked; state.dayStamp = saved.dayStamp;
    return snap;
  }

  /* v7 — 주간 체크 3단 상태: ○(done) → △(half) → ✕(miss) → 빈칸 */
  const TASK_MARK_NEXT = { none: 'done', done: 'half', half: 'miss', miss: null };
  function taskMarkOf(p, id) {
    if (p && p.mark && p.mark[id]) return p.mark[id];
    if (p && p.checked && p.checked[id]) return 'done';
    return 'none';
  }
  function setTaskMark(p, id, mark) {
    if (!p.mark) p.mark = {};
    if (mark && mark !== 'none') p.mark[id] = mark; else delete p.mark[id];
    if (mark === 'done') p.checked[id] = true; else delete p.checked[id];
  }
  function taskCounts(p, items) {
    let done = 0, half = 0, miss = 0, score = 0;
    (items || []).forEach((it) => {
      const m = taskMarkOf(p, it.id);
      if (m === 'done') { done++; score += 1; }
      else if (m === 'half') { half++; score += taskFractionOf(p, it.id); }
      else if (m === 'miss') miss++;
    });
    return { done, half, miss, total: (items || []).length, score: Math.round(score * 100) / 100 };
  }
  function fmtHalf(x) { const v = Math.round(x * 10) / 10; return Number.isInteger(v) ? String(v) : v.toFixed(1); }
  function taskCheckSymbol(mark) {
    if (mark === 'done') return I.check;
    if (mark === 'half') return '△';
    if (mark === 'miss') return '✕';
    return '';
  }
  function taskAriaChecked(mark) { return mark === 'done' ? 'true' : mark === 'half' ? 'mixed' : 'false'; }
  function taskStateLabel(mark) { return mark === 'done' ? '했다' : mark === 'half' ? '일부' : mark === 'miss' ? '못함' : '안 함'; }
  function todayStamp() { return dateKeyOf(new Date()); }
  function todayPlanDayIdx(plan) {
    const pl = plan || buildWeekPlan();
    const today = DAYS[todayIdx()];
    const i = (pl.days || []).findIndex((d) => d.day === today);
    return i >= 0 ? i : todayIdx();
  }

  /* =========================================================
     v9 — 주간 체크리스트 보강: SVG 도넛 시간표 · 오답 메모 · 1년 위치/주차 이동
     ========================================================= */
  function loadMemoStore() { try { return JSON.parse(localStorage.getItem('curri_memo_v1') || '{}') || {}; } catch (e) { return {}; } }
  function saveMemoStore(store) { try { localStorage.setItem('curri_memo_v1', JSON.stringify(store)); } catch (e) { /* ignore */ } }
  function memoKeyOf(plan, day, dateK) { return dateK ? `${plan.key}|${day.day}|${dateK}` : `${plan.key}|${day.day}`; }
  /* v11 — 날짜별 메모 키(YYYY-MM-DD). v9 레거시 키(날짜 없음)는 오늘 슬롯에 한해 이어받는다. */
  function memoValueOf(store, plan, day, dateK) {
    if (!day) return '';
    const k = memoKeyOf(plan, day, dateK);
    if (store[k] !== undefined) return store[k];
    if (dateK && dateK === todayStamp()) {
      const legacy = memoKeyOf(plan, day, null);
      if (store[legacy] !== undefined) return store[legacy];
    }
    return '';
  }
  function yearFlatWeeks() {
    const out = [];
    ((DB.csat_year_roadmap && DB.csat_year_roadmap.quarters) || []).forEach((q) => {
      (q.subperiods || []).forEach((sp) => {
        (sp.weeks || []).forEach((w, i) => out.push({ qid: q.id, spid: sp.id, weekIdx: i, spLabel: sp.label, weekNo: w.week, label: `${q.id} · ${sp.label} ${w.week}주차` }));
      });
    });
    return out;
  }
  function yearFlatIndex(qid, spid, weekIdx) {
    return yearFlatWeeks().findIndex((x) => x.qid === qid && x.spid === spid && x.weekIdx === (weekIdx | 0));
  }
  /* v11 — 화면에 보여줄 주차의 실제 달력 날짜(월~일). 오늘 날짜로 매핑한 위치에서 주차가 ±n칸 움직이면 날짜도 ±7n일 움직인다. */
  function calendarWeekInfo(now) {
    const src = now || new Date();
    const today = new Date(src.getFullYear(), src.getMonth(), src.getDate());
    const cp = calendarPosition(today);
    const anchorIdx = yearFlatIndex(cp.quarter, cp.subperiod, cp.weekIdx);
    const displayIdx = yearFlatIndex(state.quarter, state.subperiod, state.weekIdx);
    const delta = (anchorIdx >= 0 && displayIdx >= 0) ? (displayIdx - anchorIdx) : 0;
    const monday = addDaysDate(mondayOfDate(today), delta * 7);
    const days = DAYS.map((_, i) => addDaysDate(monday, i));
    return {
      today, todayKey: dateKeyOf(today), cp, anchorIdx, displayIdx, delta, monday, days,
      isCurrent: anchorIdx >= 0 && displayIdx >= 0 && delta === 0,
      todayInWeek: dateKeyOf(monday) === dateKeyOf(mondayOfDate(today))
    };
  }
  /* 오늘 날짜 기준(분기·세부 기간·주차·요일)으로 위치를 맞춘다. 같은 날 사용자가 직접 옮긴 탐색은 weekManual로 구분한다. */
  function applyCalendarToday() {
    const cp = calendarPosition();
    state.quarter = cp.quarter;
    state.subperiod = cp.subperiod;
    state.weekIdx = cp.weekIdx;
    state.lastCalendarDay = todayStamp();
    state.weekManual = false;
    state.dayPicked = false;
    state.day = cp.dayIdx;
    state.dayStamp = todayStamp();
    ensureValidDrill();
  }
  function openWeeklyDefault() {
    if (!state.weekManual) applyCalendarToday();
    go('weekly');
  }
  function weeklyDonutHTML(plan, p, day, items) {
    if (!day || day.academy || !items.length) {
      return `<div class="card v9-donutcard" data-testid="weekly-donut"><div class="v9-donut-head"><div class="section-title">${I.chart} 오늘 공부 시간</div><span class="v9-donut-sub">${day && day.academy ? '학원 (자동 비움)' : '오늘 계획 없음'}</span></div><div class="v9-donut-empty">${day && day.academy ? '등원일이라 오늘 시간표는 비워 뒀어요.' : '오늘 배정된 학습 블록이 없어요.'}</div></div>`;
    }
    const groups = [];
    const findG = (k) => groups.find((g) => g.key === k);
    items.forEach((it) => {
      const k = it.subject || 'review';
      let g = findG(k);
      if (!g) { g = { key: k, name: it.subjectLabel || ({ korean: '국어', math: '수학', english: '영어', social: '통합사회', science: '통합과학', inquiry: '탐구', review: '회복·오답' }[k] || k), color: SUBJ_COLOR[k] || '#64748B', hours: 0, done: 0, marks: [] }; groups.push(g); }
      const h = Number(it.hours) || 0;
      const m = taskMarkOf(p, it.id);
      g.hours += h;
      g.done += h * taskFractionOf(p, it.id);
      g.marks.push(m);
    });
    const total = round1(groups.reduce((a, g) => a + g.hours, 0));
    const doneH = round1(groups.reduce((a, g) => a + g.done, 0));
    const C = 2 * Math.PI * 44;
    let off = 0;
    const segs = groups.map((g) => {
      const frac = total > 0 ? g.hours / total : 0;
      const len = Math.max(0, frac * C);
      const seg = `<circle class="v9-donut-seg" data-testid="donut-seg-${esc(g.key)}" data-subj="${esc(g.key)}" cx="60" cy="60" r="44" fill="none" stroke="${g.color}" stroke-width="15" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" stroke-linecap="butt" transform="rotate(-90 60 60)"></circle>`;
      off += len;
      return seg;
    }).join('');
    const legend = groups.map((g) => {
      const pct = total > 0 ? Math.round(g.hours / total * 100) : 0;
      let st = '';
      if (g.marks.length && g.marks.every((m) => m === 'done')) st = '<span class="v9-dl-state done">○</span>';
      else if (g.marks.some((m) => m === 'done' || m === 'half')) st = '<span class="v9-dl-state half">△</span>';
      else if (g.marks.length && g.marks.every((m) => m === 'miss')) st = '<span class="v9-dl-state miss">✕</span>';
      else st = '<span class="v9-dl-state none">·</span>';
      return `<li data-testid="donut-legend-${esc(g.key)}"><span class="v9-dl-dot" style="background:${g.color}"></span><span class="v9-dl-name">${esc(g.name)}</span><span class="v9-dl-h">${fmt1(g.hours)}h · ${pct}%</span>${st}</li>`;
    }).join('');
    return `<div class="card v9-donutcard" data-testid="weekly-donut">
      <div class="v9-donut-head"><div class="section-title">${I.chart} 오늘 공부 시간 — 원형 표</div><span class="v9-donut-sub">○100% · △완료 비율</span></div>
      <div class="v9-donut-body">
        <div class="v9-donut-svgwrap">
          <svg viewBox="0 0 120 120" class="v9-donut-svg" role="img" aria-label="오늘 과목별 공부 시간 원형 차트">
            <circle cx="60" cy="60" r="44" fill="none" stroke="#EDF1F6" stroke-width="15"></circle>
            ${segs}
          </svg>
          <div class="v9-donut-center"><span class="v9-dc-total" data-testid="weekly-donut-total">오늘 총 ${fmtN(total)}h</span><b class="v9-dc-done" data-testid="weekly-donut-done">완료 ${fmtN(doneH)}h</b></div>
        </div>
        <ul class="v9-donut-legend" data-testid="weekly-donut-legend">${legend}</ul>
      </div>
    </div>`;
  }
  function weeklyMemoHTML(plan, day, cal) {
    const store = loadMemoStore();
    const info = cal || calendarWeekInfo();
    const dObj = day && day.day ? day : (plan.days[state.day] || plan.days[0]);
    const diRaw = dObj ? DAYS.indexOf(dObj.day) : 0;
    const di = diRaw >= 0 ? diRaw : 0;
    const dateObj = info && info.days ? info.days[di] : null;
    const dateK = dateObj ? dateKeyOf(dateObj) : '';
    const val = memoValueOf(store, plan, dObj, dateK);
    const dateLabel = dateObj && dObj ? `${mdText(dateObj)} (${dObj.day})` : '';
    return `<div class="card v9-memoc" data-testid="weekly-memo-card">
      <div class="v9-donut-head"><div class="section-title">${I.note} 오늘의 복습·오답 메모</div><span class="v9-donut-sub" data-testid="weekly-memo-date">자동 저장${dateLabel ? ` · ${esc(dateLabel)}` : ''}</span></div>
      <textarea id="weekly-memo" class="v9-memo" data-testid="weekly-memo" rows="2" maxlength="240" placeholder="오늘 막힌 문제·내일 다시 볼 것 한 줄">${esc(val)}</textarea>
    </div>`;
  }
  function weeklyYearPosHTML(plan) {
    const flat = yearFlatWeeks();
    const idx = flat.findIndex((x) => x.qid === state.quarter && x.spid === state.subperiod && x.weekIdx === state.weekIdx);
    const curQ = state.quarter;
    const qi = qIndex(curQ);
    const pills = Q_IDS.map((q, k) => `<button type="button" class="v9-yp-q ${q === curQ ? 'on' : ''} ${k < qi ? 'done' : ''}" data-action="week-jump-q" data-qid="${q}" data-testid="weekly-jump-${q}" aria-pressed="${q === curQ}"><b>${q}</b><i>${esc(Q_SHORT[q])}</i></button>${k < 3 ? '<span class="v9-yp-arrow">→</span>' : ''}`).join('');
    let total = 0, pos = 1;
    ((DB.csat_year_roadmap && DB.csat_year_roadmap.quarters) || []).forEach((q) => {
      (q.subperiods || []).forEach((sp) => {
        const cnt = subperiodWeekCount(sp);
        for (let i = 0; i < cnt; i++) {
          total++;
          if (q.id === state.quarter && sp.id === state.subperiod && i === (state.weekIdx | 0)) pos = total;
        }
      });
    });
    total = total || 48;
    const cur = idx >= 0 ? flat[idx] : null;
    const prevDisabled = idx <= 0;
    const nextDisabled = idx < 0 || idx >= flat.length - 1;
    const cal = calendarWeekInfo();
    const dateText = cal.isCurrent
      ? `오늘 ${fullDateText(cal.today)}`
      : `${mdText(cal.days[0])} (${DAYS[0]}) ~ ${mdText(cal.days[6])} (${DAYS[6]})`;
    return `<div class="card v9-yearpos" data-testid="weekly-year-position">
      <div class="v9-donut-head"><div class="section-title">${I.cal} 1년 중 지금 위치</div><span class="v9-donut-sub" data-testid="weekly-year-pos-label">${esc(cur ? cur.label : `${curQ} 진행 중`)} · ${pos}/${total}주</span></div>
      <div class="v9-yp-flow" data-testid="weekly-year-qflow">${pills}</div>
      <div class="v9-yp-bar" role="progressbar" aria-valuemin="1" aria-valuemax="${total}" aria-valuenow="${pos}"><i style="width:${Math.round(pos / total * 100)}%"></i></div>
      <div class="v9-yp-now">지금: <b>${esc(curQ)} ${esc(Q_SHORT[curQ])}</b> · ${esc(cur ? `${cur.spLabel} ${cur.weekNo}주차` : plan.weekLabel)}<br><span class="v9-yp-date" data-testid="weekly-year-date">${esc(dateText)}</span></div>
      <div class="v9-yp-nav">
        <button type="button" class="btn btn-soft btn-sm" data-action="week-nav" data-dir="-1" data-testid="weekly-week-prev" ${prevDisabled ? 'disabled' : ''}>← 이전 주차</button>
        <button type="button" class="btn btn-soft btn-sm" data-action="week-nav" data-dir="1" data-testid="weekly-week-next" ${nextDisabled ? 'disabled' : ''}>다음 주차 →</button>
      </div>
      <button type="button" class="btn btn-ghost btn-sm v9-yp-today" data-action="week-today" data-testid="weekly-today-btn">오늘로 돌아가기 · ${mdText(cal.today)} (${DAYS[cal.cp.dayIdx]})</button>
    </div>`;
  }

  /* =========================================================
     VIEW: mock (v15 모고 관리 — 기록·SVG 추이·이유별 분석·커리/시간 반영)
     ========================================================= */
  let mockDraft = null;
  let weeklyAllocOpen = false;
  function freshMockDraft() {
    return { preset: MOCK_PRESETS[0], customName: '', reasons: {}, memo: '' };
  }
  function mockDeltaBadge(cur, prev) {
    if (!prev) return '';
    const d = Number(prev) - Number(cur); // 등급 숫자가 작아지면 상승
    if (d > 0) return `<span class="md-delta up" data-testid="mock-delta-up">↑${d}</span>`;
    if (d < 0) return `<span class="md-delta down" data-testid="mock-delta-down">↓${-d}</span>`;
    return `<span class="md-delta flat" data-testid="mock-delta-flat">−</span>`;
  }
  function mockSubjectAnalysis(rec, prevRec) {
    const out = [];
    MOCK_SUBJ_KEYS.forEach((k) => {
      const sc = rec && rec.scores ? rec.scores[k] : null;
      if (!sc || !(Number(sc.grade) > 0)) return;
      const g = Number(sc.grade);
      let pg = 0, source = '';
      if (prevRec && prevRec.scores && prevRec.scores[k] && Number(prevRec.scores[k].grade) > 0) {
        pg = Number(prevRec.scores[k].grade); source = '직전 모고';
      } else {
        const dg = Number(state.form.grades && state.form.grades[k]);
        if (dg > 0) { pg = dg; source = '진단 등급'; }
      }
      const delta = pg ? pg - g : 0; // +면 상승
      const tags = (rec.reasons && rec.reasons[k]) || [];
      const has = (t) => tags.indexOf(t) >= 0;
      let comment = '', boost = false, mode = 'keep';
      if (has('개념·이해 부족')) {
        comment = `개념 구멍이 드러난 거야${delta < 0 ? ` (${source} 대비 ${-delta}등급 하락)` : ''}. 시간 +0.5h 보강하고 개념/기출 단계로 살짝 당기자.`;
        boost = true; mode = 'boost';
      } else if (has('독해·자료 미숙')) {
        comment = '문풀 양보다 선지 근거·자료 해석 복기에 시간 더 써.';
      } else if (has('실수·계산') || has('시간 부족')) {
        comment = '개념으로 돌아가지 마. 기출 타임어택이랑 실모 오답 체크부터 잡아.';
      } else if (has('컨디션·긴장')) {
        comment = '그날 컨디션 탓이면 루틴은 그대로 유지해. 다음 시험 시간 배분만 다시 점검하자.';
      } else if (delta < 0) {
        comment = `${source} 대비 ${-delta}등급 내려갔어. 오답 원인을 태그로 적어 두면 다음 커리에 바로 반영할게.`;
      } else if (delta > 0) {
        comment = `${source} 대비 ${delta}등급 올랐어. 지금 루틴 그대로 유지해.`;
      } else {
        comment = '등급 유지. 약점 단원만 짚어서 다음 시험에 확실히 올려.';
      }
      out.push({
        key: k, label: MOCK_SUBJ_LABEL[k], grade: g, prevGrade: pg, delta, deltaText: delta > 0 ? `↑${delta}` : delta < 0 ? `↓${-delta}` : '−',
        tags, comment, boost, mode, source
      });
    });
    return out;
  }
  function mockChartHTML(records, subj) {
    const pts = [];
    records.forEach((r) => {
      const sc = r.scores && r.scores[subj];
      if (sc && Number(sc.grade) > 0) pts.push({ rec: r, g: Number(sc.grade) });
    });
    if (!pts.length) {
      return `<div class="mock-chart-empty" data-testid="mock-chart-empty">아직 ${MOCK_SUBJ_LABEL[subj]} 기록이 없어요. 모고를 저장하면 여기에 추이 그래프가 그려져요.</div>`;
    }
    const W = 320, H = 150, padL = 28, padR = 16, padT = 18, padB = 28;
    const x = (i) => pts.length === 1 ? W / 2 : padL + (W - padL - padR) * (i / (pts.length - 1));
    const y = (g) => padT + (Math.max(1, Math.min(9, g)) - 1) / 8 * (H - padT - padB);
    const grid = [1, 3, 5, 7, 9].map((g) => `<line x1="${padL - 4}" x2="${W - padR}" y1="${y(g).toFixed(1)}" y2="${y(g).toFixed(1)}" stroke="#E5E9F2" stroke-width="1"/><text x="${padL - 10}" y="${(y(g) + 3.5).toFixed(1)}" text-anchor="end" class="mc-gridt">${g}</text>`).join('');
    const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.g).toFixed(1)}`).join(' ');
    const line = pts.length > 1 ? `<path d="${d}" fill="none" stroke="#2563EB" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" data-testid="mock-chart-line"/>` : '';
    const dots = pts.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.g).toFixed(1)}" r="4.6" fill="#2563EB" stroke="#fff" stroke-width="2" data-testid="mock-point-${i}"/><text x="${x(i).toFixed(1)}" y="${(y(p.g) - 9).toFixed(1)}" text-anchor="middle" class="mc-val">${p.g}</text><text x="${x(i).toFixed(1)}" y="${H - 9}" text-anchor="middle" class="mc-x">${esc(String(p.rec.date || '').slice(5).replace('-', '/'))}</text>`).join('');
    const last = pts[pts.length - 1].g;
    const first = pts[0].g;
    const totalD = first - last;
    const trendTxt = pts.length > 1 ? (totalD > 0 ? `↑${totalD} 상승` : totalD < 0 ? `↓${-totalD} 하락` : '− 유지') : '첫 기록';
    return `<div class="mock-chart" data-testid="mock-chart" data-subj="${subj}">
      <svg viewBox="0 0 ${W} ${H}" class="mock-svg" role="img" aria-label="${MOCK_SUBJ_LABEL[subj]} 등급 추이 그래프 — 1등급이 위" data-testid="mock-chart-svg">
        ${grid}${line}${dots}
      </svg>
      <div class="mock-chart-legend" data-testid="mock-chart-legend"><span>${MOCK_SUBJ_LABEL[subj]} · 기록 ${pts.length}건 · 최근 ${last}등급</span><span class="mcl-trend ${totalD > 0 ? 'up' : totalD < 0 ? 'down' : 'flat'}" data-testid="mock-chart-trend">${trendTxt}</span></div>
    </div>`;
  }
  function readMockForm() {
    const presetEl = $('#mock-preset');
    const customEl = $('#mock-custom-name');
    const preset = presetEl ? presetEl.value : MOCK_PRESETS[0];
    const name = (preset === '__custom__' ? (customEl ? customEl.value.trim() : '') : preset) || (customEl ? customEl.value.trim() : '');
    const dateEl = $('#mock-date');
    const date = (dateEl && dateEl.value) ? dateEl.value : todayStamp();
    const scores = {}; const reasons = {};
    MOCK_SUBJ_KEYS.forEach((k) => {
      const gEl = $('#mock-grade-' + k);
      const sEl = $('#mock-score-' + k);
      const g = gEl ? Number(gEl.value) : 0;
      const sc = sEl && sEl.value !== '' ? Number(sEl.value) : null;
      if (g > 0) scores[k] = { grade: g, score: (sc === null || isNaN(sc)) ? null : sc };
      if (mockDraft && mockDraft.reasons && mockDraft.reasons[k] && mockDraft.reasons[k].length) reasons[k] = mockDraft.reasons[k].slice();
    });
    const memoEl = $('#mock-memo');
    const memo = memoEl ? String(memoEl.value || '').slice(0, 100) : '';
    return { name, date, scores, reasons, memo };
  }
  function saveMockRecord() {
    if (!mockDraft) mockDraft = freshMockDraft();
    const data = readMockForm();
    if (!data.name) { toast('시험명을 골라 주거나 직접 입력해 주세요.', 2600); return; }
    if (!Object.keys(data.scores).length) { toast('과목을 최소 1개는 등급과 함께 넣어 주세요.', 2600); return; }
    const arr = loadMocks();
    arr.push({ id: 'mk|' + Date.now() + '|' + Math.floor(Math.random() * 1000), name: data.name, date: data.date, createdAt: Date.now(), scores: data.scores, reasons: data.reasons, memo: data.memo });
    saveMocks(arr);
    mockDraft = freshMockDraft();
    rerender(false);
    window.scrollTo(0, 0);
    toast('모고 기록을 저장했어요. 추이 그래프와 분석이 바로 갱신됐어요.', 2800);
  }
  function deleteMockRecord(id) {
    const arr = loadMocks().filter((r) => r.id !== id);
    saveMocks(arr);
    rerender(true);
    toast('모고 기록 1건을 지웠어요.', 2200);
  }
  function applyMockAdjustment() {
    const arr = mockSorted();
    if (!arr.length) return;
    const last = arr[arr.length - 1];
    const prev = arr.length > 1 ? arr[arr.length - 2] : null;
    const analyses = mockSubjectAnalysis(last, prev);
    const boosts = analyses.filter((a) => a.boost);
    if (!boosts.length) { toast('시간 보강이 필요한 과목(개념·이해 부족)이 없어요.', 2600); return; }
    const prevSnapshot = state.form.customAlloc ? clone(state.form.customAlloc) : null;
    const changeLines = [];
    const curPhaseKey = PHASE_BY_SUB[currentCsat().sp.id];
    Object.keys(PHASE_BY_SUB).forEach((spid) => {
      const phaseKey = PHASE_BY_SUB[spid];
      const cur = computeAllocation(phaseKey, state.form);
      const v = { korean: cur.v.korean, math: cur.v.math, english: cur.v.english, inquiry: cur.v.inquiry };
      const off = [];
      ALLOC_KEYS.forEach((k) => { if (!(v[k] > 0)) { v[k] = 0; off.push(k); } });
      boosts.forEach((b) => {
        let k = b.key;
        if (k === 'social' || k === 'science') k = 'inquiry';
        if (ALLOC_KEYS.indexOf(k) < 0) return;
        const before = v[k];
        v[k] = round1(v[k] + 0.5);
        const gradeRank = (x) => {
          if (x === 'inquiry') return Math.max(effGrade(state.form.grades.social), effGrade(state.form.grades.science));
          return effGrade(state.form.grades[x]);
        };
        const cands = ALLOC_KEYS.filter((x) => x !== k && off.indexOf(x) < 0 && v[x] - 0.5 >= 0.5)
          .sort((a2, b2) => (gradeRank(a2) - gradeRank(b2)) || (v[b2] - v[a2]));
        if (cands.length) {
          const donor = cands[0];
          v[donor] = round1(v[donor] - 0.5);
          if (phaseKey === curPhaseKey) {
            changeLines.push({ subj: k, plus: round1(v[k] - before), donor, donorMinus: 0.5, name: ALLOC_GROUP_META[k].name, donorName: ALLOC_GROUP_META[donor].name });
          }
        }
      });
      if (!state.form.customAlloc) state.form.customAlloc = {};
      state.form.customAlloc[phaseKey] = { v, off };
    });
    const seen = {}; const uniq = [];
    changeLines.forEach((c) => { const key = `${c.subj}|${c.donor}`; if (seen[key]) return; seen[key] = 1; uniq.push(c); });
    const summaryBits = uniq.map((c) => `${c.name} +${fmt1(c.plus)}h · ${c.donorName} −${fmt1(c.donorMinus)}h`);
    if (!summaryBits.length) {
      // 보강 과목이 꺼져 있어 시간을 못 옮긴 경우 — 과목을 켜 두라고 안내
      state.form.customAlloc = prevSnapshot ? clone(prevSnapshot) : null;
      toast('보강할 과목이 꺼져 있어 시간을 옮기지 못했어요. 과목 토글을 켜고 다시 눌러 주세요.', 3200);
      return;
    }
    const boostNames = boosts.map((b) => b.label).join('·');
    state.mockAdjust = {
      active: true, appliedAt: todayStamp(),
      boostKeys: boosts.map((b) => b.key),
      summary: `${boostNames} 보강 — ${summaryBits.join(' / ')}`,
      prevCustomAlloc: prevSnapshot
    };
    dominoCache = null;
    saveState();
    rerender(true);
    toast('모고 분석을 커리·시간 배분에 반영했어요. 플래너·로드맵·홈에 표시돼요.', 3200);
  }
  function undoMockAdjustment() {
    const a = state.mockAdjust;
    if (!a || !a.active) return;
    state.form.customAlloc = a.prevCustomAlloc ? clone(a.prevCustomAlloc) : null;
    state.mockAdjust = null;
    dominoCache = null;
    saveState();
    rerender(true);
    toast('모고 분석 반영을 되돌렸어요. 원래 시간 배분으로 돌아왔어요.', 2600);
  }
  function renderMock() {
    const records = mockSorted();
    if (!mockDraft) mockDraft = freshMockDraft();
    const mfilter = MOCK_SUBJ_KEYS.indexOf(state.mockFilter) >= 0 ? state.mockFilter : 'math';
    const latest = records.length ? records[records.length - 1] : null;
    const prevRec = records.length > 1 ? records[records.length - 2] : null;
    const analyses = latest ? mockSubjectAnalysis(latest, prevRec) : [];
    const boosts = analyses.filter((a) => a.boost);

    const recList = records.slice().reverse().map((r, ri) => {
      const oi = records.length - 1 - ri;
      const prev = oi > 0 ? records[oi - 1] : null;
      const chips = MOCK_SUBJ_KEYS.map((k) => {
        const sc = r.scores && r.scores[k];
        if (!sc || !(Number(sc.grade) > 0)) return '';
        const pg = prev && prev.scores && prev.scores[k] && Number(prev.scores[k].grade) > 0 ? Number(prev.scores[k].grade) : 0;
        const tagList = (r.reasons && r.reasons[k]) || [];
        return `<div class="mr-subj" data-testid="mock-rec-subj-${k}"><span class="mr-sname">${MOCK_SUBJ_LABEL[k]}</span><b class="mr-grade">${sc.grade}등급</b>${sc.score !== null && sc.score !== undefined ? `<span class="mr-score">${sc.score}점</span>` : ''}${pg ? mockDeltaBadge(sc.grade, pg) : ''}<span class="mr-tags">${tagList.map((t) => `<i>${esc(t)}</i>`).join('')}</span></div>`;
      }).join('');
      return `<article class="card mock-rec ${ri === 0 ? 'latest' : ''}" data-testid="mock-record-${ri}">
        <div class="mrec-head">
          <div class="mrec-title"><b>${esc(r.name || '모고')}</b><span>${esc(String(r.date || '').replace(/-/g, '.'))}</span>${ri === 0 ? '<em class="mrec-latest">최근</em>' : ''}</div>
          <button type="button" class="mrec-del" data-action="mock-del" data-id="${esc(r.id)}" data-testid="mock-del-${ri}" aria-label="이 기록 지우기">지우기</button>
        </div>
        <div class="mrec-grid">${chips}</div>
        ${r.memo ? `<div class="mrec-memo">${esc(r.memo)}</div>` : ''}
      </article>`;
    }).join('');

    const analysisRows = analyses.map((a) => `<div class="ma-row ${a.boost ? 'boost' : ''}" data-testid="mock-analysis-${a.key}">
      <div class="ma-head">
        <span class="ma-name">${esc(a.label)}</span>
        <b class="ma-grade">${a.grade}등급</b>
        ${a.prevGrade ? `<span class="md-delta ${a.delta > 0 ? 'up' : a.delta < 0 ? 'down' : 'flat'}" data-testid="mock-analysis-delta-${a.key}">${a.deltaText}</span>` : ''}
        ${a.boost ? `<span class="ma-boost" data-testid="mock-boost-${a.key}">시간 +0.5h 제안</span>` : ''}
      </div>
      ${a.tags.length ? `<div class="ma-tags">${a.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
      <p class="ma-comment" data-testid="mock-comment-${a.key}">${esc(a.comment)}</p>
    </div>`).join('');

    $('#main').innerHTML = `
      <div class="mock-wrap" data-testid="mock-view">
        <div class="mock-hero">
          <div class="mock-h1">${I.chart.replace('<svg', '<svg style="width:22px;height:22px;flex:none;stroke:#2563EB"')} 모고 관리</div>
          <p class="mock-sub">모고 원점수·등급·오답 이유를 쌓으면 추이를 그리고, 이유에 맞춰 커리·시간을 자동으로 조정해 줘요.</p>
        </div>
        ${mockAdjustNoticeHTML()}
        <div class="mock-grid">
          <section class="card mock-form-card" data-testid="mock-form">
            <div class="section-title">모고 기록 추가</div>
            <div class="mf-row">
              <label class="mf-field"><span>시험명</span>
                <select id="mock-preset" data-testid="mock-preset">${MOCK_PRESETS.map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join('')}<option value="__custom__">직접 입력</option></select>
              </label>
              <label class="mf-field"><span>직접 입력 (선택)</span><input type="text" id="mock-custom-name" data-testid="mock-custom-name" placeholder="예: ○○ 실모 3회" maxlength="40"></label>
              <label class="mf-field"><span>응시 날짜</span><input type="date" id="mock-date" data-testid="mock-date" value="${esc(todayStamp())}"></label>
            </div>
            <div class="mf-subjects">
              ${MOCK_SUBJ_KEYS.map((k) => `<div class="mf-subj" data-testid="mock-subj-${k}">
                <div class="mf-subj-head">
                  <b>${MOCK_SUBJ_LABEL[k]}</b>
                  <label class="mf-mini">원점수 <input type="number" id="mock-score-${k}" data-testid="mock-score-${k}" min="0" max="100" inputmode="numeric" placeholder="-"></label>
                  <label class="mf-mini">등급 <select id="mock-grade-${k}" data-testid="mock-grade-${k}"><option value="0">선택</option>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<option value="${n}">${n}등급</option>`).join('')}</select></label>
                </div>
                <div class="mf-reasons" role="group" aria-label="${MOCK_SUBJ_LABEL[k]} 오답·하락 이유 태그">
                  ${MOCK_REASONS.map((r) => `<button type="button" class="mf-tag" data-action="mock-reason" data-subj="${k}" data-tag="${esc(r)}" data-testid="mock-reason-${k}-${esc(r)}" aria-pressed="false">${esc(r)}</button>`).join('')}
                </div>
              </div>`).join('')}
            </div>
            <input type="text" id="mock-memo" class="mf-memo" data-testid="mock-memo" maxlength="100" placeholder="한 줄 메모 (선택)">
            <button type="button" class="btn btn-primary mock-save" data-action="mock-save" data-testid="mock-save">모고 기록 저장</button>
          </section>

          <section class="card mock-chart-card" data-testid="mock-chart-card">
            <div class="section-title">${I.chart.replace('<svg', '<svg style="width:16px;height:16px;flex:none;color:var(--blue)"')} 성적 추이 <small class="mcc-sub">1등급이 위</small></div>
            <div class="mock-filters" role="group" aria-label="과목 필터">
              ${MOCK_SUBJ_KEYS.map((k) => `<button type="button" class="mock-filter ${mfilter === k ? 'on' : ''}" data-action="mock-filter" data-subj="${k}" data-testid="mock-filter-${k}" aria-pressed="${mfilter === k}">${MOCK_SUBJ_LABEL[k]}</button>`).join('')}
            </div>
            ${mockChartHTML(records, mfilter)}
          </section>
        </div>

        ${latest ? `<section class="card mock-analysis" data-testid="mock-analysis">
          <div class="ma-title">${I.insight.replace('<svg', '<svg style="width:16px;height:16px;flex:none"')} 최근 모고 자동 분석 <span class="ma-sub">${esc(latest.name || '모고')} · ${esc(String(latest.date || '').replace(/-/g, '.'))}</span></div>
          <div class="ma-rows">${analysisRows}</div>
          <div class="ma-actions">
            <button type="button" class="btn btn-primary" data-action="mock-apply" data-testid="mock-apply" ${boosts.length ? '' : 'disabled aria-disabled="true"'}>이 방향대로 커리·시간 반영</button>
            <span class="ma-hint" data-testid="mock-apply-hint">${boosts.length ? `${boosts.map((b) => b.label).join('·')}에 하루 +0.5h 보강하고, 여유 있는 과목에서 −0.5h 빼서 총합을 유지해요.` : '개념·이해 부족으로 표시된 과목이 있으면 시간 보강을 제안해요.'}</span>
          </div>
        </section>` : ''}

        <section class="mock-records" data-testid="mock-records">
          <div class="section-head"><div><div class="section-title">기록한 모고 (${records.length}건)</div><div class="section-sub">날짜순으로 쌓이고, 직전 시험 대비 등락 배지를 붙여요.</div></div></div>
          ${records.length ? recList : `<div class="card mock-empty" data-testid="mock-empty">아직 기록한 모고가 없어요. 위 폼에서 첫 모고를 넣어 보세요.</div>`}
        </section>
        <div class="home-foot">모고 기록은 이 브라우저(localStorage curri_mocks_v1)에만 저장돼요 · 지우면 바로 삭제</div>
      </div>`;
  }

  function renderWeekly() {
    const plan = buildWeekPlan();
    const p = getProgress(plan.key);
    const stamp = todayStamp();
    if (!state.dayPicked || state.dayStamp !== stamp || state.day === null || state.day === undefined) {
      state.dayStamp = stamp;
      state.day = todayPlanDayIdx(plan);
    }
    const disp = displayedDays(plan, p);
    const cal = calendarWeekInfo();
    const activeOf = (d) => (d.items || []).filter((it) => !it.movedOut);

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

    const allItems = [];
    disp.forEach((d) => { if (!d.academy) d.items.forEach((it) => allItems.push(it)); });
    const tc = taskCounts(p, allItems);
    const total = tc.total, done = tc.done;
    const pct = total ? Math.round(tc.score / total * 100) : 0;

    const dayTabs = disp.map((d, i) => {
      const cnt = d.items.length;
      const dc = taskCounts(p, d.items);
      const dn = dc.done;
      const allDone = cnt > 0 && dn === cnt;
      const dDate = cal.days[i] || cal.days[0];
      const isTodayTab = dateKeyOf(dDate) === cal.todayKey;
      const cls = ['day-tab'];
      if (i === state.day) cls.push('active');
      if (d.academy) cls.push('academy');
      if (allDone) cls.push('all-done');
      if (isTodayTab) cls.push('today');
      return `<button type="button" class="${cls.join(' ')}" data-action="set-day" data-day="${i}" data-date="${dateKeyOf(dDate)}" aria-pressed="${i === state.day}" data-testid="day-tab-${i}" aria-label="${esc(`${d.day}요일 ${mdText(dDate)}${isTodayTab ? ' 오늘' : ''}`)}">
        <span class="dt-dow">${d.day}</span><span class="dt-date" data-testid="day-date-${i}">${mdText(dDate)}</span>${isTodayTab ? '<span class="dt-today">오늘</span>' : ''}<span class="dt-count">${d.academy ? '학원' : `${fmtHalf(dc.score)}/${cnt}`}</span><span class="dt-dot"></span>
      </button>`;
    }).join('');

    const day = disp[state.day] || disp[0];
    const dayDate = cal.days[state.day] || cal.days[0];
    const dayIsToday = dateKeyOf(dayDate) === cal.todayKey;
    const dayItems = day.items;
    const activeDayItems = activeOf(day);
    const dayCounts = taskCounts(p, dayItems);
    const dayHours = round1(activeDayItems.reduce((a, it) => a + (Number(it.hours) || 0), 0));
    const movedOutCount = dayItems.length - activeDayItems.length;

    let panel;
    if (day.academy) {
      panel = `<div class="academy-block" data-testid="academy-block">${I.clock}<div>학원 (자동 비움)<small>등원일이라 오늘 계획은 자동으로 비웠어요. 남는 시간은 오답·회복으로 쓰세요.</small></div></div>`;
    } else if (!dayItems.length && !(day.notes || []).length) {
      panel = `<div class="empty-day"><b>오늘 계획 비어 있어요</b>학원 간 날이거나 옮긴 항목이 없는 날이에요. 다음 날 탭으로 넘어가세요.</div>`;
    } else {
      panel = `<div class="task-list ${dayItems.length === 1 ? 'single' : ''}" data-testid="task-list">
        ${dayItems.map((it) => {
          const mark = taskMarkOf(p, it.id);
          const cls = ['task-item', 'st-' + mark];
          if (it.moved) cls.push('moved-in');
          if (it.domino === 'moved') cls.push('moved-in');
          if (it.domino === 'shifted') cls.push('shifted-in');
          if (it.domino === 'miss') cls.push('domino-miss');
          if (it.domino === 'partial') cls.push('partial-in');
          return `<button type="button" class="${cls.join(' ')}" role="checkbox" aria-checked="${taskAriaChecked(mark)}" aria-label="${esc(taskStateLabel(mark))} — ${esc(it.text)}" data-state="${mark}" data-domino="${esc(it.domino || '')}" data-action="toggle-task" data-id="${esc(it.id)}" data-testid="task-item">
            <span class="task-check" aria-hidden="true">${taskCheckSymbol(mark)}</span>
            <span class="task-body">
              <span class="task-text">${esc(it.text)}</span>
              <span class="task-meta">
                <span class="task-tag">${esc(it.subjectLabel || '')}</span>
                <span class="task-tag h">${fmtN(it.hours || 0)}h</span>
                <span class="task-tag state st-${mark}">${esc(taskStateLabel(mark))}</span>
                ${it.moved ? `<span class="task-tag moved">밀림 · ${esc(it.from || '')}요일에서</span>` : ''}
                ${it.compressed ? `<span class="task-tag moved">50% 압축</span>` : ''}
                ${it.domino === 'moved' ? `<span class="task-tag moved" data-testid="domino-badge">${esc(it.dominoLabel || '밀림')}</span>${it.dominoFrom ? `<span class="task-tag moved-from" data-testid="domino-from">${esc(it.dominoFrom)}</span>` : ''}` : ''}
                ${it.domino === 'shifted' ? `<span class="task-tag shifted" data-testid="domino-badge">${esc(it.dominoLabel || '순연')}</span>${it.dominoFrom ? `<span class="task-tag moved-from" data-testid="domino-from">${esc(it.dominoFrom)}</span>` : ''}` : ''}
                ${it.domino === 'partial' ? `<span class="task-tag partial" data-testid="partial-badge">${esc(it.partialBadge || '일부 완료 · 나머지 이월')}</span>` : ''}
                ${it.domino === 'miss' ? `<span class="task-tag moved-out-tag" data-testid="domino-badge">${esc(it.dominoLabel || '→ 다음 날로 밀림')}</span>` : ''}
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

    const dom = dominoSummary(plan);
    const shiftCount = dom.thisWeekMiss + dom.thisWeekPartial;
    const shiftBits = [];
    if (dom.thisWeekMiss) shiftBits.push(`✕ ${dom.thisWeekMiss}건`);
    if (dom.thisWeekPartial) shiftBits.push(`△ ${dom.thisWeekPartial}건`);
    /* v17 — 자동 순연은 항상 켜짐(토글 제거). ✕·△로 순연이 있는 주에만 얇은 상태 칩 + 되돌리기만 보여준다. */
    let carryInfo = '';
    if (shiftCount > 0) carryInfo = `${shiftBits.join(' · ')} 순연 중${dom.nextWeekShift > 0 ? ` · 다음 주로 ${dom.nextWeekShift}건 순연` : ''}`;
    else if (dom.thisWeekShift > 0) carryInfo = `앞선 ✕·△로 이번 주 ${dom.thisWeekShift}건 순연됨`;
    else if (dom.nextWeekShift > 0) carryInfo = `앞선 ✕·△로 다음 주 ${dom.nextWeekShift}건 순연됨`;
    const carryBar = carryInfo ? `<div class="carry-bar on carry-slim" data-testid="carry-bar">
      <div class="carry-status">
        <span class="carry-dot"></span>
        <span class="carry-sub" data-testid="carry-status">${esc(carryInfo)}</span>
      </div>
      <div class="carry-actions">
        <button type="button" class="carry-undo" data-action="carry-undo" data-testid="carry-undo">되돌리기</button>
      </div>
    </div>` : '';

    const spNow = currentCsat().sp;
    const weekNoNow = (plan.week && plan.week.week) || (state.weekIdx + 1);
    const weeklyTitle = `${state.quarter} · ${spNow.label} ${weekNoNow}주차 · ${DAYS[state.day]}`;
    const rangeText = `${mdText(cal.days[0])} (${DAYS[0]}) ~ ${mdText(cal.days[6])} (${DAYS[6]})`;
    const todayChip = cal.isCurrent
      ? `<span class="wdb-today" data-testid="weekly-today-date">오늘 ${esc(fullDateText(cal.today))}</span>`
      : `<button type="button" class="wdb-today wdb-back" data-action="week-today" data-testid="weekly-today-inline">오늘 ${mdText(cal.today)} (${DAYS[cal.cp.dayIdx]})로 돌아가기</button>`;
    const kpiAnnual = annualProgress();
    const kpiStreak = studyStreak();
    const kpiShift = weekShiftStatus(plan);

    $('#main').innerHTML = `
      <div class="weekly-wrap">
        <div>
          <div class="weekly-topbar" data-testid="weekly-topbar">
            <div class="weekly-kpis" data-testid="weekly-kpis">
              <span class="wk-kpi">연간 <b data-testid="weekly-annual">${kpiAnnual.pct}%</b></span>
              <span class="wk-kpi ${kpiShift.normal ? 'ok' : 'amber'}">밀림 <b data-testid="weekly-shift-status">${kpiShift.normal ? '일정 정상' : `✕ ${kpiShift.miss} · △ ${kpiShift.part}`}</b></span>
              <span class="wk-kpi">연속 <b data-testid="weekly-streak">${kpiStreak}일</b></span>
            </div>
          </div>
          ${mockAdjustNoticeHTML()}
          <div class="card weekly-hero">
            <div class="weekly-top">
              <div class="weekly-title" data-testid="weekly-title">${esc(weeklyTitle)}</div>
              <div class="weekly-pct" id="weekly-pct">${pct}%</div>
            </div>
            <div class="weekly-datebar" data-testid="weekly-datebar">
              <span class="wdb-range" data-testid="weekly-date-range">${esc(rangeText)}</span>
              ${todayChip}
            </div>
            <div class="progress-meta">
              <span id="progress-text" data-testid="progress-text"><b>${total}개 중 ${fmtHalf(tc.score)}개 완료</b></span>
              <span>○${done} △${tc.half} ✕${tc.miss}</span>
            </div>
            <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="progress-fill" id="progress-fill" style="width:${pct}%"></div></div>
            <div class="weekly-qflow" data-testid="weekly-top-qflow" aria-label="Q1~Q4 중 지금 위치">${Q_IDS.map((q, k) => `<span class="wqf ${q === state.quarter ? 'on' : ''} ${k < qIndex(state.quarter) ? 'done' : ''} q-${quarterEmphasis(q)}"><b>${q}</b><i>${esc(Q_SHORT[q])}</i>${quarterEmphasis(q) === 'past' ? '<u class="wqf-comp">압축</u>' : quarterEmphasis(q) === 'now' ? '<u class="wqf-nowtag">지금</u>' : ''}</span>${k < 3 ? '<em>→</em>' : ''}`).join('')}<span class="wqf-now" data-testid="weekly-top-qnow">지금 ${esc(state.quarter)} · ${esc(state.subperiod === 'dec' ? '12월' : (($quarterById(state.quarter) || {}).subperiods || []).filter((x) => x.id === state.subperiod).map((x) => x.label)[0] || '')}</span></div>
            ${(plan.courseSummaries || []).map((cs) => `<div class="week-kor-plan" data-testid="${cs.subj === 'korean' ? 'weekly-korean-plan' : 'weekly-' + cs.subj + '-plan'}"><span class="wk-tag">${esc(SUBJ_TAB[cs.subj] || cs.subj)}</span><span class="wk-body">${cs.pickName ? `<i class="wk-pick">${esc(cs.pickName)}</i>` : ''}<b class="wk-main">${esc(cs.main || '')}</b><span class="wk-chips">${(cs.chips || []).map((ch) => `<span class="wk-chip">${esc(ch)}</span>`).join('')}</span></span></div>`).join('')}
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
          ${carryBar}
          <div class="day-panel" data-testid="day-panel">
            <div class="day-head">
              <span class="day-head-title" data-testid="day-head-title">${day.day}요일 · ${mdText(dayDate)}${dayIsToday ? ' (오늘)' : ''}</span>
              <span class="day-head-meta">${day.academy ? '학원 (자동 비움)' : `${dayItems.length}개${movedOutCount > 0 ? ` (밀림 ${movedOutCount})` : ''} · ${fmtN(dayHours)}h${dayItems.length ? ` · ○${dayCounts.done} △${dayCounts.half} ✕${dayCounts.miss}` : ''}`}</span>
            </div>
            <div style="margin-top:8px">${panel}</div>
            <div class="task-legend" data-testid="task-legend"><span class="lg done">○ 완료</span><span class="lg half">△ 일부</span><span class="lg miss">✕ 못 들음</span><span class="lg hint">항목을 누르면 ○ 완료 · △ 일부 · ✕ 못 들음 · 지우기를 직접 고릅니다 · ✕는 한 칸씩, △는 남은 강부터 뒤로 연속 순연</span></div>
          </div>
          <div id="weekly-donut-wrap">${weeklyDonutHTML(plan, p, day, activeDayItems)}</div>
          <details class="card weekly-alloc-adjust" data-testid="weekly-alloc-adjust"${weeklyAllocOpen ? ' open' : ''}>
            <summary>${I.chart.replace('<svg', '<svg style="width:16px;height:16px;flex:none;color:var(--blue)"')} 오늘 시간 배분 — 토글·슬라이더로 조절</summary>
            <div class="waa-body">${allocSlidersHTML(PHASE_BY_SUB[currentCsat().sp.id])}</div>
          </details>
          ${weeklyMemoHTML(plan, day, cal)}
          ${weeklyYearPosHTML(plan)}
          ${carryHTML}
          <div class="weekly-footer">
            <button class="btn btn-ghost btn-sm" data-action="go-roadmap">${I.back.replace('<svg', '<svg style="width:15px;height:15px"')} 로드맵으로</button>
            <button class="link-btn" data-action="reset-progress" data-testid="reset-progress">이번 주 체크 초기화</button>
          </div>
        </div>
      </div>
    `;
  }

  /* =========================================================
     v15 — ○ 완료 · △ 일부 · ✕ 못 들음 · 지우기 직접 선택 팝오버(바텀시트)
     - △를 고르면 "몇 강까지 들었어?" 입력(스텝퍼·칩·직접입력·한 줄 메모)이 바로 뜬다.
     - 강의 번호가 없는 항목은 완료 비율(%) 또는 몇 분 입력으로 남은 분량만 다음 날 이월.
     ========================================================= */
  let taskPop = null;
  function findPlanItemById(id) {
    const plan = buildWeekPlan();
    const p = getProgress(plan.key);
    const disp = displayedDays(plan, p);
    for (let di = 0; di < disp.length; di++) {
      const d = disp[di];
      for (let ii = 0; ii < (d.items || []).length; ii++) {
        if (d.items[ii].id === id) return { plan, p, item: d.items[ii], dayIdx: di };
      }
    }
    return { plan, p, item: null, dayIdx: state.day };
  }
  function slotOfId(id) {
    try {
      const dc = dominoQueues();
      const ref = dc.slotIndex[id];
      if (!ref) return null;
      return { ref, slot: (dc.queues[ref.subj] || [])[ref.k] || null, dc };
    } catch (e) { return null; }
  }
  function lectureSliceText(id, a, b) {
    const so = slotOfId(id);
    if (!so || !so.slot || !so.slot.course) return '';
    const stream = ((so.dc.queues && so.dc.queues.tokensBySubj) || {})[so.ref.subj] || [];
    const win = stream.slice(so.slot.tStart, so.slot.tStart + so.slot.cap);
    return groupLectureTokens(win.slice(a, b));
  }
  function lectureSliceParts(id, a, b) {
    const so = slotOfId(id);
    if (!so || !so.slot || !so.slot.course) return [];
    const stream = ((so.dc.queues && so.dc.queues.tokensBySubj) || {})[so.ref.subj] || [];
    const win = stream.slice(so.slot.tStart, so.slot.tStart + so.slot.cap);
    return groupLectureParts(win.slice(a, b));
  }
  function partialPreviewFor(t) {
    if (!t.lectureMode) {
      const pct = Math.round(t.ratio * 100);
      return `${pct}% 완료 · ${100 - pct}% 이월 → 다음 날 앞에 붙여 재편성`;
    }
    const doneParts = lectureSliceParts(t.id, 0, t.doneVal);
    const doneFull = doneParts.map((p) => `${p.short} ${courseRangeText(p.from, p.to)}`).join(' → ');
    const restParts = lectureSliceParts(t.id, t.doneVal, t.cap);
    const restTxt = restAfterPartsFromParts(restParts, doneParts);
    return `${doneFull} 완료 · ${restTxt} 이월 → 다음 날부터 ${restTxt}부터 연속 재편성`;
  }
  function restAfterPartsFromParts(rp, doneParts) {
    if (!rp.length) return '';
    const lastDone = doneParts && doneParts.length ? doneParts[doneParts.length - 1] : null;
    if (rp.length === 1 && lastDone && rp[0].short === lastDone.short) return courseRangeText(rp[0].from, rp[0].to);
    return rp.map((p) => `${p.short} ${courseRangeText(p.from, p.to)}`).join(' → ');
  }
  function openTaskPopover(id) {
    const info = findPlanItemById(id);
    if (!info.item || info.plan.locked) return;
    const p = info.p;
    const mark = taskMarkOf(p, id);
    const part = partialOfProgress(p, id);
    const so = slotOfId(id);
    const cap = so && so.slot && so.slot.course ? (so.slot.cap || 0) : 0;
    const lectureMode = cap >= 2;
    let doneVal = 1;
    if (lectureMode) {
      if (part && part.mode === 'lecture' && part.doneCount) doneVal = Math.max(1, Math.min(cap - 1, Number(part.doneCount) || 1));
    }
    const ratio = (part && part.mode === 'ratio' && part.ratio) ? Number(part.ratio) : 0.5;
    taskPop = {
      id, mark, cap, lectureMode, doneVal, ratio,
      note: (part && part.note) || '',
      itemText: info.item.text || '',
      mode: mark === 'half' ? 'half' : null
    };
    let host = $('#task-popover-host');
    if (!host) { host = document.createElement('div'); host.id = 'task-popover-host'; document.body.appendChild(host); }
    host.innerHTML = taskPopoverHTML();
  }
  function refreshPopover() {
    const host = $('#task-popover-host');
    if (host) host.innerHTML = taskPopoverHTML();
  }
  function closeTaskPopover() {
    taskPop = null;
    const host = $('#task-popover-host');
    if (host) host.innerHTML = '';
  }
  function taskPopoverHTML() {
    if (!taskPop) return '';
    const t = taskPop;
    const modeLabel = { none: '아직 안 함', done: '○ 완료', half: '△ 일부', miss: '✕ 못 들음' };
    const modes = [
      ['done', '○', '완료', 'pop-done', t.mark === 'done' ? 'on' : ''],
      ['half', '△', '일부', 'pop-half', (t.mark === 'half' || t.mode === 'half') ? 'on' : ''],
      ['miss', '✕', '못 들음', 'pop-miss', t.mark === 'miss' ? 'on' : '']
    ];
    let detailHTML = '';
    if (t.mode === 'half') {
      if (t.lectureMode) {
        detailHTML = `<div class="tp-detail" data-testid="partial-detail">
          <div class="tpd-k">몇 강까지 들었어?</div>
          <div class="tpd-stepper">
            <button type="button" class="tpd-step" data-action="partial-step" data-dir="-1" data-testid="partial-step-minus" aria-label="한 강 줄이기">−</button>
            <input type="number" id="partial-done-input" class="tpd-input" data-testid="partial-done-input" min="1" max="${t.cap - 1}" step="1" value="${t.doneVal}" inputmode="numeric" aria-label="몇 강까지 들었는지">
            <span class="tpd-unit">강까지</span>
            <button type="button" class="tpd-step" data-action="partial-step" data-dir="1" data-testid="partial-step-plus" aria-label="한 강 늘리기">+</button>
          </div>
          <div class="tpd-chips" role="group" aria-label="완료 강 수 빠른 선택">
            ${Array.from({ length: Math.max(0, t.cap - 1) }, (_, i) => i + 1).map((n) => `<button type="button" class="tpd-chip ${n === t.doneVal ? 'on' : ''}" data-action="partial-chip" data-val="${n}" data-testid="partial-chip-${n}">${n}강 완료</button>`).join('')}
          </div>
          <div class="tpd-preview" data-testid="partial-preview">${esc(partialPreviewFor(t))}</div>
          <input type="text" id="partial-note" class="tpd-note" data-testid="partial-note" maxlength="60" placeholder="한 줄 메모 (선택) — 예: 3강만 듣고 절정은 주말에" value="${esc(t.note || '')}">
          <div class="tpd-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-action="pop-close" data-testid="partial-cancel">취소</button>
            <button type="button" class="btn btn-primary btn-sm" data-action="partial-save" data-testid="partial-save">저장 · 뒤 일정 자동 재편성</button>
          </div>
        </div>`;
      } else {
        const curPct = Math.round(t.ratio * 100);
        detailHTML = `<div class="tp-detail" data-testid="partial-detail">
          <div class="tpd-k">얼마나 했어? (강의 번호가 없는 항목은 완료 비율로 이월)</div>
          <div class="tpd-chips" role="group" aria-label="완료 비율">
            ${[25, 50, 75].map((n) => `<button type="button" class="tpd-chip ${curPct === n ? 'on' : ''}" data-action="partial-chip-ratio" data-val="${n}" data-testid="partial-ratio-${n}">${n}%</button>`).join('')}
            <label class="tpd-minwrap"><input type="number" id="partial-minutes" class="tpd-min" data-testid="partial-minutes" min="0" max="600" step="10" placeholder="몇 분"><span>분</span></label>
          </div>
          <div class="tpd-preview" data-testid="partial-preview">${esc(partialPreviewFor(t))}</div>
          <input type="text" id="partial-note" class="tpd-note" data-testid="partial-note" maxlength="60" placeholder="한 줄 메모 (선택)" value="${esc(t.note || '')}">
          <div class="tpd-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-action="pop-close" data-testid="partial-cancel">취소</button>
            <button type="button" class="btn btn-primary btn-sm" data-action="partial-save" data-testid="partial-save">저장 · 남은 분량 다음 날로</button>
          </div>
        </div>`;
      }
    }
    return `<div class="taskpop-back" data-popback="1" data-testid="task-popover-back">
      <div class="taskpop" role="dialog" aria-modal="true" aria-label="체크 상태 선택" data-testid="task-popover">
        <div class="taskpop-head">
          <span class="tp-now st-${t.mark}">${modeLabel[t.mark] || '아직 안 함'}</span>
          <button type="button" class="tp-x" data-action="pop-close" data-testid="pop-x" aria-label="닫기">✕</button>
        </div>
        <div class="taskpop-title" data-testid="pop-title">${esc(t.itemText)}</div>
        <div class="tp-options" role="group" aria-label="체크 상태">
          ${modes.map(([m, sym, label, tid, on]) => `<button type="button" class="tp-opt opt-${m} ${on}" data-action="pop-mark" data-mark="${m}" data-testid="${tid}"><b>${sym}</b><span>${label}</span></button>`).join('')}
        </div>
        ${detailHTML}
        <div class="tp-foot">
          <button type="button" class="tp-clear" data-action="pop-clear" data-testid="pop-clear" ${t.mark === 'none' ? 'disabled' : ''}>지우기 (체크 해제 · 일정 원복)</button>
        </div>
      </div>
    </div>`;
  }
  function applyTaskMark(id, mark) {
    const plan = buildWeekPlan();
    if (plan.locked) return;
    const p = getProgress(plan.key);
    setTaskMark(p, id, mark);
    if (mark !== 'half' && p.partial) delete p.partial[id];
    saveProgress();
    rerender(true);
    if (mark === 'miss') toast('✕ — 못 들은 항목이 다음 과목일부터 한 칸씩 순연됐어요.', 2600);
  }
  function applyTaskPartial(id, partial) {
    const plan = buildWeekPlan();
    if (plan.locked) return;
    const p = getProgress(plan.key);
    if (!p.partial) p.partial = {};
    setTaskMark(p, id, 'half');
    p.partial[id] = partial;
    saveProgress();
    rerender(true);
    if (partial && partial.mode === 'lecture') {
      const dp = lectureSliceParts(id, 0, partial.doneCount);
      const doneShort = dp.map((p) => courseRangeText(p.from, p.to)).join(' → ');
      const restTxt = restAfterPartsFromParts(lectureSliceParts(id, partial.doneCount, partial.cap), dp);
      toast(`△ — ${doneShort} 완료. ${restTxt}부터 다음 과목일로 연속 재편성했어요.`, 3200);
    } else {
      toast('△ — 일부 완료로 저장했어요. 남은 분량은 다음 날 앞에 붙여 뒀어요.', 2800);
    }
  }
  function clearTaskMark(id) {
    const plan = buildWeekPlan();
    if (plan.locked) return;
    const p = getProgress(plan.key);
    setTaskMark(p, id, null);
    if (p.partial) delete p.partial[id];
    saveProgress();
    rerender(true);
  }
  function updateWeeklyProgressDOM(plan, p, changedId) {
    const disp = displayedDays(plan, p);
    const allItems = [];
    disp.forEach((d) => { if (!d.academy) d.items.forEach((it) => allItems.push(it)); });
    const tc = taskCounts(p, allItems);
    const total = tc.total;
    const pct = total ? Math.round(tc.score / total * 100) : 0;
    const pctEl = $('#weekly-pct'); if (pctEl) pctEl.textContent = pct + '%';
    const pt = $('#progress-text'); if (pt) pt.innerHTML = `<b>${total}개 중 ${fmtHalf(tc.score)}개 완료</b>`;
    const pf = $('#progress-fill'); if (pf) pf.style.width = pct + '%';
    const bar = pf ? pf.parentElement : null; if (bar) bar.setAttribute('aria-valuenow', String(pct));
    const meta = $$('.progress-meta span')[1]; if (meta) meta.textContent = `○${tc.done} △${tc.half} ✕${tc.miss}`;
    // 요일 탭 카운트
    disp.forEach((d, i) => {
      const tab = $(`[data-testid="day-tab-${i}"]`);
      if (!tab) return;
      const cnt = d.items.length; const dc = taskCounts(p, d.items);
      const c = $('.dt-count', tab); if (c) c.textContent = d.academy ? '학원' : `${fmtHalf(dc.score)}/${cnt}`;
      tab.classList.toggle('all-done', cnt > 0 && dc.done === cnt && !(i === state.day));
    });
    // 현재 날짜 헤더/아이템
    const day = disp[state.day];
    const dwrap = $('#weekly-donut-wrap');
    if (dwrap && day) dwrap.innerHTML = weeklyDonutHTML(plan, p, day, day.items);
    const headMeta = $('.day-head-meta');
    if (day && headMeta && !day.academy) {
      const dh = round1(day.items.reduce((a, it) => a + (Number(it.hours) || 0), 0));
      const dc = taskCounts(p, day.items);
      headMeta.textContent = `${day.items.length}개 · ${fmtN(dh)}h${day.items.length ? ` · ○${dc.done} △${dc.half} ✕${dc.miss}` : ''}`;
    }
    if (changedId) {
      const btn = $(`[data-action="toggle-task"][data-id="${cssEsc(changedId)}"]`);
      if (btn) {
        const mark = taskMarkOf(p, changedId);
        btn.classList.remove('st-done', 'st-half', 'st-miss', 'st-none', 'done');
        btn.classList.add('st-' + mark);
        btn.setAttribute('data-state', mark);
        btn.setAttribute('aria-checked', taskAriaChecked(mark));
        btn.setAttribute('aria-label', `${taskStateLabel(mark)} — ${btn.querySelector('.task-text') ? btn.querySelector('.task-text').textContent : ''}`);
        const chk = btn.querySelector('.task-check'); if (chk) chk.innerHTML = taskCheckSymbol(mark);
        const badge = btn.querySelector('.task-tag.state');
        if (badge) { badge.className = 'task-tag state st-' + mark; badge.textContent = taskStateLabel(mark); }
      }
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
  /* =========================================================
     v7 — 관리자 뷰 (로컬 정적: DB 요약·브라우징·JSON·상태·메모)
     ========================================================= */
  function adminDbSummary() {
    const spc = DB.single_platform_curriculums || {};
    let courses = 0;
    let subjects = 0;
    const instr = {};
    Object.keys(spc).forEach((p) => {
      const subs = (spc[p] && spc[p].subjects) || {};
      Object.keys(subs).forEach((s) => {
        subjects++;
        const cl = subs[s].course_lectures;
        if (cl && Array.isArray(cl.courses)) {
          courses += cl.courses.length;
          cl.courses.forEach((c) => { instr[c.instructor] = (instr[c.instructor] || 0) + 1; });
        }
      });
    });
    let chips = 0; let hints = 0;
    Object.keys(subjectIns()).forEach((s) => {
      (subjectIns()[s].chips || []).forEach((c) => { chips++; if (c.platform_hint) hints++; });
    });
    return {
      platforms: Object.keys(spc).length, subjects, instructors: Object.keys(instr).length, courses,
      sources: (DB.sources || []).length, chips, hints,
      version: (DB.meta && DB.meta.version) || '', asOf: (DB.meta && DB.meta.as_of) || ''
    };
  }
  function adminStateJSON() {
    let st = null; let pg = null;
    try { st = JSON.parse(localStorage.getItem('curri_state_v1') || 'null'); } catch (e) { st = null; }
    try { pg = JSON.parse(localStorage.getItem('curri_progress_v1') || 'null'); } catch (e) { pg = null; }
    return { state_curri_state_v1: st, progress_curri_progress_v1: pg };
  }
  function adminPlatformLabel(p) { return PLATFORM_LABEL[p] || p; }
  function renderAdmin() {
    const spc = DB.single_platform_curriculums || {};
    const plats = Object.keys(spc);
    const sel = state.adminSel && spc[state.adminSel.platform] ? state.adminSel : { platform: plats[0] || 'megastudy', subject: '', instructor: '' };
    state.adminSel = sel;
    const p = sel.platform;
    const pc = spc[p] || {};
    const subjMap = pc.subjects || {};
    const subjKeys = (p === 'megastudy' || p === 'mimac') ? SUBJ_KEYS.filter((k) => subjMap[k]) : SUBJ_KEYS.filter((k) => subjMap[k]);
    let subj = sel.subject && subjMap[sel.subject] ? sel.subject : (subjKeys[0] || '');
    state.adminSel.subject = subj;
    const sd = subjMap[subj] || {};
    const cl = (sd.course_lectures && Array.isArray(sd.course_lectures.courses)) ? sd.course_lectures : null;
    const courses = cl ? cl.courses : [];

    // 플랫폼 버튼
    const platBtns = plats.map((k) => `<button type="button" class="admin-chip ${k === p ? 'on' : ''}" data-action="admin-pick" data-kind="platform" data-value="${esc(k)}" data-testid="admin-platform-${esc(k)}">${esc(adminPlatformLabel(k))}</button>`).join('');
    const subjBtns = subjKeys.map((k) => `<button type="button" class="admin-chip ${k === subj ? 'on' : ''}" data-action="admin-pick" data-kind="subject" data-value="${esc(k)}" data-testid="admin-subject-${esc(k)}">${esc(SUBJ_TAB[k] || k)}</button>`).join('');

    // 강사별 그룹
    const byIns = {};
    const insOrder = [];
    (sd.lineup || []).forEach((n) => { const nm = String(n || '').replace(/\([^)]*\)/g, '').trim(); if (nm && insOrder.indexOf(nm) < 0) insOrder.push(nm); });
    courses.forEach((c) => {
      if (!byIns[c.instructor]) { byIns[c.instructor] = []; if (insOrder.indexOf(c.instructor) < 0) insOrder.push(c.instructor); }
      byIns[c.instructor].push(c);
    });
    const insBtns = insOrder.map((n) => {
      const cnt = (byIns[n] || []).length;
      return `<button type="button" class="admin-chip sm ${n === sel.instructor ? 'on' : ''}" data-action="admin-pick" data-kind="instructor" data-value="${esc(n)}" data-testid="admin-ins-${esc(n)}">${esc(n)} <span>${cnt}</span></button>`;
    }).join('');
    const showIns = insOrder.filter((n) => !sel.instructor || n === sel.instructor);
    const courseGroups = showIns.map((n) => {
      const cs = byIns[n] || [];
      if (!cs.length) return `<div class="admin-insgroup" data-admin-search-item data-search="${esc(n)} ${esc(adminPlatformLabel(p))} ${esc(SUBJ_TAB[subj] || subj)}"><div class="admin-insname">${esc(n)} <small>실측 강좌 없음(${(sd.lineup || []).some((x) => String(x).indexOf(n) >= 0) ? '라인업만 등록' : '라인업 미등록'})</small></div></div>`;
      const qMap = {};
      const tp = teacherPlanFor(subj, p, n);
      if (tp) Object.keys(tp.quarters || {}).forEach((q) => (tp.quarters[q] || []).forEach((id) => { qMap[id] = q; }));
      const rows = cs.map((c) => `<tr data-admin-search-item data-search="${esc([n, c.name, c.short || '', c.instructor, adminPlatformLabel(p)].join(' '))}">
          <td><b>${esc(c.name)}</b><div class="admin-small">${esc(c.id)} · ${esc(c.basis || '')}</div></td>
          <td class="r">${isPlannedCourse(c) ? '강수 미공개' : esc(c.lectures_total) + '강'}</td>
          <td class="r">${c.avg_min ? esc(c.avg_min) + '분' : '미표시'}</td>
          <td class="r">${esc(qMap[c.id] || '—')}${qMap[c.id] ? ' · ' + esc(Q_SHORT[qMap[c.id]] || '') : ''}</td>
          <td class="admin-small">${esc(c.status || '')}</td>
        </tr>`).join('');
      return `<div class="admin-insgroup" data-admin-search-item data-search="${esc(n)} ${esc(adminPlatformLabel(p))} ${esc(SUBJ_TAB[subj] || subj)}">
        <div class="admin-insname">${esc(n)} <small>${cs.length}강좌${tMapHas(tp) ? '' : ''}</small></div>
        <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>공식 강좌</th><th>강수</th><th>평균</th><th>분기 배정</th><th>상태</th></tr></thead><tbody>${rows}</tbody></table></div>
      </div>`;
    }).join('') || `<div class="admin-empty">이 과목·플랫폼에는 실측 강좌(course_lectures)가 없습니다. bands·데이터만 있을 수 있습니다.</div>`;

    // bands + platform_hint
    const bands = sd.bands || {};
    const bandKeys = Object.keys(bands);
    const bandsHTML = bandKeys.length ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>밴드</th><th>강사</th><th>하루</th><th>why</th></tr></thead><tbody>${bandKeys.map((b) => `<tr><td><b>${esc(b)}</b></td><td>${esc(bands[b].instructor || '')}</td><td>${esc(bands[b].hours_per_day || '')}</td><td class="admin-small">${esc(bands[b].why || '')}</td></tr>`).join('')}</tbody></table></div>` : `<div class="admin-empty">bands 없음</div>`;
    const chips = (subjectIns()[subj] || {}).chips || [];
    const hintHTML = chips.length ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>칩</th><th>밴드</th><th>${esc(adminPlatformLabel(p))} platform_hint</th></tr></thead><tbody>${chips.map((c) => `<tr><td><b>${esc(c.id)}</b> ${esc(c.label || '')}</td><td>${esc(c.band || '')}</td><td class="admin-small">${esc((c.platform_hint && c.platform_hint[p]) || '—')}</td></tr>`).join('')}</tbody></table></div>` : `<div class="admin-empty">subject_insights 없음</div>`;

    // 전체 검색용 목록
    const allItems = [];
    plats.forEach((pk) => {
      Object.keys(spc[pk].subjects || {}).forEach((sk) => {
        const s2 = spc[pk].subjects[sk];
        const cs = (s2.course_lectures && s2.course_lectures.courses) || [];
        cs.forEach((c) => allItems.push({ pk, sk, c }));
        (s2.bands ? Object.keys(s2.bands) : []).forEach((b) => {});
      });
    });
    const searchList = allItems.map(({ pk, sk, c }) => `<div class="admin-search-row" data-admin-search-item data-search="${esc([pk, sk, c.instructor, c.name, c.short || '', c.id].join(' '))}">
      <span class="admin-badge p-${esc(pk)}">${esc(PLATFORM_SHORT[pk] || pk)}</span><span class="admin-tag">${esc(SUBJ_TAB[sk] || sk)}</span><b>${esc(c.instructor)}</b><span>${esc(c.name)}</span><span class="admin-small">${isPlannedCourse(c) ? '강수 미공개' : esc(c.lectures_total) + '강'} · ${c.avg_min ? esc(c.avg_min) + '분' : '평균 미표시'} · ${esc(c.basis || '')}</span>
    </div>`).join('');

    // 원시 JSON
    const rawObj = { platform: p, subject: subj, subject_node: sd };
    const rawJSON = JSON.stringify(rawObj, null, 1);
    const stateText = JSON.stringify(adminStateJSON(), null, 1);
    const note = (() => { try { return localStorage.getItem('curri_admin_notes') || ''; } catch (e) { return ''; } })();
    const sum = adminDbSummary();

    $('#main').innerHTML = `
      <div class="admin-wrap" data-testid="admin-screen">
        <div class="admin-head">
          <h1 class="admin-title">관리자 — DB 탐색</h1>
          <div class="admin-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-action="go-input" data-testid="admin-to-input">입력 화면으로</button>
          </div>
        </div>

        <section class="admin-sec" data-testid="admin-dashboard">
          <div class="section-title">DB 요약</div>
          <div class="admin-cards">
            <div class="admin-card"><span>버전</span><b>${esc(sum.version)}</b></div>
            <div class="admin-card"><span>기준일</span><b>${esc(sum.asOf)}</b></div>
            <div class="admin-card"><span>출처</span><b>${sum.sources}</b></div>
            <div class="admin-card"><span>플랫폼</span><b>${sum.platforms}</b></div>
            <div class="admin-card"><span>과목(플랫폼별)</span><b>${sum.subjects}</b></div>
            <div class="admin-card"><span>강사</span><b>${sum.instructors}</b></div>
            <div class="admin-card"><span>실측 강좌</span><b>${sum.courses}</b></div>
            <div class="admin-card"><span>인사이트 칩</span><b>${sum.chips}</b></div>
          </div>
          <div class="admin-small">데이터: <code>data/curriculum_db.json</code> · <a href="./data/curriculum_db.json" download="curriculum_db.json" data-testid="admin-download-db">curriculum_db.json 내려받기</a></div>
        </section>

        <section class="admin-sec" data-testid="admin-browse">
          <div class="section-title">브라우즈 — 플랫폼 → 과목 → 강사 → 강좌</div>
          <div class="admin-searchbar">
            <input type="search" id="admin-search" data-testid="admin-search" placeholder="강좌명·강사·플랫폼 검색 (예: 김승리, 알파테크닉, 계산)" autocomplete="off" aria-label="강좌·강사 검색">
          </div>
          <div class="admin-search-results" id="admin-search-results" data-testid="admin-search-results" hidden>
            <div class="admin-small">전체 검색 결과 — <span id="admin-search-count">0</span>개</div>
            <div class="admin-search-list">${searchList}</div>
          </div>
          <div id="admin-browse-body">
            <div class="admin-row"><span class="admin-rowlabel">플랫폼</span><div class="admin-chips">${platBtns}</div></div>
            <div class="admin-row"><span class="admin-rowlabel">과목</span><div class="admin-chips">${subjBtns}</div></div>
            <div class="admin-row"><span class="admin-rowlabel">강사</span><div class="admin-chips">${insBtns || '<span class="admin-small">등록된 강사 없음</span>'}</div></div>
            ${cl ? `<div class="admin-small">course_lectures as_of ${esc(cl.as_of || '')} · ${courses.length}강좌${sd.course_lectures && sd.course_lectures.note ? ` · ${esc(String(sd.course_lectures.note).slice(0, 160))}` : ''}</div>` : ''}
            <div class="admin-coursegroups">${courseGroups}</div>
            <template id="admin-tpl-band"></template>
          </div>
        </section>

        <section class="admin-sec" data-testid="admin-bands">
          <div class="section-title">등급별 밴드 매칭 (${esc(SUBJ_TAB[subj] || subj)} · ${esc(adminPlatformLabel(p))})</div>
          ${bandsHTML}
        </section>

        <section class="admin-sec" data-testid="admin-hints">
          <div class="section-title">subject_insights 칩 · platform_hint (${esc(SUBJ_TAB[subj] || subj)})</div>
          ${hintHTML}
        </section>

        <section class="admin-sec" data-testid="admin-raw">
          <div class="section-title">원시 데이터 보기 <button type="button" class="btn btn-soft btn-sm admin-copy" data-action="admin-copy-json" data-testid="admin-copy-json">JSON 복사</button></div>
          <pre class="admin-pre" id="admin-json" data-testid="admin-json">${esc(rawJSON)}</pre>
        </section>

        <section class="admin-sec" data-testid="admin-state">
          <div class="section-title">내 상태 (localStorage)</div>
          <div class="admin-actions" style="margin-bottom:8px">
            <button type="button" class="btn btn-ghost btn-sm" data-action="admin-reset-state" data-testid="admin-reset-state">입력 상태 초기화 (curri_state_v1)</button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="admin-reset-progress" data-testid="admin-reset-progress">진행률 초기화 (curri_progress_v1)</button>
          </div>
          <pre class="admin-pre" id="admin-state-json" data-testid="admin-state-json">${esc(stateText)}</pre>
        </section>

        <section class="admin-sec" data-testid="admin-notes">
          <div class="section-title">관리자 메모 <button type="button" class="btn btn-soft btn-sm admin-copy" data-action="admin-save-note" data-testid="admin-save-note">저장</button></div>
          <textarea id="admin-note" class="admin-note" rows="5" placeholder="나중에 고칠 항목·DB화 아이디어를 적어두세요 (localStorage curri_admin_notes)" data-testid="admin-note">${esc(note)}</textarea>
        </section>
      </div>`;
  }
  function tMapHas(x) { return !!(x && x.quarters); }

  function buildPrintHTML() {
    const f = state.form;
    const isNaesin = f.track === 'naesin';
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const durText = isNaesin ? `내신 ${f.naesinDur === '8weeks' ? '8주' : '4주'}` : '수능 1년';
    const plan = buildWeekPlan();
    const p = getProgress(plan.key);
    const disp = displayedDays(plan, p);

    const plats = platformsOf(f);

    const whyHTML = SUBJ_KEYS.slice(0, 5).map((k) => {
      const band = bandFor(k, f.grades[k]);
      return `<div class="ps-li"><b>${SUBJ_NAME[k].replace('통합', '')}</b> ${esc(whyLine(k, band))}</div>`;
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
          const names = cs.slice(0, 3).map((c) => `${c.short || c.name}(${isPlannedCourse(c) ? '강수 미공개' : c.lectures_total + '강'})`).join('·') + (cs.length > 3 ? ` 외 ${cs.length - 3}강좌` : '');
          return `${nm} <b>${esc(selP.instructor)}</b> — ${esc(names)}`;
        }
        if (selP && selP.kind === 'live' && pl === 'live') return `${nm} ${esc(selP.instructor)}`;
        if (selP && selP.kind === 'self' && pl === 'self') return `${nm} ${selP.series ? selfSeriesShort(selP.series) : '독학 교재·기출 트랙'}`;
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
      return `<div class="ps-day"><b>${d.day}</b><span>${d.items.length ? d.items.map((it) => { const m = taskMarkOf(p, it.id); const sym = m === 'done' ? '○' : m === 'half' ? '△' : m === 'miss' ? '✕' : '☐'; return `${sym} ${esc(it.text.replace(/—/g, '-'))}`; }).join(' / ') : '계획 없음'}</span></div>`;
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
        <div class="ps-box full">
          <div class="ps-h"><span class="n">1</span>과목별 하루 시간 배분</div>
          ${allocHTML}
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
          <div class="ps-h"><span class="n">5</span>주간 체크리스트 (○ ${disp.reduce((a, d) => a + (d.academy ? 0 : taskCounts(p, d.items).done), 0)} · △ ${disp.reduce((a, d) => a + (d.academy ? 0 : taskCounts(p, d.items).half), 0)} · ✕ ${disp.reduce((a, d) => a + (d.academy ? 0 : taskCounts(p, d.items).miss), 0)} / ${disp.reduce((a, d) => a + (d.academy ? 0 : d.items.length), 0)}개)</div>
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
    if (!guardRoute(view)) return false;
    const prevView = state.view;
    state.view = view;
    // v15 — 주간 체크리스트 진입 시 history 한 칸 push: 브라우저/폰 뒤로가기 → 진단(input)
    if (view === 'weekly' && prevView !== 'weekly') {
      try { history.pushState({ curriView: 'weekly' }, ''); } catch (e) { /* ignore */ }
    }
    if (view === 'weekly') {
      // v7 — 오늘이 무슨 요일이든 열면 오늘 요일 탭이 기본 활성 (사용자가 직접 고른 날은 유지)
      const stamp = todayStamp();
      if (!state.dayPicked || state.dayStamp !== stamp) { state.dayStamp = stamp; state.day = todayPlanDayIdx(); }
    }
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
    if (state.view !== 'home' && goalSheet) closeGoalSheet();
    const stepsMode = state.view === 'steps' || state.view === 'analyzing';
    document.body.classList.toggle('steps-mode', stepsMode);
    document.body.classList.toggle('admin-mode', state.view === 'admin');
    renderTopbar();
    if (state.view === 'home') renderHome();
    else if (state.view === 'input') renderInput();
    else if (state.view === 'analyzing') renderAnalyzing();
    else if (state.view === 'steps') renderStepFlow();
    else if (state.view === 'roadmap') renderRoadmap();
    else if (state.view === 'admin') renderAdmin();
    else if (state.view === 'mock') renderMock();
    else renderWeekly();
    renderBottomNav();
    if (state.view !== 'home' && state.view !== 'input' && state.view !== 'analyzing' && state.view !== 'admin' && state.view !== 'mock') buildPrint();
    initDecks();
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
    if (e.target && e.target.getAttribute && e.target.getAttribute('data-popback') === '1') { closeTaskPopover(); return; }
    if (e.target && e.target.getAttribute && e.target.getAttribute('data-goalback') === '1') { closeGoalSheet(); return; }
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
      case 'pick-teacher': {
        // 카드 안의 다른 누를 거리(버튼·링크·책 덱) 클릭은 선택을 토글하지 않는다
        const inner = e.target.closest('button, a, input, select, textarea, summary');
        if (inner && inner !== btn) break;
        if (e.target.closest('.v7-bookdeck')) break;
        const subj = btn.getAttribute('data-subj');
        const key = btn.getAttribute('data-key');
        if (!subj || !key || SUBJ_KEYS.indexOf(subj) < 0) break;
        if (btn.getAttribute('data-idx')) {
          state.deckPos = state.deckPos || {};
          state.deckPos[subj] = Number(btn.getAttribute('data-idx')) || 0;
        }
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
          toast(`${SUBJ_TAB[subj]} — ${who} 선택. 책은 총정리본에서 한 권씩 펼쳐 볼 수 있어요.`, 3200);
        }
        break;
      }
      case 'deck-move': { deckMove(btn); break; }
      case 'sum-jump': {
        const wrap = btn.closest('[data-deck-wrap]');
        const track = wrap ? wrap.querySelector('[data-deck-track]') : null;
        if (!track) break;
        const idx = Math.max(0, Math.min(track.children.length - 1, Number(btn.getAttribute('data-slide')) || 0));
        track.scrollTo({ left: idx * (track.clientWidth || 1), behavior: 'auto' });
        break;
      }
      case 'go-admin': { requestAdminAccess(); break; }
      case 'admin-pw-submit': { submitAdminPassword(); break; }
      case 'admin-pw-close': { closeAdminModal(); break; }
      case 'week-nav': { navWeek(Number(btn.getAttribute('data-dir')) || 1); break; }
      case 'week-today': {
        applyCalendarToday(); saveState(); rerender(false); window.scrollTo(0, 0);
        toast(`오늘 ${mdText(new Date())} (${DAYS[todayIdx()]})로 돌아왔어요.`, 1800);
        break;
      }
      case 'week-jump-q': { jumpWeekQuarter(btn.getAttribute('data-qid')); break; }
      case 'admin-reset-state': {
        try { localStorage.removeItem('curri_state_v1'); } catch (err) { /* ignore */ }
        toast('입력 상태를 초기화했습니다. 입력 화면으로 돌아갑니다.', 2800);
        state.form = clone(DEFAULT_FORM); state.chips = deriveChips(state.form); state.flowDone = false; state.stepIdx = 0; state.view = 'input';
        saveState(); rerender(false); window.scrollTo(0, 0); break;
      }
      case 'admin-reset-progress': {
        try { localStorage.removeItem('curri_progress_v1'); } catch (err) { /* ignore */ }
        progressStore = {};
        render();
        toast('진행률(curri_progress_v1)을 초기화했습니다.', 2600); break;
      }
      case 'admin-save-note': {
        const ta = $('#admin-note');
        if (ta) { try { localStorage.setItem('curri_admin_notes', ta.value); toast('관리자 메모를 저장했습니다.', 2400); } catch (err) { /* ignore */ } }
        break;
      }
      case 'admin-copy-json': {
        const pre = $('#admin-json');
        if (pre) {
          const txt = pre.textContent || '';
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(txt).then(() => toast('현재 선택한 항목의 JSON을 복사했습니다.', 2400)).catch(() => toast('복사 권한이 막혀 있어요. JSON 영역을 직접 선택해 복사하세요.', 2800));
          } else {
            toast('이 브라우저는 클립보드 복사를 지원하지 않습니다. JSON 영역을 직접 선택해 복사하세요.', 2800);
          }
        }
        break;
      }
      case 'admin-tab': {
        state.adminTab = btn.getAttribute('data-tab') || 'dash';
        rerender(false); break;
      }
      case 'admin-pick': {
        const kind = btn.getAttribute('data-kind');
        state.adminSel = state.adminSel || { platform: 'megastudy', subject: 'korean', instructor: '', tab: 'dash' };
        if (kind === 'platform') { state.adminSel = { platform: btn.getAttribute('data-value'), subject: '', instructor: '' }; }
        else if (kind === 'subject') { state.adminSel.subject = btn.getAttribute('data-value'); state.adminSel.instructor = ''; }
        else if (kind === 'instructor') { state.adminSel.instructor = btn.getAttribute('data-value'); }
        rerender(false); break;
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
      case 'summary-done': { go('home'); window.scrollTo(0, 0); break; }
      case 'summary-to-weekly': { openWeeklyDefault(); break; }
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
        // v15 — 주간 체크리스트에서 뒤로 가면 바로 진단(input) 화면
        state.view = 'input'; saveState(); rerender(false); window.scrollTo(0, 0);
        break;
      }
      case 'go-home': { state.view = 'home'; saveState(); rerender(false); window.scrollTo(0, 0); break; }
      case 'go-weekly': { openWeeklyDefault(); window.scrollTo(0, 0); break; }
      case 'goal-open': { openGoalSheet(); break; }
      case 'goal-close': { closeGoalSheet(); break; }
      case 'goal-pick': {
        if (!goalSheet) break;
        captureGoalSheetInputs();
        const newSel = btn.getAttribute('data-id') || '';
        const switched = newSel !== goalSheet.sel;
        goalSheet.sel = newSel;
        goalSheet.gridOpen = false;
        if (switched) {
          // v19 — 대학을 바꾸면 학과 선택·검색·단과대 필터를 깨끗이 초기화(서울대 의예과가 KAIST에 남지 않게)
          goalSheet.deptSel = ''; goalSheet.deptCustom = ''; goalSheet.deptMode = 'list';
          goalSheet.deptQ = ''; goalSheet.deptCollege = '전체'; goalSheet.deptPending = '';
        }
        renderGoalSheet();
        if (goalSheet.sel === 'custom') { const inp = $('#goal-name-input'); if (inp) setTimeout(() => inp.focus(), 30); }
        break;
      }
      case 'goal-grid-open': {
        if (!goalSheet) break;
        captureGoalSheetInputs();
        goalSheet.gridOpen = true;
        renderGoalSheet();
        const se = $('.goal-sheet'); if (se) se.scrollTop = 0;
        break;
      }
      case 'goal-dept-mode': {
        if (!goalSheet) break;
        captureGoalSheetInputs();
        const mode = btn.getAttribute('data-mode') === 'custom' ? 'custom' : 'list';
        goalSheet.deptMode = mode;
        if (mode === 'custom' && !goalSheet.deptCustom) goalSheet.deptCustom = goalSheet.deptSel || '';
        renderGoalSheet();
        if (mode === 'custom') { const inp = $('#goal-dept-input'); if (inp) setTimeout(() => { inp.focus(); if (inp.select) inp.select(); }, 30); }
        break;
      }
      case 'goal-college': {
        if (!goalSheet) break;
        goalSheet.deptCollege = btn.getAttribute('data-college') || '전체';
        goalSheet.deptQ = '';
        const qEl = $('#goal-dept-search'); if (qEl) qEl.value = '';
        refreshGoalDeptBody();
        break;
      }
      case 'goal-dept-pick': {
        if (!goalSheet) break;
        const d = btn.getAttribute('data-dept') || '';
        goalSheet.deptSel = (goalSheet.deptSel === d) ? '' : d;
        refreshGoalDeptBody();
        break;
      }
      case 'goal-dept-clear': {
        if (!goalSheet) break;
        goalSheet.deptSel = '';
        refreshGoalDeptBody();
        break;
      }
      case 'goal-save': { saveGoalFromSheet(); break; }
      case 'goal-clear': { goalUniv = null; saveGoalUniv(); rerender(true); toast('목표 대학 설정을 해제했어요.', 2000); break; }
      case 'carry-undo': { const n = carryUndoAll(); rerender(true); toast(n ? `밀린 일정 ${n}건을 원래대로 되돌렸어요.` : '되돌릴 밀린 일정이 없어요.', 2400); break; }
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
        state.weekManual = true;
        saveState();
        rerender(true);
        if (btn.getAttribute('data-from') === 'year') {
          const el = $('#drilldown');
          if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        break;
      }
      case 'set-subperiod': {
        state.subperiod = btn.getAttribute('data-value'); state.weekIdx = 0;
        state.weekManual = true;
        rerender(true); break;
      }
      case 'toggle-week': {
        const w = Number(btn.getAttribute('data-week'));
        state.weekIdx = (state.weekIdx === w) ? -1 : w;
        if (state.weekIdx === -1) state.weekIdx = w; // 아코디언: 항상 하나는 열림
        state.weekManual = true;
        rerender(true); break;
      }
      case 'open-week': {
        state.weekIdx = Number(btn.getAttribute('data-week')); state.weekManual = true; saveState(); go('weekly'); break;
      }
      case 'open-naesin-week': {
        state.naesinWeekIdx = Number(btn.getAttribute('data-week')); saveState(); rerender(true); break;
      }
      case 'open-naesin-weekly': {
        state.naesinWeekIdx = Number(btn.getAttribute('data-week')); saveState(); go('weekly'); break;
      }
      case 'open-current-weekly': {
        openWeeklyDefault(); break;
      }
      case 'set-naesin-daytype': {
        state.naesinDayType = btn.getAttribute('data-value'); rerender(true); break;
      }
      case 'set-bandview': {
        state.bandView = btn.getAttribute('data-value'); rerender(true); break;
      }
      case 'set-day': {
        state.day = Number(btn.getAttribute('data-day'));
        state.dayPicked = true; state.dayStamp = todayStamp();
        rerender(true); break;
      }
      case 'toggle-task': {
        openTaskPopover(btn.getAttribute('data-id')); break;
      }
      case 'pop-mark': {
        if (!taskPop) break;
        const m = btn.getAttribute('data-mark');
        if (m === 'half') { taskPop.mode = 'half'; refreshPopover(); break; }
        applyTaskMark(taskPop.id, m); closeTaskPopover(); break;
      }
      case 'pop-clear': {
        if (!taskPop) break;
        const cid = taskPop.id;
        closeTaskPopover(); clearTaskMark(cid); toast('체크를 지웠어요. 일정이 원래대로 돌아왔어요.', 2200); break;
      }
      case 'pop-close': { closeTaskPopover(); break; }
      case 'partial-step': {
        if (!taskPop || !taskPop.lectureMode) break;
        const dir = Number(btn.getAttribute('data-dir')) || 1;
        taskPop.doneVal = Math.max(1, Math.min(taskPop.cap - 1, taskPop.doneVal + dir));
        refreshPopover(); break;
      }
      case 'partial-chip': {
        if (!taskPop) break;
        taskPop.doneVal = Math.max(1, Math.min(taskPop.cap - 1, Number(btn.getAttribute('data-val')) || 1));
        refreshPopover(); break;
      }
      case 'partial-chip-ratio': {
        if (!taskPop) break;
        taskPop.ratio = Math.max(0.05, Math.min(0.95, (Number(btn.getAttribute('data-val')) || 50) / 100));
        refreshPopover(); break;
      }
      case 'partial-save': {
        if (!taskPop) break;
        const noteEl = $('#partial-note');
        const note = noteEl ? String(noteEl.value || '').slice(0, 60) : '';
        const id = taskPop.id;
        let partial;
        if (taskPop.lectureMode) {
          partial = { mode: 'lecture', doneCount: taskPop.doneVal, cap: taskPop.cap, doneUntil: taskPop.doneVal, note };
        } else {
          let ratio = taskPop.ratio;
          const minEl = $('#partial-minutes');
          if (minEl && Number(minEl.value) > 0) {
            const info = findPlanItemById(id);
            const hh = info && info.item ? Number(info.item.hours) || 1 : 1;
            ratio = Math.max(0.05, Math.min(0.95, Math.round((Number(minEl.value) / (hh * 60)) * 100) / 100));
          }
          partial = { mode: 'ratio', ratio, cap: 1, minutes: minEl && Number(minEl.value) > 0 ? Number(minEl.value) : null, note };
        }
        closeTaskPopover();
        applyTaskPartial(id, partial);
        break;
      }
      case 'go-mock': { go('mock'); window.scrollTo(0, 0); break; }
      case 'mock-save': { saveMockRecord(); break; }
      case 'mock-del': { deleteMockRecord(btn.getAttribute('data-id')); break; }
      case 'mock-filter': { state.mockFilter = btn.getAttribute('data-subj') || 'math'; rerender(true); break; }
      case 'mock-reason': {
        if (!mockDraft) mockDraft = freshMockDraft();
        const subj = btn.getAttribute('data-subj');
        const tag = btn.getAttribute('data-tag');
        if (!mockDraft.reasons[subj]) mockDraft.reasons[subj] = [];
        const arr = mockDraft.reasons[subj];
        const i = arr.indexOf(tag);
        if (i >= 0) arr.splice(i, 1); else arr.push(tag);
        btn.classList.toggle('on', i < 0);
        btn.setAttribute('aria-pressed', String(i < 0));
        break;
      }
      case 'mock-apply': { applyMockAdjustment(); break; }
      case 'mock-undo-adjust': { undoMockAdjustment(); break; }
      case 'set-start-quarter': {
        const val = btn.getAttribute('data-value') || '';
        f.startQuarter = (val && Q_IDS.indexOf(val) >= 0) ? val : null;
        saveState(); rerender(true); break;
      }
      case 'alloc-toggle': {
        const subj = btn.getAttribute('data-subj');
        const phaseKey = btn.getAttribute('data-phase') || PHASE_BY_SUB[currentCsat().sp.id];
        if (ALLOC_KEYS.indexOf(subj) < 0) break;
        const custom = allocEnsureCustom(phaseKey);
        const oi = custom.off.indexOf(subj);
        if (oi >= 0) {
          custom.off.splice(oi, 1);
          if (!(custom.v[subj] > 0)) custom.v[subj] = 0.5;
        } else {
          const onCount = ALLOC_KEYS.filter((k) => custom.off.indexOf(k) < 0).length;
          if (onCount <= 1) { toast('최소 한 과목은 켜 둬야 해요.', 2200); break; }
          custom.off.push(subj);
        }
        dominoCache = null;
        saveState();
        rerender(true);
        break;
      }
      case 'alloc-auto': {
        const phaseKey = btn.getAttribute('data-phase') || PHASE_BY_SUB[currentCsat().sp.id];
        if (state.form.customAlloc) delete state.form.customAlloc[phaseKey];
        if (state.form.customAlloc && !Object.keys(state.form.customAlloc).length) state.form.customAlloc = null;
        dominoCache = null;
        saveState();
        rerender(true);
        toast('추천 배분으로 자동 맞췄어요.', 2200);
        break;
      }
      case 'gate-login': { toast('로그인은 아직 준비만 된 상태예요. ACCESS_GATE_CONFIG.enabled = false 라 지금은 막지 않아요.', 2800); closeAccessGateModal(); break; }
      case 'gate-free': { closeAccessGateModal(); state.view = 'input'; saveState(); rerender(false); window.scrollTo(0, 0); break; }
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

  function onInput(e) {
    const el = e.target;
    if (el && el.id === 'weekly-memo') {
      const plan = buildWeekPlan();
      const day = plan.days[state.day] || plan.days[0];
      if (day) {
        const store = loadMemoStore();
        const cal = calendarWeekInfo();
        const di = Math.max(0, DAYS.indexOf(day.day));
        const dateK = cal.days[di] ? dateKeyOf(cal.days[di]) : '';
        const k = memoKeyOf(plan, day, dateK);
        const legacy = memoKeyOf(plan, day, null);
        if (el.value && el.value.trim()) store[k] = el.value.slice(0, 240); else delete store[k];
        // 오늘 슬롯에 남아 있던 v9 레거시 키는 새 날짜 키로 옮긴다
        if (dateK && dateK === todayStamp() && legacy !== k) delete store[legacy];
        saveMemoStore(store);
      }
      return;
    }
    if (el && el.id === 'goal-dept-search' && goalSheet) {
      goalSheet.deptQ = String(el.value || '');
      if (goalSheet.deptQ.trim() && goalSheet.deptCollege !== '전체') goalSheet.deptCollege = '전체';
      refreshGoalDeptBody();
      return;
    }
    if (el && el.id === 'goal-dept-input' && goalSheet) { goalSheet.deptCustom = String(el.value || ''); return; }
    if (el && el.id === 'goal-name-input' && goalSheet) { goalSheet.customName = String(el.value || ''); return; }
    if (el && el.getAttribute) {
      const act = el.getAttribute('data-action');
      if (act === 'alloc-slider') {
        const subj = el.getAttribute('data-subj');
        const phaseKey = el.getAttribute('data-phase') || PHASE_BY_SUB[currentCsat().sp.id];
        if (ALLOC_KEYS.indexOf(subj) >= 0) {
          const custom = allocEnsureCustom(phaseKey);
          if (custom.off.indexOf(subj) >= 0) return;
          custom.v[subj] = Math.max(0.5, Math.min(12, Math.round((Number(el.value) || 0.5) * 2) / 2));
          dominoCache = null;
          refreshAllocWrap(el.closest('.asl-wrap'));
        }
        return;
      }
      if (act === 'hours-slider') {
        const kind = el.getAttribute('data-kind');
        const key = kind === 'weekend' ? 'weekendHours' : 'weekdayHours';
        const max = kind === 'weekend' ? HOURS_MAX.weekend : HOURS_MAX.weekday;
        const v = Math.max(0, Math.min(max, Math.round((Number(el.value) || 0) * 2) / 2));
        state.form[key] = v;
        const out = document.getElementById(kind + '-out');
        if (out) out.textContent = fmtN(v);
        el.style.setProperty('--pct', Math.round(v / max * 100) + '%');
        return;
      }
      if (el.id === 'partial-done-input' && taskPop && taskPop.lectureMode) {
        const v = Math.round(Number(el.value) || 1);
        taskPop.doneVal = Math.max(1, Math.min(taskPop.cap - 1, v));
        const prev = document.querySelector('[data-testid="partial-preview"]');
        if (prev) prev.textContent = partialPreviewFor(taskPop);
        const host = $('#task-popover-host');
        if (host) host.querySelectorAll('[data-action="partial-chip"]').forEach((c) => c.classList.toggle('on', Number(c.getAttribute('data-val')) === taskPop.doneVal));
        return;
      }
      if (el.id === 'partial-note' && taskPop) { taskPop.note = String(el.value || '').slice(0, 60); return; }
    }
    if (!el || el.id !== 'admin-search') return;
    const q = String(el.value || '').trim().toLowerCase();
    const results = $('#admin-search-results');
    const body = $('#admin-browse-body');
    if (!results) return;
    const items = $$('[data-admin-search-item]', results);
    let shown = 0;
    items.forEach((it) => {
      const hay = (it.getAttribute('data-search') || '').toLowerCase();
      const hit = !!q && hay.indexOf(q) >= 0;
      it.style.display = hit ? '' : 'none';
      if (hit) shown++;
    });
    if (q) {
      results.hidden = false;
      if (body) body.style.display = 'none';
      const c = $('#admin-search-count'); if (c) c.textContent = String(shown);
    } else {
      results.hidden = true;
      if (body) body.style.display = '';
    }
  }

  function onChange(e) {
    const el = e.target;
    const action = el.getAttribute && el.getAttribute('data-action');
    if (!action) return;
    if (action === 'alloc-slider') {
      dominoCache = null;
      saveState();
      if (state.view !== 'input') rerender(true);
      else refreshAllocWrap(el.closest('.asl-wrap'));
      return;
    }
    if (action === 'hours-slider') {
      saveState();
      rerender(true);
      return;
    }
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
    if (e.key === 'Escape' && taskPop) { closeTaskPopover(); return; }
    if (e.key === 'Escape' && goalSheet) { closeGoalSheet(); return; }
    if (e.key === 'Enter') {
      const tid = e.target && e.target.id;
      if (tid === 'admin-pw-input') { e.preventDefault(); submitAdminPassword(); return; }
    }
    if (state.view === 'steps' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End')) {
      const t = e.target;
      const tag = t && t.tagName ? t.tagName : '';
      if (tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        if (state.stepIdx === STEP_COUNT - 1) {
          // v8 — 총정리본에서는 화살표로 책을 한 장씩 넘긴다
          const wrap = $('[data-deck-wrap][data-deck="summary"]');
          const track = wrap ? wrap.querySelector('[data-deck-track]') : null;
          if (track && track.children.length) {
            const n = track.children.length;
            const w = track.clientWidth || 1;
            const cur = Math.round(track.scrollLeft / w);
            const next = e.key === 'ArrowRight' ? Math.min(n - 1, cur + 1) : e.key === 'ArrowLeft' ? Math.max(0, cur - 1) : e.key === 'Home' ? 0 : n - 1;
            track.scrollTo({ left: next * w, behavior: 'smooth' });
          }
          return;
        }
        if (e.key === 'ArrowRight') nextStep();
        else if (e.key === 'ArrowLeft') prevStep();
        else if (e.key === 'Home') goStep(0);
        else goStep(STEP_COUNT - 1);
        return;
      }
    }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const t = e.target;
    if (t && t.getAttribute && t.getAttribute('data-action') === 'pick-teacher' && t.tagName !== 'BUTTON') {
      e.preventDefault(); t.click(); return;
    }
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
    loadGoalUniv();
    loadUnivDepts();
    state.chips = normalizeChips(state.chips, state.form);
    if (!state.platformTab || platformsOf(state.form).indexOf(state.platformTab) < 0) state.platformTab = platformsOf(state.form)[0] || null;
    loadProgress();
    ensureValidDrill();

    // v11 — 실제 달력 날짜 기준: 저장 상태가 없거나(첫 접속) 날짜가 바뀐 새 날 첫 접속이면 오늘 위치로 맞춘다.
    // 같은 날 이미 맞춰 둔 상태(state.lastCalendarDay === 오늘)면 사용자가 옮긴 주차·분기를 그대로 둔다.
    if (state.lastCalendarDay !== todayStamp()) {
      applyCalendarToday();
      saveState();
    }

    // v14 — 로그인 게이트 없이 첫 접속은 메인 홈. 저장된 화면(스텝·로드맵·주간·입력)이 있으면 그대로 복원
    if (state.view === 'login' || !['home', 'input', 'analyzing', 'steps', 'roadmap', 'weekly', 'mock'].includes(state.view)) state.view = 'home';

    document.addEventListener('click', onClick);
    document.addEventListener('change', onChange);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', onKey);
    document.addEventListener('touchstart', onStepTouchStart, { passive: true });
    document.addEventListener('touchend', onStepTouchEnd, { passive: true });
    document.addEventListener('pointerdown', onStepPointerDown);
    document.addEventListener('pointermove', onStepPointerMove);
    document.addEventListener('pointerup', onStepPointerUp);
    window.addEventListener('beforeprint', buildPrint);
    document.addEventListener('toggle', (ev) => {
      const t = ev.target;
      if (t && t.classList && t.classList.contains('weekly-alloc-adjust')) weeklyAllocOpen = !!t.open;
    }, true);
    // v15 — 폰/브라우저 뒤로가기: 주간 체크리스트에서 뒤로 가면 바로 진단(input) 화면
    window.addEventListener('popstate', () => {
      if (state.view === 'weekly') {
        state.view = 'input';
        saveState();
        rerender(false);
        window.scrollTo(0, 0);
      }
    });

    render();

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
    // 테스트/디버그용
    window.__curri = {
      state, computeAllocation, computeAllocationAuto, computeNaesinAlloc, buildWeekPlan, displayedDays, getProgress, platformsOf, platformsText, subjectTimeInfo, findChip, chipForGrade, goStep, teacherListFor, teacherRanking, selectedTeacherOf, teacherPlanFor, applyTeacherSelection, annualScheduleFor, yearFlatWeeks, courseDayTextAt, calendarPosition, calendarWeekInfo, applyCalendarToday, ddayInfo, dominoQueues, dominoKindsFor, dominoSummary, todaySnapshot, annualProgress, studyStreak, weekShiftStatus, quarterEmphasis, startQuarterValue, allocEnsureCustom, applyMockAdjustment, undoMockAdjustment, mockSorted, mockSubjectAnalysis, loadMocks, saveMocks, saveMockRecord, readMockForm, ACCESS_GATE_CONFIG, accessGateNeeded, guardRoute, renderAccessGateModal, closeAccessGateModal, loadProgress, saveProgress, getGoalUniv: () => goalUniv, UNIV_PRESETS, shasum: sha256Hex, DB: () => DB
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
