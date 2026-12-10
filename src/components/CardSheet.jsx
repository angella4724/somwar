// 인형 카드를 열었을 때 아래에서 올라오는 시트.
// 단계(step)에 따라 메뉴 → 플레이어 선택 → 실행 순서로 화면이 바뀐다.
import { useEffect, useState } from 'react';
import { getDoll, VALUE_STEP, won } from '../data/dolls';
import { trendOf, isFake, realPrice, resellPrice, dollsOf } from '../game/gameReducer';
import { DollCard, MiniCard } from './DollCard';
import PlayerPicker from './PlayerPicker';

const CARD_NAMES = { auth: '정품 감정서', price: '시세 조회', up: '가치 상승', down: '가치 하락' };

export default function CardSheet({ game, id, dispatch, onClose, onReveal, toast }) {
  const doll = getDoll(id);
  const owner = game.dolls[id].owner;
  const owned = typeof owner === 'number';
  const [step, setStep] = useState('menu'); // menu | win | card | swap | sell | undo
  const [card, setCard] = useState(null);
  const [picked, setPicked] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const go = (next, cardType = null) => {
    setStep(next);
    setCard(cardType);
    setPicked(null);
  };

  const status = owner === null ? '경매 전' : owner === 'sold' ? '리셀샵에 판매됨' : `${game.players[owner]} 소장`;

  // ---------- 실행 ----------
  function registerWin() {
    if (picked === null) return toast('낙찰자를 선택하세요');
    dispatch({ type: 'win', id, player: picked });
    onClose();
    toast('낙찰 등록 완료');
  }

  function applyCard() {
    if (picked === null) return toast('카드를 쓴 사람을 선택하세요');
    const who = game.players[picked];
    if (card === 'auth') {
      dispatch({ type: 'useCard', card, id, player: picked });
      const fake = isFake(game, id);
      onReveal({ who, label: `${doll.name} 감정 결과`, big: fake ? '가품' : '정품', note: fake ? '최종 가치 0원' : '정품 인증 완료', warn: fake });
    } else if (card === 'price') {
      dispatch({ type: 'useCard', card, id, player: picked });
      onReveal({ who, label: `${doll.name} 정품 기준 시세`, big: won(realPrice(game, id)), note: '정품일 때의 가격입니다' });
    } else {
      dispatch({ type: 'changeValue', id, player: picked, up: card === 'up' });
      toast(`카드 테두리에 ${CARD_NAMES[card]}이 표시됩니다 (금액은 비공개)`);
    }
    onClose();
  }

  // ---------- 단계별 화면 ----------
  let content;
  if (step === 'menu') {
    content = (
      <div className="acts">
        {owner === null && <button className="btn acc big full" onClick={() => go('win')}>낙찰 등록</button>}
        {owner !== 'sold' && (
          <>
            <p className="sec full">효과 카드 사용</p>
            <button className="btn ghost" onClick={() => go('card', 'auth')}>정품 감정서</button>
            <button className="btn ghost" onClick={() => go('card', 'price')}>시세 조회</button>
            <button className="btn ghost" onClick={() => go('card', 'up')}>가치 상승 +{won(VALUE_STEP[doll.grade])}</button>
            <button className="btn ghost" onClick={() => go('card', 'down')}>가치 하락 −{won(VALUE_STEP[doll.grade])}</button>
          </>
        )}
        {owned && (
          <>
            <button className="btn ghost" onClick={() => go('swap')}>인형 교환</button>
            <button className="btn ghost" onClick={() => go('sell')}>리셀샵 판매</button>
            <button className="btn ghost full" onClick={() => go('undo')}>낙찰 취소 (잘못 등록했을 때)</button>
          </>
        )}
        <button className="btn full" onClick={onClose}>닫기</button>
      </div>
    );
  } else if (step === 'win' || step === 'card') {
    content = (
      <>
        <p className="plain">
          <b>{step === 'win' ? '낙찰자를 선택하세요' : `${CARD_NAMES[card]} 카드를 쓴 사람을 선택하세요`}</b>
        </p>
        <PlayerPicker players={game.players} selected={picked} onSelect={setPicked} />
        <div className="acts">
          <button className="btn ghost" onClick={() => go('menu')}>뒤로</button>
          {step === 'win'
            ? <button className="btn acc" onClick={registerWin}>등록</button>
            : <button className="btn" onClick={applyCard}>사용</button>}
        </div>
      </>
    );
  } else if (step === 'swap') {
    // 같은 등급이면서 다른 플레이어가 가진 인형만
    const options = game.players.flatMap((_, p) => (p === owner ? [] : dollsOf(game, p))).filter((d) => d.grade === doll.grade);
    content = (
      <>
        <p className="plain"><b>{game.players[owner]}</b>님의 이 인형과 바꿀 인형을 고르세요 (같은 등급만)</p>
        {options.length ? (
          <div className="cards">
            {options.map((d) => (
              <MiniCard key={d.id} doll={d} trend={trendOf(game, d.id)} note={game.players[game.dolls[d.id].owner]}
                onClick={() => { dispatch({ type: 'swap', a: id, b: d.id }); onClose(); toast('교환 완료'); }} />
            ))}
          </div>
        ) : <p className="meta plain">바꿀 수 있는 같은 등급 인형이 없습니다.</p>}
        <button className="btn ghost" onClick={() => go('menu')}>뒤로</button>
      </>
    );
  } else if (step === 'sell') {
    const pay = resellPrice(game, id);
    content = (
      <>
        <p className="plain">리셀샵에 팔면 판매 금액이 <b>모두에게 공개</b>됩니다.</p>
        <div className="acts">
          <button className="btn ghost" onClick={() => go('menu')}>뒤로</button>
          <button className="btn acc" onClick={() => { dispatch({ type: 'sell', id }); onClose(); toast(`${game.players[owner]}님, 은행에서 ${pay}코인을 받으세요`); }}>판매하기</button>
        </div>
      </>
    );
  } else if (step === 'undo') {
    content = (
      <>
        <p className="plain">이 인형의 낙찰을 취소하고 경매 전 상태로 되돌릴까요?</p>
        <div className="acts">
          <button className="btn ghost" onClick={() => go('menu')}>아니요</button>
          <button className="btn" onClick={() => { dispatch({ type: 'undo', id }); onClose(); }}>취소하기</button>
        </div>
      </>
    );
  }

  return (
    <div className="veil" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={doll.name}>
        <DollCard doll={doll} trend={trendOf(game, id)} status={status} />
        {content}
      </div>
    </div>
  );
}
