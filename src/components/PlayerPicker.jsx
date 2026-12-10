// 플레이어 선택 버튼 줄 (낙찰자, 카드 사용자 고를 때)
export default function PlayerPicker({ players, selected, onSelect, exclude }) {
  return (
    <div className="row">
      {players.map((name, i) =>
        i === exclude ? null : (
          <button key={i} className="chip" aria-pressed={selected === i} onClick={() => onSelect(i)}>
            {name}
          </button>
        ),
      )}
    </div>
  );
}
