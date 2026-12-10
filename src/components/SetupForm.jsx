// 새 게임: 플레이어 2~4명 이름 입력
import { useState } from 'react';
import { FAKE_COUNT } from '../data/dolls';

export default function SetupForm({ onStart, toast }) {
  const [names, setNames] = useState(['', '', '', '']);

  function onSubmit(e) {
    e.preventDefault();
    const players = names.map((n) => n.trim()).filter(Boolean);
    if (players.length < 2) return toast('2명 이상 입력하세요');
    onStart(players);
  }

  return (
    <div className="panel">
      <h2 className="h-md">새 게임</h2>
      <p className="meta">
        플레이어 2~4명의 이름을 입력하세요. 시작하면 레어·시크릿 인형 중 {FAKE_COUNT}개가 몰래 가품으로 지정됩니다.
      </p>
      <form className="stack" onSubmit={onSubmit}>
        {names.map((name, i) => (
          <label key={i} className="meta">
            플레이어 {i + 1}
            <input type="text" maxLength={8} placeholder={i < 2 ? '필수' : '선택'} value={name}
              onChange={(e) => setNames(names.map((n, j) => (j === i ? e.target.value : n)))} />
          </label>
        ))}
        <button className="btn big">게임 시작</button>
      </form>
    </div>
  );
}
