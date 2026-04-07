/**
 * utils/downloadReport.js
 *
 * Fetches a PDF report from YOUR OWN Express backend (which proxies it from
 * Supabase), triggers a browser "Save to PC" download dialog, and shows
 * a toast notification on success or failure.
 *
 * The backend proxy approach avoids all CORS issues — the browser only ever
 * talks to localhost:3000 (same origin as the API), never directly to Supabase.
 */

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

/**
 * @param {object} opts
 * @param {string}  opts.scanId        MongoDB _id of the scan
 * @param {string}  [opts.scanLabel]   Human-readable scan ID for the filename
 * @param {string}  opts.accessToken   JWT access token (from auth.accessToken in Pinia)
 * @param {object}  opts.toast         useToast() return value
 */
export async function downloadReport({ scanId, scanLabel, accessToken, toast }) {
  const inProgressId = toast.info('Preparing report download…', 0)

  try {
    const url = `${API_BASE}/scans/${scanId}/report?token=${encodeURIComponent(accessToken)}`

    const response = await fetch(url, {
      method:      'GET',
      credentials: 'include',
    })

    if (!response.ok) {
      let message = `Server returned ${response.status}`
      try {
        const body = await response.json()
        if (body.message) message = body.message
      } catch (_) {}
      throw new Error(message)
    }

    // Guard against getting an HTML error page as a blob
    const contentType = response.headers.get('content-type') || ''
    if (!contentType.includes('application/pdf')) {
      const text = await response.text()
      console.error('[downloadReport] Unexpected content-type:', contentType, text.slice(0, 200))
      throw new Error('Server did not return a PDF file. Please try again.')
    }

    const blob      = await response.blob()
    const objectUrl = URL.createObjectURL(blob)
    const anchor    = document.createElement('a')
    anchor.href     = objectUrl
    anchor.download = `NeuroVision_Report_${scanLabel || scanId}.pdf`
    anchor.style.display = 'none'
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)

    // Revoke after a short delay so the browser has time to start the download
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)

    toast.dismiss(inProgressId)
    toast.success('Report downloaded successfully.', 5000)

  } catch (err) {
    console.error('[downloadReport]', err)
    toast.dismiss(inProgressId)
    toast.error(err.message || 'Failed to download report. Please try again.', 6000)
  }
}