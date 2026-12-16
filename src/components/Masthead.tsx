function Postmark() {
  return (
    <svg className="postmark" viewBox="0 0 220 146" aria-hidden="true">
      <defs>
        <path id="upper-arc" d="M98 74a48 48 0 0 1 96 0"/>
        <path id="lower-arc" d="M87 74a59 59 0 0 0 118 0"/>
        <path id="wave" d="M3 64c32 -25 62 16 102 -9"/>
        <filter id="stamp-ink">
          <feTurbulence type="fractalNoise" baseFrequency=".54" numOctaves="4" seed="41"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  4 0 0 0 -1.1"/>
          <feComposite in="SourceGraphic" operator="in"/>
        </filter>
      </defs>
      <g filter="url(#stamp-ink)">
        <g fill="none" stroke="currentColor" strokeWidth="2">
          {[0, 9, 18, 27, 36].map(y => <use key={y} href="#wave" y={y} />)}
          <circle cx="146" cy="74" r="68" strokeWidth="3"/>
          <circle cx="146" cy="74" r="64" strokeWidth="1"/>
          <circle cx="146" cy="74" r="44" strokeWidth="1.5"/>
        </g>
        <g transform="rotate(-13 146 74)" textAnchor="middle" fill="currentColor">
          <text fontSize="15" letterSpacing="2.4">
            <textPath href="#upper-arc" startOffset="50%">EDIÇÃO PESSOAL</textPath>
          </text>
          <text fontSize="15" letterSpacing="2.8">
            <textPath href="#lower-arc" startOffset="50%">GOIÂNIA • GO</textPath>
          </text>
          <path fill="none" stroke="currentColor" strokeWidth="2" d="M111 54h70m-70 38h70"/>
          <text fontSize="31" x="146" y="84">Nº 01</text>
          <path d="M146 33l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6zM146 97l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z"/>
        </g>
      </g>
    </svg>
  );
}

export default function Masthead() {
  return (
    <div className="wrap masthead" id="topo">
      <img src="/album/maquina.webp" width="400" height="267" alt="" />
      <a href="#topo">O Piedade</a>
      <Postmark />
    </div>
  );
}
