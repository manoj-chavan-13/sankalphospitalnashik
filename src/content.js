// Page content and photos for every page except Home.
// The medical text is general patient information. Ask the hospital's doctors to review it before publishing.
const u = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

// Free Unsplash stock photos. Replace with real hospital photos when you have them.
export const pic = {
  chart: u('1758691461990-03b49d969495'), smile: u('1631217868264-e5b90bb7e133'), elder: u('1758691462858-f1286e5daf40'),
  consult: u('1758691461957-474a7686e388'), xray: u('1758691462493-120a069304e6'), desk: u('1758691462651-611d730c5272'),
  nurses: u('1758575514475-2a84975db58e'), nurseElder: u('1765896387387-0538bc9f997e'), steth: u('1505751172876-fa1923c5c528'),
  team: u('1640876777002-badf6aee5bcc', 2000), surgery: u('1579684453423-f84349ef60b0', 2000), modernOT: u('1775947933085-30050ddad6b3', 2000),
  brightOT: u('1785688835731-324a926f6bba'), scrubsOT: u('1504439468489-c8920d796a29'), lights: u('1579684385127-1ef15d508118'),
  theatre: u('1551076805-e1869033e561', 2000), theatre2: u('1516549655169-df83a0774514'),
  leg: u('1649751361457-01d3a696c7e6'), kneeModel: u('1748407407936-2aeffd8428dd'), knee: u('1746842419697-03234f5ff03e'), crutches: u('1764407429253-bd0bdf036966'), walker: u('1773227055624-07b515ba87c5'),
  tinyHand: u('1582486225644-aeacf6aa0b1b'), feet: u('1510154221590-ff63e90a136f'), family: u('1637184572364-a231e8b4c716'), sleeping: u('1555252333-9f8e92e65df9'),
  bump: u('1457342813143-a1ae27448a82'), bump2: u('1711313530954-39421910bc82'), window: u('1704388159994-98f3889483e8'),
  pipette: u('1579165466949-3180a3d056d5'), tubes: u('1606206591513-adbfbdd7a177'), scope: u('1518152006812-edab29b069ac'), lab: u('1758685848543-5c8ba81bc822'),
  room: u('1778151270902-cb0ca572f2ee'), room2: u('1778151270682-15e0499454b3'), room3: u('1776104501597-a41695a9874f'), roomDesk: u('1710074213379-2a9c2653046a'),
  corridor: u('1777269749032-d8d458ae594d', 2000), lobby: u('1519494026892-80bbd2d6fd0d', 2000), ward: u('1538108149393-fbbd81895907'), drip: u('1516574187841-cb9cc2ca948b'),
}

export const deptContent = {
  orthopaedics: {
    photos: ['surgery', 'kneeModel', 'leg', 'crutches'],
    tagline: 'Getting you back on your feet.',
    lead: 'Joint pain, a fracture or a sports injury can stop ordinary life. The aim of orthopaedic care is simple: less pain, more movement and a safe return to what you enjoy.',
    about: 'Treatment usually starts with an examination and imaging. Many problems improve with medicines, physiotherapy or injections. Surgery is discussed when these are not enough, or when an injury needs to be fixed to heal well.',
    conditions: ['Knee and hip arthritis', 'Shoulder pain and stiffness', 'Ligament and meniscus tears', 'Back and neck pain', 'Slipped disc', 'Fractures and dislocations', 'Sports injuries', 'Limb length difference'],
    explain: ['Replaces worn joint surfaces to ease pain from advanced arthritis.', 'For a badly damaged or fractured shoulder that limits daily use.', 'Relieves pressure on nerves or stabilises the spine when needed.', 'Keyhole surgery to look inside a joint and repair it.', 'Repairs or protects damaged joint cartilage.', 'Plaster, plates, rods or screws to hold bone while it heals.', 'Gradual, staged correction of a shorter limb.', 'Assessment, rehabilitation and a planned return to sport.'],
    signs: ['Pain that lasts more than a few weeks', 'A joint that swells, locks or gives way', 'Difficulty climbing stairs or walking', 'Numbness or weakness in an arm or leg'],
    faqs: [['Do I always need surgery for knee pain?', 'No. Weight management, exercise, physiotherapy and medicines help many people. Surgery is considered when pain and stiffness continue despite these.'], ['How soon can I walk after a joint replacement?', 'Many patients begin walking with support within a day or two. Your surgeon will set the pace for your case.'], ['Is physiotherapy necessary after surgery?', 'Yes, it is a large part of recovery. Regular exercises restore strength and range of movement.']],
  },
  oncology: {
    photos: ['lights', 'scope', 'tubes', 'elder'],
    tagline: 'Clear answers, and support at every step.',
    lead: 'A cancer or blood disorder diagnosis raises many questions. Good care explains each one plainly and plans treatment around the person, not only the disease.',
    about: 'Diagnosis often needs a biopsy, blood tests and scans. Treatment may combine surgery, chemotherapy and radiation. Blood disorders such as thalassaemia and sickle cell disease need regular, long-term follow-up.',
    conditions: ['Breast cancer', 'Head and neck cancers', 'Digestive tract cancers', 'Gynaecological cancers', 'Leukaemia and lymphoma', 'Thalassaemia', 'Sickle cell disease', 'Unexplained lumps'],
    explain: ['Removal of a tumour, often with nearby tissue or lymph nodes.', 'Guidance on whether radiation treatment suits your case.', 'Medicines that act on cancer cells, given in planned cycles.', 'Replaces diseased marrow with healthy stem cells in selected patients.', 'Transfusions, iron control and regular monitoring.', 'Pain control, infection prevention and long-term follow-up.', 'A small tissue sample that confirms what a lump really is.'],
    signs: ['A new lump that does not go away', 'Unexplained weight loss or tiredness', 'Unusual bleeding', 'A sore or cough that persists for weeks'],
    faqs: [['Does every lump mean cancer?', 'No. Most lumps are harmless, but a new or growing one should be examined.'], ['Can I get a second opinion?', 'Yes. Bring your biopsy report, slides if available, and scans so they can be reviewed.'], ['What should I ask before chemotherapy?', 'Ask about the goal of treatment, the number of cycles, common side effects and when to call for help.']],
  },
  gastro: {
    photos: ['modernOT', 'consult', 'brightOT', 'drip'],
    tagline: 'Comfort starts with a healthy gut.',
    lead: 'From gallstones to weight-loss surgery, digestive care covers the stomach, intestines, liver, gallbladder and pancreas.',
    about: 'Many complaints settle with medicines and diet changes. When an operation is needed, keyhole (laparoscopic) methods can often mean smaller cuts and a quicker return home.',
    conditions: ['Gallstones', 'Hernia', 'Appendicitis', 'Acidity and reflux', 'Liver and bile duct disease', 'Piles, fissure and fistula', 'Obesity', 'Intestinal obstruction'],
    explain: ['Operations on the stomach, intestines, liver and bile ducts.', 'Keyhole surgery using a camera and fine instruments.', 'Weight-loss surgery for eligible patients, with diet follow-up.', 'Treatment that aims to close the tract while protecting muscle control.'],
    signs: ['Severe or repeated abdominal pain', 'Yellow eyes or skin', 'Blood in stool or black stool', 'Difficulty swallowing or persistent vomiting'],
    faqs: [['Is keyhole surgery right for everyone?', 'Not always. Your surgeon decides after looking at your condition, past operations and general health.'], ['Who can consider bariatric surgery?', 'It is considered for people with significant obesity, often with related conditions, after a full assessment.'], ['Do I need to fast before tests?', 'Many abdominal scans and procedures need fasting. You will be told how long when you book.']],
  },
  urology: {
    photos: ['theatre', 'smile', 'pipette', 'room'],
    tagline: 'Discreet, careful care for kidneys and bladder.',
    lead: 'Urology looks after the kidneys, ureters, bladder, urethra and the male reproductive organs.',
    about: 'Assessment may include urine and blood tests and an ultrasound. Where a procedure is needed, minimally invasive methods work through natural passages or very small cuts.',
    conditions: ['Kidney stones', 'Urinary infections', 'Enlarged prostate', 'Blood in urine', 'Bladder control problems', 'Urinary blockage'],
    explain: ['Procedures through small openings or natural passages.', 'Surgeon-controlled robotic instruments for selected operations. Ask about availability.'],
    signs: ['Sharp pain in the side or back', 'Burning or frequent urination', 'Blood in the urine', 'Being unable to pass urine (go to emergency)'],
    faqs: [['Do all kidney stones need a procedure?', 'No. Small stones often pass with fluids and medicines. Larger or blocking stones may need treatment.'], ['How much water should I drink?', 'It depends on your health. People with kidney or heart disease should follow their doctor’s limit.'], ['Is a urine infection serious?', 'Most settle with treatment. Fever with back pain needs prompt medical attention.']],
  },
  paediatrics: {
    photos: ['tinyHand', 'sleeping', 'family', 'feet'],
    tagline: 'Gentle care for growing lives.',
    lead: 'Children are not small adults. Their illnesses, medicines and fears need their own approach, from the first day of life through the teenage years.',
    about: 'Care covers routine check-ups, vaccination advice, feeding support, newborn care and surgery for children. Parents are included in every decision.',
    conditions: ['Fever and infections', 'Breathing difficulties', 'Feeding and growth concerns', 'Newborn jaundice', 'Premature birth', 'Childhood hernia', 'Birth differences needing surgery', 'Stomach pain'],
    explain: ['Everyday illness, growth and development checks.', 'Operations planned for a child’s size and needs.', 'Surgery for conditions present at or soon after birth.', 'Warmth, feeding, monitoring and support for newborns.', 'Practical help with breastfeeding for mother and baby.'],
    signs: ['A baby under three months with fever', 'Fast or difficult breathing', 'Refusing feeds or very few wet nappies', 'Unusual sleepiness or a fit'],
    faqs: [['When is fever an emergency?', 'Come at once for a baby under three months, a fit, breathing trouble, or a child who is hard to wake.'], ['What should I bring?', 'The vaccination card, earlier prescriptions and a note of when symptoms began.'], ['Can a lactation consultant help early?', 'Yes. Help in the first days often prevents pain and feeding problems.']],
  },
  plastic: {
    photos: ['scrubsOT', 'desk', 'chart', 'room2'],
    tagline: 'Restoring form, function and confidence.',
    lead: 'Plastic surgery repairs the effects of injury, burns, cancer surgery and birth differences. It also includes planned cosmetic procedures.',
    about: 'A consultation covers your goals, what is realistically possible, the recovery time and the risks. A good decision is an unhurried one.',
    conditions: ['Scars and wounds', 'Burn contractures', 'Facial injuries', 'Reconstruction after cancer surgery', 'Jaw shape concerns', 'Hair loss', 'Skin growths', 'Ageing changes'],
    explain: ['Changes the shape or balance of the jaw.', 'Treatments that soften visible signs of ageing.', 'Individual hair follicles moved to thinning areas.', 'Surgical treatment of skin growths, scars and lesions.'],
    signs: ['A scar that limits movement', 'A wound that will not heal', 'A skin spot that changes or bleeds', 'You want to discuss a cosmetic change'],
    faqs: [['Will there be a scar?', 'Any cut leaves a mark. Surgeons place and close incisions to make it as discreet as possible.'], ['How long before I see a hair transplant result?', 'Growth is gradual. Full results commonly take around a year.'], ['Is cosmetic surgery covered by insurance?', 'Usually not. Reconstructive surgery after injury or disease may be. Check your policy.']],
  },
  gynaecology: {
    photos: ['bump', 'family', 'bump2', 'window'],
    tagline: 'With you through every chapter.',
    lead: 'Care for women from adolescence to menopause, including pregnancy, delivery and the weeks that follow.',
    about: 'Regular antenatal visits track the health of mother and baby. Outside pregnancy, care covers periods, pelvic pain, fertility concerns and screening.',
    conditions: ['Pregnancy care', 'High-risk pregnancy', 'Irregular or heavy periods', 'Fibroids and cysts', 'PCOS', 'Pelvic pain', 'Menopause symptoms', 'Infections'],
    explain: ['Antenatal checks, delivery and care after birth.', 'Screening and treatment at every stage of life.', 'Advice on pregnancy planning, progress and birth.'],
    signs: ['A missed period with a positive test', 'Very heavy or irregular bleeding', 'Bleeding, severe pain or reduced baby movement in pregnancy (go to emergency)', 'Bleeding after menopause'],
    faqs: [['When should my first pregnancy visit be?', 'As soon as you know you are pregnant, ideally within the first 8 to 10 weeks.'], ['How often are antenatal visits?', 'Less frequent early on and more frequent near delivery. Your doctor will set the schedule.'], ['When should I have a cervical screening test?', 'Ask your gynaecologist. The interval depends on age and earlier results.']],
  },
}

export const symptoms = [['Knee, joint or back pain', 'orthopaedics'], ['A new lump', 'oncology'], ['Stomach pain or gallstones', 'gastro'], ['Burning urine or stones', 'urology'], ['My child is unwell', 'paediatrics'], ['Scar, burn or hair loss', 'plastic'], ['Pregnancy or periods', 'gynaecology']]

export const journey = [['Book a visit', 'Call or send a request. Say what is troubling you so you reach the right doctor.'], ['Meet your specialist', 'Bring old reports and medicines. Your doctor listens, examines and explains.'], ['Tests and a plan', 'Only the tests that help the decision, then options, benefits, risks and cost.'], ['Treatment and follow-up', 'Care on campus, clear discharge advice and a date to review your progress.']]
