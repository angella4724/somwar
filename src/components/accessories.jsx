// 인형마다 붙는 소품 그림 (SVG). 키 이름은 data/dolls.js의 소품 값과 같다.
export const ACCESSORIES = {
  berry: (
    <>
      <path d="M82 92c6-2 12 2 11 9-1 6-7 10-11 10s-9-5-9-11c0-5 4-7 9-8z" fill="#E0465A"/><path d="M78 92l4-5 4 5" stroke="#4E9A4E" strokeWidth="3" fill="none"/>
    </>
  ),
  cloud: (
    <>
      <path d="M70 28a8 8 0 0 1 15-3 7 7 0 0 1 9 9H68a6 6 0 0 1 2-6z" fill="#fff" stroke="#BFD3E3" strokeWidth="2"/>
    </>
  ),
  nightcap: (
    <>
      <path d="M34 44C40 20 70 14 88 26l14 22-10 2-12-14c-12-4-30 0-38 10z" fill="#7C8CC9"/><circle cx="100" cy="52" r="6" fill="#fff"/>
    </>
  ),
  flower: (
    <>
      <g transform="translate(86 40)"><circle r="5" cx="0" cy="-6" fill="#F49BB4"/><circle r="5" cx="6" cy="0" fill="#F49BB4"/><circle r="5" cx="0" cy="6" fill="#F49BB4"/><circle r="5" cx="-6" cy="0" fill="#F49BB4"/><circle r="3" fill="#FFD95A"/></g>
    </>
  ),
  wizard: (
    <>
      <path d="M36 40L62 -4 86 40z" fill="#4B3A8C"/><rect x="30" y="36" width="62" height="8" rx="4" fill="#4B3A8C"/><circle cx="62" cy="20" r="3" fill="#FFD95A"/>
    </>
  ),
  crown: (
    <>
      <path d="M42 36l6-16 12 12 12-12 6 16z" fill="#F7D35C" stroke="#B88A12" strokeWidth="2"/>
    </>
  ),
  honey: (
    <>
      <g transform="translate(80 98)"><rect x="-10" y="-8" width="20" height="18" rx="5" fill="#E9A83A"/><rect x="-11" y="-11" width="22" height="5" rx="2" fill="#B06E2A"/></g>
    </>
  ),
  rainhat: (
    <>
      <path d="M28 42c4-18 60-18 64 0z" fill="#F2C230"/><rect x="22" y="38" width="76" height="7" rx="3" fill="#E2A91A"/>
    </>
  ),
  space: (
    <>
      <circle cx="60" cy="62" r="40" fill="#BFE3F7" fillOpacity=".35" stroke="#8AA9BD" strokeWidth="4"/>
    </>
  ),
  chef: (
    <>
      <rect x="42" y="26" width="36" height="12" fill="#fff" stroke="#ccc"/><circle cx="48" cy="20" r="10" fill="#fff"/><circle cx="60" cy="14" r="11" fill="#fff"/><circle cx="72" cy="20" r="10" fill="#fff"/>
    </>
  ),
  treat: (
    <>
      <rect x="76" y="94" width="8" height="24" rx="3" fill="#F28C38" transform="rotate(20 80 106)"/>
    </>
  ),
  box: (
    <>
      <path d="M26 104h68v32H26z" fill="#C89A64"/><path d="M26 104l8-10h52l8 10z" fill="#DDB47E"/>
    </>
  ),
  yarn: (
    <>
      <circle cx="88" cy="112" r="12" fill="#E85D75"/><path d="M78 106c8 2 14 8 18 14M80 116c6-6 12-8 18-6" stroke="#B83A55" strokeWidth="2" fill="none"/>
    </>
  ),
  detective: (
    <>
      <path d="M30 40c4-20 56-20 60 0z" fill="#8A6A48"/><rect x="24" y="36" width="72" height="7" rx="3" fill="#6D5236"/>
    </>
  ),
  stars: (
    <>
      <g fill="#FFD95A"><circle cx="46" cy="104" r="2.5"/><circle cx="72" cy="112" r="2"/><circle cx="58" cy="122" r="2.5"/><circle cx="40" cy="52" r="2"/><circle cx="80" cy="46" r="2.5"/></g>
    </>
  ),
  calico: (
    <>
      <circle cx="44" cy="48" r="13" fill="#E39A4C"/><circle cx="80" cy="74" r="9" fill="#2B2B2B"/><circle cx="74" cy="104" r="10" fill="#E39A4C"/><circle cx="46" cy="116" r="7" fill="#2B2B2B"/>
    </>
  ),
  egg: (
    <>
      <path d="M28 112l8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8v24H28z" fill="#FBF6E9" stroke="#D9CFB4" strokeWidth="2"/>
    </>
  ),
  leaf: (
    <>
      <path d="M60 30c-2-14 8-22 20-22-2 12-8 20-20 22z" fill="#3F9A4A"/>
    </>
  ),
  knight: (
    <>
      <path d="M28 58c0-24 14-34 32-34s32 10 32 34z" fill="#A9B0B8"/><rect x="34" y="52" width="52" height="6" fill="#6E767F"/>
    </>
  ),
  patch: (
    <>
      <path d="M28 52l64 10" stroke="#111" strokeWidth="3"/><ellipse cx="72" cy="64" rx="8" ry="7" fill="#111"/>
    </>
  ),
  none: null,
};
