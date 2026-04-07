<template>
  <div id="page-dashboard">
    <div class="dash-layout">

      <!-- ══ SIDEBAR ══ -->
      <aside class="sidebar">
        <div class="sb-label">Navigation</div>
        <div class="sb-item" @click="$emit('goDash')">
          <svg class="sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke-width="1.5"/><circle cx="12" cy="12" r="3"/></svg>
          Dashboard
        </div>
        <div class="sb-item active">
          <svg class="sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          My Profile
        </div>
        <div class="sb-bottom">
          <div class="user-row">
            <div class="user-av">{{ userInitials }}</div>
            <div>
              <div class="user-name">{{ auth.currentUser?.firstName }} {{ auth.currentUser?.lastName }}</div>
              <div class="user-role">{{ auth.currentUser?.role || 'Clinician' }}</div>
            </div>
          </div>
        </div>
      </aside>

      <!-- ══ MAIN ══ -->
      <div class="dash-main">

        <!-- Loading -->
        <div class="tbl-loading" v-if="loading">
          <span class="btn-spinner" style="border-color:var(--border);border-top-color:var(--primary)"></span>
          Loading profile…
        </div>

        <template v-else>
          <!-- Profile header -->
          <div class="pf-hero">
            <div class="pf-hero-av">{{ userInitials }}</div>
            <div class="pf-hero-info">
              <h1 style="margin:0 0 4px;font-size:22px;font-weight:800;color:var(--text)">
                {{ form.firstName }} {{ form.lastName }}
              </h1>
              <span class="badge bg-green" style="font-size:12px">{{ form.role || 'Clinician' }}</span>
            </div>
            <div class="pf-hero-stats">
              <div class="pf-stat"><div class="pf-stat-val">{{ scanStats.total }}</div><div class="pf-stat-lbl">Total Scans</div></div>
              <div class="pf-stat"><div class="pf-stat-val">{{ scanStats.completed }}</div><div class="pf-stat-lbl">Completed</div></div>
              <div class="pf-stat"><div class="pf-stat-val">{{ scanStats.withReport }}</div><div class="pf-stat-lbl">Reports</div></div>
              <div class="pf-stat"><div class="pf-stat-val">{{ scanStats.avgConfidence !== null ? scanStats.avgConfidence + '%' : '—' }}</div><div class="pf-stat-lbl">Avg. Confidence</div></div>
            </div>
          </div>

          <div class="pf-grid">

            <!-- ── Personal Information ── -->
            <div class="panel pf-section">
              <div class="panel-ttl">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                Personal Information
              </div>
              <div class="pf-error" v-if="profileError">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                {{ profileError }}
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">First name</label>
                  <input type="text" class="form-input" v-model="form.firstName" :disabled="savingProfile"/>
                </div>
                <div class="form-group">
                  <label class="form-label">Last name</label>
                  <input type="text" class="form-input" v-model="form.lastName" :disabled="savingProfile"/>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Email address</label>
                <input type="email" class="form-input" :value="auth.currentUser?.email" disabled style="opacity:.55;cursor:not-allowed" title="Email cannot be changed"/>
              </div>
              <div class="form-group">
                <label class="form-label">Role / Specialisation</label>
                <select class="form-input" v-model="form.role" :disabled="savingProfile">
                  <option value="">Select your role</option>
                  <option>Neurologist</option>
                  <option>Radiologist</option>
                  <option>General Practitioner</option>
                  <option>Researcher</option>
                  <option>Medical Student</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Institution <span style="opacity:.55;font-weight:400">(optional)</span></label>
                <input type="text" class="form-input" v-model="form.institution" placeholder="Hospital or research centre" :disabled="savingProfile"/>
              </div>
              <div class="pf-btn-row">
                <button class="btn btn-ghost" style="font-size:13px" @click="resetProfileForm" :disabled="savingProfile">Cancel</button>
                <button class="btn btn-primary" style="font-size:13px" @click="saveProfile" :disabled="savingProfile">
                  <span class="btn-spinner" v-if="savingProfile" style="border-color:rgba(255,255,255,.3);border-top-color:#fff"></span>
                  <span v-else>Save changes</span>
                </button>
              </div>
            </div>

            <!-- ── Security ── -->
            <div class="panel pf-section">
              <div class="panel-ttl">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                Security
              </div>
              <div class="pf-error" v-if="pwError">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                {{ pwError }}
              </div>
              <div class="form-group">
                <label class="form-label">Current password</label>
                <input type="password" class="form-input" v-model="pwForm.current" placeholder="••••••••" :disabled="savingPw"/>
              </div>
              <div class="form-group">
                <label class="form-label">New password</label>
                <input type="password" class="form-input" v-model="pwForm.newPw" placeholder="Min. 8 characters" :disabled="savingPw"/>
              </div>
              <div class="form-group">
                <label class="form-label">Confirm new password</label>
                <input type="password" class="form-input" v-model="pwForm.confirm" placeholder="Repeat new password" :disabled="savingPw" @keyup.enter="changePassword"/>
              </div>
              <div class="pf-btn-row">
                <button class="btn btn-primary" style="font-size:13px" @click="changePassword" :disabled="savingPw">
                  <span class="btn-spinner" v-if="savingPw" style="border-color:rgba(255,255,255,.3);border-top-color:#fff"></span>
                  <span v-else>Update password</span>
                </button>
              </div>
            </div>

            <!-- ── Preferences ── -->
            <div class="panel pf-section pf-section-full">
              <div class="panel-ttl">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M12 2v2M12 20v2M20 12h2M2 12h2M17.66 17.66l-1.41-1.41M6.34 17.66l1.41-1.41"/></svg>
                Preferences
              </div>
              <div class="pf-pref-row">
                <div>
                  <div class="pf-pref-lbl">Dark mode</div>
                  <div class="pf-pref-sub">Toggle between light and dark interface theme</div>
                </div>
                <button class="pf-toggle" :class="darkMode ? 'on' : 'off'" @click="$emit('toggleTheme')" role="switch" :aria-checked="darkMode">
                  <span class="pf-toggle-thumb"></span>
                </button>
              </div>
              <div class="pf-pref-row">
                <div>
                  <div class="pf-pref-lbl">Auto-generate PDF reports</div>
                  <div class="pf-pref-sub">Automatically create a PDF report for every completed scan</div>
                </div>
                <button class="pf-toggle" :class="prefs.pdf ? 'on' : 'off'" @click="prefs.pdf = !prefs.pdf" role="switch" :aria-checked="prefs.pdf">
                  <span class="pf-toggle-thumb"></span>
                </button>
              </div>
              <div class="pf-pref-row" style="border-bottom:none">
                <div>
                  <div class="pf-pref-lbl">Grad-CAM by default</div>
                  <div class="pf-pref-sub">Always generate activation heatmaps with each analysis</div>
                </div>
                <button class="pf-toggle" :class="prefs.gradcam ? 'on' : 'off'" @click="prefs.gradcam = !prefs.gradcam" role="switch" :aria-checked="prefs.gradcam">
                  <span class="pf-toggle-thumb"></span>
                </button>
              </div>
            </div>

            <!-- ── Danger Zone ── -->
            <div class="panel pf-section pf-section-full pf-danger-section">
              <div class="panel-ttl" style="color:#dc2626">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                Account Deletion
              </div>
              <div class="pf-danger-row">
                <div>
                  <div class="pf-pref-lbl">Delete account</div>
                  <div class="pf-pref-sub">Permanently remove your account and all associated scan data. This cannot be undone.</div>
                </div>
                <button class="nv-btn nv-btn-danger" @click="confirmDeleteAccount = true">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/></svg>
                  Delete account
                </button>
              </div>
            </div>

          </div>
        </template>
      </div>
    </div>

    <!-- ══ DELETE ACCOUNT CONFIRM POPUP ══ -->
    <Transition name="nv-backdrop-fade">
      <div v-if="confirmDeleteAccount" class="nv-popup-backdrop" @click.self="confirmDeleteAccount = false; deleteConfirmText = ''">
        <Transition name="nv-popup-pop">
          <div v-if="confirmDeleteAccount" class="nv-popup" @click.stop>

            <button class="nv-popup-x" @click="confirmDeleteAccount = false; deleteConfirmText = ''">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <line x1="1" y1="1" x2="11" y2="11"/><line x1="11" y1="1" x2="1" y2="11"/>
              </svg>
            </button>

            <!-- Icon -->
            <div class="nv-popup-icon nv-popup-icon--danger">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" class="nv-icon-circle--danger" stroke-width="1.5"/>
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
                  stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/>
                <line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                <circle cx="12" cy="16.5" r="1" fill="currentColor"/>
              </svg>
            </div>

            <!-- Text -->
            <div class="nv-popup-body">
              <div class="nv-popup-title">Delete your account?</div>
              <div class="nv-popup-msg">
                This permanently removes your account, all scan data, analyses, and generated reports.
                This action <strong style="color:inherit;opacity:.85">cannot be undone</strong>.
              </div>
              <div class="nv-popup-confirm-label">Type <strong>DELETE</strong> to confirm</div>
              <input
                class="nv-popup-input"
                v-model="deleteConfirmText"
                placeholder="DELETE"
                autocomplete="off"
                spellcheck="false"
              />
            </div>

            <!-- Buttons -->
            <div class="nv-popup-btns">
              <button class="nv-btn nv-btn-ghost" @click="confirmDeleteAccount = false; deleteConfirmText = ''">Cancel</button>
              <button
                class="nv-btn nv-btn-danger"
                :disabled="deleteConfirmText !== 'DELETE' || deletingAccount"
                @click="deleteAccount"
              >
                <span class="nv-btn-spinner" v-if="deletingAccount"></span>
                <template v-else>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>
                  Delete permanently
                </template>
              </button>
            </div>

            <div class="nv-popup-bar nv-popup-bar--danger"></div>
          </div>
        </Transition>
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/index'
import { userService }  from '../services/user'
import { useToast }     from '../composables/useToast'
import '@assets/styles/profilePage.css'

const props = defineProps(['darkMode'])
const emit  = defineEmits(['goDash', 'toggleTheme', 'loggedOut'])

const auth  = useAuthStore()
const toast = useToast()

//  State 
const loading             = ref(true)
const savingProfile       = ref(false)
const savingPw            = ref(false)
const deletingAccount     = ref(false)
const profileError        = ref('')
const pwError             = ref('')
const confirmDeleteAccount = ref(false)
const deleteConfirmText   = ref('')

const scanStats = ref({ total: 0, completed: 0, withReport: 0, avgConfidence: null })

//  Form models 
const form = ref({ firstName: '', lastName: '', role: '', institution: '' })
const originalForm = ref({})
const pwForm = ref({ current: '', newPw: '', confirm: '' })
const prefs  = ref({ email: true, pdf: false, gradcam: true })

//  Computed 
const userInitials = computed(() =>
  ((form.value.firstName?.[0] || '') + (form.value.lastName?.[0] || '')).toUpperCase() || 'U'
)

//  Load 
async function loadProfile() {
  loading.value = true
  try {
    const [user, stats] = await Promise.all([
      userService.getProfile(),
      userService.getStats()
    ])
    form.value = {
      firstName:   user.firstName   || '',
      lastName:    user.lastName    || '',
      role:        user.role        || '',
      institution: user.institution || ''
    }
    originalForm.value = { ...form.value }
    scanStats.value = {
      total:         stats.total,
      completed:     stats.completed,
      withReport:    stats.withReport,
      avgConfidence: stats.avgConfidence
    }
  } catch (_) {
    const u = auth.currentUser
    if (u) {
      form.value = {
        firstName:   u.firstName   || '',
        lastName:    u.lastName    || '',
        role:        u.role        || '',
        institution: u.institution || ''
      }
      originalForm.value = { ...form.value }
    }
  } finally {
    loading.value = false
  }
}

//  Save profile 
async function saveProfile() {
  profileError.value = ''
  if (!form.value.firstName.trim() || !form.value.lastName.trim()) {
    profileError.value = 'First and last name are required.'
    return
  }
  savingProfile.value = true
  try {
    const updated = await userService.updateProfile(form.value)
    auth.user = updated
    originalForm.value = { ...form.value }
    toast.success('Profile updated successfully.')
  } catch (err) {
    profileError.value = err.response?.data?.message || 'Failed to save. Please try again.'
    toast.error(profileError.value)
  } finally {
    savingProfile.value = false
  }
}

function resetProfileForm() {
  form.value = { ...originalForm.value }
  profileError.value = ''
}

//  Change password 
async function changePassword() {
  pwError.value = ''
  const { current, newPw, confirm } = pwForm.value
  if (!current || !newPw || !confirm) { pwError.value = 'All password fields are required.'; return }
  if (newPw.length < 8)               { pwError.value = 'New password must be at least 8 characters.'; return }
  if (newPw !== confirm)              { pwError.value = 'New passwords do not match.'; return }
  savingPw.value = true
  try {
    await userService.changePassword({ currentPassword: current, newPassword: newPw })
    pwForm.value = { current: '', newPw: '', confirm: '' }
    toast.success('Password updated successfully.')
  } catch (err) {
    pwError.value = err.response?.data?.message || 'Failed to update password.'
    toast.error(pwError.value)
  } finally {
    savingPw.value = false
  }
}

//  Delete account 
async function deleteAccount() {
  if (deleteConfirmText.value !== 'DELETE') return
  deletingAccount.value = true
  try {
    await userService.deleteAccount()
    auth.clearSession?.()
    toast.info('Your account has been permanently deleted.')
    emit('loggedOut')
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to delete account.')
  } finally {
    deletingAccount.value      = false
    confirmDeleteAccount.value = false
    deleteConfirmText.value    = ''
  }
}

onMounted(loadProfile)
</script>

