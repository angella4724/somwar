// 인형 데이터와 금액 표시가 규칙대로인지 확인하는 테스트
// 실행: npm test
import { describe, it, expect } from 'vitest';
import { DOLLS, SERIES, PRICE_RANGE, VALUE_STEP, COIN_WON, getDoll, lotNumber, won } from './dolls';

describe('인형 데이터', () => {
  it('인형은 24종이고 번호는 1~24다', () => {
    expect(DOLLS).toHaveLength(24);
    expect(DOLLS.map((d) => d.id)).toEqual(Array.from({ length: 24 }, (_, i) => i + 1));
  });

  it('시리즈마다 일반 3 · 레어 2 · 시크릿 1로 구성된다', () => {
    SERIES.forEach((_, s) => {
      const grades = DOLLS.filter((d) => d.series === s).map((d) => d.grade);
      expect(grades.filter((g) => g === 0)).toHaveLength(3);
      expect(grades.filter((g) => g === 1)).toHaveLength(2);
      expect(grades.filter((g) => g === 2)).toHaveLength(1);
    });
  });

  it('인형 이름이 서로 겹치지 않는다', () => {
    expect(new Set(DOLLS.map((d) => d.name)).size).toBe(24);
  });

  it('번호로 인형을 찾고, LOT 번호는 두 자리로 쓴다', () => {
    expect(getDoll(1).name).toBe('딸기 깡총이');
    expect(lotNumber(7)).toBe('07');
    expect(lotNumber(24)).toBe('24');
  });
});

describe('밸런스 수치', () => {
  it('1코인은 5천 원이다', () => {
    expect(COIN_WON).toBe(5);
  });

  it('시세 범위는 등급이 높을수록 비싸고 겹치지 않는다', () => {
    expect(PRICE_RANGE[0][1]).toBeLessThan(PRICE_RANGE[1][0]);
    expect(PRICE_RANGE[1][1]).toBeLessThan(PRICE_RANGE[2][0]);
  });

  it('가치 변동량은 일반 1만 · 레어 2만 · 시크릿 4만 원이다', () => {
    expect(VALUE_STEP).toEqual([10, 20, 40]);
  });
});

describe('금액 표시 won()', () => {
  // 금액은 천 원 단위 정수로 다룬다 (23 → 2만 3천 원)
  it.each([
    [0, '0원'],
    [5, '5천 원'],
    [10, '1만 원'],
    [15, '1만 5천 원'],
    [23, '2만 3천 원'],
    [150, '15만 원'],
    [125, '12만 5천 원'],
  ])('%i → %s', (k, text) => {
    expect(won(k)).toBe(text);
  });
});
