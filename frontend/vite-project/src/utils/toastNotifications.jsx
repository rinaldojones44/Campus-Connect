import { Info, TriangleAlert } from 'lucide-react'
import toast from 'react-hot-toast'

export const showWarningToast = (message) => {
  toast(message, {
    icon: <TriangleAlert size={18} color="#D97706" aria-hidden="true" />,
    style: { borderLeft: '3px solid #D97706' },
  })
}

export const showInfoToast = (message, id) => {
  toast(message, {
    id,
    icon: <Info size={18} color="#2563EB" aria-hidden="true" />,
    style: { borderLeft: '3px solid #2563EB' },
  })
}
