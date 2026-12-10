// 탭 3개: 플레이어 / 기록 / 게임 종료
import { useState } from 'react';
import { dollsOf, trendOf, finalValue, isFake, totalAssets } from '../game/gameReducer';
import { getDoll, won, COIN_WON } from '../data/dolls';
import { MiniCard } from './DollCard';
import { GradeBadge } from './Badges';

export function PlayersTab({ game, onOpen }) {
  return (
    <>
      {game.players.map((name, p) => {
        const mine = dollsOf(game, p);
        return (
          <section className="panel" key={p}>
            <div className="row"><h3 className="h-sm grow">{name}</h3><span className="meta">소장 {mine.length}점</span></div>
            {mine.length ? (
              <div className="cards">
                {mine.map((d) => <MiniCard key={d.id} doll={d} trend={trendOf(game, d.id)} onClick={() => onOpen(d.id)} />)}
              </div>
            ) : <p className="meta">아직 소장한 인형이 없습니다.</p>}
          </section>
        );
      })}
      <p className="meta">카드를 누르면 효과 카드를 쓸 수 있어요. 실제 가치와 진품 여부는 게임이 끝날 때 공개됩니다.</p>
    </>
  );
}

export function LogTab({ game }) {
  return (
    <div className="panel">
      <ul className="list flush">
        {game.log.map((entry, i) => (
          <li key={i}><span>{entry.message}</span><span className="meta num">{entry.time}</span></li>
        ))}
      </ul>
    </div>
  );
}

export function EndTab({ game, dispatch, onOpen }) {
  const [coins, setCoins] = useState(game.coins);
  const [askReset, setAskReset] = useState(false);

  const resetBox = (
    <div className="panel">
      {askReset ? (
        <>
          <p className="plain"><b>지금 게임을 지우고 새로 시작할까요?</b></p>
          <div className="row">
            <button className="btn ghost" onClick={() => setAskReset(false)}>아니요</button>
            <button className="btn" onClick={() => dispatch({ type: 'reset' })}>새 게임</button>
          </div>
        </>
      ) : <button className="btn ghost" onClick={() => setAskReset(true)}>새 게임 시작</button>}
    </div>
  );

  if (!game.showResult) {
    return (
      <>
        <div className="panel">
          <h2 className="h-md">남은 코인 입력</h2>
          <p className="meta">각자 가진 실물 코인 개수를 입력하고 결과를 공개하세요.</p>
          <form className="stack" onSubmit={(e) => { e.preventDefault(); dispatch({ type: 'showResult', coins }); }}>
            {game.players.map((name, p) => (
              <label key={p} className="meta">
                {name}
                <input type="number" min="0" inputMode="numeric" value={coins[p]}
                  onChange={(e) => setCoins(coins.map((c, j) => (j === p ? e.target.value : c)))} />
              </label>
            ))}
            <button className="btn acc big">결과 공개</button>
          </form>
        </div>
        {resetBox}
      </>
    );
  }

  // 총자산 = 인형 최종 가치(가품 0) + 남은 코인 × 5천 원
  const ranking = game.players
    .map((name, p) => {
      const coin = Number(game.coins[p]) || 0;
      return { name, mine: dollsOf(game, p), coin, total: totalAssets(game, p, coin) };
    })
    .sort((a, b) => b.total - a.total);

  return (
    <>
      {ranking.map((r, rank) => (
        <section className="panel" key={r.name + rank}>
          <div className="rank"><span className="pos">{rank + 1}</span><h3 className="h-md">{r.name}</h3><span className="total">{won(r.total)}</span></div>
          <ul className="list">
            {r.mine.map((d) => (
              <li key={d.id}>
                <span className="row tight">{d.name} <GradeBadge grade={d.grade} />{isFake(game, d.id) && <span className="fake">가품</span>}</span>
                <span className="num">{won(finalValue(game, d.id))}</span>
              </li>
            ))}
            <li><span>남은 코인 {r.coin}개 × 5천 원</span><span className="num">{won(r.coin * COIN_WON)}</span></li>
          </ul>
        </section>
      ))}
      <section className="panel">
        <h3 className="h-sm">이번 게임의 가품</h3>
        <div className="cards">
          {game.fakes.map((id) => {
            const owner = game.dolls[id].owner;
            const note = owner === null ? '미출품' : owner === 'sold' ? '리셀됨' : game.players[owner];
            return <MiniCard key={id} doll={getDoll(id)} trend={trendOf(game, id)} note={note} onClick={() => onOpen(id)} />;
          })}
        </div>
        <button className="btn ghost gap-top" onClick={() => dispatch({ type: 'hideResult' })}>코인 다시 입력</button>
      </section>
      {resetBox}
    </>
  );
}
