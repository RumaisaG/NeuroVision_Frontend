<template>
  <div id="page-landing">

    <!--  ANIMATED GRADIENT BACKGROUND  -->
    <div class="lp-bg-canvas" aria-hidden="true">
      <div class="lp-orb lp-orb-1"></div>
      <div class="lp-orb lp-orb-2"></div>
      <div class="lp-orb lp-orb-3"></div>
      <div class="lp-grid"></div>
    </div>

    <!--  HERO  -->
    <section class="hero">
      <div class="hero-left" style="animation:slideUp .75s ease both">
        <h1 class="hero-title">Detect <em>Alzheimer's</em><br>Earlier. Act Faster.</h1>
        <p class="hero-desc">
         Upload an MRI brain scan and receive instant AI-powered classification across four Alzheimer's stages. Powered by DenseNet-169 with Grad-CAM explainability.
        </p>
        <div class="hero-cta">
          <button class="btn btn-primary btn-lg lp-pill" @click="$emit('openModal','signup')">
            Start Free Analysis
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
      </div>

      <div class="hero-right" style="animation:slideUp .75s ease .15s both">
        <div class="brain-stage">
          <div class="brain-glow-ambient"></div>
          <div class="brain-orbit orbit-1"></div>
          <div class="brain-orbit orbit-2"></div>
          <div class="brain-svg-wrap">
            <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
              <defs>
                <radialGradient id="lh" cx="34%" cy="30%" r="70%"><stop offset="0%" stop-color="#dff2f2"/><stop offset="28%" stop-color="#91C4C3"/><stop offset="68%" stop-color="#80A1BA"/><stop offset="100%" stop-color="#5e7d96"/></radialGradient>
                <radialGradient id="rh" cx="66%" cy="28%" r="70%"><stop offset="0%" stop-color="#e8f8f8"/><stop offset="28%" stop-color="#B4DEBD"/><stop offset="68%" stop-color="#91C4C3"/><stop offset="100%" stop-color="#72a8a8"/></radialGradient>
                <radialGradient id="gg" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="rgba(255,247,221,0.22)"/><stop offset="100%" stop-color="rgba(255,247,221,0)"/></radialGradient>
                <radialGradient id="slh" cx="30%" cy="24%" r="40%"><stop offset="0%" stop-color="rgba(255,255,255,0.65)"/><stop offset="100%" stop-color="rgba(255,255,255,0)"/></radialGradient>
                <radialGradient id="cbl" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#c8ebeb"/><stop offset="100%" stop-color="#80A1BA"/></radialGradient>
                <filter id="d3d"><feDropShadow dx="6" dy="16" stdDeviation="16" flood-color="rgba(30,47,61,0.28)"/></filter>
                <filter id="g3d"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
              </defs>
              <ellipse cx="180" cy="316" rx="110" ry="15" fill="rgba(128,161,186,0.15)"/>
              <path d="M168 260Q176 284 180 300Q182 306 178 308Q174 310 171 304Q165 292 165 276Z" fill="#80A1BA" opacity=".72"/>
              <path d="M180 84C138 82 97 100 76 128C55 158 58 192 79 216C95 234 121 244 152 246C165 248 175 246 180 243" fill="url(#lh)" filter="url(#d3d)"/>
              <path d="M180 84C222 82 263 100 284 128C305 158 302 192 281 216C265 234 239 244 208 246C195 248 185 246 180 243" fill="url(#rh)" filter="url(#d3d)"/>
              <ellipse cx="180" cy="165" rx="125" ry="95" fill="url(#gg)"/>
              <ellipse cx="128" cy="110" rx="46" ry="32" fill="url(#slh)"/>
              <path d="M108 118C114 106 128 100 142 106" stroke="#4a7a8a" stroke-width="2" stroke-linecap="round" fill="none"/>
              <path d="M92 142C99 130 115 126 127 133" stroke="#4a7a8a" stroke-width="1.8" stroke-linecap="round" fill="none"/>
              <path d="M85 168C92 157 108 154 120 162" stroke="#4a7a8a" stroke-width="1.8" stroke-linecap="round" fill="none"/>
              <path d="M82 190C90 181 104 179 114 186" stroke="#4a7a8a" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <path d="M252 118C246 106 232 100 218 106" stroke="#6aaeb0" stroke-width="2" stroke-linecap="round" fill="none"/>
              <path d="M268 142C261 130 245 126 233 133" stroke="#6aaeb0" stroke-width="1.8" stroke-linecap="round" fill="none"/>
              <path d="M275 168C268 157 252 154 240 162" stroke="#6aaeb0" stroke-width="1.8" stroke-linecap="round" fill="none"/>
              <path d="M278 190C270 181 256 179 246 186" stroke="#6aaeb0" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <line x1="180" y1="86" x2="180" y2="243" stroke="#3a6070" stroke-width="1.8" stroke-dasharray="3 4" opacity=".35"/>
              <path d="M150 240C150 256 162 268 180 268C198 268 210 256 210 240C210 231 202 224 192 227C187 229 180 231 173 229C162 226 150 229 150 240Z" fill="url(#cbl)" stroke="#7ab8ba" stroke-width="1.2"/>
              <circle cx="110" cy="175" r="5.5" fill="#91C4C3" opacity=".9" filter="url(#g3d)"><animate attributeName="opacity" values=".9;.2;.9" dur="2.1s" repeatCount="indefinite"/><animate attributeName="r" values="5.5;3.5;5.5" dur="2.1s" repeatCount="indefinite"/></circle>
              <circle cx="252" cy="162" r="4" fill="#B4DEBD" opacity=".7"><animate attributeName="opacity" values=".7;.1;.7" dur="2.8s" repeatCount="indefinite"/></circle>
              <circle cx="180" cy="140" r="6.5" fill="#FFF7DD" opacity=".75" filter="url(#g3d)"><animate attributeName="opacity" values=".75;.15;.75" dur="1.9s" repeatCount="indefinite"/><animate attributeName="r" values="6.5;4.5;6.5" dur="1.9s" repeatCount="indefinite"/></circle>
              <rect x="74" y="86" width="212" height="2.5" rx="1.2" fill="rgba(145,196,195,0.6)">
                <animateTransform attributeName="transform" type="translate" from="0,0" to="0,178" dur="4.5s" repeatCount="indefinite"/>
                <animate attributeName="opacity" values="1;1;0" dur="4.5s" repeatCount="indefinite"/>
              </rect>
            </svg>
          </div>
          <div class="scan-sweep"></div>
        </div>
      </div>
    </section>

    <!-- FEATURES  -->
    <section class="section-wrap" id="features">
      <div class="section-hdr centered">
        <div class="section-label" style="justify-content:center">Clinical Features</div>
        <h2>Built for precision medicine</h2>
        <p>Every detail designed to assist medical professionals with early, accurate neuroimaging analysis.</p>
      </div>

      <div class="wave-stage">
        <div class="wave-track">
          <div
            v-for="(f, i) in features"
            :key="i"
            class="wave-card"
            :class="{ 'wave-card--active': i === activeIdx }"
            :style="waveStyle(i)"
            @click="setActive(i)"
          >
            <div class="wc-img">
              <img v-if="f.img" :src="f.img" :alt="f.title" @error="e => e.target.style.display='none'" />
              <div class="wc-img-fallback" v-else>
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                  <circle cx="22" cy="22" r="17" stroke="rgba(145,196,195,0.45)" stroke-width="1.5"/>
                  <path d="M12 22 Q16 14 22 22 Q28 30 32 22" stroke="rgba(145,196,195,0.7)" stroke-width="2" stroke-linecap="round" fill="none"/>
                </svg>
              </div>
              <div class="wc-arrow">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </div>
            </div>
            <div class="wc-body">
              <h3 class="wc-title">{{ f.title }}</h3>
              <p class="wc-desc">{{ f.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="ss-controls" style="margin-top:28px">
        <div class="ss-dots">
          <button class="ss-dot" v-for="n in wDotCount" :key="n"
            :class="{ active: wDot === n - 1 }" @click="jumpDot(n - 1)"></button>
        </div>
        <div class="ss-arrows">
          <button class="ss-arr lp-arr" @click="wavePrev">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button class="ss-arr lp-arr" @click="waveNext">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 6 15 12 9 18"/></svg>
          </button>
        </div>
      </div>
    </section>

    <!--  FOUR-STAGE  -->
    <section class="stages-section" id="stages">
      <div class="section-hdr centered">
        <div class="section-label" style="justify-content:center">Classification Model</div>
        <h2>Four-Stage Detection</h2>
        <p>Probability scores across all four clinically recognised Alzheimer's disease stages.</p>
      </div>

      <div class="stages-grid">
        <div class="lk-card" v-for="(s, i) in stages" :key="i">
          <!-- Text top-left (card-26 style) -->
          <div class="lk-text">
            <div class="lk-num">{{ s.num }}</div>
            <h3 class="lk-name">{{ s.name }}</h3>
            <p class="lk-desc">{{ s.desc }}</p>
          </div>
          <!-- Decorative brain illustration bottom-right -->
          <div class="lk-illustration">
            <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
              <defs>
                <radialGradient :id="`sg${i}`" cx="50%" cy="40%" r="60%">
                  <stop offset="0%"   :stop-color="stageColors[i].light" stop-opacity="0.85"/>
                  <stop offset="100%" :stop-color="stageColors[i].dark"  stop-opacity="0.45"/>
                </radialGradient>
              </defs>
              <path d="M60 28C46 27 33 35 27 47C21 59 23 74 32 84C40 92 51 96 60 97" :fill="`url(#sg${i})`" opacity=".8"/>
              <path d="M60 28C74 27 87 35 93 47C99 59 97 74 88 84C80 92 69 96 60 97" :fill="`url(#sg${i})`" opacity=".6"/>
              <line x1="60" y1="29" x2="60" y2="97" stroke="rgba(255,255,255,0.22)" stroke-width="1" stroke-dasharray="2 3"/>
              <circle cx="38" cy="62" r="3.5" :fill="stageColors[i].accent" opacity=".7">
                <animate attributeName="opacity" values=".7;.2;.7" :dur="`${2+i*0.4}s`" repeatCount="indefinite"/>
              </circle>
              <circle cx="82" cy="55" r="2.5" :fill="stageColors[i].light" opacity=".55">
                <animate attributeName="opacity" values=".55;.1;.55" :dur="`${2.6+i*0.3}s`" repeatCount="indefinite"/>
              </circle>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!--  CTA  -->
    <div class="cta-wrap">
      <div class="cta-card">
        <div class="cta-dots"  aria-hidden="true"></div>
        <div class="cta-mesh"  aria-hidden="true"></div>
        <div class="cta-orb"   aria-hidden="true"></div>
        <div class="cta-content">
          <h2 class="cta-heading">Start your first analysis today.</h2>
          <p class="cta-sub">Join NeuroVision to accelerate early Alzheimer's detection.</p>
          <div class="cta-btns">
            <button class="cta-btn-white" @click="$emit('openModal','signup')">
              Create free account
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
            <button class="cta-btn-ghost" @click="$emit('openModal','login')">Sign in</button>
          </div>
        </div>
      </div>
    </div>

    <footer class="footer">
      <span>NeuroVision - AI that sees what matters </span>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
defineEmits(['openModal'])

/*  Features  */
const features = [
  { img: '/features/feature1.png', title: 'Deep Learning Analysis',  desc: 'DenseNet-169 trained on thousands of MRI scans, achieving a strong accuracy across all four Alzheimer\'s stages.' },
  { img: '/features/feature2.png', title: 'Exportable Reports',      desc: 'Generate comprehensive PDF reports including stage classification, probability breakdown, Grad-CAM overlays, and full metadata.' },
  { img: '/features/feature3.png', title: 'Secure & Private',        desc: 'All MRI data is encrypted in transit and at rest. JWT-authenticated sessions protect every patient record.' },
  { img: '/features/feature4.png', title: 'Grad-CAM Explainability', desc: 'Heatmaps highlight brain regions most influential in the classification, making every result clinically interpretable.' },
  { img: '/features/feature5.png', title: 'Instant Analysis',        desc: 'Receive comprehensive classification results quickly, with confidence scores across all four disease stages.' },
]

/* Stages  */
const stages = [
  { num: '01', name: 'Non-Demented',      desc: 'No detectable cognitive impairment. MRI shows normal brain structure with no significant atrophy or hippocampal changes.' },
  { num: '02', name: 'Very Mild',         desc: 'Subtle memory changes begin to emerge. Minor hippocampal volume changes may be visible on detailed MRI analysis.' },
  { num: '03', name: 'Mild Demented',     desc: 'Noticeable cognitive decline with visible cortical atrophy present in key brain regions throughout frontal and temporal lobes.' },
  { num: '04', name: 'Moderate Demented', desc: 'Significant decline requiring daily assistance. Pronounced atrophy with marked ventricle enlargement visible on imaging.' },
]
const stageColors = [
  { light: '#B4DEBD', dark: '#6aab78', accent: '#4a9a62' },
  { light: '#91C4C3', dark: '#5a9e9d', accent: '#3d8a89' },
  { light: '#80A1BA', dark: '#4e7a96', accent: '#3a6a85' },
  { light: '#6a88a0', dark: '#3e5f7a', accent: '#2e5068' },
]

/*  Wave carousel  */
const activeIdx = ref(0)
const wDot      = ref(0)
const STEP      = 290         
const VISIBLE   = 3
const wDotCount = computed(() => Math.ceil(features.length / VISIBLE))

function waveStyle(i) {
  const total = features.length
  let pos = i - activeIdx.value
  if (pos < -Math.floor(total / 2)) pos += total
  if (pos >  Math.floor(total / 2)) pos -= total

  const x       = pos * STEP
  const y       = pos === 0 ? -18 : 0
  const scale   = pos === 0 ? 1.06 : Math.abs(pos) === 1 ? 0.95 : 0.88
  const zIndex  = pos === 0 ? 10 : Math.abs(pos) === 1 ? 5 : 1
  const opacity = Math.abs(pos) > 2 ? 0 : Math.abs(pos) === 2 ? 0.4 : 1
  const blur    = Math.abs(pos) === 2 ? 'blur(2px)' : 'none'

  return {
    transform:      `translateX(${x}px) translateY(${y}px) scale(${scale})`,
    zIndex,
    opacity,
    filter:         blur,
    transition:     'transform 0.58s cubic-bezier(0.34,1.15,0.64,1), opacity 0.38s ease, filter 0.38s ease',
    pointerEvents:  Math.abs(pos) > 2 ? 'none' : 'auto',
  }
}

function setActive(i) { activeIdx.value = i; wDot.value = Math.floor(i / VISIBLE) }
function waveNext()   { activeIdx.value = (activeIdx.value + 1) % features.length; wDot.value = Math.floor(activeIdx.value / VISIBLE) }
function wavePrev()   { activeIdx.value = (activeIdx.value - 1 + features.length) % features.length; wDot.value = Math.floor(activeIdx.value / VISIBLE) }
function jumpDot(d)   { wDot.value = d; activeIdx.value = d * VISIBLE }

let timer
onMounted(()   => { timer = setInterval(waveNext, 4800) })
onUnmounted(() => clearInterval(timer))
</script>

