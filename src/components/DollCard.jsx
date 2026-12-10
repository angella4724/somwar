// 인형 카드 두 가지: 목록용 작은 카드(MiniCard)와 시트 맨 위의 큰 카드(DollCard)
import { SERIES, lotNumber } from '../data/dolls';
import DollArt from './DollArt';
import { GradeBadge, TrendBadge } from './Badges';

function Picture({ doll, children }) {
  return (
    <div className="pic" style={{ background: SERIES[doll.series].tint }}>
      <DollArt doll={doll} />
      {children}
    </div>
  );
}

// 가치 변동이 있으면 금색(상승)·빨간색(하락) 테두리
export function MiniCard({ doll, trend, note, onClick }) {
  return (
    <button className={`mini ${trend ?? ''}`} onClick={onClick}>
      <Picture doll={doll} />
      <span className="cap">
        <span className="lot">LOT {lotNumber(doll.id)}</span>
        <span className="mini-name">{doll.name}</span>
        <span className="row tight">
          <GradeBadge grade={doll.grade} />
          <TrendBadge trend={trend} />
          {note && <span className="meta">{note}</span>}
        </span>
      </span>
    </button>
  );
}

export function DollCard({ doll, trend, status }) {
  return (
    <article className={`card ${trend ?? ''}`}>
      <Picture doll={doll}>
        <div className="card-top">
          <span className="lot strong">LOT {lotNumber(doll.id)}</span>
          <span className="row tight">
            <TrendBadge trend={trend} />
            <GradeBadge grade={doll.grade} />
          </span>
        </div>
      </Picture>
      <div className="card-body">
        <h2>{doll.name}</h2>
        <span className="meta">{SERIES[doll.series].name} 시리즈 · {status}</span>
      </div>
    </article>
  );
}
