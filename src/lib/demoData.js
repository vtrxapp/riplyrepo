// ─────────────────────────────────────────────────────────────
// Portfolio demo seed data
// ─────────────────────────────────────────────────────────────
// Powers the standalone demo build (VITE_DEMO_MODE=true): everything here
// is hardcoded, fictional content — no real backend, no real people. Dates
// are computed relative to whenever this module loads (i.e. whenever a
// visitor opens the page), so "today"/"tomorrow"/"this week" events always
// look current no matter when the demo is viewed.

const DAY_MS = 24 * 60 * 60 * 1000;

function pad(n) { return String(n).padStart(2, '0'); }

// Returns { date, full_date } for a point in time `daysFromToday` days out
// at the given local hour/minute — `date` is a full ISO timestamp (what the
// real app sorts/filters events by), `full_date` is the bare YYYY-MM-DD
// calendar date (what display code parses to avoid UTC off-by-one days).
function atDay(daysFromToday, hour = 12, minute = 0) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + daysFromToday);
  const full_date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  d.setHours(hour, minute, 0, 0);
  return { date: d.toISOString(), full_date };
}

function bareDay(daysFromToday) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function ago(days, hours = 0) {
  return new Date(Date.now() - days * DAY_MS - hours * 3600000).toISOString();
}

function fmt12(hour, minute = 0) {
  const h12 = ((hour + 11) % 12) + 1;
  const ampm = hour >= 12 ? 'PM' : 'AM';
  return `${h12}:${pad(minute)} ${ampm}`;
}

const avatar = (n) => `https://i.pravatar.cc/200?img=${n}`;
const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=60`;

const GRAD = {
  blue:   'linear-gradient(135deg,#19BFFF,#0098F0)',
  purple: 'linear-gradient(135deg,#7C5CFF,#B06BFF)',
  green:  'linear-gradient(135deg,#10B981,#06B6D4)',
  pink:   'linear-gradient(135deg,#FF5A8A,#FF8A3D)',
  orange: 'linear-gradient(135deg,#F59E0B,#EF4444)',
  indigo: 'linear-gradient(135deg,#2F6BFF,#6C4DF2)',
};

// ─────────────────────────────────────────────
// Users — demo visitor is "Nhamo M" (u1)
// ─────────────────────────────────────────────
const users = [
  { id: 'u1', name: 'Nhamo M', email: 'nhamo.masanganise@riply.app', avatar_url: null, avatar_color: GRAD.blue,
    role: 'organizer', university: 'Riply University', campus: 'Main Campus', program: 'Media & Communications', year: '3rd Year' },
  { id: 'u2', name: 'Maya Chen', email: 'maya.chen@riply.app', avatar_url: avatar(5), avatar_color: GRAD.pink,
    role: 'student', university: 'Riply University', campus: 'Main Campus', program: 'Fine Arts', year: '4th Year' },
  { id: 'u3', name: 'Liam Carter', email: 'liam.carter@riply.app', avatar_url: avatar(14), avatar_color: GRAD.green,
    role: 'student', university: 'Riply University', campus: 'Main Campus', program: 'Environmental Science', year: '2nd Year' },
  { id: 'u4', name: 'Ava Thompson', email: 'ava.thompson@riply.app', avatar_url: avatar(25), avatar_color: GRAD.purple,
    role: 'student', university: 'Riply University', campus: 'Main Campus', program: 'Computer Science', year: '4th Year' },
  { id: 'u5', name: 'Noah Williams', email: 'noah.williams@riply.app', avatar_url: avatar(33), avatar_color: GRAD.orange,
    role: 'student', university: 'Riply University', campus: 'Main Campus', program: 'Film Studies', year: '3rd Year' },
  { id: 'u6', name: 'Zoe Martinez', email: 'zoe.martinez@riply.app', avatar_url: avatar(44), avatar_color: GRAD.indigo,
    role: 'student', university: 'Riply University', campus: 'Main Campus', program: 'Political Science', year: '4th Year' },
  { id: 'u7', name: 'Ethan Brooks', email: 'ethan.brooks@riply.app', avatar_url: null, avatar_color: GRAD.green,
    role: 'student', university: 'Riply University', campus: 'Main Campus', program: 'Economics', year: '2nd Year' },
  { id: 'u8', name: 'Sophia Patel', email: 'sophia.patel@riply.app', avatar_url: avatar(47), avatar_color: GRAD.pink,
    role: 'student', university: 'Riply University', campus: 'Main Campus', program: 'Psychology', year: '1st Year' },
  { id: 'u9', name: 'Marcus Webb', email: 'marcus.webb@riply.app', avatar_url: avatar(52), avatar_color: GRAD.orange,
    role: 'student', university: 'Riply University', campus: 'Main Campus', program: 'Architecture', year: '3rd Year' },
  { id: 'u10', name: 'Ria Desai', email: 'ria.desai@riply.app', avatar_url: null, avatar_color: GRAD.purple,
    role: 'student', university: 'Riply University', campus: 'Main Campus', program: 'Business', year: '1st Year' },
];

// ─────────────────────────────────────────────
// Groups
// ─────────────────────────────────────────────
const groups = [
  {
    id: 'g1', name: 'Founders & Makers', initial: 'F',
    description: 'A community for student founders, builders and anyone curious about startups. Weekly pitch nights, workshops and a no-judgment space to test your idea.',
    privacy: 'public', category: ['entrepreneurship'], logo_color: GRAD.indigo,
    cover_url: photo('photo-1529070538774-1843cb3265df'), avatar_url: null,
    admin_id: 'u1', member_count: 128, post_count: 0, event_count: 0,
    rules: ['Be respectful no tearing down someone\'s idea', 'No spam or unapproved self-promotion', 'Keep discussion on-topic for founders & builders'],
    permissions: { membersPost: true, requireApproval: true, allowInvites: true },
    social_links: { instagram: 'foundersandmakers', website: 'https://foundersandmakers.riply.app', discord: 'discord.gg/foundersandmakers' },
    archived: false, created_at: ago(260),
  },
  {
    id: 'g2', name: 'Lens Collective', initial: 'L',
    description: 'Student photographers sharing work, gear advice and weekly photo walks around campus and the city.',
    privacy: 'public', category: ['arts'], logo_color: GRAD.pink,
    cover_url: photo('photo-1452587925148-ce544e77e70d'), avatar_url: null,
    admin_id: 'u2', member_count: 64, post_count: 0, event_count: 0,
    rules: ['Credit photographers when resharing', 'Constructive feedback only', 'No AI-generated images in the critique channel'],
    permissions: { membersPost: true, requireApproval: false, allowInvites: true },
    social_links: { instagram: 'lenscollective', tiktok: 'lenscollective' },
    archived: false, created_at: ago(410),
  },
  {
    id: 'g3', name: 'Women Who Build', initial: 'W',
    description: 'A private community for women and non-binary students in tech mentorship, demo days and real talk about breaking into the industry.',
    privacy: 'private', category: ['innovation'], logo_color: GRAD.purple,
    cover_url: photo('photo-1529156069898-49953e39b3ac'), avatar_url: null,
    admin_id: 'u4', member_count: 52, post_count: 0, event_count: 0,
    rules: ['Membership by request we verify before approving', 'What\'s shared here stays here', 'Lift each other up'],
    permissions: { membersPost: true, requireApproval: false, allowInvites: false },
    social_links: { website: 'https://womenwhobuild.riply.app' },
    archived: false, created_at: ago(190),
  },
  {
    id: 'g4', name: 'Trailblazers Hiking Club', initial: 'T',
    description: 'Weekend hikes, sunrise summits and backpacking trips for every skill level. New hikers always welcome.',
    privacy: 'public', category: ['sports'], logo_color: GRAD.green,
    cover_url: photo('photo-1476231682828-37e571bc172f'), avatar_url: null,
    admin_id: 'u3', member_count: 97, post_count: 0, event_count: 0,
    rules: ['Always RSVP so we can plan carpools', 'Leave no trace', 'Tell someone if you can\'t make a hike you RSVP\'d to'],
    permissions: { membersPost: true, requireApproval: false, allowInvites: true },
    social_links: { instagram: 'trailblazershiking' },
    archived: false, created_at: ago(520),
  },
  {
    id: 'g5', name: 'Frame & Reel', initial: 'F',
    description: 'A collective for student filmmakers screenings, co-ops for crewing each other\'s shoots and a monthly short-film night.',
    privacy: 'public', category: ['culture'], logo_color: GRAD.orange,
    cover_url: photo('photo-1485846234645-a62644f84728'), avatar_url: null,
    admin_id: 'u5', member_count: 41, post_count: 0, event_count: 0,
    rules: ['Credit your crew', 'Screenings are spoiler-free zones', 'Be on time for call times'],
    permissions: { membersPost: true, requireApproval: false, allowInvites: true },
    social_links: { instagram: 'framereelclub' },
    archived: false, created_at: ago(140),
  },
  {
    id: 'g6', name: 'The Debate Chamber', initial: 'D',
    description: 'Competitive and casual debate practice, invitational prep and a standing Friday open-floor night. Private so we can keep prep material internal.',
    privacy: 'private', category: ['academic'], logo_color: GRAD.blue,
    cover_url: photo('photo-1505373877841-8d25f7d46678'), avatar_url: null,
    admin_id: 'u6', member_count: 38, post_count: 0, event_count: 0,
    rules: ['No prep material leaves the group', 'Argue the position, not the person', 'Show up prepared for assigned motions'],
    permissions: { membersPost: true, requireApproval: false, allowInvites: true },
    social_links: {},
    archived: false, created_at: ago(300),
  },
  {
    id: 'g7', name: 'Zimbabwean Students Association', initial: 'Z',
    description: 'A home away from home for Zimbabwean students Heritage Day celebrations, Shona & Ndebele language nights, braais and a community that\'s always got your back.',
    privacy: 'public', category: ['community'], logo_color: GRAD.green,
    cover_url: photo('photo-1523805009345-7448845a9e53'), avatar_url: null,
    admin_id: 'u1', member_count: 46, post_count: 0, event_count: 0,
    rules: ['Respect every culture and background', 'Keep Heritage Day prep details in the group until the reveal', 'All Zimbabwean students and friends welcome, no registration required'],
    permissions: { membersPost: true, requireApproval: false, allowInvites: true },
    social_links: { instagram: 'zsa.riply', whatsapp: 'chat.whatsapp.com/zsariply' },
    archived: false, created_at: ago(230),
  },
];

const group_members = [
  // g1 — Founders & Makers (Nhamo is admin)
  { group_id: 'g1', user_id: 'u1', role: 'admin', status: 'approved', joined_at: ago(260), last_post_read_at: ago(3) },
  { group_id: 'g1', user_id: 'u7', role: 'member', status: 'approved', joined_at: ago(200), last_post_read_at: ago(10) },
  { group_id: 'g1', user_id: 'u8', role: 'member', status: 'approved', joined_at: ago(150), last_post_read_at: ago(1) },
  { group_id: 'g1', user_id: 'u9', role: 'member', status: 'approved', joined_at: ago(90), last_post_read_at: ago(40) },
  { group_id: 'g1', user_id: 'u10', role: 'pending', joined_at: ago(1) },
  // g2 — Lens Collective (Nhamo is a member)
  { group_id: 'g2', user_id: 'u2', role: 'admin', status: 'approved', joined_at: ago(410) },
  { group_id: 'g2', user_id: 'u1', role: 'member', status: 'approved', joined_at: ago(95), last_post_read_at: ago(6) },
  { group_id: 'g2', user_id: 'u8', role: 'member', status: 'approved', joined_at: ago(70) },
  // g3 — Women Who Build (Nhamo is NOT a member)
  { group_id: 'g3', user_id: 'u4', role: 'admin', status: 'approved', joined_at: ago(190) },
  { group_id: 'g3', user_id: 'u8', role: 'member', status: 'approved', joined_at: ago(80) },
  // g4 — Trailblazers Hiking Club (Nhamo is a member)
  { group_id: 'g4', user_id: 'u3', role: 'admin', status: 'approved', joined_at: ago(520) },
  { group_id: 'g4', user_id: 'u1', role: 'member', status: 'approved', joined_at: ago(300), last_post_read_at: ago(14) },
  { group_id: 'g4', user_id: 'u9', role: 'member', status: 'approved', joined_at: ago(200) },
  { group_id: 'g4', user_id: 'u10', role: 'member', status: 'approved', joined_at: ago(60) },
  // g5 — Frame & Reel (Nhamo is NOT a member)
  { group_id: 'g5', user_id: 'u5', role: 'admin', status: 'approved', joined_at: ago(140) },
  { group_id: 'g5', user_id: 'u7', role: 'member', status: 'approved', joined_at: ago(100) },
  // g6 — The Debate Chamber (Nhamo is a member)
  { group_id: 'g6', user_id: 'u6', role: 'admin', status: 'approved', joined_at: ago(300) },
  { group_id: 'g6', user_id: 'u1', role: 'member', status: 'approved', joined_at: ago(120), last_post_read_at: ago(0, 20) },
  // g7 — Zimbabwean Students Association (Nhamo is admin)
  { group_id: 'g7', user_id: 'u1', role: 'admin', status: 'approved', joined_at: ago(230), last_post_read_at: ago(0, 8) },
  { group_id: 'g7', user_id: 'u8', role: 'member', status: 'approved', joined_at: ago(180) },
  { group_id: 'g7', user_id: 'u10', role: 'member', status: 'approved', joined_at: ago(50) },
];

// ─────────────────────────────────────────────
// Events
// ─────────────────────────────────────────────
const events = (() => {
  const t0 = atDay(0, 18, 30);
  const t1 = atDay(1, 7, 0);
  const t2 = atDay(2, 19, 0);
  const t3 = atDay(3, 17, 0);
  const t5 = atDay(5, 20, 0);
  const t0b = atDay(0, 19, 0);
  const t4 = atDay(4, 15, 0);
  const t21 = atDay(21, 9, 0);
  const t24 = atDay(24, 18, 0);
  const t0zim = atDay(0, 20, 0);
  const t6zim = atDay(6, 18, 30);
  return [
    { id: 'e1', title: 'Founders Pitch Night', description: 'Five student founders, five minutes each, real feedback from a panel of campus entrepreneurs-in-residence. Free pizza.', full_desc: 'Five student founders, five minutes each, real feedback from a panel of campus entrepreneurs-in-residence. Free pizza. Come to pitch or just to watch and ask questions either way you\'ll leave with a sharper sense of what makes an idea land.',
      category: 'entrepreneurship', tags: ['entrepreneurship'], location: 'Innovation Hub, Room 204', venue: 'Innovation Hub', room: '204', is_online: false,
      ...t0, start_time: fmt12(18, 30), time_range: `${fmt12(18, 30)} – ${fmt12(20, 30)}`, image_url: photo('photo-1475721027785-f74eccf877e2'),
      price: 'Free', capacity: 80, group_id: 'g1', is_public: true, user_id: 'u1', org: 'Founders & Makers', org_initial: 'F',
      attendee_count: 54, likes: 31, saves: 18, shares: 6, trending: false, views_count: 410, status: 'published', created_at: ago(9),
      rules: ['Arrive by 6:15 to grab a seat, doors close once pitches start', 'Keep questions for the open floor after each pitch', 'Be respectful, no tearing down someone\'s idea', 'Phones on silent during pitches'] },

    { id: 'e2', title: 'Campus Career Fair 2027', description: 'Over 40 employers on campus for a day internships, grad roles and a resume clinic running all afternoon.',
      category: 'career', tags: ['career'], location: 'Great Hall', venue: 'Great Hall', room: null, is_online: false,
      ...t5, start_time: fmt12(10, 0), time_range: `${fmt12(10, 0)} – ${fmt12(16, 0)}`, image_url: photo('photo-1515169067868-5387ec356754'),
      price: 'Free', capacity: null, group_id: null, is_public: true, user_id: 'u1', org: 'Nhamo M', org_initial: 'N',
      attendee_count: 612, likes: 204, saves: 150, shares: 61, trending: true, views_count: 2300, status: 'published', created_at: ago(20),
      rules: ['Business casual dress encouraged', 'Bring printed resumes, Wi-Fi gets overloaded for digital copies', 'Student ID required at check-in', 'No soliciting for non-hiring purposes'] },

    { id: 'e3', title: 'Golden Hour Photo Walk', description: 'A relaxed walk through the botanical gardens right as the light turns gold. All skill levels, phone cameras welcome.',
      category: 'arts', tags: ['arts'], location: 'Botanical Gardens, Main Gate', venue: 'Botanical Gardens', room: null, is_online: false,
      ...t2, start_time: fmt12(19, 0), time_range: `${fmt12(19, 0)} – ${fmt12(20, 30)}`, image_url: photo('photo-1452587925148-ce544e77e70d'),
      price: 'Free', capacity: 30, group_id: 'g2', is_public: true, user_id: 'u2', org: 'Lens Collective', org_initial: 'L',
      attendee_count: 22, likes: 19, saves: 11, shares: 2, trending: false, views_count: 180, status: 'published', created_at: ago(5),
      rules: ['Meet at the Main Gate 10 minutes early', 'Stay on marked paths, the gardens are a working research space', 'Credit the gardens if you post your shots', 'Bring water, there\'s no shade for most of the route'] },

    { id: 'e4', title: 'Intro to Portrait Lighting Workshop', description: 'Hands-on session with the club\'s studio lights and a few volunteer models. Bring any camera, even a phone.',
      category: 'arts', tags: ['arts'], location: 'Arts Building Studio 3', venue: 'Arts Building', room: 'Studio 3', is_online: false,
      ...t3, start_time: fmt12(17, 0), time_range: `${fmt12(17, 0)} – ${fmt12(19, 0)}`, image_url: photo('photo-1498050108023-c5249f4df085'),
      price: '15', capacity: 20, group_id: 'g2', is_public: true, user_id: 'u2', org: 'Lens Collective', org_initial: 'L',
      attendee_count: 14, likes: 9, saves: 7, shares: 1, trending: false, views_count: 95, status: 'published', created_at: ago(12),
      original_price: '20',
      rules: ['Bring your own camera, no rentals on site', 'Scholarship spots available, comment on the group post', 'Be respectful of the volunteer models', 'No outside flash units, the studio lights are preset'] },

    { id: 'e5', title: 'Sunrise Summit Hike Mt. Ridgeline', description: 'A moderate 6-mile round trip timed to catch sunrise from the summit. Headlamps required, carpool list in the group chat.',
      category: 'sports', tags: ['sports'], location: 'Mt. Ridgeline Trailhead', venue: 'Mt. Ridgeline Trailhead', room: null, is_online: false,
      ...t1, start_time: fmt12(7, 0), time_range: `${fmt12(7, 0)} – ${fmt12(11, 0)}`, image_url: photo('photo-1476231682828-37e571bc172f'),
      price: 'Free', capacity: 25, group_id: 'g4', is_public: true, user_id: 'u3', org: 'Trailblazers Hiking Club', org_initial: 'T',
      attendee_count: 19, likes: 23, saves: 14, shares: 4, trending: false, views_count: 160, status: 'published', created_at: ago(7),
      rules: ['Always RSVP so we can plan carpools', 'Headlamp required, the trailhead is unlit before sunrise', 'Leave no trace', 'Tell someone if you can\'t make a hike you RSVP\'d to'] },

    { id: 'e6', title: 'Backpacking 101: Gear & Safety', description: 'A primer before our first overnight trip of the semester what to pack, what to skip and how to read a trail map.',
      category: 'sports', tags: ['sports'], location: 'Outdoor Rec Center', venue: 'Outdoor Rec Center', room: null, is_online: false,
      ...t21, start_time: fmt12(9, 0), time_range: `${fmt12(9, 0)} – ${fmt12(10, 30)}`, image_url: photo('photo-1551632811-561732d1e306'),
      price: 'Free', capacity: 40, group_id: 'g4', is_public: true, user_id: 'u3', org: 'Trailblazers Hiking Club', org_initial: 'T',
      attendee_count: 8, likes: 6, saves: 9, shares: 0, trending: false, views_count: 70, status: 'published', created_at: ago(3),
      rules: ['Bring whatever pack you already own, nothing to buy for this one', 'Questions during the demos, not after', 'Open to all experience levels', 'Stick around after for one-on-one gear checks'] },

    { id: 'e7', title: 'Pitch Her: Women in Tech Demo Day', description: 'Members of Women Who Build demo projects built this semester open to the whole campus, not just group members.',
      category: 'innovation', tags: ['innovation'], location: 'Engineering Atrium', venue: 'Engineering Atrium', room: null, is_online: false,
      ...t2, start_time: fmt12(18, 0), time_range: `${fmt12(18, 0)} – ${fmt12(20, 0)}`, image_url: photo('photo-1529156069898-49953e39b3ac'),
      price: 'Free', capacity: 150, group_id: 'g3', is_public: true, user_id: 'u4', org: 'Women Who Build', org_initial: 'W',
      attendee_count: 87, likes: 64, saves: 29, shares: 12, trending: true, views_count: 740, status: 'published', created_at: ago(15),
      rules: ['Open to the whole campus, not just group members', 'Demo tables close at 7:30 sharp for the panel Q&A', 'Constructive feedback only', 'Tag the teams you visit when you post about it'] },

    { id: 'e8', title: 'Indie Shorts Screening Night', description: 'Six student-made shorts, under 10 minutes each, followed by a short Q&A with the directors.',
      category: 'culture', tags: ['culture'], location: 'Media Arts Theater', venue: 'Media Arts Theater', room: null, is_online: false,
      ...t0b, start_time: fmt12(19, 0), time_range: `${fmt12(19, 0)} – ${fmt12(21, 0)}`, image_url: photo('photo-1485846234645-a62644f84728'),
      price: 'Free', capacity: 120, group_id: 'g5', is_public: true, user_id: 'u5', org: 'Frame & Reel', org_initial: 'F',
      attendee_count: 76, likes: 41, saves: 20, shares: 5, trending: false, views_count: 390, status: 'published', created_at: ago(11),
      rules: ['Seats fill fast, arrive 15 minutes early', 'No recording the screening, phones away during films', 'Stay for the Q&A, it\'s half the point', 'Spoiler-free in the lobby until everyone\'s seen it'] },

    { id: 'e9', title: 'Spring Debate Invitational', description: 'Our biggest tournament of the year, hosting six visiting teams. Judges and timekeepers always needed message an admin if you want to help out.',
      category: 'academic', tags: ['academic'], location: 'Humanities Hall', venue: 'Humanities Hall', room: null, is_online: false,
      ...t24, start_time: fmt12(9, 0), time_range: `${fmt12(9, 0)} – ${fmt12(17, 0)}`, image_url: photo('photo-1505373877841-8d25f7d46678'),
      price: 'Free', capacity: null, group_id: 'g6', is_public: true, user_id: 'u6', org: 'The Debate Chamber', org_initial: 'D',
      attendee_count: 33, likes: 17, saves: 10, shares: 2, trending: false, views_count: 150, status: 'published', created_at: ago(18),
      rules: ['Judges and timekeepers always needed, message an admin to help out', 'Argue the position, not the person', 'Rounds run on schedule, late arrivals wait for the next round', 'Visiting teams get priority seating in the front rows'] },

    { id: 'e10', title: 'Battle of the Bands: Campus Finals', description: 'Six student bands, one trophy. Doors open early for the food trucks this one sells out every year.',
      category: 'festival', tags: ['festival'], location: 'Quad Amphitheater', venue: 'Quad Amphitheater', room: null, is_online: false,
      ...t4, start_time: fmt12(15, 0), time_range: `${fmt12(15, 0)} – ${fmt12(22, 0)}`, image_url: photo('photo-1540575467063-178a50c2df87'),
      price: '10', capacity: 500, group_id: null, is_public: true, user_id: 'u1', org: 'Nhamo M', org_initial: 'N',
      attendee_count: 318, likes: 140, saves: 88, shares: 34, trending: true, views_count: 1850, status: 'published', created_at: ago(30),
      original_price: '15',
      rules: ['Doors open early for the food trucks, this one sells out every year', 'No outside food or drink in the amphitheater', 'Bags are subject to search at entry', 'Re-entry allowed with a hand stamp'] },

    { id: 'e11', title: 'Zimbabwe Heritage Day Celebration', description: 'Traditional dress, mbira music, a Shona/Ndebele poetry reading and a braai to close out the night. Our biggest night of the semester.',
      category: 'culture', tags: ['culture'], location: 'Great Hall', venue: 'Great Hall', room: null, is_online: false,
      ...atDay(-14, 18, 0), start_time: fmt12(18, 0), time_range: `${fmt12(18, 0)} – ${fmt12(22, 0)}`, image_url: photo('photo-1523805009345-7448845a9e53'),
      price: 'Free', capacity: 200, group_id: 'g7', is_public: true, user_id: 'u1', org: 'Zimbabwean Students Association', org_initial: 'Z',
      attendee_count: 164, likes: 92, saves: 30, shares: 21, trending: false, views_count: 980, status: 'published', created_at: ago(40),
      rules: ['Respect every culture and background', 'Traditional dress encouraged but never required', 'All Zimbabwean students and friends welcome, no registration required', 'Please help with cleanup after the braai'] },

    { id: 'e12', title: 'Shona & Ndebele Language Exchange Night', description: 'Casual conversation practice over tea and chimodzi beginners welcome, no pressure, just community.',
      category: 'community', tags: ['community'], location: 'International Student Lounge', venue: 'International Student Lounge', room: null, is_online: false,
      ...t6zim, start_time: fmt12(18, 30), time_range: `${fmt12(18, 30)} – ${fmt12(20, 0)}`, image_url: photo('photo-1529390079861-591de354faf5'),
      price: 'Free', capacity: 40, group_id: 'g7', is_public: true, user_id: 'u1', org: 'Zimbabwean Students Association', org_initial: 'Z',
      attendee_count: 26, likes: 14, saves: 9, shares: 1, trending: false, views_count: 120, status: 'published', created_at: ago(6),
      rules: ['Beginners welcome, no pressure', 'Come practice, not perform, mistakes are part of learning', 'Bring a friend who wants to learn too', 'Tea and chimodzi provided, feel free to bring a snack to share'] },

    { id: 'e13', title: 'Zim Vibes: Afrobeat, Amapiano & Sungura Night', description: 'DJ sets running sungura, amapiano and afrobeat back to back all night doors at 8, no cover before 9.',
      category: 'festival', tags: ['festival'], location: 'Student Union Ballroom', venue: 'Student Union Ballroom', room: null, is_online: false,
      ...t0zim, start_time: fmt12(20, 0), time_range: `${fmt12(20, 0)} – ${fmt12(23, 59)}`, image_url: photo('photo-1470225620780-dba8ba36b745'),
      price: '12', capacity: 200, group_id: null, is_public: true, user_id: 'u1', org: 'Nhamo M', org_initial: 'N',
      attendee_count: 96, likes: 58, saves: 22, shares: 9, trending: true, views_count: 740, status: 'published', created_at: ago(10),
      rules: ['Doors at 8, no cover before 9', 'Valid student or photo ID required at entry', '18+ event, no exceptions', 'Re-entry stamps given at the door'] },
  ];
})();

const event_likes = [
  { user_id: 'u1', event_id: 'e2' },
  { user_id: 'u1', event_id: 'e7' },
  { user_id: 'u1', event_id: 'e10' },
];
const event_saves = [
  { user_id: 'u1', event_id: 'e2' },
  { user_id: 'u1', event_id: 'e5' },
];
const event_shares = [];

// ─────────────────────────────────────────────
// Spaces (drop-in hangouts, separate from scheduled events)
// ─────────────────────────────────────────────
const spaces = [
  { id: 's1', title: 'Library 3rd Floor Study Room', description: 'Open study block before finals bring your own snacks, we\'ve got the whiteboard markers.',
    group_id: null, host_id: 'u8', host_text: 'Sophia Patel', host_avatar: avatar(47), host_color: GRAD.pink, host_is_group: false,
    category: 'study', location: 'Main Library, Room 3B', is_online: false, meeting_link: null, meeting_platform: null,
    time: fmt12(14, 0), duration: '2 hours', repeat_weeks: null, price: 0, is_free: true, max_spots: 12, participants: 7, started: false,
    day: bareDay(0), avatar_color: GRAD.pink, avatar_initial: 'S', image_url: photo('photo-1517457373958-b7bdd4587205'), created_at: ago(2) },

  { id: 's2', title: 'Founders Co-Working Hours', description: 'Drop-in co-working for anyone building something show up, work on your thing, ask for feedback if you want it.',
    group_id: 'g1', host_id: 'u1', host_text: 'Founders & Makers', host_avatar: null, host_color: GRAD.indigo, host_is_group: true,
    category: 'business', location: 'Innovation Hub Lounge', is_online: false, meeting_link: null, meeting_platform: null,
    time: fmt12(13, 0), duration: '3 hours', repeat_weeks: 12, price: 0, is_free: true, max_spots: 20, participants: 11, started: false,
    day: bareDay(1), avatar_color: GRAD.indigo, avatar_initial: 'F', image_url: photo('photo-1529070538774-1843cb3265df'), created_at: ago(40) },

  { id: 's3', title: 'Pickup Basketball Rec Courts', description: 'Casual 3v3, winner stays on. All levels, just show up.',
    group_id: null, host_id: 'u9', host_text: 'Marcus Webb', host_avatar: avatar(52), host_color: GRAD.orange, host_is_group: false,
    category: 'sports', location: 'Rec Center Outdoor Courts', is_online: false, meeting_link: null, meeting_platform: null,
    time: fmt12(17, 30), duration: '90 minutes', repeat_weeks: null, price: 0, is_free: true, max_spots: 10, participants: 6, started: false,
    day: bareDay(2), avatar_color: GRAD.orange, avatar_initial: 'M', image_url: null, created_at: ago(1) },

  { id: 's4', title: 'Film Crit & Watch Party', description: 'Bring a movie recommendation or just come watch whatever wins the vote. Popcorn provided.',
    group_id: 'g5', host_id: 'u5', host_text: 'Frame & Reel', host_avatar: null, host_color: GRAD.orange, host_is_group: true,
    category: 'arts', location: 'Media Arts Lounge', is_online: false, meeting_link: null, meeting_platform: null,
    time: fmt12(20, 0), duration: '3 hours', repeat_weeks: null, price: 0, is_free: true, max_spots: 30, participants: 16, started: false,
    day: bareDay(3), avatar_color: GRAD.orange, avatar_initial: 'F', image_url: photo('photo-1485846234645-a62644f84728'), created_at: ago(6) },

  { id: 's5', title: 'Virtual Resume Review', description: 'Drop your resume in the chat, get live feedback from a few seniors who just went through recruiting.',
    group_id: null, host_id: 'u7', host_text: 'Ethan Brooks', host_avatar: null, host_color: GRAD.green, host_is_group: false,
    category: 'career', location: null, is_online: true, meeting_link: 'https://meet.riply.app/resume-review', meeting_platform: 'Zoom',
    time: fmt12(18, 0), duration: '1 hour', repeat_weeks: null, price: 0, is_free: true, max_spots: 50, participants: 9, started: false,
    day: bareDay(0), avatar_color: GRAD.green, avatar_initial: 'E', image_url: null, created_at: ago(1) },

  { id: 's6', title: 'Sunset Sketch Session', description: 'Grab a sketchbook and join us on the quad lawn for golden hour. Loaner pencils available.',
    group_id: 'g2', host_id: 'u2', host_text: 'Lens Collective', host_avatar: null, host_color: GRAD.pink, host_is_group: true,
    category: 'arts', location: 'Main Quad Lawn', is_online: false, meeting_link: null, meeting_platform: null,
    time: fmt12(18, 30), duration: '90 minutes', repeat_weeks: null, price: 0, is_free: true, max_spots: 25, participants: 10, started: false,
    day: bareDay(4), avatar_color: GRAD.pink, avatar_initial: 'L', image_url: photo('photo-1452587925148-ce544e77e70d'), created_at: ago(2) },
];

const space_participants = [
  { space_id: 's1', user_id: 'u1', joined_at: ago(1) },
  { space_id: 's2', user_id: 'u1', joined_at: ago(3) },
];

// ─────────────────────────────────────────────
// Posts (group feeds)
// ─────────────────────────────────────────────
const posts = [
  { id: 'p1', group_id: 'g1', user_id: 'u1', content: 'Huge turnout expected tonight if you\'re pitching, get to the room 15 min early for the mic check. See everyone there!', text: 'Huge turnout expected tonight if you\'re pitching, get to the room 15 min early for the mic check. See everyone there!',
    author_name: 'Founders & Makers', author_initial: 'F', author_color: GRAD.indigo, avatar_url: null, author_is_group: true,
    status: 'published', likes_count: 28, comment_count: 3, linked_event_id: 'e1', linked_event_title: 'Founders Pitch Night',
    linked_event_date: 'Today', linked_event_time: fmt12(18, 30), created_at: ago(0, 6) },

  { id: 'p2', group_id: 'g1', user_id: 'u9', content: 'Does anyone have a spare HDMI-to-USB-C adapter I could borrow for tonight\'s pitch? Mine died this morning 😅', text: 'Does anyone have a spare HDMI-to-USB-C adapter I could borrow for tonight\'s pitch? Mine died this morning 😅',
    author_name: 'Marcus Webb', author_initial: 'M', author_color: GRAD.orange, avatar_url: avatar(52), author_is_group: false,
    status: 'published', likes_count: 4, comment_count: 2, created_at: ago(0, 9) },

  { id: 'p3', group_id: 'g1', user_id: 'u7', content: 'Loved last week\'s session the feedback on timing my pitch under 4 minutes actually changed how I\'m structuring the deck. Small group energy is unmatched.', text: 'Loved last week\'s session the feedback on timing my pitch under 4 minutes actually changed how I\'m structuring the deck. Small group energy is unmatched.',
    author_name: 'Ethan Brooks', author_initial: 'E', author_color: GRAD.green, avatar_url: null, author_is_group: false,
    status: 'published', likes_count: 15, comment_count: 1, created_at: ago(3) },

  { id: 'p4', group_id: 'g1', user_id: 'u8', content: 'Quick poll which should we cover in next month\'s workshop?', text: 'Quick poll which should we cover in next month\'s workshop?',
    author_name: 'Sophia Patel', author_initial: 'S', author_color: GRAD.pink, avatar_url: avatar(47), author_is_group: false,
    status: 'published', likes_count: 9, comment_count: 4,
    poll_options: ['Fundraising 101', 'Finding a co-founder', 'Talking to your first customers'],
    poll_votes: { 'Fundraising 101': 11, 'Finding a co-founder': 6, 'Talking to your first customers': 9 },
    poll_voter_ids: ['u7', 'u9', 'u1'], poll_expires_at: new Date(Date.now() + 3 * DAY_MS).toISOString(),
    created_at: ago(2) },

  { id: 'p5', group_id: 'g1', user_id: 'u9', content: 'Thinking about pitching my campus laundry-pickup idea next month would love 2-3 people to stress-test the business model with me beforehand. DM me!', text: 'Thinking about pitching my campus laundry-pickup idea next month would love 2-3 people to stress-test the business model with me beforehand. DM me!',
    author_name: 'Marcus Webb', author_initial: 'M', author_color: GRAD.orange, avatar_url: avatar(52), author_is_group: false,
    status: 'pending', likes_count: 0, comment_count: 0, created_at: ago(0, 2) },

  { id: 'p6', group_id: 'g2', user_id: 'u2', content: 'A few frames from Sunday\'s golden hour walk through the gardens 📷', text: 'A few frames from Sunday\'s golden hour walk through the gardens 📷',
    author_name: 'Maya Chen', author_initial: 'M', author_color: GRAD.pink, avatar_url: avatar(5), author_is_group: false,
    status: 'published', likes_count: 42, comment_count: 6, image_url: photo('photo-1452587925148-ce544e77e70d'),
    images: [photo('photo-1452587925148-ce544e77e70d')], created_at: ago(4) },

  { id: 'p7', group_id: 'g2', user_id: 'u1', content: 'Finally got a shot I\'m proud of with the club\'s 50mm thanks to whoever left the lens cleaning kit in the gear closet, lifesaver.', text: 'Finally got a shot I\'m proud of with the club\'s 50mm thanks to whoever left the lens cleaning kit in the gear closet, lifesaver.',
    author_name: 'Nhamo M', author_initial: 'N', author_color: GRAD.blue, avatar_url: null, author_is_group: false,
    status: 'published', likes_count: 21, comment_count: 2, created_at: ago(6) },

  { id: 'p8', group_id: 'g2', user_id: 'u8', content: 'Reminder: portrait lighting workshop is paid ($15) to cover studio time, but we\'ve got two scholarship spots comment if you\'d like one, no questions asked.', text: 'Reminder: portrait lighting workshop is paid ($15) to cover studio time, but we\'ve got two scholarship spots comment if you\'d like one, no questions asked.',
    author_name: 'Sophia Patel', author_initial: 'S', author_color: GRAD.pink, avatar_url: avatar(47), author_is_group: false,
    status: 'published', likes_count: 17, comment_count: 3, linked_event_id: 'e4', linked_event_title: 'Intro to Portrait Lighting Workshop',
    linked_event_date: 'This week', linked_event_time: fmt12(17, 0), created_at: ago(1) },

  { id: 'p9', group_id: 'g4', user_id: 'u3', content: 'Trail conditions look great for tomorrow\'s sunrise hike clear skies, cool morning. Meet at the trailhead lot by 6:40 so we can start right at 7.', text: 'Trail conditions look great for tomorrow\'s sunrise hike clear skies, cool morning. Meet at the trailhead lot by 6:40 so we can start right at 7.',
    author_name: 'Trailblazers Hiking Club', author_initial: 'T', author_color: GRAD.green, avatar_url: null, author_is_group: true,
    status: 'published', likes_count: 26, comment_count: 5, linked_event_id: 'e5', linked_event_title: 'Sunrise Summit Hike Mt. Ridgeline',
    linked_event_date: 'Tomorrow', linked_event_time: fmt12(7, 0), created_at: ago(0, 14) },

  { id: 'p10', group_id: 'g4', user_id: 'u10', content: 'My knees are still thanking the group for the trekking pole recommendations from last trip 😂 night and day difference on the descent.', text: 'My knees are still thanking the group for the trekking pole recommendations from last trip 😂 night and day difference on the descent.',
    author_name: 'Ria Desai', author_initial: 'R', author_color: GRAD.purple, avatar_url: null, author_is_group: false,
    status: 'published', likes_count: 13, comment_count: 2, created_at: ago(8) },

  { id: 'p11', group_id: 'g4', user_id: 'u9', content: 'Looking to borrow a 65L backpacking pack for the overnight trip in three weeks happy to pay a bit for the loan. Anyone?', text: 'Looking to borrow a 65L backpacking pack for the overnight trip in three weeks happy to pay a bit for the loan. Anyone?',
    author_name: 'Marcus Webb', author_initial: 'M', author_color: GRAD.orange, avatar_url: avatar(52), author_is_group: false,
    status: 'published', likes_count: 3, comment_count: 1, created_at: ago(1) },

  { id: 'p12', group_id: 'g6', user_id: 'u6', content: 'Motion for Friday\'s open floor: "This house would abolish the electoral college." Prep your case either side, we\'ll draw sides at the door.', text: 'Motion for Friday\'s open floor: "This house would abolish the electoral college." Prep your case either side, we\'ll draw sides at the door.',
    author_name: 'The Debate Chamber', author_initial: 'D', author_color: GRAD.blue, avatar_url: null, author_is_group: true,
    status: 'published', likes_count: 11, comment_count: 4, created_at: ago(2) },

  { id: 'p13', group_id: 'g6', user_id: 'u1', content: 'Does anyone have the judging rubric from last year\'s invitational? Trying to calibrate my prep against how we\'ll actually be scored.', text: 'Does anyone have the judging rubric from last year\'s invitational? Trying to calibrate my prep against how we\'ll actually be scored.',
    author_name: 'Nhamo M', author_initial: 'N', author_color: GRAD.blue, avatar_url: null, author_is_group: false,
    status: 'published', likes_count: 5, comment_count: 2, created_at: ago(5) },

  { id: 'p14', group_id: 'g3', user_id: 'u4', content: 'Demo Day lineup is locked 9 projects, 5 minutes each and a panel of alumni now working at some genuinely great companies. So proud of this cohort.', text: 'Demo Day lineup is locked 9 projects, 5 minutes each and a panel of alumni now working at some genuinely great companies. So proud of this cohort.',
    author_name: 'Women Who Build', author_initial: 'W', author_color: GRAD.purple, avatar_url: null, author_is_group: true,
    status: 'published', likes_count: 34, comment_count: 6, linked_event_id: 'e7', linked_event_title: 'Pitch Her: Women in Tech Demo Day',
    linked_event_date: 'This week', linked_event_time: fmt12(18, 0), created_at: ago(2) },

  { id: 'p15', group_id: 'g5', user_id: 'u5', content: 'Screening night tonight! Six shorts, directors doing a short Q&A after. Doors at 6:45, lights down at 7.', text: 'Screening night tonight! Six shorts, directors doing a short Q&A after. Doors at 6:45, lights down at 7.',
    author_name: 'Frame & Reel', author_initial: 'F', author_color: GRAD.orange, avatar_url: null, author_is_group: true,
    status: 'published', likes_count: 22, comment_count: 2, linked_event_id: 'e8', linked_event_title: 'Indie Shorts Screening Night',
    linked_event_date: 'Today', linked_event_time: fmt12(19, 0), created_at: ago(0, 10) },
];

const post_comments = [
  { id: 'cm1', post_id: 'p1', user_id: 'u9', content: 'Can\'t wait, see you all there!', author_name: 'Marcus Webb', author_initial: 'M', author_color: GRAD.orange, author_avatar_url: avatar(52), likes_count: 2, created_at: ago(0, 5) },
  { id: 'cm2', post_id: 'p1', user_id: 'u8', content: 'Is there still a sign-up sheet for pitching or is it full?', author_name: 'Sophia Patel', author_initial: 'S', author_color: GRAD.pink, author_avatar_url: avatar(47), likes_count: 0, created_at: ago(0, 4) },
  { id: 'cm3', post_id: 'p1', user_id: 'u1', content: 'A couple slots left DM me!', author_name: 'Nhamo M', author_initial: 'N', author_color: GRAD.blue, author_avatar_url: null,
    reply_to_id: 'cm2', reply_to_name: 'Sophia Patel', likes_count: 1, created_at: ago(0, 3) },
  { id: 'cm4', post_id: 'p6', user_id: 'u1', content: 'The third one is incredible, what lens?', author_name: 'Nhamo M', author_initial: 'N', author_color: GRAD.blue, author_avatar_url: null, likes_count: 3, created_at: ago(4) },
  { id: 'cm5', post_id: 'p6', user_id: 'u2', content: 'Club\'s 85mm 1.8 borrow it any time!', author_name: 'Maya Chen', author_initial: 'M', author_color: GRAD.pink, author_avatar_url: avatar(5),
    reply_to_id: 'cm4', reply_to_name: 'Nhamo M', likes_count: 2, created_at: ago(3, 20) },
  { id: 'cm6', post_id: 'p9', user_id: 'u1', content: 'Setting an alarm right now, see you at the trailhead!', author_name: 'Nhamo M', author_initial: 'N', author_color: GRAD.blue, author_avatar_url: null, likes_count: 1, created_at: ago(0, 12) },
];

// ─────────────────────────────────────────────
// Chats, chat participants, messages
// ─────────────────────────────────────────────
const chats = [
  { id: 'c1', name: null, initial: null, color: null, group_id: null,
    last_message: 'Sounds good, see you at the pitch night tonight!', last_message_at: ago(0, 2), last_message_sender_id: 'u9' },
  { id: 'c2', name: null, initial: null, color: null, group_id: null,
    last_message: 'Thank you so much for the feedback on my deck 🙏', last_message_at: ago(1), last_message_sender_id: 'u8' },
  { id: 'c3', name: null, initial: null, color: null, group_id: null,
    last_message: 'Perfect, I\'ll bring the trekking poles', last_message_at: ago(5), last_message_sender_id: 'u1' },
  // Group admin / UMSU support thread for g1 (Nhamo is g1's admin) — shows
  // off the group-admin chat icon badge built this session.
  { id: 'c4', name: 'UMSU Support', initial: 'U', color: GRAD.blue, group_id: 'g1',
    last_message: 'Approved your room booking for Founders Pitch Night is confirmed through the semester.', last_message_at: ago(0, 1), last_message_sender_id: 'support-1' },
];

const chat_participants = [
  { chat_id: 'c1', user_id: 'u1', last_read_at: ago(0, 3), muted: false },
  { chat_id: 'c1', user_id: 'u9', last_read_at: ago(0, 2) },
  { chat_id: 'c2', user_id: 'u1', last_read_at: ago(2), muted: false },
  { chat_id: 'c2', user_id: 'u8', last_read_at: ago(1) },
  { chat_id: 'c3', user_id: 'u1', last_read_at: ago(5), muted: false },
  { chat_id: 'c3', user_id: 'u3', last_read_at: ago(5) },
  { chat_id: 'c4', user_id: 'u1', last_read_at: ago(1), muted: false },
  { chat_id: 'c4', user_id: 'support-1', last_read_at: ago(0, 1) },
];

const messages = [
  { id: 'm1', chat_id: 'c1', sender_id: 'u9', content: 'Hey, did you end up finding an HDMI adapter?', created_at: ago(0, 6) },
  { id: 'm2', chat_id: 'c1', sender_id: 'u1', content: 'Yep, borrowed one from the front desk you\'re all set for tonight.', created_at: ago(0, 4) },
  { id: 'm3', chat_id: 'c1', sender_id: 'u9', content: 'Sounds good, see you at the pitch night tonight!', created_at: ago(0, 2) },

  { id: 'm4', chat_id: 'c2', sender_id: 'u8', content: 'Hi Nhamo! Loved your feedback after last week\'s session.', created_at: ago(1, 4) },
  { id: 'm5', chat_id: 'c2', sender_id: 'u1', content: 'Of course your framing of the problem was already really strong, just tighten the ask at the end.', created_at: ago(1, 2) },
  { id: 'm6', chat_id: 'c2', sender_id: 'u8', content: 'Thank you so much for the feedback on my deck 🙏', created_at: ago(1) },

  { id: 'm7', chat_id: 'c3', sender_id: 'u3', content: 'Heading out tomorrow need anything for the hike?', created_at: ago(6) },
  { id: 'm8', chat_id: 'c3', sender_id: 'u1', content: 'Could use a spare set of trekking poles if anyone has them!', created_at: ago(5, 2) },
  { id: 'm9', chat_id: 'c3', sender_id: 'u1', content: 'Perfect, I\'ll bring the trekking poles', created_at: ago(5) },

  { id: 'm10', chat_id: 'c4', sender_id: 'u1', content: 'Hi following up on the room booking request for our weekly pitch nights, any update?', created_at: ago(1, 3) },
  { id: 'm11', chat_id: 'c4', sender_id: 'support-1', content: 'Approved your room booking for Founders Pitch Night is confirmed through the semester.', created_at: ago(0, 1) },
];

// ─────────────────────────────────────────────
// Notifications
// ─────────────────────────────────────────────
const notifications = [
  { id: 'n1', user_id: 'u1', type: 'like', title: 'Maya Chen liked your post', body: 'Finally got a shot I\'m proud of with the club\'s 50mm...', read: false, created_at: ago(0, 3) },
  { id: 'n2', user_id: 'u1', type: 'comment', title: 'Marcus Webb replied to your comment', body: 'Appreciate you looking out, thank you!', read: false, created_at: ago(0, 5) },
  { id: 'n3', user_id: 'u1', type: 'event', title: 'Sunrise Summit Hike is tomorrow', body: 'Meet at the trailhead lot by 6:40 AM.', read: false, created_at: ago(0, 10) },
  { id: 'n4', user_id: 'u1', type: 'message', title: 'Sophia Patel sent you a message', body: 'Thank you so much for the feedback on my deck 🙏', read: true, created_at: ago(1) },
  { id: 'n5', user_id: 'u1', type: 'like', title: '3 people liked your comment', body: 'Setting an alarm right now, see you at the trailhead!', read: true, created_at: ago(2) },
  { id: 'n6', user_id: 'u1', type: 'event', title: 'Your event was liked', body: 'Battle of the Bands: Campus Finals is getting attention!', read: true, created_at: ago(3) },
  { id: 'n7', user_id: 'u1', type: 'comment', title: 'New comment on your post', body: 'The third one is incredible, what lens?', read: true, created_at: ago(4) },
];

// ─────────────────────────────────────────────
// Misc small tables referenced elsewhere — left empty on purpose, the mock
// query engine treats a missing table as an empty result set rather than an
// error, so screens backed by these (banned members, reports, tickets,
// archived events, feedback) just render their normal empty state.
// ─────────────────────────────────────────────
const blocked_users = [];
const post_shares = [];
const post_reports = [];
const banned_members = [];
const tickets = [
  { id: 'tk1', user_id: 'u1', event_id: 'e11', event_title: 'Zimbabwe Heritage Day Celebration',
    access: 'General Admission', status: 'ACTIVE', date: atDay(-14, 18, 0).date, time: fmt12(18, 0),
    location: 'Great Hall', amount_paid: 0, purchased_at: ago(45), stripe_payment_intent_id: null, checked_in_at: null },
  { id: 'tk2', user_id: 'u1', event_id: 'e4', event_title: 'Intro to Portrait Lighting Workshop',
    access: 'General Admission', status: 'ACTIVE', date: atDay(4, 17, 0).date, time: fmt12(17, 0),
    location: 'Fine Arts Studio 2', amount_paid: 15, purchased_at: ago(3), stripe_payment_intent_id: 'pi_demo_tk2', checked_in_at: null },

  { id: 'tk3', user_id: 'u7', event_id: 'e13', event_title: 'Zim Vibes: Afrobeat, Amapiano & Sungura Night',
    access: 'General Admission', status: 'USED', date: atDay(0, 20, 0).date, time: fmt12(20, 0),
    location: 'Student Union Ballroom', amount_paid: 12, purchased_at: ago(5), stripe_payment_intent_id: 'pi_demo_tk3', checked_in_at: ago(0, 2) },
  { id: 'tk4', user_id: 'u8', event_id: 'e13', event_title: 'Zim Vibes: Afrobeat, Amapiano & Sungura Night',
    access: 'VIP Experience', status: 'USED', date: atDay(0, 20, 0).date, time: fmt12(20, 0),
    location: 'Student Union Ballroom', amount_paid: 12, purchased_at: ago(4), stripe_payment_intent_id: 'pi_demo_tk4', checked_in_at: ago(0, 1) },
  { id: 'tk5', user_id: 'u9', event_id: 'e13', event_title: 'Zim Vibes: Afrobeat, Amapiano & Sungura Night',
    access: 'General Admission', status: 'ACTIVE', date: atDay(0, 20, 0).date, time: fmt12(20, 0),
    location: 'Student Union Ballroom', amount_paid: 12, purchased_at: ago(2), stripe_payment_intent_id: 'pi_demo_tk5', checked_in_at: null },
  { id: 'tk6', user_id: 'u10', event_id: 'e13', event_title: 'Zim Vibes: Afrobeat, Amapiano & Sungura Night',
    access: 'General Admission', status: 'ACTIVE', date: atDay(0, 20, 0).date, time: fmt12(20, 0),
    location: 'Student Union Ballroom', amount_paid: 12, purchased_at: ago(1), stripe_payment_intent_id: 'pi_demo_tk6', checked_in_at: null },
];
const event_view_events = [];
const archived_events = [];
const feedback = [];

export const DEMO_USER_ID = 'u1';

export function createSeedTables() {
  // Deep-cloned so repeated calls (or a future "reset demo" action) start
  // from a clean, independent copy rather than sharing array/object
  // references with this module's own exported constants.
  return JSON.parse(JSON.stringify({
    users, groups, group_members, events, event_likes, event_saves, event_shares,
    spaces, space_participants, posts, post_comments, chats, chat_participants,
    messages, notifications, blocked_users, post_shares, post_reports,
    banned_members, tickets, event_view_events, archived_events, feedback,
  }));
}
