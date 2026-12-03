export const events = [
  { d: '26', m: 'Jan', title: 'Republic Day Celebration', cat: 'Celebrations', color: 'bg-sun', desc: 'Flag hoisting, patriotic songs and a colourful parade by our little ones.', time: '9:30 AM', place: 'Main courtyard' },
  { d: '14', m: 'Feb', title: 'Parent–Teacher Meet', cat: 'Parents', color: 'bg-sky', desc: 'One-to-one conversations about your child’s progress and goals.', time: '10:00 AM – 1:00 PM', place: 'Classrooms' },
  { d: '27', m: 'Feb', title: 'Annual Day: “Little Stars”', cat: 'Celebrations', color: 'bg-blush', desc: 'Dance, drama and music performances by every class.', time: '5:00 PM', place: 'Auditorium' },
  { d: '14', m: 'Mar', title: 'Holi with Natural Colours', cat: 'Celebrations', color: 'bg-sage', desc: 'Safe, herbal colours, water play and festive snacks.', time: '10:30 AM', place: 'Garden' },
  { d: '08', m: 'Apr', title: 'Nature Walk & Planting Day', cat: 'Learning', color: 'bg-sage', desc: 'Children plant saplings and explore the garden with their teachers.', time: '9:30 AM', place: 'Garden' },
  { d: '20', m: 'Apr', title: 'Sports Day', cat: 'Learning', color: 'bg-sun', desc: 'Fun races, relay games and a medal for every participant.', time: '9:00 AM', place: 'Playground' },
  { d: '15', m: 'May', title: 'Graduation Day', cat: 'Celebrations', color: 'bg-blush', desc: 'A heartfelt send-off for our Bright Beginnings graduates.', time: '4:30 PM', place: 'Auditorium' },
  { d: '12', m: 'Jun', title: 'New Session Open House', cat: 'Parents', color: 'bg-sky', desc: 'Meet teachers, tour classrooms and join our welcome tea.', time: '11:00 AM', place: 'Campus' },
]
export const faqs = [
  { cat: 'Admissions', q: 'What age groups do you accept?', a: 'We welcome children from 6 months to 5 years in three age-appropriate groups.' },
  { cat: 'Admissions', q: 'When does the academic year start?', a: 'Our session begins in June. Mid-year admissions are possible when seats are available.' },
  { cat: 'Admissions', q: 'Can my child try a class before joining?', a: 'Yes. We invite every child for a relaxed trial hour so they and you can feel comfortable.' },
  { cat: 'Daily life', q: 'What are your operating hours?', a: 'Monday to Saturday, 8:30 AM to 5:30 PM, with flexible half-day and full-day options.' },
  { cat: 'Daily life', q: 'What does a typical day look like?', a: 'A balanced rhythm of play, learning, meals, rest and outdoor time. See our Daily Plan page for details.' },
  { cat: 'Daily life', q: 'What meals are provided?', a: 'Freshly cooked vegetarian meals and two snacks daily. We accommodate allergies and dietary needs.' },
  { cat: 'Safety & care', q: 'Are your teachers qualified?', a: 'Yes, all teachers hold early childhood credentials, are police-verified and first-aid trained.' },
  { cat: 'Safety & care', q: 'How do you keep children safe?', a: 'CCTV, biometric entry, a strict pick-up policy and a 1:6 teacher-to-child ratio.' },
  { cat: 'Safety & care', q: 'How will I stay updated?', a: 'Daily photo updates, weekly progress notes and an open-door policy for parents.' },
]
export const dailyPlan = [
  { time: '8:30 – 9:30', color: 'bg-sun', title: 'Morning Welcome', text: 'Children arrive with smiles, greet their teachers, and ease into the day through free play, morning conversations, and fun activities that help them feel safe and happy.', points: ['Warm greetings from teachers', 'Free play and social interaction', 'Smooth transition into the day'] },
  { time: '9:30 – 11:30', color: 'bg-sky', title: 'Learning & Discovery', text: 'Through hands-on creative play, storytelling, and group activities, children explore new ideas, build confidence, and develop essential life skills.', points: ['Creative arts and crafts', 'Story-time and music', 'STEM and sensory exploration'] },
  { time: '12:00 – 2:00', color: 'bg-sage', title: 'Lunch & Quiet Time', text: 'We enjoy nutritious meals together before taking time to rest, read, or relax, helping every child recharge fully for an exciting afternoon ahead.', points: ['Fresh, nutritious meals', 'Calm rest and quiet reading', 'Healthy habits'] },
  { time: '2:00 – 5:30', color: 'bg-blush', title: 'Play, Create & Home Time', text: 'Outdoor play, art and music fill the afternoon before a warm goodbye and a reflection on the day.', points: ['Outdoor play', 'Music and movement', 'Parent pick-up'] },
]
export const menu = {
  Monday: { snack: 'Banana & oat porridge', lunch: 'Dal, rice, seasonal sabzi & curd', evening: 'Fruit chaat' },
  Tuesday: { snack: 'Idli with coconut chutney', lunch: 'Vegetable pulao, raita & salad', evening: 'Roasted chana & jaggery' },
  Wednesday: { snack: 'Ragi dosa', lunch: 'Chapati, paneer bhurji & dal', evening: 'Steamed sweet corn' },
  Thursday: { snack: 'Poha with peanuts', lunch: 'Lemon rice, sambar & beans poriyal', evening: 'Fresh fruit salad' },
  Friday: { snack: 'Vegetable upma', lunch: 'Khichdi, kadhi & papad', evening: 'Homemade muffin' },
  Saturday: { snack: 'Fruit & yoghurt bowl', lunch: 'Mini veg wraps & soup', evening: 'Milk & cookies' },
}
export const facilities = [
  ['shield', 'bg-sky', 'Safe & secure campus', 'CCTV, biometric entry, trained guards and child-safe fittings throughout.'],
  ['tree', 'bg-sage', 'Outdoor play area', 'Shaded garden with sand pit, climbing frames and a mini vegetable patch.'],
  ['book', 'bg-sun', 'Story library', 'A cosy reading corner stocked with picture books in English, Hindi and Kannada.'],
  ['palette', 'bg-blush', 'Art & craft studio', 'Paints, clay and recycled materials for messy, joyful creativity.'],
  ['apple', 'bg-sun', 'Healthy kitchen', 'Freshly cooked vegetarian meals and snacks planned by a nutritionist.'],
  ['bus', 'bg-sky', 'Safe transport', 'GPS-tracked vans with attendants for door-to-door pick-up and drop.'],
  ['music', 'bg-blush', 'Music & movement room', 'Instruments, dance and yoga sessions that build rhythm and confidence.'],
  ['heart', 'bg-sage', 'Care room', 'First-aid trained staff and a quiet nap room for little ones.'],
]
export const gallery = Array.from({ length: 12 }, (_, i) => `07_gallery_${String(i + 1).padStart(2, '0')}`)
export const roles = [
  ['Montessori Teacher', 'Full-time', 'Lead a classroom of 3–5 year olds with a Montessori or ECCEd background.'],
  ['Assistant Teacher', 'Full-time', 'Support lead teachers in daily activities, routines and child care.'],
  ['Activity & Sports Coordinator', 'Part-time', 'Plan fun movement, yoga and outdoor games for all age groups.'],
  ['Front Desk & Parent Relations', 'Full-time', 'Be the warm first face of Kindergarten for visiting and enrolled families.'],
]
export const terms = [
  ['Acceptance of terms', ['By enrolling a child or using this website you agree to these terms. Please read them carefully.']],
  ['Admissions & fees', ['Admission is subject to seat availability. Fees, once paid, are governed by the refund policy shared at the time of registration. Fees may be revised with prior notice.']],
  ['Attendance & pick-up', ['Children may be collected only by authorised adults listed with the school.', 'Parents should inform us of absences by 9:00 AM.', 'Children with contagious illness should stay home until recovered.']],
  ['Health & safety', ['Parents must share accurate medical and allergy information. In an emergency we will contact you and, if needed, seek medical care for your child.']],
  ['Photographs', ['We may photograph children for daily parent updates and, with written consent, for promotional use. You can withdraw consent at any time.']],
  ['Changes to these terms', ['We may update these terms from time to time. Continued enrolment means you accept the updated terms.']],
]
export const privacy = [
  ['Overview', ['We respect your family’s privacy. This policy explains what information we collect and how we use it.']],
  ['Information we collect', ['Child and parent details provided during enquiry and admission.', 'Health and emergency contact information.', 'Photographs and activity records.', 'Basic website usage data.']],
  ['How we use it', ['To run our programmes, keep children safe, communicate with parents, and improve our services. We never sell personal information.']],
  ['Sharing', ['We share information only with staff who need it, with emergency services when necessary, or where required by law.']],
  ['Data security', ['Records are stored securely with restricted access. Digital data is protected using reasonable technical safeguards.']],
  ['Your rights', ['You may request access to, correction of, or deletion of your child’s information by contacting us at hello@kindergarten.in.']],
]
