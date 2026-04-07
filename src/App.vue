<template>
  <div id="app" :class="{ dark: darkMode }">
    <ToastContainer />
    <!-- ══ NAVBAR ══ -->
    <div class="navbar-wrap">
      <nav class="navbar" :class="{ scrolled: isScrolled }">
        <a class="nav-logo" href="#" @click.prevent="showPage('landing')">
          <img class="nav-logo-img" src="/logo.png" alt="NV"
            @error="e => { e.target.style.display='none'; e.target.nextElementSibling.style.display='flex' }" />
          <div class="nav-logo-fallback" style="display:none">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="7" stroke="white" stroke-width="1.2" opacity=".7"/>
              <path d="M4.5 9 Q6.5 5.5 9 9 Q11.5 12.5 13.5 9" stroke="white" stroke-width="1.6" stroke-linecap="round" fill="none"/>
            </svg>
          </div>
          NeuroVision
        </a>

        <div class="nav-center">
          <button class="nav-link" :class="{active:page==='landing'}"    @click="showPage('landing')">Home</button>
          <button class="nav-link"                                         @click="scrollTo('features')">Features</button>
          <button class="nav-link"                                         @click="scrollTo('stages')">Stages</button>
          <button class="nav-link" :class="{active:page==='dashboard'}"  @click="goDash">Dashboard</button>
        </div>

        <div class="nav-right">
          <template v-if="!auth.isLoggedIn">
            <button class="btn btn-ghost"   style="padding:8px 20px;font-size:13.5px" @click="openModal('login')">Log in</button>
            <button class="btn btn-primary" style="padding:8px 20px;font-size:13.5px" @click="openModal('signup')">Get started</button>
          </template>
          <template v-else>
           
            <button class="btn btn-ghost"   style="padding:8px 20px;font-size:13.5px" @click="showPage('profile')">Profile</button>
            <button class="btn btn-primary" style="padding:8px 20px;font-size:13.5px" @click="handleLogout">Log out</button>
          </template>
        </div>
      </nav>
    </div>

    <!--  PAGES  -->
    <LandingPage     v-show="page==='landing'"    @open-modal="openModal" />
    <Dashboard       v-if="page==='dashboard'"   @go-profile="showPage('profile')" @view-scan="goScanDetail" />
    <ScanDetailPage  v-if="page==='scandetail'"  :scan-id="activeScanId"
                 @back="showPage('dashboard')"
                 @deleted="showPage('dashboard')"
                 @go-profile="showPage('profile')" />
    <ProfilePage     v-if="page==='profile'"     :dark-mode="darkMode"
                     @go-dash="showPage('dashboard')" @toggle-theme="toggleTheme" />

    <!--  AUTH MODAL  -->
    <div class="modal-overlay" v-if="showModal" @click.self="showModal=false">
      <div class="modal">

        <!-- Form side -->
        <div class="modal-form-side">
          <button class="modal-close" @click="showModal=false">
            <svg viewBox="0 0 12 12"><line x1="1" y1="1" x2="11" y2="11"/><line x1="11" y1="1" x2="1" y2="11"/></svg>
          </button>
          <h2 class="modal-ttl">{{ tab==='login' ? 'Welcome back' : 'Create account' }}</h2>
          <p class="modal-sub" v-if="tab==='login'">New to NeuroVision? <a href="#" @click.prevent="tab='signup'">Register free</a></p>
          <p class="modal-sub" v-else>Already registered? <a href="#" @click.prevent="tab='login'">Sign in</a></p>

          <!-- ── Error banner ── -->
          <div v-if="formError" class="auth-error">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><path d="M8 1a7 7 0 100 14A7 7 0 008 1zm.75 4.5a.75.75 0 00-1.5 0v3.25a.75.75 0 001.5 0V5.5zm-.75 6a.875.875 0 110-1.75.875.875 0 010 1.75z"/></svg>
            {{ formError }}
          </div>

          <!-- ══ LOGIN FORM ══ -->
          <div v-if="tab==='login'">
            <div class="form-group">
              <label class="form-label">Email address</label>
              <input type="email" class="form-input" placeholder="doctor@hospital.com"
                v-model="loginForm.email" @keyup.enter="doLogin" :disabled="auth.loading" />
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" class="form-input" placeholder="••••••••"
                v-model="loginForm.password" @keyup.enter="doLogin" :disabled="auth.loading" />
            </div>
            <div class="form-forgot"><a href="#">Forgot password?</a></div>
            <button class="btn-submit" @click="doLogin" :disabled="auth.loading">
              <span v-if="!auth.loading">Sign in</span>
              <span v-else class="spinner"></span>
            </button>
            <p class="terms-note">By signing in you agree to our <a href="#">Terms</a> and <a href="#">Privacy Policy</a></p>
          </div>

          <!-- ══ SIGNUP FORM ══ -->
          <div v-else>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">First name</label>
                <input type="text" class="form-input" placeholder="John"
                  v-model="signupForm.firstName" :disabled="auth.loading" />
              </div>
              <div class="form-group">
                <label class="form-label">Last name</label>
                <input type="text" class="form-input" placeholder="Doe"
                  v-model="signupForm.lastName" :disabled="auth.loading" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" class="form-input" placeholder="doctor@hospital.com"
                v-model="signupForm.email" :disabled="auth.loading" />
            </div>
            <div class="form-group">
              <label class="form-label">Role</label>
              <select class="form-input" v-model="signupForm.role" :disabled="auth.loading">
                <option value="">Select your role</option>
                <option>Neurologist</option><option>Radiologist</option>
                <option>General Practitioner</option><option>Researcher</option><option>Medical Student</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" class="form-input" placeholder="Min. 8 characters"
                v-model="signupForm.password" :disabled="auth.loading" />
            </div>
            <div class="form-group">
              <label class="form-label">Confirm password</label>
              <input type="password" class="form-input" placeholder="Repeat password"
                v-model="signupForm.confirmPassword" @keyup.enter="doSignup" :disabled="auth.loading" />
            </div>
            <button class="btn-submit" @click="doSignup" :disabled="auth.loading">
              <span v-if="!auth.loading">Create account</span>
              <span v-else class="spinner"></span>
            </button>
            <p class="terms-note">By creating an account you agree to our <a href="#">Terms</a> and <a href="#">Privacy Policy</a></p>
          </div>
        </div>

        <!-- Visual side -->
        <div class="modal-visual-side">
          <div class="modal-brain-wrap">
            <svg viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
              <defs>
                <radialGradient id="ml2" cx="36%" cy="34%"><stop offset="0%" stop-color="#dff5f5"/><stop offset="55%" stop-color="#91C4C3"/><stop offset="100%" stop-color="#80A1BA"/></radialGradient>
                <radialGradient id="mr2" cx="64%" cy="32%"><stop offset="0%" stop-color="#e8faf0"/><stop offset="55%" stop-color="#B4DEBD"/><stop offset="100%" stop-color="#91C4C3"/></radialGradient>
                <radialGradient id="mc2" cx="50%" cy="36%"><stop offset="0%" stop-color="#c8eaea"/><stop offset="100%" stop-color="#80A1BA"/></radialGradient>
                <filter id="md2"><feDropShadow dx="3" dy="9" stdDeviation="10" flood-color="rgba(17,28,36,0.25)"/></filter>
                <filter id="mg2"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
              </defs>
              <ellipse cx="130" cy="230" rx="75" ry="11" fill="rgba(128,161,186,0.14)"/>
              <path d="M122 196Q129 213 132 222Q134 226 130 228Q126 229 123 224Q118 215 118 205Z" fill="#80A1BA" opacity=".7"/>
              <path d="M130 66C104 64 79 78 64 100C49 124 52 154 69 174C82 189 104 197 130 200" fill="url(#ml2)" filter="url(#md2)"/>
              <path d="M130 66C156 64 181 78 196 100C211 124 208 154 191 174C178 189 156 197 130 200" fill="url(#mr2)" filter="url(#md2)"/>
              <path d="M80 98C85 88 97 83 108 88" stroke="#4a7a8a" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <path d="M67 120C72 111 85 108 95 114" stroke="#4a7a8a" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M180 98C175 88 163 83 152 88" stroke="#6aaeb0" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <path d="M193 120C188 111 175 108 165 114" stroke="#6aaeb0" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <line x1="130" y1="68" x2="130" y2="200" stroke="#3a6070" stroke-width="1.5" stroke-dasharray="3 4" opacity=".4"/>
              <path d="M108 196C108 208 118 218 130 218C142 218 152 208 152 196C152 189 145 183 136 186C133 187 130 188 127 187C118 184 108 187 108 196Z" fill="url(#mc2)"/>
              <circle cx="82" cy="143" r="4.5" fill="#91C4C3" opacity=".85" filter="url(#mg2)"><animate attributeName="opacity" values=".85;.2;.85" dur="2.3s" repeatCount="indefinite"/><animate attributeName="r" values="4.5;3;4.5" dur="2.3s" repeatCount="indefinite"/></circle>
              <circle cx="180" cy="133" r="3.5" fill="#B4DEBD" opacity=".65"><animate attributeName="opacity" values=".65;.1;.65" dur="2.8s" repeatCount="indefinite"/></circle>
              <circle cx="130" cy="116" r="5" fill="#FFF7DD" opacity=".72" filter="url(#mg2)"><animate attributeName="opacity" values=".72;.15;.72" dur="1.9s" repeatCount="indefinite"/></circle>
              <rect x="62" y="68" width="136" height="2.5" fill="rgba(145,196,195,0.55)" rx="1.2"><animateTransform attributeName="transform" type="translate" from="0,0" to="0,132" dur="4s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" dur="4s" repeatCount="indefinite"/></rect>
            </svg>
          </div>
          <div class="modal-caption">
            <h3>Alzheimer's Early Detection</h3>
            <p>AI-powered MRI classification across four stages of disease progression.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- ══ THEME FAB ══ -->
    <button class="theme-fab" @click="toggleTheme" :title="darkMode ? 'Light mode' : 'Dark mode'">
      <svg v-if="!darkMode" class="theme-icon" viewBox="0 0 24 24" stroke-width="1.8"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
      <svg v-else class="theme-icon" viewBox="0 0 24 24" stroke-width="1.8">
        <circle cx="12" cy="12" r="5"/>
        <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
        <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from './stores/index'
import LandingPage from './views/LandingPage.vue'
import Dashboard      from './views/Dashboard.vue'
import ScanDetailPage from './views/ScanDetailPage.vue'
import ProfilePage from './views/ProfilePage.vue'
import { useToast }    from './composables/useToast'
import ToastContainer  from './components/ToastContainer.vue'

const auth = useAuthStore()

const page       = ref('landing')
const darkMode   = ref(false)
const showModal  = ref(false)
const tab        = ref('login')
const isScrolled = ref(false)
const formError   = ref('')
const activeScanId = ref('')
const toast = useToast()

// ── Form models 
const loginForm = ref({ email: '', password: '' })
const signupForm = ref({
  firstName: '', lastName: '', email: '',
  role: '', password: '', confirmPassword: ''
})

// ── Navigation 
function showPage(p) { page.value = p; window.scrollTo(0, 0) }

function goScanDetail(scanId) {
  activeScanId.value = scanId
  showPage('scandetail')
}

function goDash() {
  if (!auth.isLoggedIn) { openModal('login'); return }
  showPage('dashboard')
}

function openModal(t) {
  tab.value   = t
  formError.value = ''
  loginForm.value = { email: '', password: '' }
  signupForm.value = { firstName: '', lastName: '', email: '', role: '', password: '', confirmPassword: '' }
  showModal.value = true
}

// ── Auth actions 
async function doLogin() {
  formError.value = ''
  if (!loginForm.value.email || !loginForm.value.password) {
    formError.value = 'Please fill in all fields.'
    return
  }
  try {
    const user = await auth.login(loginForm.value)
    showModal.value = false
    showPage('dashboard')
    toast.success(`Welcome back, ${user.firstName}!`)
  } catch (err) {
    formError.value = err
  }
}

async function doSignup() {
  formError.value = ''
  const { firstName, lastName, email, password, confirmPassword, role } = signupForm.value
  if (!firstName || !lastName || !email || !password || !confirmPassword) {
    formError.value = 'Please fill in all fields.'
    return
  }
  if (password.length < 8) {
    formError.value = 'Password must be at least 8 characters.'
    return
  }
  if (password !== confirmPassword) {
    formError.value = 'Passwords do not match.'
    return
  }
  try {
    const user = await auth.register({ firstName, lastName, email, password, role })
    showModal.value = false
    showPage('dashboard')
    toast.success(`Account created! Welcome, ${user.firstName}.`)
  } catch (err) {
    formError.value = err
  }
}

async function handleLogout() {
  const name = auth.currentUser?.firstName
  await auth.logout()
  showPage('landing')
  toast.info(`You've been signed out${name ? `, ${name}` : ''}. See you soon!`)
}
// Add this function
function onSessionExpired() {
  if (page.value !== 'landing') showPage('landing')
  toast.warning('Your session has expired. Please sign in again.', 6000)
}

// ── Theme 
function toggleTheme() { darkMode.value = !darkMode.value }

// ── Scroll nav 
function scrollTo(id) {
  if (page.value !== 'landing') {
    page.value = 'landing'
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120)
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function onScroll() { isScrolled.value = window.scrollY > 30 }
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  // On page refresh: use the httpOnly refreshToken cookie to get a new accessToken
  window.addEventListener('nv:session-expired', onSessionExpired)
  auth.init()
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('nv:session-expired', onSessionExpired);
});
</script>

<style scoped>
/* Error banner */
.auth-error {
  display: flex;
  align-items: center;
  gap: 7px;
  background: #fff1f1;
  border: 1px solid #f5c2c2;
  color: #c0392b;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 13px;
  margin-bottom: 14px;
}
.dark .auth-error {
  background: rgba(220, 53, 69, 0.12);
  border-color: rgba(220, 53, 69, 0.3);
  color: #ff7b7b;
}

/* Loading spinner on button */
.spinner {
  display: inline-block;
  width: 16px; height: 16px;
  border: 2px solid rgba(255,255,255,0.4);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* Greeting in navbar */
.nav-greeting {
  font-size: 13px;
  opacity: .7;
  padding-right: 4px;
}
.modal-caption {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}
/* Disable inputs / buttons while loading */
.form-input:disabled,
.btn-submit:disabled { opacity: .6; cursor: not-allowed; }
</style>