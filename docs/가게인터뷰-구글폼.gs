/**
 * 요요 · 골목 가게 사장님 인터뷰 구글폼 만들기
 * 사용법: script.google.com → 새 프로젝트 → 이 내용을 통째로 붙여넣기 → 저장 → 위에서 makeForm 선택 후 ▶ 실행
 * 처음 실행할 때 구글 권한 허용 창이 뜨면 허용해 주세요 (내 드라이브에 폼과 응답 시트를 만드는 권한).
 * 실행이 끝나면 아래 '실행 로그'에 폼 주소(응답용 · 수정용)와 응답 시트 주소가 나와요.
 *
 * 쓰는 방식: 조사자(팀원)가 가게에서 사장님과 이야기하며 폰으로 대신 입력해요. 3~5분 분량.
 * 질문 순서: 조사 기록 → 빈자리 현황 → 요요 소개 후 반응 → 혜택 → 운영 부담 → 수수료·가입 → 연락처(선택)
 */
function makeForm() {
  var form = FormApp.create('요요 · 골목 가게 사장님 인터뷰');
  form.setDescription(
    '서울 야간경제 해커톤 팀 서정적길이 만드는 서비스 "요요"를 위한 짧은 인터뷰예요 (3~5분).\n' +
    '답변은 서비스 설계와 해커톤 발표 자료에만 쓰고, 가게 이름은 동의 없이 공개하지 않아요.'
  );
  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setConfirmationMessage('고맙습니다! 답변이 저장됐어요.');

  // ── 1. 조사 기록 (조사자가 입력) ──
  form.addSectionHeaderItem().setTitle('1. 조사 기록').setHelpText('조사자가 입력해요.');
  form.addMultipleChoiceItem().setTitle('조사자')
    .setChoiceValues(['김형준', '박준범', '박은서', '류지예', '이어진']).showOtherOption(true).setRequired(true);
  form.addTextItem().setTitle('가게 이름').setHelpText('공개하지 않아요. 같은 가게 중복 방지용').setRequired(true);
  form.addTextItem().setTitle('위치 (동 · 골목)').setHelpText('예: 성수2가3동 연무장길 안쪽 골목');
  form.addMultipleChoiceItem().setTitle('업종')
    .setChoiceValues(['한식', '중식 · 일식 · 양식', '고기 · 구이', '분식 · 아시안', '카페 · 디저트', '포차', '이자카야', '호프 · 치킨', '바 · 펍 · 와인바'])
    .showOtherOption(true).setRequired(true);
  form.addMultipleChoiceItem().setTitle('좌석 규모')
    .setChoiceValues(['20석 이하', '21~40석', '41~80석', '81석 이상']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('대화한 사람')
    .setChoiceValues(['사장님', '점장 · 매니저', '직원']).showOtherOption(true);

  // ── 2. 빈자리 현황 ──
  form.addPageBreakItem().setTitle('2. 빈 테이블 현황');
  form.addCheckboxItem().setTitle('빈 테이블이 자주 생기는 시간대는? (여러 개)')
    .setChoiceValues(['17~19시', '19~21시', '21~24시', '24시 이후', '거의 없음']).setRequired(true);
  form.addCheckboxItem().setTitle('빈 테이블이 자주 생기는 요일은? (여러 개)')
    .setChoiceValues(['월~목', '금', '토', '일', '요일 상관없음']);
  form.addCheckboxItem().setTitle('빈 테이블이 생기면 지금은 어떻게 하세요? (여러 개)')
    .setChoiceValues(['따로 하는 것 없음', 'SNS · 인스타 홍보', '배달앱 · 예약앱 할인', '가게 앞 안내 · 호객', '단골에게 연락', '할인 · 서비스 행사'])
    .showOtherOption(true);
  form.addMultipleChoiceItem().setTitle('손님 1인 평균 결제액은?')
    .setChoiceValues(['1만원 미만', '1~2만원', '2~3만원', '3~4만원', '4~5만원', '5만원 이상']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('22시 이후 손님의 결제액은 저녁보다?')
    .setChoiceValues(['비슷해요', '조금 줄어요', '많이 줄어요', '오히려 늘어요', '22시 전에 닫아요']);
  form.addMultipleChoiceItem().setTitle('22시 이후 손님의 소비 성향은?')
    .setChoiceValues(['방어적 (적게 시키고 오래 앉음 · 이미 취해서 실속 없음)', '비슷해요', '공격적 (많이 시키고 잘 씀)', '22시 전에 닫아요']);
  form.addMultipleChoiceItem().setTitle('영업 종료 시간은?')
    .setChoiceValues(['22시 전', '22~24시', '24~02시', '02시 이후', '날마다 달라요']);
  form.addCheckboxItem().setTitle('영업 종료 시간을 정한 기준은? (여러 개)')
    .setChoiceValues(['다른 가게와 비슷하게', '더 늦게 해 봤지만 손님이 없어서', '인건비 · 직원 사정', '건물 · 주변 민원', '체력 · 개인 사정'])
    .showOtherOption(true);

  // ── 3. 요요 소개 후 반응 ──
  form.addPageBreakItem().setTitle('3. 요요 소개 후 반응').setHelpText(
    '[조사자가 이렇게 소개해 주세요]\n' +
    '"빈 테이블이 있을 때 사장님이 앱에서 버튼 한 번으로 \'4인석 비었어요, 계란말이 서비스\' 같은 매칭요청을 보내면, ' +
    '근처에서 2차 갈 곳을 찾는 손님이 보고 바로 와요. 손님이 고르면 도착할 때까지 자리를 잡아 두고, ' +
    '도착하면 가게 QR로 확인해요. 손님은 무료, 사장님은 실제로 와서 앉은 팀만 1팀에 1,000원이에요."'
  );
  form.addScaleItem().setTitle('이런 서비스가 있으면 써 볼 의향은?')
    .setBounds(1, 5).setLabels('전혀 없음', '꼭 쓰고 싶음').setRequired(true);
  form.addParagraphTextItem().setTitle('그렇게 답한 이유는? (사장님 말 그대로)');
  form.addCheckboxItem().setTitle('가장 걱정되는 점은? (여러 개)')
    .setChoiceValues(['노쇼 (잡아 둔 자리에 안 옴)', '바쁠 때 폰 조작', '수수료 · 비용', '혜택 부담', '취한 손님 · 진상 손님', '다른 가게와 경쟁 · 가격 싸움', '단골 손님 자리 부족', '특별히 없음'])
    .showOtherOption(true);
  form.addCheckboxItem().setTitle('지금 쓰고 있는 가게용 서비스는? (여러 개)')
    .setChoiceValues(['배달앱', '예약 · 웨이팅 앱', '지도 앱 예약 · 리뷰', 'SNS 광고', '쓰는 것 없음'])
    .showOtherOption(true);
  form.addParagraphTextItem().setTitle('기존 서비스들의 불편한 점은? (사장님 말 그대로)')
    .setHelpText('예: 새 기능을 안 쓰면 손해 보는 느낌이라 싫어도 써야 함, 수수료, 광고비 경쟁 등');

  // ── 4. 혜택 ──
  form.addPageBreakItem().setTitle('4. 손님에게 줄 수 있는 혜택');
  form.addCheckboxItem().setTitle('찾아온 손님에게 줄 수 있는 혜택 종류는? (여러 개)')
    .setChoiceValues(['안주 · 사이드 메뉴 1개 서비스', '음료 서비스 (비주류)', '주류 1병 서비스 (성인 손님만)', '전체 10% 할인', '좋은 자리로 업그레이드', '줄 수 없음'])
    .showOtherOption(true).setRequired(true);
  form.addMultipleChoiceItem().setTitle('4명 한 팀이 오면 혜택으로 어느 정도까지 괜찮으세요? (메뉴판 가격 기준)')
    .setChoiceValues(['없음', '5천원 이하', '5천~1만원', '1만~1만5천원', '1만5천~2만원', '2만원 이상']).setRequired(true);
  form.addScaleItem().setTitle('"모든 가게가 같은 기준(손님 결제액의 5~10%)으로 혜택을 주고, 혜택을 더 줘도 순위는 안 오른다"는 규칙은 공정하다고 느끼세요?')
    .setBounds(1, 5).setLabels('불공정', '아주 공정');

  // ── 5. 운영 부담 ──
  form.addPageBreakItem().setTitle('5. 운영 부담');
  form.addMultipleChoiceItem().setTitle('영업 중 폰으로 누를 수 있는 건 몇 번까지?')
    .setChoiceValues(['1번 (보내기만)', '2번 (보내기 + 손님 도착 확인)', '3번 이상도 괜찮음', '영업 중엔 폰을 못 봐요']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('손님이 고른 뒤 자리를 몇 분까지 비워 둘 수 있으세요?')
    .setChoiceValues(['5분', '10분', '15분', '20분 이상', '비워 둘 수 없음']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('예약하고 안 오는 손님(노쇼)은 얼마나 자주 있나요?')
    .setChoiceValues(['거의 없어요', '한 달에 몇 번', '주 1~2번', '거의 매일', '예약을 안 받아요']);
  form.addMultipleChoiceItem().setTitle('카운터 · 입구에 요요 QR 스티커를 붙이고, 손님이 도착하면 4자리 확인 코드를 알려 주는 방식은?')
    .setChoiceValues(['둘 다 괜찮아요', 'QR 스티커는 싫어요 (코드만)', '코드 말해 주는 건 번거로워요 (QR만)', '둘 다 부담돼요']);
  form.addMultipleChoiceItem().setTitle('매칭요청이 손님에게 보이는 시간은 얼마가 적당할까요?')
    .setChoiceValues(['10분', '15분', '30분', '자리 찰 때까지 계속']);
  form.addMultipleChoiceItem().setTitle('손님이 고르면 어떻게 알림받고 싶으세요?')
    .setChoiceValues(['폰 소리', '진동', '카카오톡 알림', '태블릿 · 카운터 화면']).showOtherOption(true);
  form.addMultipleChoiceItem().setTitle('근처 명소(예: 성수카페거리)가 붐빌 때 "지금 빈자리 등록하면 30분 먼저 보여요" 알림이 오면?')
    .setChoiceValues(['바로 등록할 것 같아요', '상황 봐서', '안 할 것 같아요']);
  form.addMultipleChoiceItem().setTitle('근처 축제 · 팝업 · 행사가 있으면 매출은?')
    .setChoiceValues(['많이 늘어요', '조금 늘어요', '별 차이 없어요', '오히려 줄어요']);

  // ── 6. 수수료 · 가입 ──
  form.addPageBreakItem().setTitle('6. 수수료 · 가입');
  form.addMultipleChoiceItem().setTitle('실제로 와서 앉은 팀만 1팀 1,000원 수수료는?')
    .setChoiceValues(['싸요', '적당해요', '조금 비싸요', '비싸요', '무료여야 써요']).setRequired(true);
  form.addScaleItem().setTitle('월 19,000원에 "시간대별 손님 · 매칭 리포트"를 받는 유료 요금제에 관심은?')
    .setBounds(1, 5).setLabels('전혀 없음', '아주 많음');
  form.addScaleItem().setTitle('가입할 때 사업자등록증 사진을 찍어 올리는 건 부담스러우세요?')
    .setBounds(1, 5).setLabels('전혀 부담 없음', '매우 부담');
  form.addParagraphTextItem().setTitle('그 밖에 하고 싶은 말 · 바라는 기능');

  // ── 7. 연락처 (선택) ──
  form.addPageBreakItem().setTitle('7. 후속 연락 (선택)').setHelpText(
    '시범 운영 · 결과 공유 연락을 원하실 때만 적어 주세요. 연락처는 이 목적에만 쓰고, 해커톤 종료 후(2026.12.31까지) 삭제해요.'
  );
  form.addMultipleChoiceItem().setTitle('무료 시범 운영에 참여해 보실 의향은?')
    .setChoiceValues(['있어요', '내용 보고 결정', '없어요']);
  form.addMultipleChoiceItem().setTitle('연락처 수집 · 이용에 동의하세요?')
    .setChoiceValues(['동의해요', '동의하지 않아요']);
  form.addTextItem().setTitle('연락처 (동의한 경우만)').setHelpText('전화번호 또는 카카오톡 ID');

  // 응답을 모을 구글 시트
  var sheet = SpreadsheetApp.create('요요 · 가게 인터뷰 응답');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  Logger.log('응답용 주소 (팀원에게 공유): ' + form.getPublishedUrl());
  Logger.log('수정용 주소 (질문 고치기): ' + form.getEditUrl());
  Logger.log('응답 시트: ' + sheet.getUrl());
}
