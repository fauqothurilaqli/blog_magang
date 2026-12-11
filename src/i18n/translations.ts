export type Lang = 'id' | 'en';

export const uiTranslations: Record<Lang, Record<string, string>> = {
  id: {
    'nav.brandSub': 'Portofolio',
    'nav.home': 'Beranda',
    'nav.projects': 'Proyek',
    'nav.blogMagang': 'Blog Magang',
    'nav.logbook': 'Logbook',
    'nav.docs': 'Dokumentasi',
    'nav.about': 'Tentang',
    'footer.copy': 'Muhammad Fauqo Thuril Aqli · Portofolio & Blog Magang.',

    'porto.role': 'Web Developer & UI Builder',
    'porto.heroLine1': 'Muhammad Fauqo',
    'porto.heroLine2': 'Thuril Aqli',
    'porto.heroBio':
      'Mahasiswa Universitas Pendidikan Ganesha yang fokus pada pengembangan frontend web. Saat ini menjalani magang di Kumtura Digital Solution mengerjakan page builder dan template undangan digital.',
    'porto.btnBlog': 'Masuk ke Blog Magang',
    'porto.btnProjects': 'Lihat Proyek',
    'porto.cardLabel': 'Saat Ini',
    'porto.nowValue': 'Magang di Kumtura Digital Solution',
    'porto.focusLabel': 'Fokus',
    'porto.focusValue': 'Frontend Web, Page Builder & Template Undangan',
    'porto.campusLabel': 'Kampus',
    'porto.socialLabel': 'Tautan',
    'porto.barRight': 'Terbuka untuk Kolaborasi',

    'porto.projectsTitle': 'Proyek Pilihan',
    'porto.projectsSub': 'Beberapa pekerjaan web yang sudah berjalan dan yang sedang dalam tahap pengembangan.',
    'porto.p1Tag': 'Web App · Placeholder',
    'porto.p1Title': 'Studio Page Builder',
    'porto.p1Desc': 'Editor halaman visual berbasis blok komponen untuk menyusun layout web tanpa menulis ulang kode dari awal.',
    'porto.p2Tag': 'Template · Placeholder',
    'porto.p2Title': 'Koleksi Template Undangan Digital',
    'porto.p2Desc': 'Kumpulan template undangan web responsif yang rapi di ponsel dan mudah disesuaikan untuk tiap acara.',
    'porto.p3Tag': 'Personal · Live',
    'porto.p3Title': 'Blog & Dokumentasi Magang',
    'porto.p3Desc': 'Catatan momen magang dan arsip foto kegiatan selama di Kumtura Digital Solution, dibangun dengan Astro.',
    'porto.p3Link': 'Buka Blog Magang',
    'porto.statusSoon': 'Segera',

    'porto.skillsTitle': 'Keahlian & Teknologi',
    'porto.skillsSub': 'Stack dan alat kerja yang saya gunakan sehari-hari dalam pengembangan web.',
    'porto.skillCol1': 'Frontend & Antarmuka',
    'porto.skillCol2': 'Alur Kerja & Kolaborasi',

    'porto.bannerTitle': 'Ingin melihat keseharian & dokumentasi magang saya?',
    'porto.bannerSub': 'Lihat catatan momen per bulan, foto dokumentasi tim, dan pengalaman kerja saya di Kumtura Digital Solution.',
    'porto.bannerBtn': 'Masuk ke Blog Magang',

    'porto.contactTitle': 'Kontak',
    'porto.contactSub': 'Terbuka untuk diskusi proyek web atau kolaborasi.',

    'home.heroTitle1': 'Catatan Magang di',
    'home.heroTitle2': 'Kumtura Digital Solution',
    'home.heroDesc':
      'Jurnal kerja Muhammad Fauqo Thuril Aqli selama Agustus – Desember 2026: mengerjakan page builder, template undangan digital, diskusi tim, dan dokumentasi kegiatan lapangan.',
    'home.card1Label': 'Awal Perjalanan',
    'home.card1Title': '15 Agustus',
    'home.card1Sub': 'Interview awal bersama tim Kumtura',
    'home.card1Foot': 'Agustus – Des 2026',
    'home.card2Label': 'Catatan Harian',
    'home.card2Unit': 'Logbook',
    'home.card2Sub': 'Tersusun per momen dan bulan',
    'home.card2Foot': 'Lihat daftar',
    'home.card3Label': 'Momen Penting',
    'home.card4Label': 'Di Balik Proyek',
    'home.card4Desc1': 'Fokus pada pengembangan ',
    'home.card4DescHighlight': 'page builder',
    'home.card4Desc2': ' dan template undangan digital.',
    'home.card4Foot': 'Profil & peran',
    'home.card5Label': 'Galeri Kegiatan',
    'home.card5Unit': 'Foto',
    'home.card5Sub': 'Suasana kantor dan tim',
    'home.card5Foot': 'Buka galeri',
    'home.card6Label': 'Tim Magang',
    'home.card6Unit': 'Orang',
    'home.card6Sub': 'Mentor & rekan satu tim',

    'home.introTitle': 'Apa yang saya kerjakan selama magang di Kumtura Digital Solution',
    'home.introBody':
      'Blog ini saya tulis sebagai catatan pribadi selama menjalani magang dari Universitas Pendidikan Ganesha di Kumtura Digital Solution. Sebagian besar pekerjaan saya berfokus pada pengembangan page builder dan pembuatan template undangan digital, disertai sesi diskusi integrasi tim dan uji langsung produk di lapangan.',
    'home.introLink': 'Baca profil lengkap dan peran magang',

    'home.momentsTitle': 'Momen Penting',
    'home.momentsSub': 'Catatan momen yang paling berkesan selama magang.',
    'home.momentsLink': 'Lihat semua logbook',

    'home.docsTitle': 'Dokumentasi Kegiatan',
    'home.docsSub': 'Potret suasana kerja, diskusi, dan kebersamaan tim.',
    'home.docsLink': 'Buka semua foto',

    'card.read': 'Baca catatan',

    'logbook.title': 'Catatan Momen Magang',
    'logbook.sub': 'Kumpulan momen penting, pekerjaan, dan cerita yang saya ingat selama menjalani magang.',
    'logbook.all': 'Semua',
    'logbook.sortLabel': 'Urutkan:',
    'logbook.sortDesc': 'Terbaru',
    'logbook.sortAsc': 'Terlama',
    'logbook.empty': 'Belum ada catatan momen untuk bulan ini.',
    'logbook.back': 'Kembali ke Logbook',
    'logbook.momentUnit': 'Momen',

    'docs.title': 'Dokumentasi Kegiatan',
    'docs.sub': 'Klik foto mana saja untuk memperbesar dan melihat detail dokumentasi kegiatan magang.',

    'about.title': 'Tentang Magang',
    'about.intro':
      'Ringkasan profil saya selama menjalani program magang di Kumtura Digital Solution, fokus pekerjaan pada page builder dan template undangan digital, serta hal-hal yang ingin dicapai selama periode magang.',
    'about.infoTitle': 'Informasi Peserta',
    'about.infoName': 'Nama',
    'about.infoCampus': 'Asal Kampus',
    'about.infoCompany': 'Perusahaan',
    'about.infoPeriod': 'Periode Magang',
    'about.infoPeriodVal': 'Agustus 2026 – Desember 2026',

    'about.meTitle': 'Tentang Saya',
    'about.meP1':
      'Saya Muhammad Fauqo Thuril Aqli, mahasiswa dari Universitas Pendidikan Ganesha yang berfokus pada pengembangan web dan desain antarmuka.',
    'about.meP2':
      'Melalui program magang di Kumtura Digital Solution, saya menerapkan ilmu perkuliahan langsung ke proyek produksi sekaligus mencatat momen-momen penting perjalanan kerja di blog ini.',

    'about.focusTitle': 'Fokus Pekerjaan & Teknologi',
    'about.focusBody':
      'Pekerjaan harian saya berpusat pada pengembangan antarmuka web, penyusunan komponen halaman berbasis page builder, dan pembuatan template undangan digital yang rapi di berbagai ukuran layar.',

    'about.roleTitle': 'Peran & Tanggung Jawab',
    'about.roleSub':
      'Dua tanggung jawab utama yang saya pegang selama magang, dilengkapi pengujian rutin bersama mentor dan tim developer.',
    'about.role1Title': 'Pengembangan Page Builder',
    'about.role1Body':
      'Menyusun komponen, mengatur interaksi tata letak, dan menguji alur kerja page builder agar pengguna dapat menyusun serta mengubah isi halaman secara fleksibel tanpa harus menyentuh kode secara langsung.',
    'about.role2Title': 'Pembuatan Template Undangan Digital',
    'about.role2Body':
      'Membangun berbagai variasi template undangan digital yang responsif di ponsel maupun desktop, menjaga konsistensi tipografi dan detail visual, serta memperbaiki tampilan berdasarkan evaluasi mentor dan tim.',

    'about.goalsTitle': 'Tujuan Magang',
    'about.goal1': 'Memahami alur kerja pengembangan produk digital secara langsung di lingkungan industri.',
    'about.goal2':
      'Meningkatkan kemampuan teknis dalam membangun antarmuka web, sistem page builder, dan template yang siap dipakai klien.',
    'about.goal3':
      'Melatih komunikasi, kolaborasi tim, dan pembagian tugas bersama mentor serta rekan magang.',
    'about.goal4':
      'Menyusun hasil kerja dan catatan pengalaman magang sebagai dokumentasi portofolio pribadi.',
  },
  en: {
    'nav.brandSub': 'Portfolio',
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.blogMagang': 'Internship Blog',
    'nav.logbook': 'Logbook',
    'nav.docs': 'Gallery',
    'nav.about': 'About',
    'footer.copy': 'Muhammad Fauqo Thuril Aqli · Portfolio & Internship Blog.',

    'porto.role': 'Web Developer & UI Builder',
    'porto.heroLine1': 'Muhammad Fauqo',
    'porto.heroLine2': 'Thuril Aqli',
    'porto.heroBio':
      'Student at Universitas Pendidikan Ganesha focused on frontend web development. Currently interning at Kumtura Digital Solution, building a page builder and digital invitation templates.',
    'porto.btnBlog': 'Open Internship Blog',
    'porto.btnProjects': 'View Projects',
    'porto.cardLabel': 'Currently',
    'porto.nowValue': 'Intern at Kumtura Digital Solution',
    'porto.focusLabel': 'Focus',
    'porto.focusValue': 'Frontend Web, Page Builder & Invitation Templates',
    'porto.campusLabel': 'University',
    'porto.socialLabel': 'Links',
    'porto.barRight': 'Open for Collaboration',

    'porto.projectsTitle': 'Selected Projects',
    'porto.projectsSub': 'Web projects that are live and others currently in progress.',
    'porto.p1Tag': 'Web App · Placeholder',
    'porto.p1Title': 'Studio Page Builder',
    'porto.p1Desc': 'Visual block-based page editor for assembling web layouts without rewriting code from scratch.',
    'porto.p2Tag': 'Templates · Placeholder',
    'porto.p2Title': 'Digital Invitation Templates',
    'porto.p2Desc': 'Responsive digital invitation templates built for mobile readability and quick customization.',
    'porto.p3Tag': 'Personal · Live',
    'porto.p3Title': 'Internship Blog & Documentation',
    'porto.p3Desc': 'Personal internship journal and photo archive from Kumtura Digital Solution built with Astro.',
    'porto.p3Link': 'Open Internship Blog',
    'porto.statusSoon': 'Soon',

    'porto.skillsTitle': 'Skills & Stack',
    'porto.skillsSub': 'Tools and technologies I use daily to build web interfaces.',
    'porto.skillCol1': 'Frontend & Interface',
    'porto.skillCol2': 'Workflow & Collaboration',

    'porto.bannerTitle': 'Want to see my internship journey and documentation?',
    'porto.bannerSub': 'Browse monthly moments, team photos, and project notes from my time at Kumtura Digital Solution.',
    'porto.bannerBtn': 'Go to Internship Blog',

    'porto.contactTitle': 'Contact',
    'porto.contactSub': 'Open for web projects and collaboration.',

    'home.heroTitle1': 'Internship Journal at',
    'home.heroTitle2': 'Kumtura Digital Solution',
    'home.heroDesc':
      'Work log of Muhammad Fauqo Thuril Aqli from August – December 2026: building a page builder, digital invitation templates, team integration sessions, and field documentation.',
    'home.card1Label': 'How It Started',
    'home.card1Title': 'August 15',
    'home.card1Sub': 'Initial interview with the Kumtura team',
    'home.card1Foot': 'Aug – Dec 2026',
    'home.card2Label': 'Daily Log',
    'home.card2Unit': 'Entries',
    'home.card2Sub': 'Organized by moment and month',
    'home.card2Foot': 'View all',
    'home.card3Label': 'Key Moment',
    'home.card4Label': 'Behind the Work',
    'home.card4Desc1': 'Focused on building a ',
    'home.card4DescHighlight': 'page builder',
    'home.card4Desc2': ' and digital invitation templates.',
    'home.card4Foot': 'Profile & role',
    'home.card5Label': 'Activity Gallery',
    'home.card5Unit': 'Photos',
    'home.card5Sub': 'Office atmosphere and team',
    'home.card5Foot': 'Open gallery',
    'home.card6Label': 'Internship Team',
    'home.card6Unit': 'People',
    'home.card6Sub': 'Mentors & teammates',

    'home.introTitle': 'What I worked on during my internship at Kumtura Digital Solution',
    'home.introBody':
      'I write this blog as a personal record of my internship from Universitas Pendidikan Ganesha at Kumtura Digital Solution. Most of my work focuses on developing a page builder and crafting digital invitation templates, alongside team integration discussions and hands-on product testing in the field.',
    'home.introLink': 'Read full profile and internship role',

    'home.momentsTitle': 'Key Moments',
    'home.momentsSub': 'The most memorable milestones and sessions during the internship.',
    'home.momentsLink': 'View all logbook entries',

    'home.docsTitle': 'Activity Documentation',
    'home.docsSub': 'Snapshots of office work, discussions, and time with the team.',
    'home.docsLink': 'Open all photos',

    'card.read': 'Read entry',

    'logbook.title': 'Internship Moments',
    'logbook.sub': 'A collection of key moments, project work, and stories from my internship.',
    'logbook.all': 'All',
    'logbook.sortLabel': 'Sort:',
    'logbook.sortDesc': 'Newest',
    'logbook.sortAsc': 'Oldest',
    'logbook.empty': 'No entries recorded for this month yet.',
    'logbook.back': 'Back to Logbook',
    'logbook.momentUnit': 'Moments',

    'docs.title': 'Activity Documentation',
    'docs.sub': 'Click any photo to zoom in and view the full internship documentation.',

    'about.title': 'About the Internship',
    'about.intro':
      'An overview of my profile as an intern at Kumtura Digital Solution, my main focus on page builder development and digital invitation templates, and the goals I aim to achieve.',
    'about.infoTitle': 'Intern Information',
    'about.infoName': 'Name',
    'about.infoCampus': 'University',
    'about.infoCompany': 'Company',
    'about.infoPeriod': 'Internship Period',
    'about.infoPeriodVal': 'August 2026 – December 2026',

    'about.meTitle': 'About Me',
    'about.meP1':
      'I am Muhammad Fauqo Thuril Aqli, a student at Universitas Pendidikan Ganesha focusing on web development and user interface design.',
    'about.meP2':
      'Through my internship at Kumtura Digital Solution, I apply what I learned in university directly to production projects while documenting key milestones on this blog.',

    'about.focusTitle': 'Work Focus & Technologies',
    'about.focusBody':
      'My daily work centers on web interface development, assembling page builder components, and crafting responsive digital invitation templates across mobile and desktop screens.',

    'about.roleTitle': 'Role & Responsibilities',
    'about.roleSub':
      'Two core responsibilities I handle during the internship, supported by regular testing with mentors and fellow developers.',
    'about.role1Title': 'Page Builder Development',
    'about.role1Body':
      'Building modular components, layout interactions, and testing the page builder workflow so users can arrange and edit page content flexibly without touching code.',
    'about.role2Title': 'Digital Invitation Templates',
    'about.role2Body':
      'Designing and implementing responsive digital invitation templates for mobile and desktop, maintaining visual and typographic consistency, and refining details based on mentor feedback.',

    'about.goalsTitle': 'Internship Goals',
    'about.goal1': 'Understand real-world digital product development workflows in a professional studio environment.',
    'about.goal2':
      'Sharpen technical skills in web interfaces, page builder architecture, and production-ready client templates.',
    'about.goal3':
      'Strengthen communication, teamwork, and task coordination with mentors and fellow interns.',
    'about.goal4':
      'Produce tangible work and clear internship documentation as part of my personal portfolio.',
  },
};

export const logbookEn: Record<
  string,
  {
    title: string;
    description: string;
    moment: string;
    category: string;
    coverAlt: string;
    bodyHtml: string;
  }
> = {
  'wfc-integrasi': {
    title: 'Work From Cafe for System Integration',
    description:
      'Work From Cafe session with teammates to complete system integration, align data flow, and test features together.',
    moment: 'WFC Integration',
    category: 'Development',
    coverAlt: 'Work From Cafe session with teammates working on system integration',
    bodyHtml: `
      <h2>Moment Summary</h2>
      <p>A Work From Cafe (WFC) session with teammates to focus on integrating different parts of the application in a relaxed, collaborative setting.</p>
      <h2>What Took Place</h2>
      <ul>
        <li>Aligned feature integration directly with teammates on the spot.</li>
        <li>Checked data flow and verified that the interface behaved as expected.</li>
        <li>Ran quick tests while discussing and fixing issues together as they came up.</li>
      </ul>
      <h2>Additional Documentation</h2>
      <p><img src="/images/wfc-integrasi-2.jpg" alt="Focused on integration work at the laptop during WFC" /></p>
    `,
  },
  'diskusi-backend-frontend': {
    title: 'Backend & Frontend Integration Discussion',
    description:
      'Technical discussion between backend and frontend teams to align data structures, API endpoints, and application integration flow.',
    moment: 'System Integration',
    category: 'Development',
    coverAlt: 'Backend and frontend team discussion session on system integration',
    bodyHtml: `
      <h2>Moment Summary</h2>
      <p>During this session, the backend and frontend teams met for a technical discussion to align server-side data and the user interface directly.</p>
      <h2>Topics Covered</h2>
      <ul>
        <li>Aligned payload formats, JSON response structures, and the list of API endpoints needed by the frontend.</li>
        <li>Reviewed code together on screen to keep data flow consistent and reduce integration errors.</li>
        <li>Addressed <em>edge cases</em>, data validation, and shared integration testing steps.</li>
      </ul>
    `,
  },
  'kunjungan-dosen-pendamping': {
    title: 'Second Supervising Lecturer Visit',
    description:
      'The second visit from our supervising lecturer to review internship progress and take a group photo with the entire team.',
    moment: 'Second Visit',
    category: 'Documentation',
    coverAlt: 'Group photo during the supervising lecturer visit at the internship office',
    bodyHtml: `
      <h2>Moment Summary</h2>
      <p>Our supervising lecturer visited the internship office to review ongoing progress, speak with field supervisors, and catch up with the entire team.</p>
      <h2>What Took Place</h2>
      <ul>
        <li>Brief discussion covering completed work and lessons learned during the internship.</li>
        <li>Evaluation and feedback from the supervising lecturer on internship execution and report preparation.</li>
        <li>Group photo session with the internship team and supervising lecturer.</li>
      </ul>
    `,
  },
  'diskusi-owner-kumtura': {
    title: 'Discussion Session with Kumtura Digital Solution Owner',
    description:
      'Direct discussion with the owner of Kumtura Digital Solution covering project direction, product feedback, and team evaluation.',
    moment: 'Owner Discussion',
    category: 'Meetings & Collaboration',
    coverAlt: 'Discussion session with the owner of Kumtura Digital Solution',
    bodyHtml: `
      <h2>Moment Summary</h2>
      <p>The internship team joined a direct discussion with the owner of <strong>Kumtura Digital Solution</strong> to review ongoing project progress, align product requirements, and receive strategic direction.</p>
      <h2>Topics Covered</h2>
      <ul>
        <li>Review of project development progress with the team and owner.</li>
        <li>Feedback on feature flow, user experience, and task priorities.</li>
        <li>Technical evaluation and next steps toward project completion.</li>
      </ul>
    `,
  },
  'marketing-lapangan-aplikasi': {
    title: 'Field Marketing & Live App Onboarding',
    description:
      'Interns went directly into the field to run marketing activities, introduce the product, and guide users through using the app.',
    moment: 'Field Marketing',
    category: 'Field & Product',
    coverAlt: 'Interns conducting field marketing and live app demonstrations',
    bodyHtml: `
      <h2>Moment Summary</h2>
      <p>Interns went directly into the field to carry out marketing activities while guiding prospective users through trying and understanding the application.</p>
      <h2>Activities</h2>
      <ul>
        <li>Introduced the app's main features and benefits directly to prospective users on site.</li>
        <li>Demonstrated how to use the application step by step on users' own devices.</li>
        <li>Collected direct questions, responses, and user feedback to inform product improvements and marketing strategy.</li>
      </ul>
    `,
  },
  'diskusi-bersama-mentor': {
    title: 'Project Discussion Session with Mentor',
    description:
      'Hands-on discussion with our mentor reviewing workflow, current progress, and next development priorities.',
    moment: 'Mentor Discussion',
    category: 'Meetings & Collaboration',
    coverAlt: 'Discussion session with our mentor regarding the ongoing project',
    bodyHtml: `
      <h2>Moment Summary</h2>
      <p>The team held a direct discussion with our mentor to review project details, check current progress, and agree on the next development steps.</p>
      <h2>Topics Covered</h2>
      <ul>
        <li>Review of features and workflow for the project currently being built.</li>
        <li>Direct technical guidance and feedback from the mentor to resolve blockers.</li>
        <li>Division of team focus so project milestones stay on schedule.</li>
      </ul>
    `,
  },
  'kunjungan-pertama-dosen': {
    title: 'First Supervising Lecturer Visit',
    description:
      'First visit from our supervising lecturer for initial monitoring, alignment with field supervisors, and a team photo.',
    moment: 'First Visit',
    category: 'Documentation',
    coverAlt: 'Group photo during the first supervising lecturer visit at the internship office',
    bodyHtml: `
      <h2>Moment Summary</h2>
      <p>The first visit from our supervising lecturer to monitor early adaptation, discuss the internship plan, and take a group photo with the team.</p>
      <h2>What Took Place</h2>
      <ul>
        <li>Introductions and initial discussion with field supervisors and team members.</li>
        <li>Check-in on readiness and activity targets for the internship period.</li>
        <li>Group photo session at the internship location.</li>
      </ul>
      <h2>Additional Documentation</h2>
      <p><img src="/images/kunjungan-pertama-dosen-2.jpg" alt="Discussion with the supervising lecturer and field supervisors during the first visit" /></p>
    `,
  },
  'interview-kumtura': {
    title: 'Interview Session with Kumtura Digital Solution Team',
    description:
      'Online Google Meet interview with the Kumtura Digital Solution team as the first step before starting the internship.',
    moment: 'Internship Interview',
    category: 'Selection & Kickoff',
    coverAlt: 'Online interview session with the Kumtura Digital Solution team via Google Meet',
    bodyHtml: `
      <h2>Moment Summary</h2>
      <p>The first step before officially starting the internship: an online interview via Google Meet with the <strong>Kumtura Digital Solution</strong> team and fellow student applicants.</p>
      <h2>Topics Covered</h2>
      <ul>
        <li>Personal introductions, technical backgrounds, and each participant's areas of interest.</li>
        <li>Overview of <strong>Kumtura Digital Solution</strong>, work culture, and the projects planned for the internship.</li>
        <li>Q&amp;A session on practical arrangements and the internship start schedule.</li>
      </ul>
    `,
  },
};

export const galleryEn: Record<
  string,
  { title: string; caption: string; moment: string; location: string }
> = {
  '01-kegiatan-tim': {
    title: 'Co-working & Casual Discussion',
    caption: 'Working on tasks and discussing progress together with fellow interns.',
    moment: 'Co-working',
    location: 'Cafe / Workspace',
  },
  '02-kebersamaan-tim': {
    title: 'Team Gathering Outside Work Hours',
    caption: 'Spending time together with fellow interns between work activities.',
    moment: 'Team Bonding',
    location: 'Event Venue',
  },
  '03-kerja-bareng': {
    title: 'Coding & Brainstorming Session',
    caption: 'Building project features and brainstorming together with teammates.',
    moment: 'Brainstorming',
    location: 'Cafe / Workspace',
  },
  '04-foto-bersama-sore': {
    title: 'Late Afternoon Team Photo',
    caption: 'Group photo with the internship team after wrapping up daily work.',
    moment: 'Group Photo',
    location: 'Office Area',
  },
  '05-suasana-kerja-kantor': {
    title: 'Daily Work Atmosphere at the Office',
    caption: 'Everyday studio atmosphere as the whole team focuses on building projects together.',
    moment: 'Office Life',
    location: 'Kumtura Digital Solution Office',
  },
  '06-foto-bareng-pulang-kantor': {
    title: 'Group Photo Heading Home from Work',
    caption: 'Quick group photo with teammates on the way home after office hours.',
    moment: 'After Hours',
    location: 'Office Area',
  },
};
