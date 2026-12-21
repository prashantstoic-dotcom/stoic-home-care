const fs = require('fs');
const f = 'app/page.tsx';
let s = fs.readFileSync(f, 'utf8');

const swaps = [
  ['>ICU Trained Staff</p>', '>Trained Staff</p>'],
  ['Every service is designed around patient comfort, clinical excellence, and family peace of mind.',
   'Every service is built around the patient\'s comfort and your family\'s peace of mind.'],
  ['Get hospital-grade care at home in 3 simple steps', 'Getting a trusted caretaker at home is easy — 3 simple steps'],
  ['>Request a Callback</h4>', '>Tell Us Your Need</h4>'],
  ['Fill out our quick form or call us directly. Our care coordinator connects with you within 60 minutes.',
   'Call or WhatsApp us, or fill the quick form. We get back to you within 60 minutes.'],
  ['>Clinical Assessment</h4>', '>We Suggest the Right Staff</h4>'],
  ['Our medical experts assess your specific needs and match you with the right ICU-trained professionals.',
   'We ask about the patient\'s condition and duty hours, then match a suitable attendant or nurse.'],
  ['>Care Starts at Home</h4>', '>Care Starts at Your Home</h4>'],
  ['We deliver equipment, and our verified nursing staff begins providing compassionate care at your home.',
   'Our verified staff reaches your home, and equipment is delivered if needed.'],
  // Why-us section: anchor for the "Why Us" nav link
  ['<section className="py-20 bg-gradient-to-br from-[#0f2240] to-[#1a3a6b]">',
   '<section id="why-us" className="scroll-mt-20 py-20 bg-gradient-to-br from-[#0f2240] to-[#1a3a6b]">'],
  ['>Dedicated to Your Health & Well-being</h2>', '>Care You Can Trust, Right at Home</h2>'],
  ['At Stoic Home Care, we go beyond medical treatment. Our holistic approach ensures emotional and physical well-being through enterprise-grade home care.',
   'At Stoic Home Care we send caring, verified people to look after your parents and patients — with the same respect we would want for our own family.'],
  // CTA banner
  ['>Ready for Hospital-Grade Care at Home?</h2>', '>Need a Caretaker for Your Family at Home?</h2>'],
  ['Our team is available 24/7. Call for emergencies or fill the form for scheduled services.',
   'Call or WhatsApp us — tell us what you need and we will guide you.'],
  ['<ClipboardList className="w-4 h-4 mr-2" /> Quick Enquiry', '<ClipboardList className="w-4 h-4 mr-2" /> Talk to Us'],
  ['>Request a Callback</h2>', '>We Will Call You Back</h2>'],
  ['>Emergency Contact</div>', '>Call Us</div>'],
  ['Available 24/7 – 365 days', 'Phone and WhatsApp, 7 days a week'],
  // JSON-LD
  ['"description": "Hospital-grade home care in Greater Noida – ICU setup, certified nursing, old age care, mother & baby care, and medical equipment rental."',
   '"description": "Patient attendants, elderly caretakers and trained home nurses for 12-hour and 24-hour duty in Noida & Greater Noida."'],
];

for (const [a, b] of swaps) {
  const n = s.split(a).length - 1;
  if (n !== 1) { console.log('SKIP (found ' + n + '):', a.slice(0, 70)); continue; }
  s = s.replace(a, () => b);
  console.log('ok  :', a.slice(0, 60));
}
fs.writeFileSync(f, s);
