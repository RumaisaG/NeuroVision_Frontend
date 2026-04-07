<template>
  <div id="page-dashboard">
    <div class="dash-layout">

      <!-- ══ SIDEBAR ══ -->
      <aside class="sidebar">
        <div class="sb-label">Navigation</div>
        <div class="sb-item" @click="$emit('back')">
          <svg class="sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke-width="1.5"/><circle cx="12" cy="12" r="3"/></svg>
          Dashboard
        </div>
        <div class="sb-item active">
          <svg class="sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="4" width="18" height="18" rx="2" stroke-width="1.5"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="2" x2="9" y2="6"/><line x1="15" y1="2" x2="15" y2="6"/></svg>
          Scan Detail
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

      <!-- ══ MAIN ══ -->
      <div class="dash-main">

        <!-- Loading -->
        <div class="sv-loading" v-if="loading">
          <svg viewBox="0 0 120 120" fill="none" width="46" height="46" class="sv-brain-spin">
            <path d="M60 18C44 17 29 27 21 42C13 57 15 75 25 88C34 99 47 105 60 107" fill="#91C4C3" opacity=".7"/>
            <path d="M60 18C76 17 91 27 99 42C107 57 105 75 95 88C86 99 73 105 60 107" fill="#B4DEBD" opacity=".7"/>
          </svg>
          <span>Loading scan…</span>
        </div>

        <!-- Fetch error -->
        <div class="panel sv-error-row" v-else-if="fetchError">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span>{{ fetchError }}</span>
          <button class="btn btn-ghost" style="margin-left:auto" @click="loadScan">Retry</button>
        </div>

        <template v-else-if="scan">

          <!-- Breadcrumb -->
          <div class="sv-crumb">
            <button class="sv-crumb-back" @click="$emit('back')">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
              Dashboard
            </button>
            <span class="sv-crumb-sep">/</span>
            <span class="sv-crumb-id">{{ scan.scanId }}</span>
            
          </div>

          <!-- ══ ROW 1 — Scan Info + MRI Preview (strict grid, equal height) ══ -->
          <div class="sv-grid-top">

            <!-- Scan Info card -->
            <div class="panel sv-card-info">
              <div class="panel-ttl">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                Scan Info
              </div>
              <div class="sv-kv-list">
                <div class="sv-kv"><span class="sv-k">Scan ID</span><span class="sv-v sv-mono">{{ scan.scanId }}</span></div>
                <div class="sv-kv"><span class="sv-k">Date</span><span class="sv-v">{{ formatDate(scan.createdAt) }}</span></div>
                <div class="sv-kv"><span class="sv-k">File</span><span class="sv-v sv-ellipsis">{{ scan.originalFilename }}</span></div>
                <div class="sv-kv"><span class="sv-k">Format</span><span class="sv-v"><span class="sv-fmt">{{ (scan.fileFormat||'MRI').replace('.','').toUpperCase() }}</span></span></div>
                <div class="sv-kv"><span class="sv-k">Status</span><span class="sv-v"><span class="badge" :class="statusBadgeClass">{{ scan.status }}</span></span></div>
              </div>

              <div class="sv-divider"></div>

              <div class="panel-ttl" style="margin-bottom:12px">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                Patient
              </div>
              <template v-if="scan.hasPatient && scan.patient?.fullName">
                <div class="sv-patient">
                  <div class="sv-pat-av">{{ scan.patient.fullName.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase() }}</div>
                  <div class="sv-pat-body">
                    <div class="sv-pat-name">{{ scan.patient.fullName }}</div>
                    <div class="sv-pat-sub">{{ scan.patient.age }}y · {{ scan.patient.gender }}<template v-if="scan.patient.patientId"> · <span class="sv-mono">{{ scan.patient.patientId }}</span></template></div>
                    <div class="sv-pat-notes" v-if="scan.patient.notes">{{ scan.patient.notes }}</div>
                  </div>
                </div>
              </template>
              <div v-else class="anon-chip" style="margin:0">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 3-3 3"/><circle cx="12" cy="17" r=".5" fill="currentColor"/></svg>
                Anonymous scan
              </div>
            </div>

            <!-- MRI viewer card -->
            <div class="panel sv-card-mri">
              <div class="panel-ttl">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
                MRI Preview
                <div class="sv-tabs" v-if="gradCamSrc">
                  <button :class="['sv-tab', {active: imgView==='mri'}]"     @click="imgView='mri'">Original</button>
                  <button :class="['sv-tab', {active: imgView==='gradcam'}]" @click="imgView='gradcam'">Grad-CAM</button>
                </div>
              </div>
              <div class="sv-mri-viewport" :class="{zoomable: !!mriDisplaySrc}" @click="mriDisplaySrc && (lightboxOpen=true)">
                <img v-if="mriDisplaySrc" :src="mriDisplaySrc" :class="['sv-mri-img',{'sv-gc-tint':imgView==='gradcam'}]" alt="MRI" @error="mriError=true"/>
                <div v-else class="sv-mri-ph">
                  <svg viewBox="0 0 120 100" width="56" fill="none" opacity=".15">
                    <path d="M60 8C42 7 25 19 17 36C9 53 11 73 22 86C33 98 47 103 60 103" fill="#91C4C3"/>
                    <path d="M60 8C78 7 95 19 103 36C111 53 109 73 98 86C87 98 73 103 60 103" fill="#B4DEBD"/>
                    <line x1="60" y1="9" x2="60" y2="103" stroke="#3a6070" stroke-width="1" stroke-dasharray="3 3"/>
                  </svg>
                  <span>Preview not available</span>
                </div>
                <div class="sv-zoom-hint" v-if="mriDisplaySrc">
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                  Enlarge
                </div>
              </div>
              <div class="sv-gc-legend" v-if="imgView==='gradcam' && gradCamSrc">
                <div class="sv-gc-bar"></div>
                <div class="sv-gc-bar-labels"><span>Low</span><span>High activation</span></div>
              </div>
            </div>
          </div>

          <!-- Pending / Processing -->
          <div class="panel sv-status-banner" v-if="['pending','processing'].includes(scan.status)">
            <div class="scan-pulse">
              <svg viewBox="0 0 120 120" fill="none" width="52" height="52">
                <path d="M60 18C44 17 29 27 21 42C13 57 15 75 25 88C34 99 47 105 60 107" fill="#91C4C3" opacity=".8"/>
                <path d="M60 18C76 17 91 27 99 42C107 57 105 75 95 88C86 99 73 105 60 107" fill="#B4DEBD" opacity=".8"/>
                <rect x="15" y="60" width="90" height="2" fill="rgba(145,196,195,.8)" rx="1">
                  <animateTransform attributeName="transform" type="translate" from="0,-50" to="0,50" dur="2s" repeatCount="indefinite"/>
                  <animate attributeName="opacity" values="1;0" dur="2s" repeatCount="indefinite"/>
                </rect>
              </svg>
            </div>
            <div class="sv-status-text">
              <div class="sv-status-title">Analysis in progress</div>
              <div class="sv-status-sub">Your MRI is being processed by the AI model. This typically takes 15–30 seconds.</div>
            </div>
            <div class="scan-progress" style="width:130px;flex-shrink:0"><div class="scan-progress-fill"></div></div>
            <button class="btn btn-ghost" style="flex-shrink:0" @click="loadScan">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
              Refresh
            </button>
          </div>

          <!-- Failed -->
          <div class="panel sv-fail-banner" v-if="scan.status==='failed'">
            <div class="sv-fail-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            </div>
            <div class="sv-status-text">
              <div class="sv-fail-title">Analysis failed</div>
              <div class="sv-status-sub">Possible reasons: unsupported file format, insufficient resolution, or the ML service was unavailable.</div>
            </div>
            <button class="btn btn-ghost" style="flex-shrink:0" :disabled="retrying" @click="retryScan">
              <span class="btn-spinner" v-if="retrying" style="border-color:var(--border);border-top-color:var(--primary)"></span>
              <template v-else>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                Retry
              </template>
            </button>
          </div>

          <!-- ══ COMPLETE ══ -->
          <template v-if="scan.status==='complete' && analysis">

            <!-- ══ ROW 2 — Prediction + Probabilities ══ -->
            <div class="sv-grid-results">

              <!-- Prediction -->
              <div class="panel sv-card-result">
                <div class="panel-ttl">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  Prediction Result
                 
                </div>
                <div class="res-stage" :class="stageAccent">
                  <div class="res-stage-name">{{ stageLabel }}</div>
                  <div class="res-conf">Confidence — {{ Math.round(analysis.confidence * 100) }}%</div>
                  <div class="conf-bar"><div class="conf-fill" :style="{width:(analysis.confidence*100)+'%'}"></div></div>
                </div>
                <p class="sv-stage-desc">{{ stageDesc }}</p>
              </div>

              <!-- Probabilities -->
              <div class="panel sv-card-prob">
                <div class="panel-ttl">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                  Probability Breakdown
                </div>
                <div class="prob-section" style="margin-top:6px">
                  <div class="prob-row" v-for="p in probRows" :key="p.key">
                    <span class="prob-lbl" :style="{fontWeight:p.key===analysis.predictedClass?'700':'400',color:p.key===analysis.predictedClass?'var(--text)':'var(--text-mid)'}">{{ p.label }}</span>
                    <div class="prob-bar-w">
                      <div class="prob-bar-f" :style="{width:p.pct+'%',background:p.color,opacity:p.key===analysis.predictedClass?1:0.5}"></div>
                    </div>
                    <span class="prob-val" :style="{color:p.color}">{{ p.pct }}%</span>
                  </div>
                </div>
              </div>
            </div>

          

            <!-- ══ ROW 3 — Clinical PDF Report -->
            <div class="panel sv-card-pdf">
              <div class="panel-ttl">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>
                Clinical PDF Report
              </div>

              <div v-if="scan.reportUrl" class="sv-pdf-file">
                <div class="sv-pdf-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                </div>
                <div class="sv-pdf-info">
                  <div class="sv-pdf-name">NeuroVision_Report_{{ scan.scanId }}.pdf</div>
                  <div class="sv-pdf-date">Generated {{ formatDate(scan.reportGeneratedAt) }}</div>
                </div>
                <div class="sv-pdf-btns">
                 <button class="btn btn-primary" @click="handleDownloadReport">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    Download
                </button>
                </div>
              </div>

              <div v-else class="sv-pdf-empty">
                <div class="sv-pdf-empty-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                </div>
                <div>
                  <div class="sv-pdf-empty-title">No report generated</div>
                  <div class="sv-pdf-empty-sub">
                    <template v-if="scan.reportEnabled">Generation failed — click to retry.</template>
                    <template v-else>Generate a full clinical PDF with classification result, probability breakdown and recommendations.</template>
                  </div>
                </div>
                <button
                  class="btn btn-ghost"
                  style="font-size:12.5px"
                  :disabled="generatingPdf"
                  @click="requestReportGeneration"
                >
                  <span class="btn-spinner" v-if="generatingPdf" style="border-color:var(--border);border-top-color:var(--primary)"></span>
                  <template v-else>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                    Generate
                  </template>
                </button>
              </div>

              <div class="sv-generating sv-pdf-progress" v-if="generatingPdf">
                <span class="btn-spinner" style="border-color:var(--border);border-top-color:var(--primary);width:11px;height:11px"></span>
                Generating with Gemini…
              </div>
              <div class="upload-error" style="margin-top:10px" v-if="pdfError">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                {{ pdfError }}
              </div>

              <div class="sv-pdf-tags">
                <span class="sv-tag">Classification</span>
                <span class="sv-tag">Confidence</span>
                <span class="sv-tag">Probabilities</span>
                <span class="sv-tag">Grad-CAM notes</span>
                <span class="sv-tag">Recommendations</span>
              </div>
            </div>

          </template><!-- /complete -->
          <!-- ══ CHATBOT ══ -->
          <div class="panel sv-chat-panel" v-if="scan.status==='complete' && analysis">
            <div class="panel-ttl">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              Ask NeuroVision AI
              <span class="sv-ai-chip">Gemini · AI</span>
              <div class="sv-gemini-pill on">
                <span class="sv-o-dot"></span>Online
              </div>
            </div>
 
 
 
            <!-- Chat thread — styled like image 2 -->
            <div class="sv-thread" ref="chatEl">
 
              <div
                v-for="(msg, i) in chatMessages"
                :key="i"
                :class="['sv-msg-row', msg.role]"
              >
                <!-- Assistant avatar (left side) -->
                <div class="sv-av-bot" v-if="msg.role==='assistant'">
                  <svg width="13" height="13" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke="currentColor" stroke-width="1.4" opacity=".8"/><path d="M4.5 9 Q6.5 5.5 9 9 Q11.5 12.5 13.5 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>
                </div>
 
                <!-- Bubble -->
                <div :class="['sv-bubble', msg.role]" v-html="msg.html || msg.content"></div>
 
                <!-- User avatar (right side) -->
                <div class="sv-av-user" v-if="msg.role==='user'">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </div>
              </div>
 
              <!-- Typing indicator -->
              <div class="sv-msg-row assistant" v-if="chatLoading">
                <div class="sv-av-bot">
                  <svg width="13" height="13" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke="currentColor" stroke-width="1.4" opacity=".8"/><path d="M4.5 9 Q6.5 5.5 9 9 Q11.5 12.5 13.5 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>
                </div>
                <div class="sv-bubble assistant sv-typing">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
 
            <!-- Suggested questions -->
            <div class="sv-suggestions" v-if="chatMessages.length <= 1 && !chatLoading">
              <div class="sv-sug-label">Suggested questions</div>
              <div class="sv-sug-pills">
                <button class="sv-sug-pill" v-for="q in suggestedQuestions" :key="q" @click="sendMessage(q)">{{ q }}</button>
              </div>
            </div>
 
            <!-- Input bar — styled like image 2 -->
            <div class="sv-input-bar">
              <input
                class="sv-input"
                v-model="chatInput"
                placeholder="Ask about this scan, the report, or Alzheimer's stages…"
                @keydown.enter.prevent="sendMessage(chatInput)"
              />
              <button class="sv-send" :disabled="!chatInput.trim() || chatLoading" @click="sendMessage(chatInput)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              </button>
            </div>
 
            <div class="sv-chat-note">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              AI responses are grounded in this scan's data. Always verify clinical decisions with a qualified specialist.
            </div>
          </div>

          <!-- Action row -->
          <div class="recent-hdr">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <button class="btn btn-ghost" @click="$emit('back')">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
                Back to Dashboard
              </button>
              <button class="btn btn-ghost" v-if="['failed','processing'].includes(scan.status)" :disabled="retrying" @click="retryScan">
                <span class="btn-spinner" v-if="retrying" style="border-color:var(--border);border-top-color:var(--primary)"></span>
                <template v-else>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                  Re-run Analysis
                </template>
              </button>
            </div>
            <button class="btn btn-ghost sv-delete-btn" @click="confirmDelete=true">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
              Delete Scan
            </button>
          </div>

        </template>
      </div>
    </div>

        <!-- ══ DELETE CONFIRM POPUP ══ -->
    <Transition name="nv-backdrop-fade">
      <div v-if="confirmDelete" class="nv-popup-backdrop" @click.self="confirmDelete=false">
        <Transition name="nv-popup-pop">
          <div v-if="confirmDelete" class="nv-popup" @click.stop>
            <!-- Close X -->
            <button class="nv-popup-x" @click="confirmDelete=false">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <line x1="1" y1="1" x2="11" y2="11"/><line x1="11" y1="1" x2="1" y2="11"/>
              </svg>
            </button>
            <!-- Icon -->
            <div class="nv-popup-icon nv-popup-icon--danger">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" class="nv-icon-circle--danger" stroke-width="1.5"/>
                <polyline points="3 6 5 6 21 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M10 11v6M14 11v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
            </div>
            <!-- Text -->
            <div class="nv-popup-body">
              <div class="nv-popup-title">Delete this scan?</div>
              <div class="nv-popup-msg">This permanently removes the scan, analysis, and any generated report. This action cannot be undone.</div>
            </div>
            <!-- Buttons -->
            <div class="nv-popup-btns">
              <button class="nv-btn nv-btn-ghost" @click="confirmDelete=false">Cancel</button>
              <button class="nv-btn nv-btn-danger" :disabled="deleting" @click="deleteScan">
                <span class="nv-btn-spinner" v-if="deleting"></span>
                <template v-else>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                  Delete
                </template>
              </button>
            </div>
            <!-- Progress bar (danger colour, no auto-dismiss — just decorative) -->
            <div class="nv-popup-bar nv-popup-bar--danger"></div>
          </div>
        </Transition>
      </div>
    </Transition>
 
    <!-- ══ SUCCESS TOAST (after delete navigates away, shown briefly) ══ -->
    <Transition name="nv-backdrop-fade">
      <div v-if="showDeletedToast" class="nv-popup-backdrop nv-backdrop-ptr">
        <Transition name="nv-popup-pop">
          <div v-if="showDeletedToast" class="nv-popup" @click.stop>
            <button class="nv-popup-x" @click="showDeletedToast=false">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <line x1="1" y1="1" x2="11" y2="11"/><line x1="11" y1="1" x2="1" y2="11"/>
              </svg>
            </button>
            <div class="nv-popup-icon nv-popup-icon--success">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" class="nv-icon-circle--success" stroke-width="1.5"/>
                <polyline points="7 12.5 10.5 16 17 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="nv-popup-body">
              <div class="nv-popup-title">Scan deleted</div>
              <div class="nv-popup-msg">The scan and all associated data have been permanently removed.</div>
            </div>
            <div class="nv-popup-btns">
              <button class="nv-btn nv-btn-ghost" @click="showDeletedToast=false">Dismiss</button>
            </div>
            <div class="nv-popup-bar nv-popup-bar--success">
              <div class="nv-popup-bar-fill" style="animation-duration:2600ms"></div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
 
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useAuthStore } from '../stores/index'
import { scanService, chatService } from '../services/scan'
import { useToast } from '../composables/useToast'
import '@assets/styles/scanDetail.css'

const props = defineProps({ scanId: { type: String, required: true } })
const emit  = defineEmits(['back', 'deleted', 'goProfile'])
 
const auth    = useAuthStore()
 
const scan          = ref(null)
const analysis      = ref(null)
const loading       = ref(true)
const fetchError    = ref('')
const retrying      = ref(false)
const deleting      = ref(false)
const confirmDelete = ref(false)
const lightboxOpen  = ref(false)
const mriError      = ref(false)
const imgView       = ref('mri')
const generatingPdf    = ref(false)
const pdfError         = ref('')
const showDeletedToast = ref(false)
const chatMessages  = ref([{ role: 'assistant', content: 'Hi — I\'ve loaded this scan\'s report. Ask me anything about the prediction, Grad-CAM, the PDF report, or what the Alzheimer\'s stage means.' }])
const chatInput     = ref('')
const chatLoading   = ref(false)
const chatAttempted = ref(false)
const chatEl        = ref(null)
const toast = useToast()
import { downloadReport } from '../utils/downloadReport'

const suggestedQuestions = [
  'What does this stage mean?',
  'How confident is the model?',
  'What does the Grad-CAM show?',
  'What are the next clinical steps?',
  'What does the PDF report contain?'
]
 
const userInitials = computed(() => {
  const u = auth.currentUser
  return u ? ((u.firstName?.[0]||'') + (u.lastName?.[0]||'')).toUpperCase() : 'U'
})
 
const mriSrc = computed(() => scan.value?.publicUrl || null)
 
const gradCamSrc = computed(() => analysis.value?.gradCamUrl || null)
 
const mriDisplaySrc = computed(() => {
  if (mriError.value) return null
  return imgView.value === 'gradcam' && gradCamSrc.value ? gradCamSrc.value : mriSrc.value
})
 
const STAGE_META = {
  NonDemented:      { label:'Non-Demented',     cls:'bg-green',  color:'#B4DEBD', desc:'No significant Alzheimer\'s indicators detected. Brain structure appears within normal parameters.' },
  VeryMildDemented: { label:'Very Mild',         cls:'bg-yellow', color:'#91C4C3', desc:'Very mild cognitive changes detected. Early-stage markers may be present in memory-related regions.' },
  MildDemented:     { label:'Mild Demented',     cls:'bg-orange', color:'#80A1BA', desc:'Mild cognitive impairment detected. Noticeable changes in memory, language, or reasoning may be present.' },
  ModerateDemented: { label:'Moderate Demented', cls:'bg-red',    color:'#e07a5a', desc:'Moderate dementia indicators detected. Significant cognitive decline present. Immediate specialist review is advised.' }
}
 
const stageLabel  = computed(() => STAGE_META[analysis.value?.predictedClass]?.label || analysis.value?.predictedClass || '—')
const stageAccent = computed(() => STAGE_META[analysis.value?.predictedClass]?.cls   || '')
const stageDesc   = computed(() => STAGE_META[analysis.value?.predictedClass]?.desc  || '')
 
const statusBadgeClass = computed(() => ({
  'bg-yellow': ['pending','processing'].includes(scan.value?.status),
  'bg-green':  scan.value?.status === 'complete',
  'bg-red':    scan.value?.status === 'failed'
}))
 
const probRows = computed(() => {
  if (!analysis.value?.probabilities) return []
  return Object.entries(analysis.value.probabilities)
    .map(([key,val]) => ({ key, label: STAGE_META[key]?.label||key, color: STAGE_META[key]?.color||'#91C4C3', pct: Math.round(val*100*10)/10 }))
    .sort((a,b) => b.pct - a.pct)
})


async function loadScan() {
  loading.value    = true
  fetchError.value = ''
  try {
    const doc = await scanService.getScanById(props.scanId)
    scan.value = doc
    if (doc.analysisId && typeof doc.analysisId === 'object') analysis.value = doc.analysisId
  } catch (err) {
    fetchError.value = err.response?.data?.message || 'Failed to load scan.'
  } finally {
    loading.value = false
  }
}
 
async function retryScan() {
  retrying.value = true
  toast.info('Re-running analysis…', 2500)
  try {
    const r = await scanService.analyseScan(props.scanId)
    scan.value = r.scan; analysis.value = r.analysis
    reportText.value = ''; pdfError.value = ''
    toast.success('Analysis complete.')
    generateAISummary()
  } catch (err) {
    toast.error(err.response?.data?.message || 'Analysis failed. Please try again.')
    console.error('[Retry]', err)
  } finally { retrying.value = false }
}
 
async function deleteScan() {
  deleting.value = true
  try {
    await scanService.deleteScan(props.scanId)
    emit('deleted')
    emit('back')
  } catch (err) {
    toast.error('Failed to delete scan. Please try again.')
    console.error('[Delete]', err)
  } finally { deleting.value = false; confirmDelete.value = false }
}
 
async function requestReportGeneration() {
  generatingPdf.value = true; pdfError.value = ''
  toast.info('Generating PDF report with Gemini AI…', 3000)
  try {
    const r = await scanService.generateReport(props.scanId)
    scan.value = { ...scan.value, reportUrl: r.reportUrl, reportEnabled: true, reportGeneratedAt: r.generatedAt }
    toast.success('PDF report generated and ready to download.')
  } catch (err) {
    if (err.response?.status === 429) {
      pdfError.value = 'Gemini AI quota reached. Please try again tomorrow.'
      toast.warning('Gemini daily quota reached. Try again tomorrow.', 5000)
    } else {
      pdfError.value = err.response?.data?.message || 'Failed to generate report.'
      toast.error('Failed to generate PDF report.')
    }
  } finally { generatingPdf.value = false }
}
 
async function sendMessage(text) {
  const msg = (text||'').trim()
  if (!msg || chatLoading.value) return
  chatInput.value = ''; chatAttempted.value = true
  chatMessages.value.push({ role:'user', content: msg })
  await scrollChat()
  chatLoading.value = true; await scrollChat()
  const history = chatMessages.value.slice(1,-1).map(m=>({role:m.role,content:m.content}))
  try {
    const reply = await chatService.sendMessage(props.scanId, msg, history)
    chatMessages.value.push({ role:'assistant', content: reply })
  } catch (err) {
    if (err.response?.status === 429) {
      chatMessages.value.push({ role:'assistant', content:'The AI quota has been reached for today. Please try again tomorrow.' })
    } else {
      chatMessages.value.push({ role:'assistant', content:'Something went wrong. Please try again.' })
    }
  } finally { chatLoading.value = false; await scrollChat() }
}
 
async function scrollChat() { await nextTick(); if (chatEl.value) chatEl.value.scrollTop = chatEl.value.scrollHeight }
 
function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
}
async function handleDownloadReport() {
  if (!scan.value?.reportUrl) return
  await downloadReport({
    scanId:      props.scanId,          
    scanLabel:   scan.value.scanId,    
    accessToken: auth.accessToken,
    toast,
  })
}
 
 
onMounted(loadScan)
</script>
 
