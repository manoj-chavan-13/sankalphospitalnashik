import { Baby, HeartPulse, Stethoscope } from 'lucide-react'

// Used only until the hospital sends real photos — see DoctorCard.jsx.
export const doctorGroupTheme = {
  Surgery: { gradient: 'from-[#1d3c9e] to-ink', icon: Stethoscope },
  Medicine: { gradient: 'from-brand to-[#14329e]', icon: HeartPulse },
  'Child & Mother': { gradient: 'from-sky to-brand', icon: Baby },
}
export const defaultDoctorTheme = { gradient: 'from-[#1d3c9e] to-ink', icon: Stethoscope }
