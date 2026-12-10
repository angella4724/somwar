// 앱 전체 화면 구성
import { useCallback, useRef, useState } from 'react';
import { useGame } from './game/useGame';
import { cardsLeft } from './game/gameReducer';
import SetupForm from './components/SetupForm';
import ScanPanel from './components/ScanPanel';
import CardSheet from './components/CardSheet';
import PrivateReveal from './components/PrivateReveal';
import { PlayersTab, LogTab, EndTab } from './components/Tabs';

const TABS = [
  ['players', '플레이어'],
  ['log', '기록'],
  ['end', '게임 종료'],
];

export default function App() {
  const [game, dispatch] = useGame();
  const [tab, setTab] = useState('players');
  const [openId, setOpenId] = useState(null); // 열려 있는 인형 카드
  const [reveal, setReveal] = useState(null); // 비공개 확인 화면 내용
  const [message, setMessage] = useState('');
  const timer = useRef();

  const toast = useCallback((text) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(''), 2600);
  }, []);
  const closeSheet = useCallback(() => setOpenId(null), []);
  const closeReveal = useCallback(() => setReveal(null), []);

  return (
    <>
      <div className="wrap">
        <header>
          <h1>솜뭉치 전쟁</h1>
          {game && <span className="meta">남은 카드 {cardsLeft(game)}장</span>}
        </header>

        {!game ? (
          <SetupForm toast={toast} onStart={(players) => { dispatch({ type: 'start', players }); setTab('players'); }} />
        ) : (
          <main>
            <ScanPanel onOpen={setOpenId} toast={toast} />
            <div className="tabs" role="tablist">
              {TABS.map(([key, label]) => (
                <button key={key} className="tab" role="tab" aria-selected={tab === key} onClick={() => setTab(key)}>{label}</button>
              ))}
            </div>
            {tab === 'players' && <PlayersTab game={game} onOpen={setOpenId} />}
            {tab === 'log' && <LogTab game={game} />}
            {tab === 'end' && <EndTab game={game} dispatch={dispatch} onOpen={setOpenId} />}
          </main>
        )}
      </div>

      {game && openId && (
        <CardSheet key={openId} game={game} id={openId} dispatch={dispatch} onClose={closeSheet} onReveal={setReveal} toast={toast} />
      )}
      {reveal && <PrivateReveal {...reveal} onClose={closeReveal} />}
      {message && <div className="toast" role="status">{message}</div>}
    </>
  );
}
