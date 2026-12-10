// 인형 24종 데이터와 밸런스 수치
// 밸런스를 바꾸고 싶으면 이 파일 고치기

export const SERIES = [
  { name: '깡총이', tint: '#F6E3E6' }, // 토끼
  { name: '반달이', tint: '#EEE3D8' }, // 곰
  { name: '깜냥이', tint: '#E4E4EA' }, // 검은 고양이
  { name: '용용이', tint: '#E1EFE3' }, // 용
];

export const GRADES = ['일반', '레어', '시크릿'];

// 금액은 모두 '천 원' 단위 정수로 다룬다 (23 → 2만 3천 원)
// 경매·지불은 실물 코인으로 하고, 마지막 정산 때만 원으로 바꾼다
export const COIN_WON = 5; // 1코인 = 5천 원

// 가치 상승/하락 카드의 변동량 (천 원): 일반 ±1만, 레어 ±2만, 시크릿 ±4만
export const VALUE_STEP = [10, 20, 40];

// 게임 시작 시 등급 범위 안에서 1천 원 단위로 무작위로 정하는 시세 (천 원, 양 끝 포함)
// 일반 1만 5천~3만, 레어 4만 5천~7만, 시크릿 12만 5천~20만 원
// 같은 인형도 판마다 가격이 달라서, 가격을 외워 두는 플레이를 막는다
export const PRICE_RANGE = [[15, 30], [45, 70], [125, 200]];

// 천 원 단위 금액을 읽기 쉬운 글자로: 23 → '2만 3천 원', 150 → '15만 원', 5 → '5천 원'
export const won = (k) => {
  const man = Math.floor(k / 10), chun = k % 10;
  return [man && `${man}만`, chun && `${chun}천`].filter(Boolean).join(' ') + (k ? ' 원' : '0원');
};

// 게임 시작 시 몰래 지정되는 가품 개수 (레어·시크릿 중에서)
export const FAKE_COUNT = 3;

// 리셀샵 판매 비율 (시가의 70%)
export const RESELL_RATE = 0.7;

// [시리즈, 등급, 이름, 참고 가격(만 원, 예전 저장 데이터용), 몸 색, 배 색, 소품]
const RAW = [
  [0, 0, '딸기', 4, '#F2A0AC', '#FBE3E6', 'berry'],
  [0, 0, '구름', 5, '#D6E6F3', '#FFFFFF', 'cloud'],
  [0, 0, '잠옷', 3, '#D9CFF0', '#F3EEFB', 'nightcap'],
  [0, 1, '벚꽃', 10, '#F9CCD8', '#FFFFFF', 'flower'],
  [0, 1, '마법사', 12, '#B9A6E8', '#ECE6FA', 'wizard'],
  [0, 2, '황금', 28, '#E2B53E', '#F6E2A6', 'crown'],
  [1, 0, '꿀단지', 5, '#C98B4E', '#F0D3A8', 'honey'],
  [1, 0, '우비', 4, '#8B5E3C', '#D9B99A', 'rainhat'],
  [1, 0, '낮잠', 3, '#9C7454', '#E1C8AE', 'nightcap'],
  [1, 1, '우주인', 11, '#7A5A40', '#D2B79C', 'space'],
  [1, 1, '셰프', 9, '#8B5E3C', '#D9B99A', 'chef'],
  [1, 2, '흰색', 30, '#F5F3EE', '#FFFFFF', 'none'],
  [2, 0, '츄르', 4, '#26262B', '#3A3A42', 'treat'],
  [2, 0, '박스', 3, '#26262B', '#3A3A42', 'box'],
  [2, 0, '털실', 6, '#26262B', '#3A3A42', 'yarn'],
  [2, 1, '탐정', 13, '#26262B', '#3A3A42', 'detective'],
  [2, 1, '밤하늘', 10, '#1E2240', '#2E3460', 'stars'],
  [2, 2, '삼색', 32, '#F6F2EA', '#FFFFFF', 'calico'],
  [3, 0, '알껍질', 3, '#7CC795', '#DDF2C9', 'egg'],
  [3, 0, '풀잎', 4, '#8FD18A', '#E3F5CF', 'leaf'],
  [3, 0, '화산', 6, '#E0703A', '#F7C98F', 'none'],
  [3, 1, '기사', 12, '#6CC08B', '#DDF2C9', 'knight'],
  [3, 1, '해적', 9, '#5FAE7D', '#DDF2C9', 'patch'],
  [3, 2, '흑룡', 35, '#2B2B33', '#7B5BB5', 'none'],
];

export const DOLLS = RAW.map(([series, grade, label, price, body, belly, accessory], i) => ({
  id: i + 1,
  series,
  grade,
  name: `${label} ${SERIES[series].name}`,
  price,
  body,
  belly,
  accessory,
}));

export const getDoll = (id) => DOLLS[id - 1];
export const lotNumber = (id) => String(id).padStart(2, '0');
