
import { ref } from 'vue'

const toasts = ref([])
let nextId   = 1

/**
 * Add a toast.
 * @param {'success'|'error'|'warning'|'info'} type
 * @param {string} message
 * @param {number} [duration=4000]
 */
function addToast(type, message, duration = 4000) {
  const id = nextId++
  toasts.value.push({ id, type, message, removing: false })

  if (duration > 0) {
    setTimeout(() => dismissToast(id), duration)
  }

  return id
}

function dismissToast(id) {
  const t = toasts.value.find(t => t.id === id)
  if (!t) return
  // Trigger slide-out animation
  t.removing = true
  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }, 320)
}

export function useToast() {
  return {
    toasts,
    success: (msg, d) => addToast('success', msg, d),
    error:   (msg, d) => addToast('error',   msg, d),
    warning: (msg, d) => addToast('warning', msg, d),
    info:    (msg, d) => addToast('info',    msg, d),
    dismiss: dismissToast
  }
}