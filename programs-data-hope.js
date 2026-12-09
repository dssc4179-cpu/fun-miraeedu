// 김해 동심·희망교육 사이트 자료 (지사 허락 받고 사용) — 2026-12-07
// 카탈로그 사진은 hope/catalog 에 있어요. 연간계획안은 비밀번호가 걸려 있어 받지 않았어요.
(function () {
  var NOTE = '샘플과 소개 자료는 동심 FUN미래교육이 원으로 직접 찾아가 안내해 드립니다. (순천·여수·광양·구례·보성·고흥)';
  function cat(p, n) {
    var a = [];
    for (var i = 1; i <= n; i++) a.push('hope/catalog/' + p + '_' + i + '.webp');
    return a;
  }
  function P(o) {
    var base = { tag: '', size: '', structure: [], hImg: '카탈로그', hStr: '프로그램 특징', note: NOTE };
    for (var k in o) base[k] = o[k];
    return base;
  }
  var HOPE = {
    '두더러닝': P({ cat: '한글·초등연계', c: '#2a8a62', partner: '신한에듀', audience: '유아(3,4,5세)',
      desc: '기초학습을 놀이와 연계해 배움의 기초를 다지는 프로그램입니다.',
      strengths: ['기초 개념 이해', '학습 흥미', '자기주도적 탐색'],
      structure: [['교재', '카탈로그에서 연령별 교재와 활동 확인']],
      imgs: cat('p05', 20) }),
    '메타추론한자': P({ cat: '한자', c: '#b5462f', partner: '메타에듀', audience: '유아(3,4,5세) · 1~3단계',
      desc: '한자의 구성 원리를 이해해 어휘의 의미를 추론하는 프로그램입니다.',
      strengths: ['어휘 확장', '의미 추론', '구조적 사고'],
      structure: [['1', '한자 원리 이해'], ['2', '의미 추론'], ['3', '어휘 확장']],
      imgs: cat('p21', 8) }),
    '맵프렌즈': P({ cat: '세계문화·인문학', c: '#1f78b4', partner: '맵프렌즈', audience: '유아 (Step 1~3)',
      desc: '지도 동화로 세계 여러 나라의 지리와 문화를 탐색하는 프로그램입니다.',
      strengths: ['공간 인식', '세계문화 이해', '넓은 시야'],
      structure: [['📚', '지도 동화책'], ['🗺️', '지도 놀이'], ['✏️', '연계 활동']],
      imgs: cat('p24', 8), yt: '_wYVXLcM-G0', vidTitle: '맵프렌즈 세계 지도 여행' })
  };
  window.PROGRAM_DETAIL = window.PROGRAM_DETAIL || {};
  for (var k in HOPE) window.PROGRAM_DETAIL[k] = HOPE[k];
})();
