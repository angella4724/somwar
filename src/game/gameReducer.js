// 게임 상태와 상태를 바꾸는 규칙 (useReducer에서 사용)
//
// 상태 모양:
// {
//   players: ['민지', '준호'],
//   dolls: { 1: { owner: null | 플레이어번호 | 'sold', base: 이번 판 시세, delta: 0 }, ... },
//   fakes: [가품 인형 id 3개],
//   log: [{ time, message }],
//   coins: ['10', ''],   // 게임 종료 시 입력한 남은 코인
//   showResult: false,
// }
import { DOLLS, PRICE_RANGE, FAKE_COUNT, VALUE_STEP, RESELL_RATE, COIN_WON, getDoll } from '../data/dolls';

const now = () => new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
const addLog = (state, message) => ({ ...state, log: [{ time: now(), message }, ...state.log] });
const setDoll = (state, id, patch) => ({ ...state, dolls: { ...state.dolls, [id]: { ...state.dolls[id], ...patch } } });

// ---------- 상태를 읽는 함수 ----------
export const isFake = (state, id) => state.fakes.includes(id);
// 정품 기준 가격 (천 원, 가치 변동 반영)
export const realPrice = (state, id) => Math.max(0, (state.dolls[id].base ?? getDoll(id).price * COIN_WON) + state.dolls[id].delta);
// 최종 가치 (가품이면 0)
export const finalValue = (state, id) => (isFake(state, id) ? 0 : realPrice(state, id));
export const trendOf = (state, id) => {
  const d = state?.dolls[id]?.delta ?? 0;
  return d > 0 ? 'up' : d < 0 ? 'down' : null;
};
export const dollsOf = (state, player) => DOLLS.filter((d) => state.dolls[d.id].owner === player);
export const cardsLeft = (state) => DOLLS.filter((d) => state.dolls[d.id].owner === null).length;
// 리셀 판매 대금은 코인으로 받는다: 시가의 70%를 코인(5천 원)으로 바꿔 반올림, 가품은 1코인
export const resellPrice = (state, id) =>
  isFake(state, id) ? 1 : Math.max(1, Math.round((realPrice(state, id) * RESELL_RATE) / COIN_WON));
// 최종 총자산 (천 원) = 인형 최종 가치 + 남은 코인 × 5천 원
export const totalAssets = (state, player, coins) =>
  dollsOf(state, player).reduce((sum, d) => sum + finalValue(state, d.id), 0) + coins * COIN_WON;

// ---------- 새 게임 ----------
export function createGame(players) {
  const pool = DOLLS.filter((d) => d.grade > 0).map((d) => d.id);
  // 레어·시크릿을 섞어서 앞에서부터 가품으로 지정
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  // 이번 판 시세: 등급 범위 안에서 무작위
  const rollPrice = (grade) => {
    const [min, max] = PRICE_RANGE[grade];
    return min + Math.floor(Math.random() * (max - min + 1));
  };
  const dolls = Object.fromEntries(DOLLS.map((d) => [d.id, { owner: null, base: rollPrice(d.grade), delta: 0 }]));
  const state = { players, dolls, fakes: pool.slice(0, FAKE_COUNT), log: [], coins: players.map(() => ''), showResult: false };
  return addLog(state, `게임 시작. 시세가 정해지고 가품 ${FAKE_COUNT}개가 지정되었습니다`);
}

// ---------- 행동(action)에 따라 상태 바꾸기 ----------
export function gameReducer(state, action) {
  switch (action.type) {
    case 'start':
      return createGame(action.players);

    case 'win': // 낙찰 등록
      return addLog(setDoll(state, action.id, { owner: action.player }), `${state.players[action.player]}님이 ${getDoll(action.id).name} 낙찰`);

    case 'useCard': { // 정품 감정서, 시세 조회 (결과는 화면에서 비공개로 보여줌)
      const card = action.card === 'auth' ? '정품 감정서' : '시세 조회';
      return addLog(state, `${state.players[action.player]}님이 ${getDoll(action.id).name}에 ${card} 사용`);
    }

    case 'changeValue': { // 가치 상승/하락
      const doll = getDoll(action.id);
      const amount = (action.up ? 1 : -1) * VALUE_STEP[doll.grade];
      const next = setDoll(state, action.id, { delta: state.dolls[action.id].delta + amount });
      return addLog(next, `${state.players[action.player]}님이 ${doll.name}에 가치 ${action.up ? '상승' : '하락'} 카드 사용`);
    }

    case 'swap': { // 인형 교환
      const a = state.dolls[action.a].owner;
      const b = state.dolls[action.b].owner;
      const next = setDoll(setDoll(state, action.a, { owner: b }), action.b, { owner: a });
      return addLog(next, `${state.players[a]}님과 ${state.players[b]}님이 ${getDoll(action.a).name} ↔ ${getDoll(action.b).name} 교환`);
    }

    case 'sell': { // 리셀샵 판매 (판매 금액은 공개)
      const owner = state.dolls[action.id].owner;
      const pay = resellPrice(state, action.id);
      return addLog(setDoll(state, action.id, { owner: 'sold' }), `${state.players[owner]}님이 ${getDoll(action.id).name}을(를) 리셀샵에 ${pay}코인에 판매`);
    }

    case 'undo': // 낙찰 취소 (잘못 눌렀을 때)
      return addLog(setDoll(state, action.id, { owner: null }), `${getDoll(action.id).name} 낙찰 취소`);

    case 'showResult':
      return addLog({ ...state, coins: action.coins, showResult: true }, '결과 공개');

    case 'hideResult':
      return { ...state, showResult: false };

    case 'reset':
      return null;

    default:
      return state;
  }
}
