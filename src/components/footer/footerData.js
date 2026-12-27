import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { hospital, tel } from '../../data'

export const mapLink =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Sankalp Speciality Hospital Mumbai Naka Nashik')

// Cards shown in the top contact grid of the footer.
export const footerContacts = [
  { icon: Phone, label: '24 hour helpline', value: hospital.phones[0], href: tel(hospital.phones[0]) },
  { icon: Mail, label: 'Write to us', value: hospital.email, href: 'mailto:' + hospital.email },
  { icon: MapPin, label: 'Visit us', value: 'Mumbai Naka, Nashik', href: mapLink },
  { icon: Clock, label: 'Emergency care', value: 'Open 24 hours, every day', href: tel(hospital.phones[1]) },
]

export const hospitalLinks = [['About', '/about'], ['Departments', '/departments'], ['Doctors', '/doctors'], ['Facilities', '/facilities'], ['Patients', '/patients'], ['Contact', '/contact']]
