// 카드를 쓴 사람만 결과를 보는 화면.
// 1단계: "○○님만 확인하세요" → 2단계: 결과를 5초 보여준 뒤 자동으로 닫힘
import { useEffect, useRef, useState } from 'react';

const SHOW_MS = 5000;

export default function PrivateReveal({ who, label, big, note, warn, onClose }) {
  const [opened, setOpened] = useState(false);
  const firstButton = useRef(null);

  useEffect(() => firstButton.current?.focus(), [opened]);

  useEffect(() => {
    if (!opened) return;
    const timer = setTimeout(onClose, SHOW_MS);
    return () => clearTimeout(timer);
  }, [opened, onClose]);

  return (
    <div className="priv" role="dialog" aria-modal="true">
      {!opened ? (
        <>
          <p className="plain">다른 플레이어는 잠시 화면에서 눈을 돌려 주세요</p>
          <div className="big">{who}님만<br />확인하세요</div>
          <button ref={firstButton} className="btn acc big" onClick={() => setOpened(true)}>확인하기</button>
        </>
      ) : (
        <>
          <p className="plain">{label}</p>
          <div className={`big ${warn ? 'stamp' : ''}`}>{big}</div>
          <p className="plain dim">{note}</p>
          <div className="bar"><i style={{ animationDuration: `${SHOW_MS}ms` }} /></div>
          <button ref={firstButton} className="btn ghost on-dark" onClick={onClose}>숨기기</button>
        </>
      )}
    </div>
  );
}
