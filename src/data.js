// EDIT HERE: every hospital detail on the site comes from this file.
export const hospital = {
  name: 'Sankalp Speciality Hospital',
  legal: 'Sankalp Speciality Healthcare Private Limited',
  address: 'Plot No. 8, Near Tupsakhare Lawns, Behind Chhan Hotel, Dhanvantari Marg, Mumbai Naka, Nashik, Maharashtra',
  email: 'sshplnasik@gmail.com',
  // Taken from sankalpspecialityhospital.com - CONFIRM with the hospital before going live.
  phones: ['0253 2996666', '0253 2995555'],
  mobile: '+91 98900 09242',
  // Set to false once the hospital has approved the content.
  showDraftNote: true,
}
export const tel = (n) => 'tel:' + (n.startsWith('0') ? '+91' + n.slice(1) : n).replace(/\s/g, '')

const u = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`
// Free Unsplash stock photos. Replace with real hospital photos when you have them.
export const img = {
  hero: u('1758691463582-11aea602cd4a', 1100),
  woman: u('1659353888906-adb3e0041693'),
  desk: u('1758691462651-611d730c5272'),
  man: u('1612349317150-e413f6a5b16d', 500),
  scrubs: u('1622253692010-333f2da6031d', 500),
  steth: u('1623854767648-e7bb8009f0db', 500),
  tablet: u('1758691463000-08b98131daf3', 1000),
  surgery: u('1579684453423-f84349ef60b0', 1100),
  theatre: u('1551076805-e1869033e561', 1100),
  child: u('1758691463080-30a990ef61bb', 1100),
  surgeons: u('1551601651-2a8555f1a136', 1100),
  team: u('1640876777002-badf6aee5bcc', 1100),
  light: u('1579684385127-1ef15d508118', 1100),
  theatre2: u('1516549655169-df83a0774514', 1100),
  room2: u('1778151270682-15e0499454b3'),
  room: u('1778151270902-cb0ca572f2ee', 900),
  lobby: u('1519494026892-80bbd2d6fd0d', 1200),
  ward: u('1538108149393-fbbd81895907', 900),
}

export const departments = [
  { slug: 'orthopaedics', pic: 'surgeons', doctors: ['Dr. Sachin Patil'], name: 'Orthopaedics & Joints', blurb: 'Bones, joints, spine and sports injuries.', items: ['Knee replacement', 'Shoulder replacement', 'Spine surgery', 'Arthroscopy', 'Cartilage surgery', 'Fracture & trauma care', 'Limb lengthening', 'Sports medicine'] },
  { slug: 'oncology', pic: 'team', doctors: ['Dr. Bhushan Nemade'], name: 'Oncology & Haematology', blurb: 'Cancer care and blood disorders.', items: ['Surgical oncology', 'Radiation oncology consultation', 'Chemotherapy', 'Bone marrow transplant', 'Thalassaemia care', 'Sickle cell care', 'Biopsies'] },
  { slug: 'gastro', pic: 'surgery', doctors: ['Dr. Harshad Mahatme'], name: 'Gastro & Bariatric', blurb: 'Digestive, liver and weight-loss surgery.', items: ['GI & hepatobiliary surgery', 'Advanced laparoscopy', 'Bariatric surgery', 'Fistula treatment'] },
  { slug: 'urology', pic: 'theatre2', doctors: [], name: 'Urology', blurb: 'Kidney and urinary tract procedures.', items: ['Minimally invasive urology', 'Robotic-assisted procedures'] },
  { slug: 'paediatrics', pic: 'child', doctors: ['Dr. Satish Kapadnis', 'Dr. Tripti Mahatme', 'Dr. Pravin Kale'], name: 'Paediatrics & Neonatal', blurb: 'From newborns to teenagers.', items: ['General paediatrics', 'Paediatric surgery', 'Neonatal surgery', 'Neonatal care', 'Lactation consultancy'] },
  { slug: 'plastic', pic: 'light', doctors: ['Dr. Ateesh Borole', 'Dr. Manpreet Juneja'], name: 'Plastic & Cosmetic', blurb: 'Reconstructive and aesthetic surgery.', items: ['Jaw reshaping', 'Anti-ageing treatments', 'FUE hair transplant', 'Dermatologic surgery'] },
  { slug: 'gynaecology', pic: 'desk', doctors: ['Dr. Kamlesh Lahamge'], name: 'Gynaecology & Obstetrics', blurb: "Maternity and women's health.", items: ['Maternity care', "Women's health", 'Obstetric consultation'] },
]
export const moreSpecialities = ['Thoracic surgery', 'ENT', 'Neurology', 'Cardiology', 'Pulmonology', 'Dermatology', 'Rheumatology', 'Endocrinology', 'Ophthalmology', 'Psychiatry', 'Radiology', 'Pathology', 'Anaesthesia', 'Pain management']

// Add photo: 'https://...' with the doctor's OWN picture. Never use a stock face for a named doctor.
export const doctors = [
  { name: 'Dr. Sachin Patil', role: 'Orthopaedic Surgeon', qual: 'MS (Orthopaedics)', exp: '20+', fee: '₹500', group: 'Surgery' },
  { name: 'Dr. Bhushan Nemade', role: 'Oncologist', qual: 'MBBS, MD (Radiation Onc.), PDCR', exp: '19+', fee: '₹700', group: 'Medicine' },
  { name: 'Dr. Harshad Mahatme', role: 'Gastro, Bariatric & Laparoscopic Surgeon', qual: 'MBBS, MS (Gen. Surgery), Fellowship', exp: '19+', fee: '₹300 – ₹600', group: 'Surgery' },
  { name: 'Dr. Satish Kapadnis', role: 'Paediatric Surgeon', qual: 'MBBS, MS (Gen. & Paed. Surgery)', exp: '22+', fee: '₹500', group: 'Child & Mother' },
  { name: 'Dr. Tripti Mahatme', role: 'Paediatrician & Lactation Consultant', qual: 'MBBS, DCH, DNB, Fellowship', exp: '15+', fee: '₹250', group: 'Child & Mother' },
  { name: 'Dr. Ateesh Borole', role: 'Plastic & Cosmetic Surgeon', qual: 'MBBS, MS, DNB, MCh, MNAMS', exp: '23+', fee: '₹700', group: 'Surgery' },
  { name: 'Dr. Manpreet Juneja', role: 'Plastic & Reconstructive Surgeon', qual: 'MBBS, MCh (Plastic Surgery)', exp: '23+', fee: '₹1,000 – ₹1,500', group: 'Surgery' },
  { name: 'Dr. Kamlesh Lahamge', role: 'Gynaecologist & Obstetrician', qual: 'MBBS, DNB (OBGYN)', group: 'Child & Mother' },
  { name: 'Dr. Pravin Kale', role: 'Paediatrician', qual: 'MBBS, MD (Paediatrics)', group: 'Child & Mother' },
]
export const insurers = ['ICICI Lombard', 'Aditya Birla Health', 'Bajaj Allianz', 'Care Health', 'Chola MS']
