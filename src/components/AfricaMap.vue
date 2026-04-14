<template>
  <div class="africa-map-wrapper">
    <div class="map-container">
      <svg
        viewBox="0 0 1000 1080"
        xmlns="http://www.w3.org/2000/svg"
        class="africa-svg"
      >
        <!-- ===== COUNTRY PATHS ===== -->

        <!-- Morocco -->
        <path
          id="MA"
          d="M364,97 L395,90 L430,92 L445,110 L440,130 L415,155 L380,160 L360,145 L355,120 Z"
          :class="countryClass('MA')"
        />
        <!-- Algeria -->
        <path
          id="DZ"
          d="M395,90 L500,80 L545,90 L560,120 L555,200 L530,240 L480,250 L440,240 L415,220 L415,155 L430,92 Z"
          :class="countryClass('DZ')"
        />
        <!-- Tunisia -->
        <path
          id="TN"
          d="M500,80 L525,78 L535,95 L530,115 L515,120 L505,100 Z"
          :class="countryClass('TN')"
        />
        <!-- Libya -->
        <path
          id="LY"
          d="M530,80 L625,75 L650,90 L670,140 L660,200 L620,230 L570,230 L555,200 L560,120 L535,95 L525,78 Z"
          :class="countryClass('LY')"
        />
        <!-- Egypt -->
        <path
          id="EG"
          d="M625,75 L710,70 L730,90 L720,160 L690,180 L660,180 L660,200 L650,90 Z"
          :class="countryClass('EG')"
        />
        <!-- Western Sahara -->
        <path
          id="EH"
          d="M355,120 L380,160 L370,210 L340,230 L320,200 L325,150 Z"
          :class="countryClass('EH')"
        />
        <!-- Mauritania -->
        <path
          id="MR"
          d="M325,150 L340,230 L330,260 L380,280 L420,270 L440,240 L415,220 L415,155 L380,160 Z"
          :class="countryClass('MR')"
        />
        <!-- Mali -->
        <path
          id="ML"
          d="M420,270 L440,240 L480,250 L530,240 L540,265 L530,310 L500,330 L460,330 L430,305 L415,280 Z"
          :class="countryClass('ML')"
        />
        <!-- Niger -->
        <path
          id="NE"
          d="M530,240 L555,200 L620,230 L640,255 L630,295 L600,320 L565,325 L540,305 L530,310 L540,265 Z"
          :class="countryClass('NE')"
        />
        <!-- Chad -->
        <path
          id="TD"
          d="M620,230 L660,200 L680,210 L700,250 L695,310 L670,340 L635,340 L620,315 L630,295 L640,255 Z"
          :class="countryClass('TD')"
        />
        <!-- Sudan -->
        <path
          id="SD"
          d="M660,180 L720,160 L750,180 L770,220 L760,285 L730,310 L695,310 L700,250 L680,210 L660,200 L660,180 Z"
          :class="countryClass('SD')"
        />
        <!-- Eritrea -->
        <path
          id="ER"
          d="M730,170 L755,165 L780,185 L775,205 L750,200 L730,185 Z"
          :class="countryClass('ER')"
        />
        <!-- Djibouti -->
        <path
          id="DJ"
          d="M775,205 L790,200 L795,215 L782,225 L773,218 Z"
          :class="countryClass('DJ')"
        />
        <!-- Senegal -->
        <path
          id="SN"
          d="M330,285 L355,280 L370,295 L365,315 L340,325 L320,310 Z"
          :class="countryClass('SN')"
        />
        <!-- Gambia -->
        <path
          id="GM"
          d="M338,300 L358,298 L360,305 L338,308 Z"
          :class="countryClass('GM')"
        />
        <!-- Guinea-Bissau -->
        <path
          id="GW"
          d="M330,315 L355,312 L358,330 L335,335 Z"
          :class="countryClass('GW')"
        />
        <!-- Guinea -->
        <path
          id="GN"
          d="M340,325 L365,315 L390,325 L395,350 L375,365 L345,355 L335,340 Z"
          :class="countryClass('GN')"
        />
        <!-- Sierra Leone -->
        <path
          id="SL"
          d="M340,355 L365,350 L370,375 L350,385 L332,372 Z"
          :class="countryClass('SL')"
        />
        <!-- Liberia -->
        <path
          id="LR"
          d="M352,385 L375,375 L395,385 L392,405 L365,415 L348,400 Z"
          :class="countryClass('LR')"
        />
        <!-- Ivory Coast -->
        <path
          id="CI"
          d="M375,365 L405,355 L435,370 L438,395 L415,415 L390,410 L375,390 Z"
          :class="countryClass('CI')"
        />
        <!-- Burkina Faso -->
        <path
          id="BF"
          d="M415,325 L450,315 L475,330 L465,360 L435,370 L405,355 L400,335 Z"
          :class="countryClass('BF')"
        />
        <!-- Ghana -->
        <path
          id="GH"
          d="M430,370 L465,360 L475,385 L465,415 L438,420 L428,395 Z"
          :class="countryClass('GH')"
        />
        <!-- Togo -->
        <path
          id="TG"
          d="M465,360 L480,358 L483,395 L470,410 L465,415 L475,385 Z"
          :class="countryClass('TG')"
        />
        <!-- Benin -->
        <path
          id="BJ"
          d="M480,358 L500,355 L505,385 L496,410 L483,395 Z"
          :class="countryClass('BJ')"
        />
        <!-- Nigeria -->
        <path
          id="NG"
          d="M500,330 L530,310 L565,325 L580,340 L575,390 L545,420 L505,415 L496,410 L505,385 L500,355 L500,330 Z"
          :class="countryClass('NG')"
        />
        <!-- Cameroon -->
        <path
          id="CM"
          d="M565,325 L600,320 L625,340 L635,370 L610,400 L585,410 L575,390 L580,340 Z"
          :class="countryClass('CM')"
        />
        <!-- Central African Republic -->
        <path
          id="CF"
          d="M625,340 L670,340 L695,360 L685,400 L655,415 L625,410 L610,400 L635,370 Z"
          :class="countryClass('CF')"
        />
        <!-- South Sudan -->
        <path
          id="SS"
          d="M695,310 L730,310 L760,285 L780,310 L770,355 L735,370 L705,360 L695,360 L670,340 L695,310 Z"
          :class="countryClass('SS')"
        />
        <!-- Ethiopia -->
        <path
          id="ET"
          d="M730,310 L770,285 L810,285 L830,310 L825,345 L795,370 L765,365 L735,370 L770,355 L780,310 Z"
          :class="countryClass('ET')"
        />
        <!-- Somalia -->
        <path
          id="SO"
          d="M810,285 L850,260 L875,290 L865,340 L840,380 L810,385 L795,370 L825,345 Z"
          :class="countryClass('SO')"
        />
        <!-- Equatorial Guinea -->
        <path
          id="GQ"
          d="M583,412 L598,410 L600,424 L585,424 Z"
          :class="countryClass('GQ')"
        />
        <!-- Gabon -->
        <path
          id="GA"
          d="M598,410 L625,410 L635,440 L615,460 L595,445 L595,428 Z"
          :class="countryClass('GA')"
        />
        <!-- Congo (Republic) -->
        <path
          id="CG"
          d="M625,410 L655,415 L670,440 L650,470 L630,465 L615,448 L635,440 Z"
          :class="countryClass('CG')"
        />
        <!-- DRC -->
        <path
          id="CD"
          d="M655,415 L685,400 L720,405 L750,430 L755,490 L730,530 L695,545 L660,530 L635,510 L625,480 L640,460 L650,470 L670,440 Z"
          :class="countryClass('CD')"
        />
        <!-- Uganda -->
        <path
          id="UG"
          d="M735,370 L765,365 L790,380 L788,410 L760,425 L738,415 L730,395 Z"
          :class="countryClass('UG')"
        />
        <!-- Kenya -->
        <path
          id="KE"
          d="M765,365 L800,365 L840,390 L835,440 L800,455 L770,445 L760,425 L788,410 L790,380 Z"
          :class="countryClass('KE')"
        />
        <!-- Rwanda -->
        <path
          id="RW"
          d="M735,415 L755,410 L762,425 L745,435 L733,428 Z"
          :class="countryClass('RW')"
        />
        <!-- Burundi -->
        <path
          id="BI"
          d="M740,435 L758,430 L762,447 L745,452 Z"
          :class="countryClass('BI')"
        />
        <!-- Tanzania -->
        <path
          id="TZ"
          d="M760,425 L800,455 L835,440 L845,480 L820,520 L785,535 L755,530 L730,510 L730,485 L755,465 L762,447 Z"
          :class="countryClass('TZ')"
        />
        <!-- Angola -->
        <path
          id="AO"
          d="M625,480 L660,460 L695,475 L720,475 L730,510 L710,545 L675,560 L648,545 L635,515 Z"
          :class="countryClass('AO')"
        />
        <!-- Zambia -->
        <path
          id="ZM"
          d="M695,545 L730,530 L760,540 L785,535 L800,565 L790,600 L760,615 L720,610 L698,585 L695,560 Z"
          :class="countryClass('ZM')"
        />
        <!-- Malawi -->
        <path
          id="MW"
          d="M785,535 L810,530 L820,560 L805,590 L790,600 L800,565 Z"
          :class="countryClass('MW')"
        />
        <!-- Mozambique -->
        <path
          id="MZ"
          d="M820,520 L845,505 L860,540 L850,590 L825,630 L800,640 L785,615 L790,580 L805,560 L810,530 L785,535 Z"
          :class="countryClass('MZ')"
        />
        <!-- Zimbabwe -->
        <path
          id="ZW"
          d="M760,615 L800,605 L820,620 L815,655 L785,668 L755,650 L748,625 Z"
          :class="countryClass('ZW')"
        />
        <!-- Namibia -->
        <path
          id="NA"
          d="M648,545 L680,560 L698,590 L695,650 L660,670 L625,660 L608,630 L615,580 L635,555 Z"
          :class="countryClass('NA')"
        />
        <!-- Botswana -->
        <path
          id="BW"
          d="M698,585 L720,595 L748,610 L755,650 L730,675 L698,670 L678,645 L680,610 Z"
          :class="countryClass('BW')"
        />
        <!-- South Africa -->
        <path
          id="ZA"
          d="M615,580 L650,565 L698,585 L720,610 L760,615 L785,640 L780,680 L750,710 L700,720 L655,710 L625,690 L600,655 L600,620 Z"
          :class="countryClass('ZA')"
        />
        <!-- Lesotho -->
        <path
          id="LS"
          d="M708,695 L724,688 L730,700 L718,710 L706,705 Z"
          :class="countryClass('LS')"
        />
        <!-- eSwatini -->
        <path
          id="SZ"
          d="M758,665 L768,660 L772,672 L762,678 Z"
          :class="countryClass('SZ')"
        />
        <!-- Madagascar -->
        <path
          id="MG"
          d="M864,455 L878,445 L895,470 L900,520 L890,565 L870,570 L850,545 L852,500 Z"
          :class="countryClass('MG')"
        />

        <!-- ===== POINTER DOTS & CONNECTOR LINES ===== -->
        <g class="pointers">
          <g v-for="v in ventures" :key="v.id">
            <!-- Connector line -->
            <line
              :x1="v.dotX"
              :y1="v.dotY"
              :x2="v.lineX2"
              :y2="v.lineY2"
              stroke="white"
              stroke-width="1"
              stroke-opacity="0.55"
              stroke-dasharray="4 3"
            />
            <!-- Pulse ring -->
            <circle
              :cx="v.dotX"
              :cy="v.dotY"
              r="7"
              fill="white"
              fill-opacity="0.15"
              class="pulse-ring"
            />
            <!-- Solid dot -->
            <circle :cx="v.dotX" :cy="v.dotY" r="3.5" fill="white" />
          </g>
        </g>
      </svg>

      <!-- ===== HTML LABELS (Layered on top via absolute positioning) ===== -->
      <div
        v-for="v in ventures"
        :key="'label-' + v.id"
        class="map-label"
        :style="{ left: pct(v.lineX2, 1000), top: pct(v.lineY2, 1080) }"
        :class="v.align === 'right' ? 'label-right' : 'label-left'"
      >
        <p class="label-country">{{ v.country }}</p>
        <p v-for="(name, i) in v.ventures" :key="i" class="label-venture">
          {{ name }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "AfricaMap",
  data() {
    return {
      // Countries to shade: GH, NG, ET, RW, TZ, ZA
      highlighted: ["GH", "NG", "ET", "RW", "TZ", "ZA"],

      // Ventures: dotX/dotY = circle on country, lineX2/lineY2 = where label anchor is
      // align: 'left' (label to the right of line) | 'right' (label to the left of line)
      ventures: [
        {
          id: "GH",
          country: "Ghana",
          ventures: ["MOCHCare"],
          dotX: 447,
          dotY: 393,
          lineX2: 220,
          lineY2: 340,
          align: "left",
        },
        {
          id: "NG",
          country: "Nigeria",
          ventures: ["Komfot Health", "Medvax Health"],
          dotX: 535,
          dotY: 370,
          lineX2: 390,
          lineY2: 285,
          align: "left",
        },
        {
          id: "RW",
          country: "Rwanda",
          ventures: [
            "Afya Wave Ltd",
            "Ingabo HopeCore",
            "Saye Company",
            "Umubyeyi Elevate",
          ],
          dotX: 748,
          dotY: 422,
          lineX2: 830,
          lineY2: 370,
          align: "right",
        },
        {
          id: "ET",
          country: "Ethiopia",
          ventures: ["Yene Health"],
          dotX: 780,
          dotY: 318,
          lineX2: 870,
          lineY2: 260,
          align: "right",
        },
        {
          id: "TZ",
          country: "Tanzania",
          ventures: ["Afya Lead"],
          dotX: 790,
          dotY: 478,
          lineX2: 880,
          lineY2: 455,
          align: "right",
        },
        {
          id: "ZA",
          country: "South Africa",
          ventures: ["Taboobreaker SA NPC"],
          dotX: 695,
          dotY: 660,
          lineX2: 820,
          lineY2: 710,
          align: "right",
        },
      ],
    };
  },
  methods: {
    countryClass(id) {
      return this.highlighted.includes(id)
        ? "country-highlighted"
        : "country-default";
    },
    pct(val, max) {
      return ((val / max) * 100).toFixed(2) + "%";
    },
  },
};
</script>

<style scoped>
.africa-map-wrapper {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 16px;
}

.map-container {
  position: relative;
  background: #0e1e38;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.africa-svg {
  display: block;
  width: 100%;
  height: auto;
  padding: 40px 70px 40px 70px;
  box-sizing: border-box;
}

/* Default country fill */
.country-default {
  fill: #1a2e52;
  stroke: rgba(255, 255, 255, 0.18);
  stroke-width: 0.8;
  transition: fill 0.3s ease;
}
.country-default:hover {
  fill: #22386a;
}

/* Highlighted country fill (tangerine/gold) */
.country-highlighted {
  fill: #f5a623;
  stroke: #f5a623;
  stroke-width: 0.8;
  filter: drop-shadow(0 0 6px rgba(245, 166, 35, 0.55));
  transition: fill 0.3s ease;
}
.country-highlighted:hover {
  fill: #ffc14a;
}

/* Labels */
.map-label {
  position: absolute;
  transform: translateY(-50%);
  pointer-events: none;
}

.label-left {
  transform: translate(0, -50%);
  text-align: left;
}

.label-right {
  transform: translate(-100%, -50%);
  text-align: right;
}

.label-country {
  color: #f5a623;
  font-weight: 700;
  font-size: clamp(9px, 1.1vw, 13px);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  line-height: 1.3;
  font-family: inherit;
  white-space: nowrap;
}

.label-venture {
  color: #ffffff;
  font-size: clamp(9px, 1vw, 12px);
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  font-family: inherit;
}

/* Pulse ring animation */
.pulse-ring {
  animation: pulse 2.2s ease-out infinite;
  transform-origin: center;
}

@keyframes pulse {
  0% {
    r: 4;
    opacity: 0.6;
  }
  60% {
    r: 11;
    opacity: 0;
  }
  100% {
    r: 11;
    opacity: 0;
  }
}

/* Mobile: hide labels, show legend below */
@media (max-width: 640px) {
  .map-label {
    display: none;
  }
  .africa-svg {
    padding: 16px;
  }
}
</style>
