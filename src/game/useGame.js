// 게임 상태를 만들고, 브라우저(localStorage)에 자동 저장하는 훅
import { useEffect, useReducer } from 'react';
import { gameReducer } from './gameReducer';

const KEY = 'somwar-v2'; // v2: 금액을 천 원 단위로 바꿔서, 예전(만 원 단위) 저장 게임은 불러오지 않음

function loadSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && saved.players ? saved : null;
  } catch {
    return null;
  }
}

export function useGame() {
  // 저장된 게임이 있으면 이어서, 없으면 null(새 게임 화면)
  const [game, dispatch] = useReducer(gameReducer, null, loadSaved);

  // 상태가 바뀔 때마다 저장
  useEffect(() => {
    try {
      if (game) localStorage.setItem(KEY, JSON.stringify(game));
      else localStorage.removeItem(KEY);
    } catch {
      /* 저장할 수 없는 환경이면 무시 */
    }
  }, [game]);

  return [game, dispatch];
}
