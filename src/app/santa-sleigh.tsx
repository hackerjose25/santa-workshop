export function SantaSleigh() {
  return <svg className="sleigh-svg" viewBox="0 0 720 430" role="img" aria-label="Santa riding a sleigh pulled by a reindeer through the night sky">
    <defs>
      <linearGradient id="sleigh-red" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d94c48"/><stop offset="1" stopColor="#8b202b"/></linearGradient>
      <linearGradient id="sleigh-gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff1bc"/><stop offset="1" stopColor="#c68f43"/></linearGradient>
      <filter id="sleigh-shadow"><feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#031a16" floodOpacity=".48"/></filter>
    </defs>
    <g className="sleigh-trail" fill="#f7d992"><circle cx="70" cy="290" r="3"/><circle cx="115" cy="250" r="2"/><circle cx="155" cy="312" r="2"/><path d="M92 210v17m-8-8h17M38 329v12m-6-6h12" stroke="#f7d992" strokeWidth="2"/></g>
    <g className="sleigh-flight" filter="url(#sleigh-shadow)">
      <path d="M418 235Q518 180 582 196" fill="none" stroke="#ebcf98" strokeWidth="2" opacity=".75"/>
      <g className="reindeer">
        <path d="M563 206q-11-26 2-42m0 0-18-18m18 18 16-25m-16 20 21-5M607 200q-5-28 10-43m0 0-10-19m10 19 19-17" fill="none" stroke="#cda66d" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M549 215q-22-10-32 4l27 13 16 20 59 1 19-21-7-23-32-12-30 9z" fill="#a9764c" stroke="#e6b77f" strokeWidth="3"/>
        <path d="M628 213q17-11 31-5l12 12-11 13-26-2" fill="#aa7951" stroke="#e6b77f" strokeWidth="3"/>
        <circle cx="651" cy="216" r="3" fill="#1d2924"/><circle cx="670" cy="223" r="6" fill="#e95250"/>
        <path d="M564 248l-10 53m30-49 6 50m27-51 11 46" stroke="#8a593e" strokeWidth="10" strokeLinecap="round"/>
        <path d="M540 303h28m8 0h27m13-3h25" stroke="#e2bb8a" strokeWidth="5" strokeLinecap="round"/>
        <path d="M548 222q-15-18-27-10" fill="none" stroke="#e9d3a9" strokeWidth="5" strokeLinecap="round"/>
      </g>
      <g className="santa">
        <path d="M275 258q-20-70 18-110 27-18 55 0 45 39 36 110" fill="#b92d39" stroke="#f1d29b" strokeWidth="5"/>
        <path d="M285 219q32 17 92 1" fill="none" stroke="#292d27" strokeWidth="19"/><rect x="324" y="207" width="25" height="25" rx="3" fill="url(#sleigh-gold)"/>
        <path d="M304 157q-6-35 28-42 34 4 32 41l-10 37-36 1z" fill="#f5bd95"/>
        <path d="M302 164q-2 38 29 52 35-13 36-50-11 21-32 13-21 10-33-15z" fill="#fff9e9"/>
        <path d="M302 144q9-44 38-46 28 0 39 37-38-13-77 9" fill="#bc2f39"/><path d="M297 145q42-23 85-7" fill="none" stroke="#fff8e6" strokeWidth="15" strokeLinecap="round"/><circle cx="381" cy="113" r="10" fill="#fff8e6"/>
        <circle cx="322" cy="153" r="3" fill="#28332d"/><circle cx="351" cy="152" r="3" fill="#28332d"/><ellipse cx="338" cy="167" rx="7" ry="5" fill="#eaa580"/>
        <path d="M365 203q25 9 42 28l-8 15-42-15" fill="#b92d39" stroke="#f4d8ad" strokeWidth="5"/><circle cx="403" cy="239" r="10" fill="#fff8e6"/>
        <path d="M305 210q-27 11-30 35l12 10 32-24" fill="#b92d39" stroke="#f4d8ad" strokeWidth="5"/><circle cx="281" cy="249" r="10" fill="#fff8e6"/>
      </g>
      <g className="sleigh-body">
        <path d="M220 214q31-5 50 30h157q16 0 18-18 12 72-33 92H260q-35-18-40-104z" fill="url(#sleigh-red)" stroke="#e6b774" strokeWidth="5"/>
        <path d="M244 257h177" stroke="#eac88e" strokeWidth="5" opacity=".75"/><path d="M260 319q-9 37-40 36h196q43 0 54-38" fill="none" stroke="url(#sleigh-gold)" strokeWidth="10" strokeLinecap="round"/>
        <path d="M263 320l-8 31m154-31 12 31" stroke="#d8ab70" strokeWidth="7"/>
        <path d="M225 220l-25-47 25-8 30 51" fill="#265d49" stroke="#e2c88f" strokeWidth="4"/><path d="M213 174l15-31 16 25" fill="#2e6b53"/><circle cx="225" cy="182" r="5" fill="#e8bf73"/>
        <path d="M234 268l25 11m40 2 25 10m43-10 21-11" stroke="#efc57c" strokeWidth="3" opacity=".65"/>
      </g>
    </g>
  </svg>;
}
