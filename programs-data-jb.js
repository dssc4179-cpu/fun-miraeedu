// 중부산동심 지사 사이트 자료 (허락 받고 사용) — 2026-12-07
// 카탈로그 사진은 jb/images, 홍보영상은 jb/assets 에 있어요
(function () {
  var NOTE = '샘플과 소개 자료는 동심 FUN미래교육이 원으로 직접 찾아가 안내해 드립니다. (순천·여수·광양·구례·보성·고흥)';
  function cat(k, n) {
    var a = ['jb/images/cover-' + k + '.jpg'];
    for (var i = 1; i <= n; i++) a.push('jb/images/cat-' + k + '-' + String(i).padStart(2, '0') + '.jpg');
    return a;
  }
  function P(o) {
    var base = { tag: '', size: '', structure: [], hImg: '카탈로그', hStr: '프로그램 특징', vidTitle: '프로그램 홍보영상', vidFirst: true, note: NOTE };
    for (var k in o) base[k] = o[k];
    return base;
  }
  var JB = {
    '셀업키즈': P({ cat: '사회정서', c: '#d9822b', partner: '신한에듀', audience: '유아(3,4,5세)',
      desc: 'K-SEL 5대 역량을 놀이로 키우는 사회정서학습 프로그램입니다.',
      strengths: ['K-SEL 5대 핵심역량 중심', '1~3단계 사회정서 성장', 'SEL 그림책·게임·마음 일기장', '매일 아침 클래스 타임 카드'],
      imgs: cat('selup', 14), mp4: 'jb/assets/video-selup.mp4' }),
    '아이마이미': P({ cat: '사회정서', c: '#d9822b', partner: '신한에듀', audience: '영아(1,2세)',
      desc: '영아의 스스로 하는 힘을 키우는 그림책·놀이교구 프로그램입니다.',
      strengths: ['감정과 관계를 다루는 그림책', '이음 놀이교구와 안전교육', '클래식 명화·뮤지컬 명작', '말하는 자동차 사운드 토이'],
      imgs: cat('imimi', 24), yt: '0IWJkLha3zg' }),
    '꼬모아르떼': P({ cat: '미술', c: '#c2417a', partner: '비상교육', audience: '영유아(2,3,4,5세)',
      desc: '아이의 표현이 작품이 되는 비상교육 유아 미술 프로그램입니다.',
      strengths: ['생각→표현→기록→공유 4단계 미술', '월 3회 생활 주제 + 4주차 퓨전아르떼', '매월 단계별 드로잉 북, KC 인증 재료', 'AI 도슨트·갤러리로 작품 기록·감상'],
      imgs: cat('como', 2), mp4: 'jb/assets/video-como.mp4' }),
    '드아트빌': P({ cat: '미술', c: '#c2417a', partner: '신한에듀', audience: '유아(3,4,5세)',
      desc: '생각하고 표현하는 디자인 미술 놀이 프로그램입니다.',
      strengths: ['다양한 유형의 화지 활동', '스스로 고른 재료로 표현', '나만의 작품 만들기'],
      imgs: cat('deart', 28), mp4: 'jb/assets/video-deart.mp4' }),
    '프레아트빌': P({ cat: '미술', c: '#c2417a', partner: '신한에듀', audience: '영아(1,2세)',
      desc: '색을 만지고 마음을 표현하는 만 1~2세 영아 미술입니다.',
      strengths: ['색과 재료를 손으로 만지는 감각 표현', '소리·움직임과 함께하는 표현', '결과보다 과정을 즐기는 미술'],
      imgs: cat('preart', 16), mp4: 'jb/assets/video-preart.mp4' }),
    '오플레이': P({ cat: '영아·오감놀이', c: '#7a4fb5', partner: '신한에듀', audience: '영아(1,2세)',
      desc: '두뇌 발달과 오감 자극을 돕는 영아 첫놀이 프로그램입니다.',
      strengths: ['Step별 오감 놀잇감', '모양 블록 넣기·끌차 놀이', '톱니바퀴책 등 놀이 그림책', '말놀이 그림책·자연친구책·안전화보'],
      imgs: cat('oplay', 28), yt: '0enHcdh1vqY' }),
    '챗키드로': P({ cat: '코딩·AI플랫폼', c: '#1f78b4', partner: '블루키즈', audience: '유아(3,4,5세)',
      desc: '교사가 안내하는 AI 대화·코딩 로봇 수업입니다.',
      strengths: ['3단계 코딩 로봇·드론·블록', '원에서 1인 1교구 수업', '수료 후 가정으로 지급', '가정용 앱·디지털 워크북'],
      imgs: cat('chatkidro', 1), yt: 'j-lABwWfYeU' }),
    '매쓰캥거루': P({ cat: '수학', c: '#2a8a62', partner: '트리니타스교육', audience: '유아(3,4,5세)',
      desc: '전 세계 110개국이 참여하는 창의사고력 수학입니다.',
      strengths: ['유아(3,4,5세) 3단계 시리즈 (각 10권)', '언어·역사·문화·과학·예술 STEAM', '국내 최초 IB형 주제탐구', '교재 영어 only·영어/한글 선택'],
      imgs: cat('kangaroo', 2), yt: '6wYn7oRZ4fo' })
  };
  window.PROGRAM_DETAIL = window.PROGRAM_DETAIL || {};
  for (var k in JB) window.PROGRAM_DETAIL[k] = JB[k];
})();
