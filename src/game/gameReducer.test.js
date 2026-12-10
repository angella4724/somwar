// 게임 규칙(gameReducer)이 규칙서대로 동작하는지 확인하는 테스트
// 실행: npm test
import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  createGame,
  gameReducer,
  isFake,
  realPrice,
  finalValue,
  resellPrice,
  totalAssets,
  dollsOf,
  cardsLeft,
  trendOf,
} from './gameReducer';
import { DOLLS, PRICE_RANGE, FAKE_COUNT, getDoll } from '../data/dolls';

// 테스트용 게임: 시세와 가품을 직접 정해서 결과를 예측할 수 있게 만든다
// 1 딸기(일반), 4 벚꽃(레어), 6 황금(시크릿)을 주로 사용
function makeGame({ fakes = [4, 12, 18], prices = {} } = {}) {
  const game = createGame(['민지', '준호', '서연']);
  const dolls = { ...game.dolls };
  Object.entries(prices).forEach(([id, base]) => {
    dolls[id] = { ...dolls[id], base };
  });
  return { ...game, dolls, fakes };
}
const play = (state, ...actions) => actions.reduce(gameReducer, state);

afterEach(() => vi.restoreAllMocks());

describe('새 게임 시작', () => {
  it('인형 24종이 모두 아무도 갖지 않은 상태로 시작한다', () => {
    const game = createGame(['민지', '준호']);
    expect(cardsLeft(game)).toBe(24);
    expect(game.players).toEqual(['민지', '준호']);
  });

  it('시세는 항상 등급 범위 안에서 정해진다 (200판 반복)', () => {
    for (let n = 0; n < 200; n++) {
      const game = createGame(['민지', '준호']);
      DOLLS.forEach((d) => {
        const [min, max] = PRICE_RANGE[d.grade];
        const base = game.dolls[d.id].base;
        expect(Number.isInteger(base)).toBe(true);
        expect(base).toBeGreaterThanOrEqual(min);
        expect(base).toBeLessThanOrEqual(max);
      });
    }
  });

  it('시세 범위의 양 끝 값도 나올 수 있다', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    expect(createGame(['민지']).dolls[1].base).toBe(PRICE_RANGE[0][0]);
    vi.spyOn(Math, 'random').mockReturnValue(0.9999);
    expect(createGame(['민지']).dolls[1].base).toBe(PRICE_RANGE[0][1]);
  });

  it('가품은 레어·시크릿 중에서만 3개, 서로 다르게 정해진다 (200판 반복)', () => {
    for (let n = 0; n < 200; n++) {
      const { fakes } = createGame(['민지', '준호']);
      expect(fakes).toHaveLength(FAKE_COUNT);
      expect(new Set(fakes).size).toBe(FAKE_COUNT);
      fakes.forEach((id) => expect(getDoll(id).grade).toBeGreaterThan(0));
    }
  });

  it('판마다 시세와 가품이 달라진다', () => {
    const a = createGame(['민지']);
    const b = createGame(['민지']);
    const same = JSON.stringify([a.dolls, a.fakes]) === JSON.stringify([b.dolls, b.fakes]);
    expect(same).toBe(false);
  });
});

describe('낙찰', () => {
  it('낙찰자를 등록하면 그 사람의 인형이 되고 남은 카드가 줄어든다', () => {
    const game = play(makeGame(), { type: 'win', id: 1, player: 0 });
    expect(dollsOf(game, 0).map((d) => d.id)).toEqual([1]);
    expect(cardsLeft(game)).toBe(23);
  });

  it('잘못 등록했으면 낙찰을 취소할 수 있다', () => {
    const game = play(makeGame(), { type: 'win', id: 1, player: 0 }, { type: 'undo', id: 1 });
    expect(dollsOf(game, 0)).toHaveLength(0);
    expect(cardsLeft(game)).toBe(24);
  });

  it('기록에는 낙찰가를 남기지 않는다', () => {
    const game = play(makeGame({ prices: { 1: 23 } }), { type: 'win', id: 1, player: 0 });
    expect(game.log[0].message).toBe('민지님이 딸기 깡총이 낙찰');
  });
});

describe('가치 상승·하락 카드', () => {
  it('등급별로 일반 ±1만, 레어 ±2만, 시크릿 ±4만 원 변한다', () => {
    let game = makeGame({ prices: { 1: 20, 5: 50, 6: 150 }, fakes: [] });
    game = play(
      game,
      { type: 'changeValue', id: 1, up: true, player: 0 },
      { type: 'changeValue', id: 5, up: true, player: 0 },
      { type: 'changeValue', id: 6, up: false, player: 0 },
    );
    expect(realPrice(game, 1)).toBe(30);
    expect(realPrice(game, 5)).toBe(70);
    expect(realPrice(game, 6)).toBe(110);
  });

  it('여러 번 쓰면 누적된다', () => {
    const up = { type: 'changeValue', id: 1, up: true, player: 0 };
    const game = play(makeGame({ prices: { 1: 15 } }), up, up);
    expect(realPrice(game, 1)).toBe(35);
  });

  it('가격은 0원 아래로 내려가지 않는다', () => {
    const down = { type: 'changeValue', id: 1, up: false, player: 0 };
    const game = play(makeGame({ prices: { 1: 15 } }), down, down);
    expect(realPrice(game, 1)).toBe(0);
  });

  it('변동 방향만 표시하고, 기록에는 금액을 남기지 않는다', () => {
    const game = play(makeGame({ prices: { 1: 15 } }), { type: 'changeValue', id: 1, up: true, player: 1 });
    expect(trendOf(game, 1)).toBe('up');
    expect(game.log[0].message).toBe('준호님이 딸기 깡총이에 가치 상승 카드 사용');
  });
});

describe('가품', () => {
  it('가품은 최종 가치가 0원이다', () => {
    const game = makeGame({ prices: { 4: 50 }, fakes: [4, 12, 18] });
    expect(isFake(game, 4)).toBe(true);
    expect(finalValue(game, 4)).toBe(0);
  });

  it('시세 조회는 가품이어도 정품 기준 가격을 알려준다', () => {
    const game = makeGame({ prices: { 4: 50 }, fakes: [4, 12, 18] });
    expect(realPrice(game, 4)).toBe(50);
  });

  it('감정서·시세 조회를 써도 기록에는 결과가 남지 않는다', () => {
    const game = play(
      makeGame({ fakes: [4, 12, 18] }),
      { type: 'useCard', card: 'auth', id: 4, player: 0 },
      { type: 'useCard', card: 'price', id: 4, player: 1 },
    );
    // 방금 쓴 카드 두 장의 기록만 확인 (맨 아래 '게임 시작' 기록은 제외)
    const text = game.log.slice(0, 2).map((l) => l.message).join(' ');
    expect(text).not.toMatch(/가품|진품|만 원|천 원/);
    expect(game.log[1].message).toBe('민지님이 벚꽃 깡총이에 정품 감정서 사용');
  });
});

describe('리셀샵 판매', () => {
  it('시가의 70%를 5천 원짜리 코인으로 바꿔 반올림해서 받는다', () => {
    // 3만 원 × 70% = 2만 1천 원 → 4.2코인 → 4코인
    expect(resellPrice(makeGame({ prices: { 1: 30 }, fakes: [] }), 1)).toBe(4);
    // 15만 원 × 70% = 10만 5천 원 → 21코인
    expect(resellPrice(makeGame({ prices: { 6: 150 }, fakes: [] }), 6)).toBe(21);
  });

  it('아무리 싸도 최소 1코인은 받는다', () => {
    const down = { type: 'changeValue', id: 1, up: false, player: 0 };
    const game = play(makeGame({ prices: { 1: 15 }, fakes: [] }), down, down);
    expect(resellPrice(game, 1)).toBe(1);
  });

  it('가품은 1코인에 팔린다', () => {
    expect(resellPrice(makeGame({ prices: { 4: 70 }, fakes: [4, 12, 18] }), 4)).toBe(1);
  });

  it('판 인형은 소장 목록에서 빠지고, 판매 금액은 공개 기록에 남는다', () => {
    const game = play(
      makeGame({ prices: { 1: 30 }, fakes: [] }),
      { type: 'win', id: 1, player: 0 },
      { type: 'sell', id: 1 },
    );
    expect(dollsOf(game, 0)).toHaveLength(0);
    expect(game.log[0].message).toBe('민지님이 딸기 깡총이을(를) 리셀샵에 4코인에 판매');
  });
});

describe('인형 교환', () => {
  it('두 사람의 인형 주인이 서로 바뀐다', () => {
    const game = play(
      makeGame(),
      { type: 'win', id: 1, player: 0 },
      { type: 'win', id: 2, player: 1 },
      { type: 'swap', a: 1, b: 2 },
    );
    expect(dollsOf(game, 0).map((d) => d.id)).toEqual([2]);
    expect(dollsOf(game, 1).map((d) => d.id)).toEqual([1]);
  });
});

describe('게임 종료 정산', () => {
  it('총자산 = 인형 최종 가치 + 남은 코인 × 5천 원', () => {
    const game = play(
      makeGame({ prices: { 1: 21, 4: 50, 6: 140 }, fakes: [4, 12, 18] }),
      { type: 'win', id: 1, player: 0 },
      { type: 'win', id: 4, player: 0 }, // 가품 → 0원
      { type: 'win', id: 6, player: 0 },
    );
    // 2만 1천 + 0 + 14만 + 14코인 × 5천(7만) = 23만 1천 원
    expect(totalAssets(game, 0, 14)).toBe(231);
  });

  it('인형이 없으면 코인만 계산된다', () => {
    expect(totalAssets(makeGame(), 2, 11)).toBe(55);
  });

  it('결과 공개 전후로 입력한 코인이 저장된다', () => {
    const game = play(makeGame(), { type: 'showResult', coins: ['14', '11', '0'] });
    expect(game.showResult).toBe(true);
    expect(game.coins).toEqual(['14', '11', '0']);
    expect(play(game, { type: 'hideResult' }).showResult).toBe(false);
  });

  it('게임을 초기화하면 저장된 게임이 사라진다', () => {
    expect(play(makeGame(), { type: 'reset' })).toBeNull();
  });
});
