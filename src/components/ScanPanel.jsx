// 카드 확인 패널: QR 사진 찍기 또는 LOT 번호 입력
import { useState } from 'react';
import { readDollQr } from '../utils/readQr';

export default function ScanPanel({ onOpen, toast }) {
  const [lot, setLot] = useState('');

  async function onPhoto(e) {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    toast('QR 읽는 중…');
    const id = await readDollQr(file);
    if (id) onOpen(id);
    else toast('QR을 읽지 못했습니다. LOT 번호로 열어 주세요');
  }

  function onSubmit(e) {
    e.preventDefault();
    const n = Number(lot);
    if (n >= 1 && n <= 24) {
      onOpen(n);
      setLot('');
    } else toast('1~24 사이 번호를 입력하세요');
  }

  return (
    <section className="panel scan">
      <h2>카드 확인</h2>
      <p className="meta plain">경매에 나온 카드나 내 카드를 찍거나, 카드의 LOT 번호를 입력하세요.</p>
      <div className="row">
        <label className="btn big" htmlFor="qr">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
            <rect x="9" y="9" width="6" height="6" />
          </svg>
          QR 찍기
        </label>
        <input id="qr" type="file" accept="image/*" capture="environment" hidden onChange={onPhoto} />
        <form className="row" onSubmit={onSubmit}>
          <label className="meta" htmlFor="lot">LOT</label>
          <input id="lot" className="lot-input" type="number" min="1" max="24" inputMode="numeric" placeholder="1~24"
            value={lot} onChange={(e) => setLot(e.target.value)} />
          <button className="btn ghost">열기</button>
        </form>
      </div>
      <p className="meta plain">남은 카드가 4장 이하가 되면 그 바퀴까지 진행하고 종료합니다.</p>
    </section>
  );
}
