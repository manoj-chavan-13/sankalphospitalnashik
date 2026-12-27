# Sankalp Speciality Hospital website (React + Tailwind)

    npm install
    npm run dev            # local preview
    npm run build          # production site in dist/
    npm run build:single   # one self-contained HTML in dist-single/

Edit phones, doctors and hospital details in src/data.js. Page text and photos for the inner pages are in src/content.js and src/pages/.

## Confirm with the hospital before publishing
- Phone numbers (from sankalpspecialityhospital.com)
- Website address: the listing gives sankalphealthcare.com, a different domain
- Doctors, fees, qualifications, experience
- Statistics, ratings, NABH status, insurers, services (collected from directories)
- Medical information, patient rights, checklists and insurance steps (general text, needs a doctor's review)
- Replace stock photos with real ones, then set showDraftNote to false

The appointment form opens the visitor's email app; it has no server.

Pages: / (home), about, departments (+ one per department), doctors, facilities, patients, contact. Hash routing, so no server setup is needed.
