export default function ChemistryGifBadge() {
  return (
    <div
      dir="rtl"
      className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#091322] p-6 text-white shadow-xl"
    >
      <svg
        viewBox="0 0 360 220"
        className="mx-auto h-52 w-full max-w-sm"
        role="img"
        aria-label="تفاعل كيميائي متحرك"
      >
        <defs>
          <clipPath id="flaskClip">
            <path d="M155 45 H205 V92 L275 188 Q282 199 268 199 H92 Q78 199 85 188 L155 92 Z" />
          </clipPath>
        </defs>

        {/* سائل يتغير لونه بحركة مستمرة */}
        <g clipPath="url(#flaskClip)">
          <rect x="70" y="125" width="220" height="85" fill="#20BFA9">
            <animate
              attributeName="fill"
              values="#20BFA9;#D9AE63;#E11D74;#20BFA9"
              dur="6s"
              repeatCount="indefinite"
            />
          </rect>
          <circle cx="155" cy="182" r="5" fill="#fff" opacity="0.7">
            <animate attributeName="cy" values="192;132" dur="2.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0" dur="2.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="195" cy="188" r="4" fill="#fff" opacity="0.7">
            <animate attributeName="cy" values="195;135" dur="1.7s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0" dur="1.7s" repeatCount="indefinite" />
          </circle>
          <circle cx="225" cy="185" r="6" fill="#fff" opacity="0.6">
            <animate attributeName="cy" values="194;138" dur="2.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;0" dur="2.6s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* قطرة نازلة */}
        <circle cx="180" cy="20" r="5" fill="#20BFA9">
          <animate attributeName="cy" values="15;130" dur="1.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0" dur="1.4s" repeatCount="indefinite" />
        </circle>

        {/* إطار الدورق */}
        <path
          d="M155 45 H205 V92 L275 188 Q282 199 268 199 H92 Q78 199 85 188 L155 92 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="4"
        />
      </svg>
    </div>
  );
}