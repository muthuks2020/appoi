/* ==========================================================================
   VISIONSYNC HEALTH AI PLATFORM  ·  app.js
   Complete Application Logic — AI Healthcare Demo
   ========================================================================== */

'use strict';

/* ═══════════════════════════════════════════════════════════════════════════
   MOCK DATA
   ═══════════════════════════════════════════════════════════════════════════ */

const patients = [
  {
    id: 1, name: 'Margaret Chen', initials: 'MC', age: 58,
    surgery: 'LASIK', date: '2026-05-08', surgeon: 'Dr. Amara Osei',
    status: 'follow-up-due', daysPost: 14, nextAppt: '2026-05-29',
    email: 'margaret.chen@email.com',
    rec: 'Schedule 2-week post-LASIK vision stability assessment. Monitor bilateral halos and photophobia. Prescribe lubricating drops (Systane Ultra) if persistent dryness reported. Refractive outcome evaluation pending.'
  },
  {
    id: 2, name: 'James Okafor', initials: 'JO', age: 44,
    surgery: 'Cataract Removal', date: '2026-05-15', surgeon: 'Dr. Priya Nair',
    status: 'on-track', daysPost: 7, nextAppt: '2026-05-23',
    email: 'james.okafor@email.com',
    rec: '7-day cataract follow-up is on schedule. Assess intraocular lens positioning under slit-lamp and measure IOP bilaterally. Continue Moxifloxacin 0.5% and Prednisolone 1% drops. Confirm posterior capsule integrity.'
  },
  {
    id: 3, name: 'Sarah Martinez', initials: 'SM', age: 62,
    surgery: 'Corneal Transplant', date: '2026-04-22', surgeon: 'Dr. Amara Osei',
    status: 'critical', daysPost: 30, nextAppt: 'OVERDUE',
    email: 'sarah.martinez@email.com',
    rec: 'URGENT: 30-day corneal graft evaluation overdue by 2 days. Assess for graft rejection signs (corneal cloudiness, Descemet membrane folds, epithelial defects). Immediate slit-lamp examination and specular microscopy required.'
  },
  {
    id: 4, name: 'David Kim', initials: 'DK', age: 71,
    surgery: 'Glaucoma Surgery', date: '2026-05-01', surgeon: 'Dr. Lucas Ferreira',
    status: 'scheduled', daysPost: 21, nextAppt: '2026-05-26',
    email: 'david.kim@email.com',
    rec: '3-week glaucoma trabeculectomy review scheduled. Measure IOP bilaterally — target < 12 mmHg. Assess bleb morphology and aqueous humor flow dynamics. Consider releasable suture lysis if IOP elevated. Continue Latanoprost 0.005% nightly.'
  },
  {
    id: 5, name: 'Emma Thompson', initials: 'ET', age: 35,
    surgery: 'Vitrectomy', date: '2026-05-19', surgeon: 'Dr. Lucas Ferreira',
    status: 'early-recovery', daysPost: 3, nextAppt: '2026-05-25',
    email: 'emma.thompson@email.com',
    rec: 'Day 3 vitrectomy recovery. Enforce face-down positioning protocol (45 min/hour) if C3F8 gas tamponade was used. Monitor IOP elevation risk. No air travel permitted until gas bubble resolves. Recheck retinal attachment at Day 7 visit.'
  },
  {
    id: 6, name: 'Robert Singh', initials: 'RS', age: 55,
    surgery: 'PRK Surgery', date: '2026-04-07', surgeon: 'Dr. Priya Nair',
    status: 'final-check', daysPost: 45, nextAppt: '2026-05-27',
    email: 'robert.singh@email.com',
    rec: '45-day PRK visual acuity assessment. Evaluate corneal haze formation under slit-lamp. BCVA measurement against pre-op baseline. Initiate steroid taper protocol. Patient may return to contact sport with protective eyewear.'
  }
];

const appointments = [
  { id: 1, patient: 'Margaret Chen',  type: 'Post-Op LASIK Review (14-Day)',       doctor: 'Dr. Amara Osei',     date: '2026-05-22', time: '09:00 AM', status: 'today',     color: '#00c8e8' },
  { id: 2, patient: 'Emma Thompson',  type: 'Day 3 Vitrectomy Check',              doctor: 'Dr. Lucas Ferreira', date: '2026-05-22', time: '11:00 AM', status: 'today',     color: '#7c3aed' },
  { id: 3, patient: 'James Okafor',   type: 'Cataract 7-Day Follow-Up',            doctor: 'Dr. Priya Nair',     date: '2026-05-23', time: '10:00 AM', status: 'upcoming',  color: '#00d68f' },
  { id: 4, patient: 'David Kim',      type: 'Glaucoma IOP & Bleb Assessment',      doctor: 'Dr. Lucas Ferreira', date: '2026-05-26', time: '02:00 PM', status: 'upcoming',  color: '#f59e0b' },
  { id: 5, patient: 'Robert Singh',   type: 'PRK 45-Day Final Vision Check',       doctor: 'Dr. Priya Nair',     date: '2026-05-27', time: '03:00 PM', status: 'upcoming',  color: '#00c8e8' },
  { id: 6, patient: 'Sarah Martinez', type: 'Corneal Transplant Urgent Review',    doctor: 'Dr. Amara Osei',     date: '2026-05-28', time: '09:00 AM', status: 'upcoming',  color: '#f43f5e' },
  { id: 7, patient: 'Lin Wei',        type: 'LASIK Pre-Op Consultation',           doctor: 'Dr. Priya Nair',     date: '2026-05-14', time: '02:00 PM', status: 'completed', color: '#00d68f' },
  { id: 8, patient: 'Andre Costa',    type: 'Cataract Evaluation & IOL Planning',  doctor: 'Dr. Amara Osei',     date: '2026-05-12', time: '10:00 AM', status: 'completed', color: '#00c8e8' }
];

const emails = {
  inbox: [
    {
      id: 1, from: 'James Okafor', addr: 'james.okafor@email.com', initials: 'JO',
      subject: 'RE: Cataract 7-Day Follow-Up Reminder', time: '8:42 AM',
      preview: "Thank you for the reminder, I'll be there at 10am sharp.",
      tag: 'urgent', unread: true,
      body: `Dear Dr. Nair's Office,

Thank you for the automated reminder from VisionSync Health AI.

I confirm my attendance for tomorrow's 7-day post-cataract follow-up at 10:00 AM with Dr. Priya Nair. My vision has been steadily improving and I've been diligently using all prescribed drops.

One question — should I bring my current prescription glasses to the appointment, or do you already have my pre-op measurements on file?

Also, I've noticed very mild glare when driving at night. Is this expected at this stage?

Thank you and see you tomorrow.

Best regards,
James Okafor`
    },
    {
      id: 2, from: 'VisionSync AI Engine', addr: 'ai@visionsync.health', initials: 'VS',
      subject: '⚠ AI Alert: Sarah Martinez — Urgent Outreach Draft Ready', time: '9:15 AM',
      preview: 'AI has drafted an urgent outreach email for Sarah Martinez corneal review…',
      tag: 'ai', unread: true,
      body: `[AI DRAFT — Awaiting Clinical Review Before Send]

────────────────────────────────────────
To: sarah.martinez@email.com
Subject: URGENT — Your Corneal Transplant Review is Overdue
────────────────────────────────────────

Dear Ms. Sarah Martinez,

Our AI health monitoring system has flagged that your critical 30-day corneal transplant evaluation is now 2 days overdue.

This review is essential to assess:
  • Corneal graft health and endothelial cell count
  • Early signs of immune rejection (sudden blurring, redness, light sensitivity, or pain)
  • Continuation and dose adjustment of immunosuppressant therapy

⚠️ If you experience sudden vision changes, eye pain, or increased redness — please visit the Emergency Eye Clinic immediately. Do not wait for this appointment.

Available urgent slots this week:
  📅 May 23 (Saturday) — 9:00 AM
  📅 May 24 (Sunday)   — 11:00 AM

Please reply to this email or call (555) 000-1234 to confirm.

Dr. Amara Osei and the VisionSync Care Team are ready to see you.

Warm regards,
VisionSync Health AI Care Coordinator
On behalf of Dr. Amara Osei, MD, Lead Surgeon`
    },
    {
      id: 3, from: 'Margaret Chen', addr: 'margaret.chen@email.com', initials: 'MC',
      subject: 'Question about my LASIK recovery — dry eye symptoms', time: 'Yesterday',
      preview: 'I have been experiencing some dryness in my left eye, especially in the evenings…',
      tag: null, unread: false,
      body: `Hello Dr. Osei's team,

I had my bilateral LASIK procedure 14 days ago and have a check-up coming up shortly. I wanted to flag something ahead of the appointment.

My right eye has been excellent — vision is crisp and clear even in low light. However, my left eye has been experiencing intermittent dryness and occasional mild blurring, particularly in the evenings when I'm working on screens.

A few questions:
  1. Is this level of asymmetry between eyes normal at the 2-week mark?
  2. Should I be using the lubricating drops more than 4x/day?
  3. Is there anything I should avoid doing before my upcoming check-up?

I've been following all the post-op instructions carefully — no rubbing, wearing sunglasses outdoors, no swimming.

Thank you so much for your care.

Margaret Chen`
    }
  ],
  sent: [
    {
      id: 4, from: 'VisionSync AI (Auto-Send)', addr: 'ai@visionsync.health', initials: 'VS',
      subject: '✅ Appointment Confirmed — James Okafor, May 23', time: 'Yesterday 3:02 PM',
      preview: 'Confirmation and pre-op instructions sent to James Okafor for May 23 at 10:00 AM.',
      tag: 'ai', unread: false,
      body: `[SENT AUTOMATICALLY BY VISIONSYNC AI — May 21, 2026 at 3:02 PM]

To: james.okafor@email.com
Subject: ✅ Appointment Confirmed — Cataract 7-Day Follow-Up

Dear James,

Your appointment is confirmed. Here are your details:

────────────────────────────
📅 Date:      Friday, May 23, 2026
⏰ Time:      10:00 AM
👨‍⚕️ Surgeon:   Dr. Priya Nair, Ophthalmologist
🏥 Procedure: 7-Day Post-Cataract Follow-Up
📍 Location:  VisionSync Health, Suite 300, Eye Care Centre
────────────────────────────

MEDICATION REMINDERS (continue until told to stop):
  ✓ Moxifloxacin 0.5% (antibiotic drops) — 4x daily
  ✓ Prednisolone 1% (steroid drops)       — 4x daily
  ✗ Do NOT rub your eye
  ✓ Wear UV sunglasses when outdoors

A text reminder will be sent 2 hours before your appointment.

To reschedule, reply to this email or call (555) 000-1234.

VisionSync Health AI System
Powered by Neural Engine v3.2 · HIPAA Compliant`
    }
  ],
  'ai-drafts': [
    {
      id: 5, from: 'AI Draft Ready for Review', addr: 'ai@visionsync.health', initials: 'VS',
      subject: 'Emma Thompson — Day 3 Post-Vitrectomy Care Instructions (Draft)', time: '7:30 AM',
      preview: 'AI has generated personalised Day 3 vitrectomy recovery instructions for Emma Thompson.',
      tag: 'ai', unread: true,
      body: `[AI DRAFT — Pending Clinician Review Before Sending]

To: emma.thompson@email.com
Subject: Your Day 3 Post-Vitrectomy Care Instructions — VisionSync Health

Dear Emma,

We hope your recovery is progressing well. Here are your personalised Day 3 post-vitrectomy care instructions from Dr. Lucas Ferreira.

─────────────────────────────────
RECOVERY STATUS: Day 3 of 6 Weeks
─────────────────────────────────

🔵 POSITIONING (Critical if Gas Bubble Used):
  • Maintain face-down positioning for at least 45 minutes every hour
  • Sleep face-down or on the prescribed side — not on your back
  • Avoid looking upward for extended periods
  • The gas bubble acts as an internal splint — correct positioning is essential

💊 MEDICATIONS — Continue exactly as prescribed:
  • Antibiotic drops: 4x daily for 4 weeks
  • Steroid drops: 4x daily — taper schedule as provided
  • IOP-lowering drops (if prescribed): as directed

⚠️ STRICT ACTIVITY RESTRICTIONS:
  • No strenuous exercise for 4 weeks
  • NO AIR TRAVEL — gas bubble expands at altitude and can cause permanent blindness
  • No swimming or water activities for 6 weeks
  • No heavy lifting (>5 lbs) for 4 weeks

🚨 CONTACT US IMMEDIATELY IF YOU EXPERIENCE:
  • A sudden dark curtain or shadow across your vision
  • Significant increase in floaters
  • Flashing lights or new visual disturbances
  • Severe pain not controlled with OTC analgesia

📅 Your Next Appointment: May 25, 2026 @ 11:00 AM with Dr. Ferreira

Stay well and positioned,
VisionSync Health AI Care System
On behalf of Dr. Lucas Ferreira, Retinal Specialist`
    }
  ],
  reminders: [
    {
      id: 6, from: 'VisionSync Reminder Engine', addr: 'reminders@visionsync.health', initials: 'RE',
      subject: '🔔 David Kim — Glaucoma IOP Check Due May 26', time: '6:00 AM',
      preview: 'Automated clinical reminder: David Kim IOP assessment in 3 days.',
      tag: 'rem', unread: false,
      body: `AUTOMATED CLINICAL REMINDER
VisionSync Health AI System — May 22, 2026

────────────────────────────────
PATIENT:        David Kim (Age 71)
PROCEDURE:      Glaucoma Trabeculectomy
SURGERY DATE:   May 1, 2026 (Day 21 Post-Op)
NEXT APPT:      May 26, 2026 @ 2:00 PM
SURGEON:        Dr. Lucas Ferreira, Retinal Specialist
────────────────────────────────

AI ATTENDANCE ALERT:
Patient has not confirmed attendance. Automated SMS reminder dispatched at 8:00 AM today. Email reminder scheduled for May 24 if no response received.

CLINICAL NOTES FOR UPCOMING APPOINTMENT (AI Generated):
  • Measure IOP bilaterally — target post-trabeculectomy: < 12 mmHg
  • Assess bleb morphology under slit-lamp (height, vascularity, extent)
  • Evaluate Mitomycin-C wound healing response
  • Consider suture lysis (laser or surgical) if IOP above target
  • Continue Latanoprost 0.005% ophthalmic solution — 1 drop nightly

MEDICATIONS TO VERIFY COMPLIANCE:
  ✓ Latanoprost 0.005% — nightly
  ✓ Prednisolone 1% — 4x/day tapering
  ✓ Moxifloxacin 0.5% — continue until week 4

PATIENT HISTORY FLAGS:
  Age 71 — monitor for cardiovascular medications affecting IOP
  Documented beta-blocker use — cross-check with glaucoma drops`
    }
  ]
};

/* ─── AI Response Bank ─────────────────────────────────────────────────── */
const AI_RESPONSES = {
  greet: "Hello, Dr. Osei! I've reviewed today's patient queue. There are 3 priority alerts requiring your attention — most urgently, Sarah Martinez's corneal transplant review is 2 days overdue. How can I assist you today?",

  followup: `I've analysed your current follow-up queue. Here's the full breakdown:\n\n🔴 CRITICAL (1 patient)\nSarah Martinez — Corneal Transplant review overdue by 2 days. Graft rejection risk elevated. Immediate outreach recommended.\n\n🟡 DUE THIS WEEK (3 patients)\n• James Okafor — 7-day cataract check (May 23)\n• David Kim — Glaucoma IOP assessment (May 26)\n• Robert Singh — PRK 45-day final check (May 27)\n\n🟢 ON TRACK (2 patients)\n• Emma Thompson — Day 3 vitrectomy, positioning protocol confirmed\n• Margaret Chen — 14-day LASIK check scheduled May 29\n\nShall I send automated reminders to all due patients now?`,

  schedule: `Done! I've completed the appointment booking workflow:\n\n✅ Appointment created and added to calendar\n📧 Gmail confirmation sent to patient automatically\n🔔 Reminder set for 24 hours + 2 hours before appointment\n📋 Pre-visit care instructions attached to confirmation\n📊 Patient record updated in system\n\nThe patient will also receive an automated SMS reminder. Would you like me to add any special clinical notes to this appointment record?`,

  email: `I've drafted a personalised care email using the patient's surgical history and recovery timeline. The draft includes:\n\n• Procedure-specific recovery instructions (Day ${Math.floor(Math.random()*10)+3})\n• Current medication schedule reminders\n• Red-flag warning signs tailored to their surgery type\n• Next appointment date and location\n• Emergency contact information\n\nThe draft is ready in the AI Drafts folder for your review before sending. You can regenerate it with a different tone or add clinical notes. Would you like me to also send an SMS reminder in parallel?`,

  careplan: `Here's the AI-generated post-operative care plan:\n\n📋 CARE PROTOCOL — CORNEAL TRANSPLANT (DSAEK)\n\nWeek 1–2: Strict activity restriction. Head positioning. Antibiotic & steroid drops 4x daily. Daily IOP monitoring if elevated risk.\n\nMonth 1–3: Gradual return to light activity. Vision may remain blurry — counsel patient. Bi-weekly IOP check. Assess graft clarity progression.\n\nMonth 3–6: Begin steroid taper. BCVA measurement vs baseline. Specular microscopy for endothelial cell count.\n\nLong-term: Annual graft health assessments. Lifelong low-dose steroid maintenance. Immediate review if rejection signs appear.\n\n🚨 Rejection Warning Signs: Sudden blurring, redness, photophobia, pain — emergency visit required.\n\nShall I email this care plan directly to the patient?`,

  summary: `Patient Summary — Emma Thompson\n\n👤 Age: 35 | Female\n🏥 Procedure: Pars Plana Vitrectomy\n📅 Surgery Date: May 19, 2026 (Day 3 Post-Op)\n👨‍⚕️ Surgeon: Dr. Lucas Ferreira\n\nClinical Status: Early recovery — stable\nPositioning Compliance: Confirmed face-down protocol (self-reported)\nReported Symptoms: Mild discomfort, expected floaters, no new flashes reported\nMedications: On schedule per discharge instructions\n\nAI Risk Score: LOW ↓\nNo concerning indicators detected in symptom log. Standard Day-3 recovery trajectory.\n\nNext Action: Day-5 vitrectomy follow-up confirmed for May 25 @ 11:00 AM. Monitor gas bubble resorption rate. AI predicts resolution by Day 10–14.`,

  report: `Monthly Care Report — Dr. Lucas Ferreira\nGenerated: May 2026\n\n📊 PATIENT OUTCOMES\n• Total patients managed: 18\n• Recovery on-track: 15 / 18 (83%)\n• Average BCVA improvement: +3.2 lines (Snellen)\n• Patient satisfaction NPS: 4.8 / 5.0\n\n📋 ACTIVE CASES THIS MONTH\n• Emma Thompson — Vitrectomy, Day 3, progressing optimally\n• David Kim — Glaucoma trabeculectomy, Day 21, IOP within target\n\n✅ DISCHARGED THIS MONTH\n4 patients cleared with full visual acuity recovery (100% graft/procedure success)\n\n⚠️ ATTENTION ITEM\nDavid Kim — IOP trending at 14 mmHg (target <12). Consider suture lysis at May 26 visit.\n\nFull report exported. Shall I email it to Dr. Ferreira?`,

  default: [
    "I've cross-referenced your request against the current patient database. Would you like me to pull the full patient timeline, generate a care protocol recommendation, or schedule a follow-up appointment?",
    "Understood. Based on the patient records in our system, I can generate a detailed summary, prepare personalised outreach, or schedule an appointment. What would be most useful right now?",
    "I can help with that. VisionSync AI has full access to patient surgery records, follow-up timelines, and communication history. Should I generate a recommended care action for you?",
    "I've reviewed the relevant records. Based on the post-operative timeline and clinical notes, I have a care recommendation ready. Shall I proceed with a follow-up booking or draft a patient communication?"
  ]
};

/* ═══════════════════════════════════════════════════════════════════════════
   STATE
   ═══════════════════════════════════════════════════════════════════════════ */
let currentPage    = 'dashboard';
let currentFolder  = 'inbox';
let composeType    = 'followup';
let chartsInited   = false;
let calMonth       = 4; // May 2026
let calYear        = 2026;
let selectedCalDay = 22;
let fuLoaded       = false;

/* ═══════════════════════════════════════════════════════════════════════════
   BOOT
   ═══════════════════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initDashboard();
  initChat();
  renderCalendar();
  renderTimeSlots();
  renderAppointments('all');
  initEmailCenter();
  initDragDrop();
});

function initDragDrop() {
  const zone = document.getElementById('upload-zone');
  if (!zone) return;
  zone.addEventListener('dragover', e => {
    e.preventDefault();
    zone.style.borderColor = 'rgba(0,200,232,0.7)';
    zone.style.background  = 'rgba(0,200,232,0.05)';
  });
  zone.addEventListener('dragleave', () => {
    zone.style.borderColor = '';
    zone.style.background  = '';
  });
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.style.borderColor = '';
    zone.style.background  = '';
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    if (!['.xlsx','.xls','.csv'].includes(ext)) {
      showUploadError('Invalid file type. Please drop a .xlsx, .xls, or .csv file.');
      shakeUploadZone();
      return;
    }
    clearUploadError();
    beginProcessing(file.name);
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════════════════════════════════════════ */
function navigateTo(page, el) {
  // Switch page panels
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  // Nav highlight
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  if (el) {
    el.classList.add('active');
  } else {
    const match = document.querySelector(`.nav-item[onclick*="'${page}'"]`);
    if (match) match.classList.add('active');
  }

  // Breadcrumb
  const labels = {
    dashboard: 'Command Center', assistant: 'AI Assistant',
    appointments: 'Appointments', followups: 'Follow-Up Manager', email: 'Email Center'
  };
  const bc = document.getElementById('breadcrumb-page');
  if (bc) bc.textContent = labels[page] || page;

  currentPage = page;
  hideNotifPanel();

  // Lazy init charts
  if (page === 'dashboard' && !chartsInited) {
    setTimeout(() => { initCharts(); chartsInited = true; }, 80);
  }
}

/* ═══════════════════════════════════════════════════════════════════════════
   SIDEBAR / NOTIFICATIONS
   ═══════════════════════════════════════════════════════════════════════════ */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

function toggleNotifPanel() {
  document.getElementById('notif-panel').classList.toggle('open');
}

function hideNotifPanel() {
  document.getElementById('notif-panel').classList.remove('open');
}

/* ═══════════════════════════════════════════════════════════════════════════
   DASHBOARD
   ═══════════════════════════════════════════════════════════════════════════ */
function initDashboard() {
  // Counters
  animateCounter('cnt-patients',  1247, 1700);
  animateCounter('cnt-followups',   38, 1100);
  animateCounter('cnt-appts',       12,  900);
  animateCounter('cnt-recovery',    89, 1300);

  // Sparklines (after brief delay for layout)
  setTimeout(() => {
    drawSparkline('sp-patients',  [40,38,55,48,62,51,70,65,80,72,88,94], '#00c8e8');
    drawSparkline('sp-followups', [28,32,35,29,38,41,36,39,42,38,44,38], '#f59e0b');
    drawSparkline('sp-appts',     [6,9,7,12,10,8,14,11,9,13,10,12],       '#7c3aed');
    drawSparkline('sp-recovery',  [72,75,79,74,80,83,81,85,88,84,87,89], '#00d68f');
  }, 250);

  renderPatientTable();
  renderInsights();
  setTimeout(() => { if (!chartsInited) { initCharts(); chartsInited = true; } }, 200);
}

/* ── Animated Counter ──────────────────────────────────────────────────── */
function animateCounter(id, target, duration) {
  const el = document.getElementById(id);
  if (!el) return;
  const start = performance.now();
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const tick = now => {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(easeOut(p) * target).toLocaleString();
    if (p < 1) requestAnimationFrame(tick);
    else        el.textContent = target.toLocaleString();
  };
  requestAnimationFrame(tick);
}

/* ── Sparkline Charts (Canvas 2D) ──────────────────────────────────────── */
function drawSparkline(id, data, color) {
  const c = document.getElementById(id);
  if (!c) return;
  const ctx = c.getContext('2d');
  const W = c.width, H = c.height;
  ctx.clearRect(0, 0, W, H);
  const mn = Math.min(...data), mx = Math.max(...data), range = mx - mn || 1;
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * W,
    y: H - ((v - mn) / range) * (H - 8) - 4
  }));

  // Gradient area
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, color + '50');
  g.addColorStop(1, color + '00');
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    const mx2 = (pts[i - 1].x + pts[i].x) / 2;
    ctx.bezierCurveTo(mx2, pts[i - 1].y, mx2, pts[i].y, pts[i].x, pts[i].y);
  }
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
  ctx.fillStyle = g; ctx.fill();

  // Stroke line
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    const mx2 = (pts[i - 1].x + pts[i].x) / 2;
    ctx.bezierCurveTo(mx2, pts[i - 1].y, mx2, pts[i].y, pts[i].x, pts[i].y);
  }
  ctx.strokeStyle = color; ctx.lineWidth = 1.8; ctx.stroke();

  // End cap dot
  const lp = pts[pts.length - 1];
  ctx.beginPath(); ctx.arc(lp.x, lp.y, 3, 0, Math.PI * 2);
  ctx.fillStyle = color; ctx.fill();
}

/* ── Chart.js Charts ───────────────────────────────────────────────────── */
function initCharts() {
  const gridColor  = 'rgba(255,255,255,0.04)';
  const tickColor  = '#4a6070';
  const tickFont   = { family: "'JetBrains Mono', monospace", size: 10 };

  // Line chart
  const lineEl = document.getElementById('chart-appts');
  if (lineEl && !lineEl._vs) {
    lineEl._vs = new Chart(lineEl, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            label: 'Scheduled',
            data: [8, 14, 11, 18, 13, 6, 9],
            borderColor: '#00c8e8', backgroundColor: 'rgba(0,200,232,0.09)',
            borderWidth: 2, fill: true, tension: 0.42,
            pointRadius: 4, pointBackgroundColor: '#00c8e8',
            pointBorderColor: '#060d1a', pointBorderWidth: 2
          },
          {
            label: 'Completed',
            data: [7, 12, 10, 16, 11, 5, 8],
            borderColor: '#7c3aed', backgroundColor: 'rgba(124,58,237,0.07)',
            borderWidth: 2, fill: true, tension: 0.42,
            pointRadius: 4, pointBackgroundColor: '#7c3aed',
            pointBorderColor: '#060d1a', pointBorderWidth: 2
          }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: { mode: 'index', intersect: false,
            backgroundColor: 'rgba(8,16,28,0.95)', borderColor: 'rgba(0,200,232,0.2)',
            borderWidth: 1, titleColor: '#eaf4f8', bodyColor: '#8ca8bc',
            padding: 10, cornerRadius: 8
          }
        },
        scales: {
          x: { grid: { color: gridColor }, ticks: { color: tickColor, font: tickFont } },
          y: { grid: { color: gridColor }, ticks: { color: tickColor, font: tickFont } }
        }
      }
    });
  }

  // Donut chart
  const donutEl = document.getElementById('chart-surgery');
  if (donutEl && !donutEl._vs) {
    donutEl._vs = new Chart(donutEl, {
      type: 'doughnut',
      data: {
        labels: ['LASIK', 'Cataract', 'Corneal', 'Glaucoma'],
        datasets: [{
          data: [56, 40, 26, 25],
          backgroundColor: ['#00c8e8', '#7c3aed', '#00d68f', '#f59e0b'],
          borderColor: '#060d1a', borderWidth: 3, hoverOffset: 7
        }]
      },
      options: {
        responsive: false, cutout: '72%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(8,16,28,0.95)', borderColor: 'rgba(0,200,232,0.2)',
            borderWidth: 1, titleColor: '#eaf4f8', bodyColor: '#8ca8bc',
            padding: 10, cornerRadius: 8,
            callbacks: { label: c => ` ${c.label}: ${c.parsed} cases` }
          }
        }
      }
    });
  }
}

/* ── Patient Table ─────────────────────────────────────────────────────── */
function renderPatientTable() {
  const el = document.getElementById('patient-table');
  if (!el) return;
  const statusMap = {
    'critical':       { cls: 'sb-crit', label: 'Critical'       },
    'follow-up-due':  { cls: 'sb-warn', label: 'Follow-Up Due'  },
    'on-track':       { cls: 'sb-good', label: 'On Track'        },
    'scheduled':      { cls: 'sb-info', label: 'Scheduled'       },
    'early-recovery': { cls: 'sb-info', label: 'Early Recovery'  },
    'final-check':    { cls: 'sb-good', label: 'Final Check'     }
  };
  el.innerHTML = patients.map(p => {
    const s = statusMap[p.status] || { cls: 'sb-info', label: p.status };
    return `
      <div class="pt-row" onclick="navigateTo('followups',null)">
        <div class="pt-av">${p.initials}</div>
        <div>
          <div class="pt-name">${p.name}</div>
          <div class="pt-detail">${p.surgery} &middot; ${p.surgeon}</div>
        </div>
        <div class="pt-days">Day&nbsp;${p.daysPost}</div>
        <span class="sbadge ${s.cls}">${s.label}</span>
      </div>`;
  }).join('');
}

/* ── AI Insights ───────────────────────────────────────────────────────── */
function renderInsights() {
  const el = document.getElementById('insights-list');
  if (!el) return;
  const data = [
    { type: 'crit', tag: 'Urgent Alert',       text: 'Sarah Martinez corneal transplant review is 2 days overdue. AI risk score: HIGH. Graft rejection risk without prompt evaluation.' },
    { type: 'warn', tag: 'Follow-Up Due',       text: '3 patients have reviews this week. James Okafor\'s 7-day cataract check is scheduled for tomorrow morning.' },
    { type: 'good', tag: 'Recovery Milestone',  text: 'Robert Singh has reached the 45-day PRK milestone. Visual acuity trending toward 20/20 — ready for final discharge assessment.' },
    { type: 'info', tag: 'AI Prediction',       text: 'Emma Thompson vitrectomy recovery is on optimal trajectory. Gas bubble resorption predicted by Day 10–14 based on current trend.' },
    { type: 'info', tag: 'Scheduling Insight',  text: 'Peak follow-up demand predicted Thu–Fri this week. AI recommends opening 4 additional afternoon slots to accommodate post-op patients.' }
  ];
  el.innerHTML = '';
  data.forEach((ins, i) => {
    setTimeout(() => {
      el.innerHTML += `
        <div class="insight-item ${ins.type}">
          <div class="ins-tag">${ins.tag}</div>
          ${ins.text}
        </div>`;
    }, 350 + i * 140);
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   AI CHAT
   ═══════════════════════════════════════════════════════════════════════════ */
function initChat() {
  const seed = [
    { role: 'ai',   text: "Hello, Dr. Osei! I've reviewed today's patient queue and flagged 3 priority alerts. Sarah Martinez's corneal transplant review is 2 days overdue — immediate action recommended. How can I help you this morning?", time: '8:30 AM' },
    { role: 'user', text: "Good morning. Give me a quick status on Sarah Martinez.", time: '8:31 AM' },
    { role: 'ai',   text: "⚠️ Sarah Martinez, 62, had a Corneal Transplant (DSAEK) with you on April 22, 2026 — she is now 30 days post-op.\n\nAI Risk Level: HIGH 🔴\nHer mandatory 30-day graft evaluation is 2 days overdue. Without examination, early immune rejection could go undetected.\n\nRecommended Actions:\n1. Slit-lamp examination + IOP check today\n2. Specular microscopy for endothelial cell count\n3. Review immunosuppressant compliance\n\nI've drafted an urgent outreach email in the AI Drafts folder. Shall I send it to her now?", time: '8:31 AM' }
  ];
  seed.forEach((m, i) => setTimeout(() => appendMessage(m.role, m.text, m.time), i * 320));
}

function appendMessage(role, text, time) {
  const msgs = document.getElementById('chat-msgs');
  if (!msgs) return;
  const isAI = role === 'ai';
  const div = document.createElement('div');
  div.className = `chat-msg${isAI ? '' : ' user-msg'}`;
  const fmt = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
  div.innerHTML = `
    <div class="msg-av ${isAI ? 'ai-av' : 'user-av'}">${isAI ? 'VS' : 'AO'}</div>
    <div>
      <div class="msg-bbl">${fmt}</div>
      <div class="msg-time">${time || nowTime()}</div>
    </div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function sendMessage() {
  const inp = document.getElementById('chat-input');
  if (!inp || !inp.value.trim()) return;
  const text = inp.value.trim();
  inp.value = '';
  appendMessage('user', text, nowTime());
  showTyping();
  setTimeout(() => {
    removeTyping();
    appendMessage('ai', pickResponse(text), nowTime());
  }, 1200 + Math.random() * 900);
}

function sendQuick(text) {
  if (currentPage !== 'assistant') navigateTo('assistant', null);
  setTimeout(() => {
    const inp = document.getElementById('chat-input');
    if (inp) inp.value = text;
    sendMessage();
  }, currentPage !== 'assistant' ? 350 : 50);
}

function showTyping() {
  const msgs = document.getElementById('chat-msgs');
  if (!msgs) return;
  const div = document.createElement('div');
  div.id = 'typing-indicator'; div.className = 'chat-msg';
  div.innerHTML = `
    <div class="msg-av ai-av">VS</div>
    <div class="typing-ind"><div class="td"></div><div class="td"></div><div class="td"></div></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

function pickResponse(msg) {
  const low = msg.toLowerCase();
  if (/\b(hello|hi|good morning|hey)\b/.test(low))             return AI_RESPONSES.greet;
  if (/follow.?up|overdue|due this week|pending|behind/.test(low)) return AI_RESPONSES.followup;
  if (/schedule|book|appointment|calendar|slot|arrange/.test(low)) return AI_RESPONSES.schedule;
  if (/email|draft|send|reminder|outreach|message/.test(low))   return AI_RESPONSES.email;
  if (/care plan|protocol|instructions|post.?surgery|recovery plan/.test(low)) return AI_RESPONSES.careplan;
  if (/summary|summarise|summarize|status|how is|update on|overview/.test(low)) return AI_RESPONSES.summary;
  if (/report|monthly|statistics|analytics|data|numbers/.test(low)) return AI_RESPONSES.report;
  const d = AI_RESPONSES.default;
  return d[Math.floor(Math.random() * d.length)];
}

/* ═══════════════════════════════════════════════════════════════════════════
   APPOINTMENTS PAGE
   ═══════════════════════════════════════════════════════════════════════════ */
function renderCalendar() {
  const container = document.getElementById('mini-cal');
  if (!container) return;
  const dayHds  = ['Su','Mo','Tu','We','Th','Fr','Sa'];
  const monNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const firstDay   = new Date(calYear, calMonth, 1).getDay();
  const daysInMon  = new Date(calYear, calMonth + 1, 0).getDate();
  const todayDay   = (calMonth === 4 && calYear === 2026) ? 22 : -1;
  const apptDays   = [22, 23, 26, 27, 28];
  let html = `
    <div class="cal-head">
      <button class="cal-nav" onclick="changeMonth(-1)">‹</button>
      <div class="cal-month">${monNames[calMonth]} ${calYear}</div>
      <button class="cal-nav" onclick="changeMonth(1)">›</button>
    </div>
    <div class="cal-grid">
      ${dayHds.map(d => `<div class="cal-day-hd">${d}</div>`).join('')}
      ${Array(firstDay).fill('<div class="cal-day empty"></div>').join('')}`;
  for (let d = 1; d <= daysInMon; d++) {
    const classes = [
      'cal-day',
      d === todayDay    ? 'today'    : '',
      apptDays.includes(d) ? 'has-appt' : '',
      d === selectedCalDay && calMonth === 4 ? 'selected' : ''
    ].filter(Boolean).join(' ');
    html += `<div class="${classes}" onclick="selectCalDay(${d},this)">${d}</div>`;
  }
  html += '</div>';
  container.innerHTML = html;
}

function changeMonth(dir) {
  calMonth += dir;
  if (calMonth > 11) { calMonth = 0; calYear++; }
  if (calMonth < 0)  { calMonth = 11; calYear--; }
  renderCalendar();
}

function selectCalDay(d, el) {
  selectedCalDay = d;
  document.querySelectorAll('#mini-cal .cal-day').forEach(n => n.classList.remove('selected'));
  el.classList.add('selected');
  const monNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const lbl = document.getElementById('slot-date-lbl');
  if (lbl) lbl.textContent = `${monNames[calMonth]} ${d}, ${calYear}`;
}

function renderTimeSlots() {
  const grid = document.getElementById('slots-grid');
  if (!grid) return;
  const slots = [
    { time: '09:00 AM', status: 'booked', name: 'Margaret Chen' },
    { time: '10:00 AM', status: 'avail'  },
    { time: '11:00 AM', status: 'booked', name: 'Emma Thompson' },
    { time: '12:00 PM', status: 'avail'  },
    { time: '02:00 PM', status: 'avail'  },
    { time: '03:00 PM', status: 'avail'  },
    { time: '04:00 PM', status: 'booked', name: 'New Patient' },
    { time: '04:30 PM', status: 'avail'  }
  ];
  grid.innerHTML = slots.map(s => `
    <div class="ts-slot ${s.status}" ${s.status === 'avail' ? `onclick="selectSlot('${s.time}',this)"` : ''}>
      <span class="ts-time">${s.time}</span>
      <span class="ts-stat">${s.status === 'avail' ? 'Available' : s.name || 'Booked'}</span>
    </div>`).join('');
}

function selectSlot(time, el) {
  document.querySelectorAll('.ts-slot').forEach(s => s.style.outline = '');
  el.style.outline = '2px solid var(--cyan)';
  openBookingModal();
  setTimeout(() => {
    const sel = document.getElementById('ap-time');
    if (sel) { for (const o of sel.options) { if (o.text === time) { o.selected = true; break; } } }
  }, 150);
}

function renderAppointments(filter) {
  const list = document.getElementById('appts-list');
  if (!list) return;
  const filtered = filter === 'all' ? appointments : appointments.filter(a => a.status === filter);
  if (!filtered.length) {
    list.innerHTML = `<div style="text-align:center;padding:36px;color:var(--tx-3);font-size:13px;">No appointments found for this filter.</div>`;
    return;
  }
  list.innerHTML = filtered.map(a => `
    <div class="appt-card">
      <div class="appt-stripe" style="background:${a.color}"></div>
      <div>
        <div class="appt-name">${a.patient}</div>
        <div class="appt-dets">${a.type} &middot; ${a.doctor}</div>
      </div>
      <div>
        <div class="appt-time">${a.time}</div>
        <div class="appt-date">${formatDate(a.date)}</div>
      </div>
    </div>`).join('');
}

function filterAppts(filter, el) {
  document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  renderAppointments(filter);
}

function formatDate(d) {
  if (!d) return '';
  const [y,m,day] = d.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[+m-1]} ${+day}, ${y}`;
}

/* ── Booking Modal ─────────────────────────────────────────────────────── */
function openBookingModal() {
  document.getElementById('booking-modal').classList.add('open');
}
function closeBookingModal() {
  document.getElementById('booking-modal').classList.remove('open');
  const prev = document.getElementById('ai-preview-box');
  if (prev) prev.style.display = 'none';
}

function aiPatientHint(val) {
  const hint = document.getElementById('ap-hint');
  if (!hint) return;
  if (!val.trim()) { hint.textContent = ''; return; }
  const found = patients.find(p => p.name.toLowerCase().startsWith(val.toLowerCase()));
  hint.textContent = found
    ? `◈ Matched: ${found.name} — ${found.surgery}, Day ${found.daysPost} post-op (${found.surgeon})`
    : '';
}

function previewBooking() {
  const patient = document.getElementById('ap-patient').value.trim() || 'Patient';
  const type    = document.getElementById('ap-type').value;
  const date    = document.getElementById('ap-date').value;
  const time    = document.getElementById('ap-time').value;
  const doctor  = document.getElementById('ap-doctor').value;
  const box     = document.getElementById('ai-preview-box');
  const body    = document.getElementById('apb-body');
  if (!box || !body) return;
  body.innerHTML = `
    <strong>To:</strong> ${patient}<br>
    <strong>Subject:</strong> Appointment Confirmed — ${type}<br><br>
    Dear ${patient},<br><br>
    Your appointment has been confirmed with <strong>${doctor}</strong>.<br>
    <strong>Procedure:</strong> ${type}<br>
    <strong>Date & Time:</strong> ${formatDate(date)} at ${time}<br>
    <strong>Location:</strong> VisionSync Health, Suite 300, Eye Care Centre<br><br>
    Pre-visit instructions will be sent via SMS. A reminder will be dispatched 2 hours before your appointment.<br><br>
    <em>— VisionSync Health AI Care System</em>`;
  box.style.display = 'block';
}

function confirmBooking() {
  const patient = document.getElementById('ap-patient').value.trim() || 'the patient';
  closeBookingModal();
  showToast(`✅ Appointment confirmed for ${patient} — Gmail confirmation sent`);
}

/* ═══════════════════════════════════════════════════════════════════════════
   FOLLOW-UP MANAGER
   ═══════════════════════════════════════════════════════════════════════════ */
function triggerUpload() {
  document.getElementById('xls-input').click();
}

function handleUpload(input) {
  if (!input.files.length) return;
  const file = input.files[0];
  const allowed = ['.xlsx', '.xls', '.csv'];
  const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
  if (!allowed.includes(ext)) {
    showUploadError('Invalid file type. Please upload a .xlsx, .xls, or .csv file.');
    input.value = '';
    return;
  }
  clearUploadError();
  beginProcessing(file.name);
}

function loadSampleData(e) {
  e.stopPropagation();
  showUploadError('Please upload a real Excel file (.xlsx / .xls / .csv) to continue — use the button above or drag &amp; drop your file here.');
  shakeUploadZone();
}

function showUploadError(msg) {
  let err = document.getElementById('upload-error');
  if (!err) {
    err = document.createElement('div');
    err.id = 'upload-error';
    err.style.cssText = `
      margin-top: 14px;
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(244,63,94,0.08);
      border: 1px solid rgba(244,63,94,0.30);
      border-radius: 10px;
      padding: 11px 16px;
      font-size: 13px;
      color: #fb7185;
      animation: errShake .35s ease;
    `;
    document.getElementById('upload-zone').appendChild(err);
  }
  err.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
    <span>${msg}</span>`;
  err.style.display = 'flex';
  if (!document.getElementById('err-shake-style')) {
    const style = document.createElement('style');
    style.id = 'err-shake-style';
    style.textContent = `
      @keyframes errShake {
        0%,100%{transform:translateX(0)}
        20%{transform:translateX(-6px)}
        40%{transform:translateX(6px)}
        60%{transform:translateX(-4px)}
        80%{transform:translateX(4px)}
      }
      .uz-shake { animation: errShake .4s ease !important; }
    `;
    document.head.appendChild(style);
  }
}

function clearUploadError() {
  const err = document.getElementById('upload-error');
  if (err) err.style.display = 'none';
}

function shakeUploadZone() {
  const zone = document.getElementById('upload-zone');
  zone.classList.remove('uz-shake');
  void zone.offsetWidth; // reflow to restart animation
  zone.classList.add('uz-shake');
  setTimeout(() => zone.classList.remove('uz-shake'), 450);
}

function beginProcessing(filename) {
  document.getElementById('upload-zone').style.display = 'none';
  const overlay = document.getElementById('proc-overlay');
  const title = overlay.querySelector('.proc-title');
  if (title && filename) {
    title.innerHTML = `AI Processing <span style="color:var(--cyan);font-family:'JetBrains Mono',monospace;font-size:12px">${filename}</span>\u2026`;
  }
  overlay.querySelectorAll('.ps').forEach((s, i) => {
    s.className = 'ps';
    const labels = [
      '\uD83D\uDCC4 Reading Excel surgery records\u2026',
      '\uD83D\uDD0D Extracting patient & surgery data\u2026',
      '\uD83D\uDCC5 Calculating follow-up timelines\u2026',
      '\uD83E\uDDE0 Generating AI care recommendations\u2026',
      '\u2709 Preparing outreach messages\u2026'
    ];
    s.innerHTML = labels[i];
  });
  overlay.classList.add('show');
  runProcessingSteps(overlay);
}

function runProcessingSteps(overlay) {
  const steps = [...document.querySelectorAll('.ps')];
  let i = 0;
  const advance = () => {
    if (i > 0) {
      steps[i - 1].classList.remove('active');
      steps[i - 1].classList.add('done');
      const txt = steps[i - 1].textContent.replace(/^[^\w]+/, '');
      steps[i - 1].textContent = '✓ ' + txt;
    }
    if (i < steps.length) {
      steps[i].classList.add('active');
      i++;
      setTimeout(advance, 820 + Math.random() * 200);
    } else {
      setTimeout(() => {
        overlay.classList.remove('show');
        revealFollowups();
      }, 500);
    }
  };
  advance();
}

function revealFollowups() {
  const content = document.getElementById('fu-content');
  if (content) {
    content.style.display = 'block';
    if (!fuLoaded) { renderFollowupCards(); fuLoaded = true; }
  }
}

function renderFollowupCards() {
  const grid = document.getElementById('fu-grid');
  if (!grid) return;

  const cfgMap = {
    'critical':       { cls: 'fc-crit', badge: 'sb-crit', label: 'CRITICAL',       color: '#f43f5e', pct: 85 },
    'follow-up-due':  { cls: 'fc-warn', badge: 'sb-warn', label: 'FOLLOW-UP DUE',  color: '#f59e0b', pct: 65 },
    'on-track':       { cls: 'fc-good', badge: 'sb-good', label: 'ON TRACK',        color: '#00d68f', pct: 40 },
    'scheduled':      { cls: 'fc-info', badge: 'sb-info', label: 'SCHEDULED',       color: '#00c8e8', pct: 70 },
    'early-recovery': { cls: 'fc-info', badge: 'sb-info', label: 'EARLY RECOVERY',  color: '#7c3aed', pct: 15 },
    'final-check':    { cls: 'fc-good', badge: 'sb-good', label: 'FINAL CHECK',     color: '#00d68f', pct: 95 }
  };

  grid.innerHTML = '';
  patients.forEach((p, idx) => {
    const cfg = cfgMap[p.status] || cfgMap['on-track'];
    const card = document.createElement('div');
    card.className = `fu-card ${cfg.cls}`;
    card.style.animationDelay = `${idx * 0.07}s`;
    const overdueStyle = p.nextAppt === 'OVERDUE' ? 'style="color:var(--red);font-weight:700"' : '';
    card.innerHTML = `
      <div class="fc-glow"></div>
      <div class="fch">
        <div class="fcp">
          <div class="fca">${p.initials}</div>
          <div>
            <div class="fcn">${p.name}</div>
            <div class="fcd">Age ${p.age} &middot; ${p.email}</div>
          </div>
        </div>
        <span class="sbadge ${cfg.badge}">${cfg.label}</span>
      </div>
      <div class="fc-details">
        <div>
          <div class="fc-detail-lbl">Surgery Type</div>
          <div class="fc-detail-val">${p.surgery}</div>
        </div>
        <div>
          <div class="fc-detail-lbl">Surgery Date</div>
          <div class="fc-detail-val">${p.date}</div>
        </div>
        <div>
          <div class="fc-detail-lbl">Surgeon</div>
          <div class="fc-detail-val">${p.surgeon}</div>
        </div>
        <div>
          <div class="fc-detail-lbl">Next Appointment</div>
          <div class="fc-detail-val" ${overdueStyle}>${p.nextAppt}</div>
        </div>
      </div>
      <div class="fc-progress">
        <div class="fc-prog-lbl">Recovery Progress — Day ${p.daysPost} post-operative</div>
        <div class="prog-bar">
          <div class="prog-fill" id="pf${p.id}" style="width:0%;background:${cfg.color}"></div>
        </div>
        <div class="prog-info">
          <span>Day ${p.daysPost}</span>
          <span>${cfg.pct}%</span>
        </div>
      </div>
      <div class="fc-ai-rec">
        <div class="fc-ai-lbl">◈ AI Recommendation</div>
        <div class="fc-ai-txt">${p.rec}</div>
      </div>
      <div class="fc-btns">
        <button class="fc-btn" onclick="sendQuick('Generate detailed care plan for ${p.name}, ${p.surgery} patient, Day ${p.daysPost}')">View Plan</button>
        <button class="fc-btn" onclick="sendQuick('Draft a personalised follow-up reminder email for ${p.name}')">Draft Email</button>
        <button class="fc-btn fc-primary" onclick="openBookingModal()">Book Follow-Up</button>
      </div>`;
    grid.appendChild(card);

    // Animate progress bars
    setTimeout(() => {
      const fill = document.getElementById(`pf${p.id}`);
      if (fill) fill.style.width = cfg.pct + '%';
    }, 400 + idx * 100);
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   EMAIL CENTER
   ═══════════════════════════════════════════════════════════════════════════ */
function initEmailCenter() {
  renderEmailList('inbox');
}

function setFolder(folder, el) {
  currentFolder = folder;
  document.querySelectorAll('.ef').forEach(f => f.classList.remove('active'));
  el.classList.add('active');
  renderEmailList(folder);
  // Reset viewer
  document.getElementById('email-viewer').innerHTML = `
    <div class="ev-empty">
      <div class="ev-empty-icon">◎</div>
      <div>Select an email to view</div>
    </div>`;
}

function renderEmailList(folder) {
  const list = document.getElementById('email-list');
  if (!list) return;
  const items = emails[folder] || [];
  if (!items.length) {
    list.innerHTML = '<div style="text-align:center;color:var(--tx-3);padding:28px;font-size:12px;">No emails in this folder</div>';
    return;
  }
  list.innerHTML = items.map(e => {
    const tagHtml = e.tag
      ? `<span class="em-tag ${e.tag === 'ai' ? 'et-ai' : e.tag === 'rem' ? 'et-rem' : 'et-urg'}">${e.tag === 'ai' ? '◈ AI Draft' : e.tag === 'rem' ? '🔔 Reminder' : '⚠ Urgent'}</span>`
      : '';
    return `
      <div class="em-item" id="em-${e.id}" onclick="showEmail(${e.id})">
        ${e.unread ? '<div class="em-dot"></div>' : ''}
        <div class="em-row">
          <div class="em-from"${e.unread ? ' style="color:var(--tx-1)"' : ''}>${e.from}</div>
          <div class="em-time">${e.time}</div>
        </div>
        <div class="em-subj">${e.subject}</div>
        <div class="em-prev">${e.preview}</div>
        ${tagHtml}
      </div>`;
  }).join('');
}

function showEmail(id) {
  const allEmails = Object.values(emails).flat();
  const email = allEmails.find(e => e.id === id);
  if (!email) return;

  document.querySelectorAll('.em-item').forEach(i => i.classList.remove('active'));
  const el = document.getElementById(`em-${id}`);
  if (el) el.classList.add('active');

  const viewer = document.getElementById('email-viewer');
  viewer.innerHTML = `
    <div class="ev-hd">
      <div class="ev-subj">${email.subject}</div>
      <div class="ev-meta">
        <div class="ev-from">
          <div class="ev-av">${email.initials}</div>
          <div>
            <div class="ev-name">${email.from}</div>
            <div class="ev-addr">${email.addr}</div>
          </div>
        </div>
        <div class="ev-time">${email.time}</div>
      </div>
    </div>
    <div class="ev-body">${escHtml(email.body)}</div>
    <div class="ev-acts">
      <button class="btn-primary" onclick="openComposeModal()">Reply with AI &rsaquo;</button>
      <button class="btn-ghost">Forward</button>
      <button class="btn-ghost" onclick="showToast('📂 Email archived successfully')">Archive</button>
    </div>`;
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
}

/* ── Compose Modal ─────────────────────────────────────────────────────── */
function openComposeModal() {
  document.getElementById('compose-modal').classList.add('open');
  // Reset to default type
  composeType = 'followup';
  document.querySelectorAll('.ct').forEach(b => b.classList.remove('active'));
  document.querySelector('.ct')?.classList.add('active');
  setTimeout(() => generateEmail(), 100);
}

function closeComposeModal() {
  document.getElementById('compose-modal').classList.remove('open');
}

function setComposeType(type, el) {
  composeType = type;
  document.querySelectorAll('.ct').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  generateEmail();
}

function generateEmail() {
  const templates = {
    followup: {
      to: 'james.okafor@email.com',
      subject: 'Your 7-Day Post-Cataract Follow-Up — VisionSync Health',
      body: `Dear James,

We hope your recovery from cataract removal is progressing well.

This is a friendly reminder that your 7-day post-operative follow-up is scheduled for:

  📅 Date:      Friday, May 23, 2026
  ⏰ Time:      10:00 AM
  👨‍⚕️ Surgeon:   Dr. Priya Nair
  📍 Location:  VisionSync Health, Suite 300

Pre-Appointment Reminders:
  • Continue Moxifloxacin 0.5% antibiotic drops — 4x daily
  • Continue Prednisolone 1% steroid drops — 4x daily
  • Do NOT rub your eye under any circumstances
  • Wear UV-protective sunglasses outdoors
  • Avoid strenuous exercise until cleared by Dr. Nair

During this visit, Dr. Nair will assess your intraocular lens position, measure intraocular pressure, evaluate your visual acuity recovery, and check posterior capsule integrity.

Please contact us immediately if you experience:
  🚨 Sudden increase in pain or redness
  🚨 Significant vision changes or floaters
  🚨 Persistent discharge

We look forward to seeing you.

Warm regards,
VisionSync Health AI Care Coordinator
On behalf of Dr. Priya Nair, MD
📞 (555) 000-1234 | visionsync.health`
    },
    confirmation: {
      to: 'emma.thompson@email.com',
      subject: '✅ Appointment Confirmed — Day 5 Vitrectomy Check | May 25',
      body: `Dear Emma,

✅ Your appointment has been confirmed.

  📅 Date:       Sunday, May 25, 2026
  ⏰ Time:       11:00 AM
  👨‍⚕️ Surgeon:    Dr. Lucas Ferreira, Retinal Specialist
  🏥 Procedure:  Day 5 Post-Vitrectomy Check
  📍 Location:   VisionSync Health, Suite 300

You are on Day 5 of your post-operative recovery. Dr. Ferreira will assess retinal stability, monitor gas bubble resorption, and review your positioning compliance.

Before your appointment:
  ✓ Continue face-down positioning as instructed (45 min/hour minimum)
  ✓ Take all medications on schedule — do not stop drops
  ✓ Do NOT travel by air — the gas bubble can expand dangerously at altitude
  ✓ Have someone drive you to the appointment

A text reminder will be sent 2 hours before your appointment time.

VisionSync Health AI System
Powered by Neural Engine v3.2`
    },
    careplan: {
      to: 'sarah.martinez@email.com',
      subject: 'Your Personalised Corneal Transplant Care Plan — URGENT REVIEW REQUIRED',
      body: `Dear Sarah,

Following your Corneal Transplant (DSAEK) performed by Dr. Amara Osei on April 22, 2026, your AI care coordinator has flagged that your 30-day review is now OVERDUE.

⚠️ Please contact us immediately to reschedule this critical appointment.

─────────────────────────────────
YOUR PERSONALISED CARE PLAN
─────────────────────────────────

💊 MEDICATIONS (Do Not Stop Without Medical Advice):
  • Prednisolone 1% drops — lifelong, 4x daily initially
  • Antibiotic drops — complete the 4-week course
  • Cyclosporine 0.05% (if prescribed) — 2x daily

🚫 ONGOING RESTRICTIONS:
  • No heavy lifting (>5 lbs) for 4 weeks post-surgery
  • No swimming for 3 months
  • Avoid rubbing your eye — permanently

🚨 GRAFT REJECTION WARNING SIGNS — Seek Emergency Care:
  • Sudden or increasing blurred vision
  • New or worsening redness or pain
  • Increased sensitivity to light
  • Cloudiness of the cornea

📅 OUTSTANDING REVIEW (OVERDUE):
  30-day post-op check — Please call (555) 000-1234 today

📅 UPCOMING SCHEDULED REVIEWS:
  3-month review: July 22, 2026
  6-month review: October 22, 2026

VisionSync Health AI Care Team
Dr. Amara Osei, MD, Lead Surgeon`
    },
    discharge: {
      to: 'robert.singh@email.com',
      subject: 'PRK Recovery Milestone — 45-Day Assessment Complete',
      body: `Dear Robert,

Congratulations on reaching the 45-day milestone following your PRK Surgery on April 7, 2026.

─────────────────────────────────
45-DAY OUTCOME SUMMARY (AI Generated)
─────────────────────────────────

📊 VISUAL OUTCOMES:
  • Pre-op BCVA (corrected):  20/400
  • Current UCVA (uncorrected): 20/25 — Excellent ✓
  • Corneal Haze:              Grade 1 (mild, resolving normally)
  • Corneal Topography:        Regular, symmetric ablation zone
  • Overall Recovery Status:   Excellent 🟢

✅ YOU ARE NOW CLEARED FOR:
  • Return to all normal daily activities
  • Computer and screen use (no restriction)
  • Swimming (minimum 4 weeks post-op — now achieved)
  • Contact sports with appropriate protective eyewear

💊 MEDICATION CHANGES:
  • Steroid drops: BEGIN TAPER — 2x/day for 2 weeks, then discontinue
  • Lubricating drops: Continue as needed for dryness (may persist 3–6 months)
  • No other changes required

📅 YOUR NEXT REVIEW:
  3-month check — July 7, 2026 @ TBD

It has been a pleasure supporting your recovery journey.

Dr. Priya Nair, MD, Ophthalmologist
VisionSync Health`
    }
  };

  const tpl = templates[composeType] || templates.followup;
  const toEl   = document.getElementById('cm-to');
  const subEl  = document.getElementById('cm-subject');
  const bodyEl = document.getElementById('cm-body');
  if (toEl)   toEl.value   = tpl.to;
  if (subEl)  subEl.value  = tpl.subject;
  if (bodyEl) typeIn(bodyEl, tpl.body);
}

function typeIn(el, text) {
  el.value = '';
  let i = 0;
  const speed = () => i < 60 ? 18 : 3; // Slow start, then fast
  const go = () => {
    if (i < text.length) {
      el.value += text[i++];
      el.scrollTop = el.scrollHeight;
      setTimeout(go, speed());
    }
  };
  go();
}

function sendComposedEmail() {
  const to = document.getElementById('cm-to')?.value || 'patient';
  closeComposeModal();
  showToast(`📧 Email sent to ${to} via Gmail`);
}

/* ═══════════════════════════════════════════════════════════════════════════
   TOAST NOTIFICATION
   ═══════════════════════════════════════════════════════════════════════════ */
function showToast(msg) {
  const toast = document.getElementById('toast');
  const text  = document.getElementById('toast-msg');
  if (!toast || !text) return;
  text.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 4200);
}
