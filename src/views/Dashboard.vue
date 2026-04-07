<template>
  <div id="page-dashboard">
    <div class="dash-layout">

      <aside class="sidebar">
        <div class="sb-label">Navigation</div>
        <div class="sb-item" :class="{active:tab==='scan'}"      @click="tab='scan'">
          <svg class="sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke-width="1.5"/><circle cx="12" cy="12" r="3"/></svg>
          MRI Scanner
        </div>
        <div class="sb-item" :class="{active:tab==='history'}"   @click="loadHistory">
          <svg class="sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="4" width="18" height="18" rx="2" stroke-width="1.5"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="2" x2="9" y2="6"/><line x1="15" y1="2" x2="15" y2="6"/></svg>
          Scan History
        </div>
        <div class="sb-item" :class="{active:tab==='analytics'}" @click="loadAnalytics">
          <svg class="sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
          Analytics
        </div>
        <div class="sb-item" :class="{active:tab==='reports'}"   @click="loadReports">
          <svg class="sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          Reports
        </div>
        <div class="sb-divider"></div>
        <div class="sb-label">Account</div>
        <div class="sb-item" @click="$emit('goProfile')">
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

      <!-- ══ MAIN CONTENT ══ -->
      <div class="dash-main">

        <!-- ─── SCANNER TAB ─── -->
        <div v-show="tab==='scan'">
          <div class="dash-hdr">
            <h1>Welcome {{auth.currentUser?.firstName}}</h1>
            <p>Upload a brain MRI scan to receive instant Alzheimer's stage classification.</p>
          </div>

          <div class="stats-row">
            <div class="scard"><div class="scard-lbl">Total Scans</div><div class="scard-val">{{ stats.total }}</div><div class="scard-sub">all time</div></div>
            <div class="scard"><div class="scard-lbl">Non-Demented</div><div class="scard-val">{{ stats.nonDemented }}</div><div class="scard-sub">{{ stats.total ? Math.round(stats.nonDemented/stats.total*100) : 0 }}% of total</div></div>
            <div class="scard"><div class="scard-lbl">Mild / Very Mild</div><div class="scard-val">{{ stats.mild }}</div><div class="scard-sub">{{ stats.total ? Math.round(stats.mild/stats.total*100) : 0 }}% of total</div></div>
            <div class="scard"><div class="scard-lbl">Moderate</div><div class="scard-val">{{ stats.moderate }}</div><div class="scard-sub">{{ stats.total ? Math.round(stats.moderate/stats.total*100) : 0 }}% of total</div></div>
          </div>

          <div class="scan-grid">
            <div style="display:flex;flex-direction:column;gap:16px">

              <!-- ── Patient Info Panel ── -->
              <div class="panel patient-panel" :class="{ 'panel-active': hasPatient }">
                <div class="patient-panel-header">
                  <div class="patient-panel-title">
                    <div class="patient-icon-wrap">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    </div>
                    <div>
                      <div class="patient-panel-name">Patient Information</div>
                      <div class="patient-panel-sub">{{ hasPatient ? 'Linked to this scan' : 'Not attached to this scan' }}</div>
                    </div>
                  </div>
                  <button class="toggle-btn" :class="{ on: hasPatient }" @click="togglePatient" :aria-checked="hasPatient" role="switch">
                    <span class="toggle-track">
                      <span class="toggle-thumb">
                        <svg v-if="hasPatient" width="8" height="8" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="1.5 6 4.5 9 10.5 3"/></svg>
                        <svg v-else width="8" height="8" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="1" y1="1" x2="11" y2="11"/><line x1="11" y1="1" x2="1" y2="11"/></svg>
                      </span>
                    </span>
                    <span class="toggle-label">{{ hasPatient ? 'On' : 'Off' }}</span>
                  </button>
                </div>
                <div class="patient-form-wrap" :class="{ open: hasPatient }">
                  <div class="patient-form-inner">
                    <div class="pf-divider"></div>
                    <div class="pf-row">
                      <div class="pf-group pf-grow">
                        <label class="pf-label">Full Name <span class="req">*</span></label>
                        <input class="pf-input" :class="{error: formErrors.fullName}" type="text" placeholder="e.g. Jane Smith" v-model="patient.fullName" />
                        <span class="pf-err" v-if="formErrors.fullName">{{ formErrors.fullName }}</span>
                      </div>
                      <div class="pf-group" style="width:100px;flex-shrink:0">
                        <label class="pf-label">Age <span class="req">*</span></label>
                        <input class="pf-input" :class="{error: formErrors.age}" type="number" placeholder="65" min="0" max="130" v-model="patient.age" />
                        <span class="pf-err" v-if="formErrors.age">{{ formErrors.age }}</span>
                      </div>
                    </div>
                    <div class="pf-row">
                      <div class="pf-group pf-grow">
                        <label class="pf-label">Gender <span class="req">*</span></label>
                        <select class="pf-input" :class="{error: formErrors.gender}" v-model="patient.gender">
                          <option value="">Select gender</option>
                          <option>Male</option><option>Female</option><option>Other</option><option>Prefer not to say</option>
                        </select>
                        <span class="pf-err" v-if="formErrors.gender">{{ formErrors.gender }}</span>
                      </div>
                      <div class="pf-group pf-grow">
                        <label class="pf-label">Patient ID <span class="pf-optional">(optional)</span></label>
                        <input class="pf-input" type="text" placeholder="e.g. P-00142" v-model="patient.patientId" />
                      </div>
                    </div>
                    <div class="pf-group">
                      <label class="pf-label">Clinical Notes <span class="pf-optional">(optional)</span></label>
                      <textarea class="pf-input pf-textarea" placeholder="Relevant history, symptoms, referring physician…" v-model="patient.notes" rows="3"></textarea>
                    </div>
                  </div>
                </div>
              </div>

              <!-- ── Upload Panel ── -->
              <div class="panel">
                <div class="panel-ttl">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  Upload MRI Scan
                </div>
                <div class="dropzone" :class="{drag:dragging, 'has-file':!!file}" @dragover.prevent="dragging=true" @dragleave="dragging=false" @drop.prevent="onDrop" @click="$refs.fi.click()">
                  <template v-if="!file">
                    <div class="dz-icon-wrap"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg></div>
                    <div class="dz-title">Drop your MRI scan here</div>
                    <div class="dz-sub">or <span>browse files</span> from your device</div>
                    <div class="dz-formats"><span class="fmt">NIfTI</span><span class="fmt">DICOM</span><span class="fmt">PNG</span><span class="fmt">JPEG</span></div>
                  </template>
                  <template v-else>
                    <div class="dz-file-preview">
                      <div class="dz-file-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><circle cx="12" cy="12" r="3"/></svg></div>
                      <div style="flex:1;min-width:0">
                        <div class="dz-fname">{{ file.name }}</div>
                        <div class="dz-fsize">{{ (file.size/1024/1024).toFixed(2) }} MB · Ready to analyse</div>
                      </div>
                      <button class="dz-rm" @click.stop="file=null;uploadResult=null;uploadError=''">
                        <svg viewBox="0 0 12 12" stroke="currentColor" stroke-width="1.8" fill="none"><line x1="1" y1="1" x2="11" y2="11"/><line x1="11" y1="1" x2="1" y2="11"/></svg>
                      </button>
                    </div>
                  </template>
                  <input type="file" ref="fi" style="display:none" accept=".nii,.dcm,.png,.jpg,.jpeg" @change="onFileChange" />
                </div>
                <div style="margin:14px 0 0">
                  <div class="opt-section-label">Analysis options</div>
                  <div class="opt-chips-row">
                    <div class="opt-chip" :class="{sel:opts.gradcam}" @click="opts.gradcam=!opts.gradcam">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/></svg>
                      Grad-CAM heatmap
                    </div>
                    <div class="opt-chip" :class="{sel:opts.report}" @click="opts.report=!opts.report">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                      Auto-report PDF
                    </div>
                  </div>
                </div>
                <div class="upload-error" v-if="uploadError">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  {{ uploadError }}
                </div>
                <button class="btn-scan" :disabled="!file || scanning" @click="runScan">
                  <template v-if="!scanning">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                    Analyse MRI Scan
                  </template>
                  <template v-else>
                    <span class="btn-spinner"></span>
                    Uploading &amp; Analysing…
                  </template>
                </button>
              </div>
            </div>

            <!-- ── RIGHT COLUMN: Results ── -->
            <div class="panel" style="min-height:520px">
              <div class="panel-ttl">Analysis Results</div>
              <div class="result-placeholder" v-if="!uploadResult && !scanning">
                <div class="rph-brain">
                  <svg viewBox="0 0 120 120" fill="none" width="80" height="80" opacity=".3">
                    <path d="M60 18C44 17 29 27 21 42C13 57 15 75 25 88C34 99 47 105 60 107" fill="#91C4C3"/>
                    <path d="M60 18C76 17 91 27 99 42C107 57 105 75 95 88C86 99 73 105 60 107" fill="#B4DEBD"/>
                    <line x1="60" y1="19" x2="60" y2="107" stroke="#3a6070" stroke-width="1.2" stroke-dasharray="3 3" opacity=".5"/>
                  </svg>
                </div>
                <p class="rph-txt">Upload an MRI scan and run<br>analysis to see results here.</p>
              </div>
              <div class="scanning-state" v-if="scanning">
                <div class="scan-pulse">
                  <svg viewBox="0 0 120 120" fill="none" width="86" height="86">
                    <path d="M60 18C44 17 29 27 21 42C13 57 15 75 25 88C34 99 47 105 60 107" fill="#91C4C3" opacity=".8"/>
                    <path d="M60 18C76 17 91 27 99 42C107 57 105 75 95 88C86 99 73 105 60 107" fill="#B4DEBD" opacity=".8"/>
                    <line x1="60" y1="19" x2="60" y2="107" stroke="#3a6070" stroke-width="1.2" stroke-dasharray="3 3" opacity=".5"/>
                    <rect x="15" y="56" width="90" height="2" fill="rgba(145,196,195,.75)" rx="1">
                      <animateTransform attributeName="transform" type="translate" from="0,0" to="0,48" dur="1.8s" repeatCount="indefinite"/>
                      <animate attributeName="opacity" values="1;0" dur="1.8s" repeatCount="indefinite"/>
                    </rect>
                  </svg>
                </div>
                <p class="rph-txt" style="margin-top:14px">Analysing MRI scan…<br><span style="font-size:11px;opacity:.55">This may take a few seconds</span></p>
                <div class="scan-progress"><div class="scan-progress-fill"></div></div>
              </div>
              <div v-if="uploadResult && !scanning">
                <div class="patient-chip" v-if="uploadResult.scan?.hasPatient && uploadResult.scan?.patient?.fullName">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  <strong>{{ uploadResult.scan.patient.fullName }}</strong>
                  <span class="chip-sep">·</span>{{ uploadResult.scan.patient.age }}y
                  <span class="chip-sep">·</span>{{ uploadResult.scan.patient.gender }}
                  <template v-if="uploadResult.scan.patient.patientId">
                    <span class="chip-sep">·</span><span style="opacity:.55">{{ uploadResult.scan.patient.patientId }}</span>
                  </template>
                </div>
                <div class="anon-chip" v-else>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 3-3 3"/><circle cx="12" cy="17" r=".5" fill="currentColor"/></svg>
                  Anonymous scan — no patient info attached
                </div>
                <div class="res-stage" :class="getClassMeta(uploadResult.analysis?.predictedClass).cls">
                  <div class="res-stage-name">{{ getClassMeta(uploadResult.analysis?.predictedClass).label }}</div>
                  <div class="res-conf">Confidence — {{ uploadResult.analysis ? Math.round(uploadResult.analysis.confidence * 100) + '%' : '—' }}</div>
                  <div class="conf-bar"><div class="conf-fill" :style="{ width: uploadResult.analysis ? (uploadResult.analysis.confidence * 100) + '%' : '0%' }"></div></div>
                </div>
                <div class="prob-section" v-if="uploadResult.analysis?.probabilities">
                  <div class="prob-section-lbl">Probability breakdown</div>
                  <div class="prob-row" v-for="p in buildProbRows(uploadResult.analysis.probabilities)" :key="p.label">
                    <span class="prob-lbl">{{ p.label }}</span>
                    <div class="prob-bar-w"><div class="prob-bar-f" :style="{ width: p.val + '%', background: p.color }"></div></div>
                    <span class="prob-val" :style="{ color: p.color }">{{ p.val }}%</span>
                  </div>
                </div>
                <div class="gradcam-lbl">Grad-CAM activation map</div>
                <div class="gradcam-img">
                <img
                v-if="uploadResult.analysis?.gradCamUrl"
                :src="resolveUrl(uploadResult.analysis.gradCamUrl)"
                alt="Grad-CAM heatmap"
                style="width:100%;border-radius:8px;display:block"
                />
                  <svg v-else viewBox="0 0 300 150" width="100%">
                    <defs>
                      <radialGradient id="gc1" cx="44%" cy="44%"><stop offset="0%" stop-color="#80A1BA" stop-opacity=".65"/><stop offset="55%" stop-color="#91C4C3" stop-opacity=".35"/><stop offset="100%" stop-color="transparent"/></radialGradient>
                      <radialGradient id="gc2" cx="63%" cy="55%"><stop offset="0%" stop-color="#B4DEBD" stop-opacity=".45"/><stop offset="100%" stop-color="transparent"/></radialGradient>
                    </defs>
                    <rect width="300" height="150" fill="#0e1a22" rx="6"/>
                    <ellipse cx="150" cy="72" rx="88" ry="54" fill="#132030"/>
                    <ellipse cx="150" cy="72" rx="88" ry="54" fill="url(#gc1)"/>
                    <ellipse cx="164" cy="76" rx="50" ry="36" fill="url(#gc2)"/>
                    <text x="150" y="140" fill="rgba(255,255,255,.18)" font-size="8" text-anchor="middle" font-family="sans-serif">Grad-CAM not available for this scan</text>
                  </svg>
                </div>
                <div class="result-meta">
                  <span><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/></svg>{{ formatDate(uploadResult.analysis?.createdAt) }}</span>
                  <span><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>{{ uploadResult.scan?.scanId }}</span>
                </div>
                <div class="result-actions">
                  <button class="btn btn-ghost" style="flex:1;font-size:13px" @click="resetForm">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                    New Scan
                  </button>
                  <button
                    v-if="uploadResult.scan?.reportUrl"
                    class="btn btn-ghost"
                    style="flex:1;font-size:13px"
                    @click="handleDownloadReport(uploadResult.scan)"
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7 10 12 15 17 10"/>
                      <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                    Download Report
                </button>
                  <button v-else-if="uploadResult.scan?.reportEnabled" class="btn btn-ghost" style="flex:1;font-size:13px;opacity:.55" disabled>
                    <span class="btn-spinner" style="border-color:var(--border);border-top-color:var(--primary)"></span>
                    Generating…
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Recent scans table -->
          <div class="recent-hdr">
            <h3>Recent scans</h3>
            <button class="btn btn-ghost" style="padding:6px 16px;font-size:12.5px" @click="loadHistory">View all</button>
          </div>
          <div class="table-wrap">
            <div class="tbl-empty" v-if="recentScans.length === 0">No scans yet. Upload your first MRI above.</div>
            <table v-else>
              <thead><tr><th>Scan ID</th><th>Patient</th><th>Date</th><th>File</th><th>Status</th><th></th></tr></thead>
              <tbody>
                <tr v-for="s in recentScans" :key="s._id">
                  <td style="font-weight:700;color:var(--text)">{{ s.scanId }}</td>
                  <td>
                    <template v-if="s.hasPatient && s.patient?.fullName">
                      <div style="font-size:13px;font-weight:600;color:var(--text)">{{ s.patient.fullName }}</div>
                      <div style="font-size:11px;color:var(--text-dim)">{{ s.patient.age }}y · {{ s.patient.gender }}</div>
                    </template>
                    <span v-else style="font-size:12px;color:var(--text-dim);font-style:italic">Anonymous</span>
                  </td>
                  <td>{{ formatDate(s.createdAt) }}</td>
                  <td style="color:var(--text-mid);max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ s.originalFilename }}</td>
                  <td><span class="badge" :class="statusClass(s.status)">{{ s.status }}</span></td>
                  <td>
                    <button v-if="s.status === 'failed'" class="tbl-btn tbl-btn-rescan" :disabled="rescanningId === s._id" @click="rescanScan(s._id)">
                      <span class="tbl-rescan-inner">
                        <span class="btn-spinner tbl-spinner" v-if="rescanningId === s._id"></span>
                        <template v-else>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                          Re-scan
                        </template>
                      </span>
                    </button>
                    <button v-else class="tbl-btn" @click="$emit('viewScan', s._id)">View</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- ─── HISTORY TAB ─── -->
        <div v-show="tab==='history'">
          <div class="dash-hdr"><h1>Scan History</h1><p>All previous MRI analyses.</p></div>
          <div class="table-wrap">
            <div class="tbl-loading" v-if="historyLoading">
              <span class="btn-spinner" style="border-color:var(--border);border-top-color:var(--primary)"></span> Loading…
            </div>
            <div class="tbl-empty" v-else-if="allScans.length === 0">No scan history yet.</div>
            <table v-else>
              <thead><tr><th>Scan ID</th><th>Patient</th><th>Date</th><th>File</th><th>Status</th><th>Model</th><th></th></tr></thead>
              <tbody>
                <tr v-for="s in allScans" :key="s._id">
                  <td style="font-weight:700;color:var(--text)">{{ s.scanId }}</td>
                  <td>
                    <template v-if="s.hasPatient && s.patient?.fullName">
                      <div style="font-size:13px;font-weight:600;color:var(--text)">{{ s.patient.fullName }}</div>
                      <div style="font-size:11px;color:var(--text-dim)">{{ s.patient.age }}y · {{ s.patient.gender }}<span v-if="s.patient.patientId"> · {{ s.patient.patientId }}</span></div>
                    </template>
                    <span v-else style="font-size:12px;color:var(--text-dim);font-style:italic">Anonymous</span>
                  </td>
                  <td>{{ formatDate(s.createdAt) }}</td>
                  <td style="max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text-mid)">{{ s.originalFilename }}</td>
                  <td><span class="badge" :class="statusClass(s.status)">{{ s.status }}</span></td>
                  <td style="color:var(--text-mid)">DenseNet-169</td>
                  <td>
                    <button v-if="s.status === 'failed'" class="tbl-btn tbl-btn-rescan" :disabled="rescanningId === s._id" @click="rescanScan(s._id)">
                      <span class="tbl-rescan-inner">
                        <span class="btn-spinner tbl-spinner" v-if="rescanningId === s._id"></span>
                        <template v-else>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                          Re-scan
                        </template>
                      </span>
                    </button>
                    <button v-else class="tbl-btn" @click="$emit('viewScan', s._id)">View</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- ─── ANALYTICS TAB ─── -->
        <div v-show="tab==='analytics'">
          <div class="dash-hdr"><h1>Analytics</h1><p>Scan insights and distribution overview.</p></div>

          <div class="tbl-loading" v-if="analyticsLoading">
            <span class="btn-spinner" style="border-color:var(--border);border-top-color:var(--primary)"></span>
            Loading analytics…
          </div>

          <template v-else>
            <!-- Stat cards -->
            <div class="stats-row">
              <div class="scard"><div class="scard-lbl">Total Scans</div><div class="scard-val">{{ analyticsStats.total }}</div></div>
              <div class="scard"><div class="scard-lbl">Avg. Confidence</div><div class="scard-val">{{ analyticsStats.avgConfidence !== null ? analyticsStats.avgConfidence + '%' : '—' }}</div></div>
              <div class="scard"><div class="scard-lbl">This Month</div><div class="scard-val">{{ analyticsStats.thisMonth }}</div></div>
              <div class="scard"><div class="scard-lbl">Reports Generated</div><div class="scard-val">{{ analyticsStats.withReport }}</div></div>
            </div>

            <!-- Top row: donut + weekly line -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px">

              <!-- Stage distribution donut -->
              <div class="panel">
                <div class="panel-ttl">Stage Distribution</div>
                <div class="an-legend">
                  <span v-for="s in stageColorsList" :key="s.key" class="an-legend-item">
                    <span class="an-legend-dot" :style="{background:s.c}"></span>
                    {{ s.l }}
                    <strong class="an-legend-val">{{ analyticsStats.stageCounts?.[s.key] || 0 }}</strong>
                  </span>
                </div>
                <div class="an-chart-wrap" style="height:200px">
                  <canvas ref="donutCanvas"></canvas>
                </div>
              </div>

              <!-- Weekly activity line chart -->
              <div class="panel">
                <div class="panel-ttl" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
                  <span>Weekly Activity</span>
                  <select class="an-select" v-model="weekOffset" @change="refreshWeekChart">
                    <option :value="0">This week</option>
                    <option :value="1">Last week</option>
                    <option :value="2">2 weeks ago</option>
                    <option :value="3">3 weeks ago</option>
                  </select>
                </div>
                <div class="an-chart-wrap" style="height:180px;margin-top:8px">
                  <canvas ref="weekCanvas"></canvas>
                </div>
              </div>
            </div>

            <!-- Monthly trend line chart (full width) -->
            <div class="panel">
              <div class="panel-ttl" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
                <span>Monthly Trend</span>
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                  <select class="an-select" v-model="monthRange" @change="refreshMonthChart">
                    <option :value="6">Last 6 months</option>
                    <option :value="3">Last 3 months</option>
                    <option :value="12">Last 12 months</option>
                  </select>
                  <select class="an-select" v-model="monthMetric" @change="refreshMonthChart">
                    <option value="scans">Scans</option>
                    <option value="confidence">Avg. confidence %</option>
                    <option value="reports">Reports</option>
                  </select>
                </div>
              </div>
              <div class="an-chart-wrap" style="height:220px;margin-top:8px">
                <canvas ref="monthCanvas"></canvas>
              </div>
            </div>
          </template>
        </div>

        <!-- ─── REPORTS TAB ─── -->
        <div v-show="tab==='reports'">
          <div class="dash-hdr"><h1>Reports</h1><p>Manage exported clinical PDF reports.</p></div>
          <div class="table-wrap">
            <div class="tbl-loading" v-if="historyLoading">
              <span class="btn-spinner" style="border-color:var(--border);border-top-color:var(--primary)"></span> Loading…
            </div>
            <div class="tbl-empty" v-else-if="reportScans.length === 0">
              No reports generated yet. Run an analysis with "Auto-report PDF" enabled, or generate a report from any completed scan's detail page.
            </div>
            <table v-else>
              <thead><tr><th>Scan ID</th><th>Patient</th><th>Stage</th><th>Confidence</th><th>Generated</th><th>Download</th></tr></thead>
              <tbody>
                <tr v-for="s in reportScans" :key="s._id">
                  <td style="font-weight:700;color:var(--text);font-family:monospace;font-size:12px">{{ s.scanId }}</td>
                  <td>
                    <template v-if="s.hasPatient && s.patient?.fullName">
                      <div style="font-size:13px;font-weight:600;color:var(--text)">{{ s.patient.fullName }}</div>
                      <div style="font-size:11px;color:var(--text-dim)">{{ s.patient.age }}y · {{ s.patient.gender }}</div>
                    </template>
                    <span v-else style="font-size:12px;color:var(--text-dim);font-style:italic">Anonymous</span>
                  </td>
                  <td><span class="badge" :class="getClassMeta(s.analysisId?.predictedClass).cls">{{ getClassMeta(s.analysisId?.predictedClass).label }}</span></td>
                  <td style="color:var(--text-mid);font-size:13px">{{ s.analysisId?.confidence ? Math.round(s.analysisId.confidence * 100) + '%' : '—' }}</td>
                  <td style="color:var(--text-mid);font-size:13px">{{ formatDate(s.reportGeneratedAt) }}</td>
                  <td>
                  <button class="btn btn-ghost" style="padding:5px 13px;font-size:12px" @click="handleDownloadReport(s)">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                      PDF
                  </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useAuthStore } from '../stores/index'
import { scanService }  from '../services/scan'
import { useToast }     from '../composables/useToast'
import '@assets/styles/dashboard.css'
import { downloadReport } from '../utils/downloadReport'

defineEmits(['goProfile', 'viewScan'])

const auth  = useAuthStore()
const toast = useToast()

//  UI state 
const tab            = ref('scan')
const dragging       = ref(false)
const file           = ref(null)
const scanning       = ref(false)
const uploadResult   = ref(null)
const uploadError    = ref('')
const historyLoading = ref(false)
const allScans       = ref([])
const recentScans    = ref([])
const rescanningId   = ref(null)

//  Analytics 
const analyticsLoading = ref(false)
const weekOffset       = ref(0)
const monthRange       = ref(6)
const monthMetric      = ref('scans')

// Canvas template refs
const donutCanvas = ref(null)
const weekCanvas  = ref(null)
const monthCanvas = ref(null)

// Chart.js instances 
let donutChart = null
let weekChart  = null
let monthChart = null

const analyticsStats = ref({
  total: 0, withReport: 0, thisMonth: 0, avgConfidence: null,
  stageCounts: { NonDemented: 0, VeryMildDemented: 0, MildDemented: 0, ModerateDemented: 0 },
  weekActivityMatrix: Array.from({ length: 4 }, () =>
    ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(label => ({ label, count: 0 }))
  ),
  monthlyData: { scans: new Array(12).fill(0), confidence: new Array(12).fill(0), reports: new Array(12).fill(0) }
})

//  Patient toggle + form 
const hasPatient = ref(false)
const patient    = ref({ fullName: '', age: '', gender: '', patientId: '', notes: '' })
const formErrors = ref({})
function togglePatient() { hasPatient.value = !hasPatient.value; if (!hasPatient.value) formErrors.value = {} }

const opts = ref({ gradcam: true, report: false })

//  Computed 
const userInitials = computed(() => {
  const u = auth.currentUser; if (!u) return 'U'
  return ((u.firstName?.[0] || '') + (u.lastName?.[0] || '')).toUpperCase()
})

const stats = computed(() => {
  const now = new Date()
  return {
    total:       allScans.value.length,
    nonDemented: allScans.value.filter(s => s.analysisId?.predictedClass === 'NonDemented').length,
    mild:        allScans.value.filter(s => ['MildDemented','VeryMildDemented'].includes(s.analysisId?.predictedClass)).length,
    moderate:    allScans.value.filter(s => s.analysisId?.predictedClass === 'ModerateDemented').length,
    thisMonth:   allScans.value.filter(s => { const d = new Date(s.createdAt); return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear() }).length
  }
})

const stageColorsList = [
  { key: 'NonDemented',      c: '#B4DEBD', l: 'Non-Demented' },
  { key: 'VeryMildDemented', c: '#91C4C3', l: 'Very Mild'    },
  { key: 'MildDemented',     c: '#80A1BA', l: 'Mild'         },
  { key: 'ModerateDemented', c: '#5a7a96', l: 'Moderate'     },
]

const reportScans = computed(() => allScans.value.filter(s => s.reportUrl))

//  Result helpers 
const CLASS_META = {
  NonDemented:      { label: 'Non-Demented', cls: 'bg-green',  color: '#B4DEBD' },
  VeryMildDemented: { label: 'Very Mild',    cls: 'bg-yellow', color: '#91C4C3' },
  MildDemented:     { label: 'Mild Demented',cls: 'bg-orange', color: '#80A1BA' },
  ModerateDemented: { label: 'Moderate',     cls: 'bg-red',    color: '#5a7a96' }
}
const STAGE_LABELS = { NonDemented:'Non-Demented', VeryMildDemented:'Very Mild Demented', MildDemented:'Mild Demented', ModerateDemented:'Moderate Demented' }

function getClassMeta(c) { return CLASS_META[c] || { label: c, cls: 'bg-yellow', color: '#91C4C3' } }
function buildProbRows(probs) {
  if (!probs) return []
  return Object.entries(probs).map(([k,v]) => ({ label: CLASS_META[k]?.label||k, val: Math.round(v*100*10)/10, color: CLASS_META[k]?.color||'#91C4C3' })).sort((a,b)=>b.val-a.val)
}

function formatDate(iso) { if (!iso) return '—'; return new Date(iso).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}) }
function statusClass(s)  { return {pending:'bg-yellow',processing:'bg-yellow',complete:'bg-green',failed:'bg-red'}[s]||'bg-yellow' }

function onDrop(e) { dragging.value=false; const f=e.dataTransfer.files[0]; if(f) validateAndSetFile(f) }
function onFileChange(e) { const f=e.target.files[0]; if(f) validateAndSetFile(f) }
function validateAndSetFile(f) {
  const allowed=['.png','.jpg','.jpeg','.dcm','.nii']
  const ext='.'+f.name.split('.').pop().toLowerCase()
  if(!allowed.includes(ext)){uploadError.value=`Invalid file type. Allowed: ${allowed.join(', ')}`;toast.error(`Invalid file type "${ext}".`);return}
  uploadError.value='';file.value=f;toast.info(`File ready: ${f.name}`)
}
function validatePatientForm() {
  if(!hasPatient.value) return true
  const errs={}
  if(!patient.value.fullName.trim())                  errs.fullName='Full name is required.'
  if(!patient.value.age||isNaN(+patient.value.age))   errs.age='Valid age required.'
  if(!patient.value.gender)                           errs.gender='Please select a gender.'
  formErrors.value=errs; return Object.keys(errs).length===0
}
function resetForm() { file.value=null;uploadResult.value=null;uploadError.value='';formErrors.value={};hasPatient.value=false;patient.value={fullName:'',age:'',gender:'',patientId:'',notes:''} }

function resolveUrl(url) {
  if (!url) return ''
  return url   
}
//  Chart theme helpers 
function isDark()     { return document.documentElement.classList.contains('dark') }
function chartTheme() {
  const d = isDark()
  return {
    grid:    d ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)',
    tick:    d ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)',
    tooltip: {
      backgroundColor: d ? '#172b3a' : '#ffffff',
      borderColor:     d ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.10)',
      titleColor:      d ? '#e8f4f8' : '#1c2e3d',
      bodyColor:       d ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.55)',
    }
  }
}
function makeTooltip(lbl) {
  const t = chartTheme()
  return { ...t.tooltip, borderWidth:1, padding:10, cornerRadius:10, displayColors:false,
    callbacks: { title: items=>items[0].label, label: item=>`${lbl}: ${item.parsed.y}` } }
}
function baseScales() {
  const t = chartTheme()
  return {
    x: { grid:{color:t.grid}, ticks:{color:t.tick,font:{size:11},autoSkip:false,maxRotation:0} },
    y: { grid:{color:t.grid}, ticks:{color:t.tick,font:{size:11}}, beginAtZero:true }
  }
}
function hexToRgb(hex) { return `${parseInt(hex.slice(1,3),16)},${parseInt(hex.slice(3,5),16)},${parseInt(hex.slice(5,7),16)}` }
function lineDataset(data, color) {
  const dark=isDark(), rgb=hexToRgb(color)
  return {
    data, borderColor:color, backgroundColor:`rgba(${rgb},${dark?0.15:0.10})`,
    borderWidth:2, pointRadius:4, pointHoverRadius:7,
    pointBackgroundColor:color, pointBorderColor:dark?'#0d1b24':'#ffffff', pointBorderWidth:2,
    fill:true, tension:0.42,
  }
}
function getMonthLabels(n) {
  const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], now=new Date()
  return Array.from({length:n},(_,i)=>{ const d=new Date(now.getFullYear(),now.getMonth()-(n-1-i),1); return MONTHS[d.getMonth()] })
}

//  Build the donut charts 
function buildDonutChart() {
  if (donutChart) { donutChart.destroy(); donutChart=null }
  if (!donutCanvas.value || !window.Chart) return
  const data = stageColorsList.map(sc => analyticsStats.value.stageCounts?.[sc.key]||0)
  const dark = isDark()
  donutChart = new window.Chart(donutCanvas.value, {
    type:'doughnut',
    data:{ labels:stageColorsList.map(sc=>sc.l), 
    datasets:[{ data, backgroundColor:stageColorsList.map(sc=>sc.c), borderWidth:2, borderColor:dark?'#0d1b24':'#ffffff', hoverOffset:6 }] },
    options:{
      responsive:true, maintainAspectRatio:false, cutout:'65%',
      plugins:{ legend:{display:false}, tooltip:{ ...chartTheme().tooltip, borderWidth:1, padding:10, cornerRadius:10, displayColors:false,
        callbacks:{ title:i=>i[0].label, label:item=>{ const tot=data.reduce((a,b)=>a+b,0); 
        return ` ${item.parsed} scans (${tot>0?Math.round(item.parsed/tot*100):0}%)` } } } }
    }
  })
}

function buildWeekChart() {
  if (weekChart) { weekChart.destroy(); weekChart=null }
  if (!weekCanvas.value || !window.Chart) return
  const week = analyticsStats.value.weekActivityMatrix[weekOffset.value] || []
   // Create new line chart with weekday labels and scan counts
  weekChart = new window.Chart(weekCanvas.value, {
    type:'line',
    data:{ labels:week.map(d=>d.label), datasets:[lineDataset(week.map(d=>d.count),'#1D9E75')] },
    options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false},
    tooltip:makeTooltip('Scans')}, scales:baseScales(), interaction:{mode:'index',intersect:false} }
  })
}

function buildMonthChart() {
  if (monthChart) { monthChart.destroy(); monthChart=null }
  if (!monthCanvas.value || !window.Chart) return
   // Number of months to display 
  const n    = monthRange.value
  const full = analyticsStats.value.monthlyData[monthMetric.value] || new Array(12).fill(0)
  const lbl  = {scans:'Scans',confidence:'Confidence %',reports:'Reports'}[monthMetric.value]
   // Create new line chart showing only the last 'n' months of data
  monthChart = new window.Chart(monthCanvas.value, {
    type:'line',
    data:{ labels:getMonthLabels(n), datasets:[lineDataset(full.slice(full.length-n),'#378ADD')] },
    options:{ responsive:true, maintainAspectRatio:false, 
    plugins:{legend:{display:false},tooltip:makeTooltip(lbl)}, 
    scales:baseScales(), interaction:{mode:'index',intersect:false} }
  })
}

function refreshWeekChart()  { nextTick(buildWeekChart)  }
function refreshMonthChart() { nextTick(buildMonthChart) }

async function handleDownloadReport(scan) {
  await downloadReport({
    scanId:      scan._id,
    scanLabel:   scan.scanId,
    accessToken: auth.accessToken,
    toast,
  })
}


//  Upload 
async function runScan() {
  if (!file.value||scanning.value) return
  if (!validatePatientForm()) return
  scanning.value=true; uploadError.value=''; uploadResult.value=null
  try {
    const scan   = await scanService.uploadScan({ file:file.value, hasPatient:hasPatient.value, patient:hasPatient.value?patient.value:null, gradCamEnabled:opts.value.gradcam, reportEnabled:opts.value.report })
    toast.info('MRI uploaded. Running AI analysis…',3000)
    const result = await scanService.analyseScan(scan._id)
    uploadResult.value=result
    const stage=result.analysis?.predictedClass?STAGE_LABELS[result.analysis.predictedClass]||result.analysis.predictedClass:null
    toast.success(stage?`Analysis complete — ${stage} (${Math.round(result.analysis.confidence*100)}% confidence).`:'MRI scan analysed successfully.')
    if (opts.value.report&&result.scan?.reportUrl) toast.info('PDF report generated and ready to download.',5000)
    await fetchRecentScans()
  } catch(err) { const msg=err.response?.data?.message||'Analysis failed. Please try again.'; uploadError.value=msg; toast.error(msg) }
  finally { scanning.value=false }
}

async function rescanScan(scanId) {
  if (rescanningId.value) return
  rescanningId.value=scanId
  try { await scanService.analyseScan(scanId); await fetchRecentScans() }
  catch(err) { console.error('[Re-scan]',err) }
  finally { rescanningId.value=null }
}

//  Data fetching 
async function fetchRecentScans() {
  if (!auth.isLoggedIn) return
  try { const s=await scanService.getAllScans(); allScans.value=s; recentScans.value=s.slice(0,5) }
  catch(_) {}
}

async function loadHistory() {
  tab.value='history'; historyLoading.value=true
  try { allScans.value=await scanService.getAllScans() }
  finally { historyLoading.value=false }
}

async function loadReports() {
  tab.value='reports'
  if (allScans.value.length===0) { historyLoading.value=true; try{allScans.value=await scanService.getAllScans()}finally{historyLoading.value=false} }
}

//  Analytics — builds all chart data from allScans 
async function loadAnalytics() {
  tab.value='analytics'
  if (!auth.isLoggedIn) return
  analyticsLoading.value=true
  try {
    if (allScans.value.length===0) allScans.value = await scanService.getAllScans()
    const scans=allScans.value, completed=scans.filter(s=>s.status==='complete'), now=new Date()

    // Stage counts
    const stageCounts={NonDemented:0,VeryMildDemented:0,MildDemented:0,ModerateDemented:0}
    completed.forEach(s=>{const c=s.analysisId?.predictedClass;if(c&&stageCounts[c]!==undefined)stageCounts[c]++})

    // Avg confidence
    const confs=completed.map(s=>s.analysisId?.confidence).filter(Boolean)
    const avgConfidence=confs.length?Math.round(confs.reduce((a,b)=>a+b,0)/confs.length*100):null

    // This month count
    const thisMonth=scans.filter(s=>{const d=new Date(s.createdAt);return d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear()}).length

    // 4-week activity matrix
    const DAY_LABELS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
    const weekActivityMatrix=Array.from({length:4},(_,wk)=>{
      const dayOfWeek=now.getDay()===0?6:now.getDay()-1
      const monday=new Date(now); monday.setDate(now.getDate()-dayOfWeek-wk*7)
      return DAY_LABELS.map((label,di)=>{
        const target=new Date(monday); target.setDate(monday.getDate()+di)
        const tStr=target.toDateString()
        return{label,count:scans.filter(s=>new Date(s.createdAt).toDateString()===tStr).length}
      })
    })

    // 12-month rolling arrays
    const mScans=new Array(12).fill(0),mConf=new Array(12).fill(0),mConf_n=new Array(12).fill(0),mRep=new Array(12).fill(0)
    scans.forEach(s=>{
      const d=new Date(s.createdAt), diff=(now.getFullYear()-d.getFullYear())*12+(now.getMonth()-d.getMonth())
      if(diff>=0&&diff<12){ const idx=11-diff; mScans[idx]++; if(s.analysisId?.confidence){mConf[idx]+=Math.round(s.analysisId.confidence*100);mConf_n[idx]++} if(s.reportUrl)mRep[idx]++ }
    })

    analyticsStats.value={
      total:scans.length, withReport:scans.filter(s=>s.reportUrl).length, thisMonth, avgConfidence, stageCounts, weekActivityMatrix,
      monthlyData:{ scans:mScans, confidence:mConf_n.map((n,i)=>n>0?Math.round(mConf[i]/n):0), reports:mRep }
    }
  } catch(err) { console.error('[Analytics]',err); toast.error('Failed to load analytics.') }
  finally {
    analyticsLoading.value=false
    await nextTick()
    buildDonutChart(); buildWeekChart(); buildMonthChart()
  }
}

onMounted(fetchRecentScans)
</script>

