/**
 * The bay drawn as a hydrographic chart (§5·03). Hand-set bezier coastline —
 * deliberately a little irregular — with nested isobaths, spot soundings,
 * the house marked in brass on the headland, and the pools in the drying
 * zone. Paths carry pathLength={1} so M4 can draw them on with a single
 * stroke-dash tween. Labels are italic serif, as on a real hydrographic sheet.
 */

const chartFace = "var(--font-gambetta), Georgia, serif";
const rope = "var(--color-rope)";

export function BayChart() {
  return (
    <div
      className="sheet border border-rope/25 p-6 md:p-9"
      style={{ borderRadius: 2 }}
    >
      <svg
        viewBox="0 0 640 540"
        role="img"
        aria-label="Chart of Ondine Bay: a crescent beach a kilometre long, rock pools in the drying zone, and The Littoral marked on the headland above the cape"
        className="h-auto w-full"
      >
        {/* land: elevation hints above the coast */}
        <path
          d="M 52 44 C 130 58, 210 74, 268 106 C 316 132, 348 168, 362 212"
          fill="none" stroke={rope} strokeOpacity="0.18" strokeWidth="1"
        />
        <path
          d="M 96 22 C 170 34, 246 52, 304 86 C 352 114, 386 152, 400 198 C 410 230, 408 258, 422 286"
          fill="none" stroke={rope} strokeOpacity="0.12" strokeWidth="1"
        />
        <path
          d="M 500 300 C 516 310, 524 326, 520 342 C 516 356, 502 362, 490 356"
          fill="none" stroke={rope} strokeOpacity="0.18" strokeWidth="1"
        />

        {/* the coast itself */}
        <path
          className="isobath" pathLength={1}
          d="M 30 78 C 92 94, 152 108, 205 138 C 252 164, 286 198, 300 240 C 312 274, 306 302, 322 332 C 341 366, 381 382, 425 388 C 469 394, 511 386, 541 361 C 561 344, 575 322, 589 301 C 597 289, 608 283, 624 281 L 640 279"
          fill="none" stroke={rope} strokeWidth="1.6"
        />
        {/* high-water line — the littoral zone lives between these two */}
        <path
          className="isobath" pathLength={1}
          d="M 26 96 C 88 112, 146 126, 198 156 C 244 182, 276 214, 290 254 C 301 286, 296 312, 312 342 C 330 374, 370 390, 418 396 C 464 402, 506 394, 537 370"
          fill="none" stroke={rope} strokeOpacity="0.45" strokeWidth="1"
          strokeDasharray="3 4"
        />

        {/* isobaths, shallow to deep */}
        <path
          className="isobath" pathLength={1}
          d="M 16 130 C 78 148, 136 162, 188 192 C 232 218, 260 248, 274 288 C 285 320, 282 346, 300 376 C 320 410, 362 428, 414 434 C 466 440, 514 430, 548 402 C 566 386, 580 364, 598 340"
          fill="none" stroke={rope} strokeOpacity="0.6" strokeWidth="1"
        />
        <path
          className="isobath" pathLength={1}
          d="M 8 176 C 70 194, 124 208, 172 236 C 214 260, 240 288, 254 326 C 265 356, 264 380, 284 410 C 306 444, 350 464, 406 470 C 462 476, 514 464, 550 434 C 570 418, 586 396, 606 372"
          fill="none" stroke={rope} strokeOpacity="0.45" strokeWidth="1"
        />
        <path
          className="isobath" pathLength={1}
          d="M 2 228 C 62 246, 112 258, 156 284 C 194 306, 218 332, 232 368 C 243 396, 246 418, 268 448 C 292 482, 338 502, 398 508 C 458 514, 514 500, 552 468 C 572 452, 590 430, 612 404"
          fill="none" stroke={rope} strokeOpacity="0.42" strokeWidth="1"
        />
        <path
          className="isobath" pathLength={1}
          d="M 0 286 C 56 302, 102 312, 142 336 C 176 356, 198 380, 212 412 C 223 438, 230 458, 254 486 C 280 516, 328 532, 390 536"
          fill="none" stroke={rope} strokeOpacity="0.32" strokeWidth="1"
        />

        {/* depth labels on their lines */}
        <g style={{ fontFamily: chartFace, fontStyle: "italic", fontSize: 10 }} fill={rope}>
          <text x="118" y="152" fillOpacity="0.7">2</text>
          <text x="100" y="200" fillOpacity="0.6">5</text>
          <text x="84" y="252" fillOpacity="0.5">9</text>
          <text x="66" y="308" fillOpacity="0.4">14</text>
        </g>

        {/* spot soundings */}
        <g style={{ fontFamily: chartFace, fontStyle: "italic", fontSize: 10 }} fill={rope} fillOpacity="0.55">
          <text x="152" y="248">3·4</text>
          <text x="238" y="330">6·1</text>
          <text x="330" y="452">9·8</text>
          <text x="118" y="392">11</text>
          <text x="472" y="500">13·5</text>
          <text x="560" y="330">7·2</text>
        </g>

        {/* graticule ticks */}
        <g stroke={rope} strokeOpacity="0.25" strokeWidth="1">
          <path d="M 55 335 h 10 M 60 330 v 10" />
          <path d="M 175 455 h 10 M 180 450 v 10" />
          <path d="M 425 515 h 10 M 430 510 v 10" />
          <path d="M 590 465 h 10 M 595 460 v 10" />
        </g>

        {/* the pools, in the drying zone */}
        <g fill="none" stroke={rope} strokeOpacity="0.6" strokeWidth="1">
          <ellipse cx="268" cy="292" rx="7" ry="4" transform="rotate(-14 268 292)" />
          <ellipse cx="282" cy="305" rx="5" ry="3" transform="rotate(8 282 305)" />
          <ellipse cx="261" cy="312" rx="4" ry="3" transform="rotate(-20 261 312)" />
          <ellipse cx="290" cy="320" rx="6" ry="3.5" transform="rotate(-6 290 320)"
            fill="var(--color-shallow)" fillOpacity="0.25" />
          <ellipse cx="273" cy="328" rx="4" ry="2.5" transform="rotate(12 273 328)" />
        </g>
        <text x="240" y="356" textAnchor="end"
          style={{ fontFamily: chartFace, fontStyle: "italic", fontSize: 10 }} fill={rope} fillOpacity="0.75">
          the pools — bare at low water
        </text>

        {/* the house, on the headland — with a quiet beacon ring */}
        <circle
          className="chart-pulse" cx="469.5" cy="325.5" r="11"
          fill="none" stroke="var(--color-brass)" strokeWidth="1"
        />
        <rect x="466" y="322" width="7" height="7" fill="var(--color-brass)"
          transform="rotate(8 469 325)" />
        <path d="M 466 322 L 442 300" stroke="var(--color-brass)"
          strokeOpacity="0.6" strokeWidth="1" />
        <text x="438" y="294" textAnchor="end"
          style={{ fontFamily: chartFace, fontStyle: "italic", fontSize: 10.5, letterSpacing: 1.5 }}
          fill="var(--color-brass)">
          THE LITTORAL — 12 ROOMS
        </text>

        {/* north, a touch off-true */}
        <g transform="rotate(-4 60 40)" stroke={rope} strokeOpacity="0.5">
          <path d="M 60 54 V 30" strokeWidth="1" />
          <path d="M 55 37 L 60 28 L 65 37" fill="none" strokeWidth="1" />
        </g>
        <text x="72" y="42" style={{ fontFamily: chartFace, fontStyle: "italic", fontSize: 10 }}
          fill={rope} fillOpacity="0.6">N</text>

        {/* title block */}
        <g style={{ fontFamily: chartFace, fontStyle: "italic" }} fill={rope}>
          <text x="36" y="466" style={{ fontSize: 12, letterSpacing: 3 }}>
            ONDINE BAY
          </text>
          <text x="36" y="484" style={{ fontSize: 10 }} fillOpacity="0.65">
            soundings in metres · datum LAT
          </text>
        </g>
      </svg>
    </div>
  );
}
