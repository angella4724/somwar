// 인형 카드 QR 글자에서 인형 번호를 꺼내는 부분을 확인하는 테스트
// 실행: npm test
import { describe, it, expect } from 'vitest';
import { dollIdFromText } from './readQr';

describe('QR 글자 → 인형 번호', () => {
  it.each([
    ['SOMWAR-01', 1],
    ['SOMWAR-07', 7],
    ['SOMWAR-24', 24],
    ['https://example.com/?card=SOMWAR-12', 12],
  ])('%s → %i번', (text, id) => {
    expect(dollIdFromText(text)).toBe(id);
  });

  it.each([['SOMWAR-00'], ['SOMWAR-25'], ['HELLO'], [''], [null]])('%s → 인식 실패(null)', (text) => {
    expect(dollIdFromText(text)).toBeNull();
  });
});
