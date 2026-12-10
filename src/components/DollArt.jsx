// 인형 일러스트. 시리즈마다 귀·꼬리 모양이 다르고, 소품과 색으로 24종을 구분한다.
import { ACCESSORIES } from './accessories';

const DARK_BODIES = ['#26262B', '#1E2240', '#2B2B33'];
const LIGHT_BODIES = ['#F5F3EE', '#F6F2EA'];

function Ears({ series, body, belly }) {
  if (series === 0) // 깡총이: 긴 귀
    return (
      <>
        <ellipse cx="46" cy="24" rx="9" ry="24" fill={body} />
        <ellipse cx="74" cy="24" rx="9" ry="24" fill={body} />
        <ellipse cx="46" cy="27" rx="4" ry="15" fill={belly} />
        <ellipse cx="74" cy="27" rx="4" ry="15" fill={belly} />
      </>
    );
  if (series === 1) // 반달이: 둥근 귀
    return (
      <>
        <circle cx="34" cy="38" r="12" fill={body} />
        <circle cx="86" cy="38" r="12" fill={body} />
        <circle cx="34" cy="38" r="6" fill={belly} />
        <circle cx="86" cy="38" r="6" fill={belly} />
      </>
    );
  if (series === 2) // 깜냥이: 뾰족 귀 + 꼬리
    return (
      <>
        <path d="M88 122q20 0 16-26" stroke={body} strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M30 50L34 16 56 34z" fill={body} />
        <path d="M90 50L86 16 64 34z" fill={body} />
      </>
    );
  return ( // 용용이: 뿔 + 꼬리
    <>
      <path d="M88 118q22-2 18-24" stroke={body} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M44 34l2-20 8 16zM76 34l-2-20-8 16z" fill="#F1E2B0" />
    </>
  );
}

export default function DollArt({ doll }) {
  const { series, body, belly, accessory } = doll;
  const dark = DARK_BODIES.includes(body);
  const eye = dark ? '#F2D04B' : '#1A1A1A';
  // 무늬(삼색, 별)는 몸 위·얼굴 아래에, 나머지 소품은 맨 위에 그린다.
  const pattern = accessory === 'calico' || accessory === 'stars';

  return (
    <svg viewBox="-4 -6 128 148" aria-hidden="true">
      <ellipse cx="60" cy="138" rx="34" ry="4" fill="#0000001c" />
      <Ears series={series} body={body} belly={belly} />
      <ellipse cx="60" cy="112" rx="31" ry="25" fill={body} />
      <ellipse cx="60" cy="116" rx="18" ry="15" fill={belly} />
      {series === 1 && <path d="M48 100q12 12 24 0q-12 6-24 0z" fill="#fff" />}
      <circle cx="60" cy="62" r="33" fill={body} {...(LIGHT_BODIES.includes(body) && { stroke: '#DDD6C8', strokeWidth: 1.5 })} />
      {pattern && ACCESSORIES[accessory]}
      <circle cx="48" cy="64" r="3.6" fill={eye} />
      <circle cx="72" cy="64" r="3.6" fill={eye} />
      <path d="M57 72q3 3 6 0" stroke={dark ? '#999' : '#333'} strokeWidth="2" fill="none" strokeLinecap="round" />
      {!dark && (
        <>
          <ellipse cx="42" cy="73" rx="5" ry="3" fill="#F28B9A" opacity=".45" />
          <ellipse cx="78" cy="73" rx="5" ry="3" fill="#F28B9A" opacity=".45" />
        </>
      )}
      {!pattern && ACCESSORIES[accessory]}
    </svg>
  );
}
