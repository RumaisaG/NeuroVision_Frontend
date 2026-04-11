import api from './api'
import { trace } from "firebase/performance";
import { perf } from "../firebase";

export const scanService = {

  // Upload file, create Scan doc (status: pending) 
  async uploadScan({ file, hasPatient, patient, gradCamEnabled, reportEnabled }) {
    const uploadTrace = trace(perf, "scan_upload_time");
    uploadTrace.start(); // start measuring
    const form = new FormData()

    form.append('scan',           file)
    form.append('hasPatient',     hasPatient ? 'true' : 'false')
    form.append('gradCamEnabled', gradCamEnabled ? 'true' : 'false')
    form.append('reportEnabled',  reportEnabled  ? 'true' : 'false')

    if (hasPatient && patient) {
      form.append('fullName',  patient.fullName  || '')
      form.append('age',       String(patient.age || ''))
      form.append('gender',    patient.gender    || '')
      form.append('patientId', patient.patientId || '')
      form.append('notes',     patient.notes     || '')
    }

   
    const { data } = await api.post('/scans', form)
    uploadTrace.stop();
    return data.scan   
  },

  // Trigger ML analysis on an uploaded scan 
  async analyseScan(scanMongoId) {
    const inferenceTrace = trace(perf, "ai_inference_time");
    inferenceTrace.start();

    const { data } = await api.post('/scans/analyse', { scanId: scanMongoId })
    inferenceTrace.stop();
    return data   // { status, scan, analysis }
  },

  async getAllScans() {
    const getScansTrace = trace(perf, "api_get_scans");
    getScansTrace.start();
    const { data } = await api.get('/scans')
    getScansTrace.stop();
    return data.scans
  },

  async getScanById(id) {
    const { data } = await api.get(`/scans/${id}`)
    return data.scan
  },

  async deleteScan(id) {
    await api.delete(`/scans/${id}`)
  },

  // ── PDF Report 
  // Trigger (re)generation of the PDF report for a completed scan
  async generateReport(scanMongoId) {
    const reportTrace = trace(perf, "report_generation_time");
    reportTrace.start();
    const { data } = await api.post(`/scans/${scanMongoId}/report`)
    reportTrace.stop();
    return data   // { status, reportUrl, generatedAt }
  },

  // Build the authenticated download URL for the PDF
  // The backend streams it as application/pdf with Content-Disposition: attachment
  getReportDownloadUrl(scanMongoId) {
    return `${api.defaults.baseURL}/scans/${scanMongoId}/report`
  }
}

export const analysisService = {
  async getAnalysisByScanId(scanId) {
    const { data } = await api.get(`/analyses/scan/${scanId}`)
    return data.analysis
  },

  async getMyAnalyses() {
    const { data } = await api.get('/analyses')
    return data.analyses
  }
}

export const chatService = {
  // RAG chatbot — backend retrieves MongoDB scan context and queries Ollama
  async sendMessage(scanMongoId, message, history = []) {
    const { data } = await api.post(`/chat/${scanMongoId}`, { message, history })
    return data.reply  // plain string
  }
}