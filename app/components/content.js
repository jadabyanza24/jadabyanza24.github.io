const pdfPath = '/JadAbyanzaFauzan_Portfolio_Academy.pdf';
const cvPath = '/JadAbyanzaFauzan_CV_Academy.pdf';

const projects = [
    {
        id: 'clarity-ai',
        color: 'blue',
        year: '2025',
        title: 'ClarityAI',
        subtitle: 'Medical Decision Support System',
        role: 'Project Leader',
        type: 'Class assignment, group',
        summary: 'A real-time machine learning tool designed to identify Acne Vulgaris and provide triage recommendations for self-care or doctor referral.',
        detailLabel: 'Design and build notes',
        details: [
            'I focused on the core algorithm and model refinement for real-time multi-class classification instead of spending the project window on a flashy front end.',
            "Streamlit made it possible to deploy a functional prototype quickly and demonstrate the model's triage behavior in real time. The project taught me how rapid prototyping can validate complex ML logic under strict processing constraints."
        ],
        images: [
            { src: '/assets/clarity-ai.png', alt: 'ClarityAI real-time acne detection and triage dashboard', width: 730, height: 451 }
        ],
        link: 'https://github.com/jadabyanza24/ClarityAI',
        linkLabel: 'View ClarityAI on GitHub'
    },
    {
        id: 'lost-findings',
        color: 'green',
        year: '2026',
        title: 'LostFindings',
        subtitle: 'Community Item Recovery App',
        role: 'Project Leader, UI/UX Designer, Mobile App Developer',
        type: 'Class assignment, group',
        summary: 'A community-driven mobile application for reporting, tracking, and recovering lost items.',
        detailLabel: 'Design and build notes',
        details: [
            'The interface stays calm and approachable because users may already be stressed when reporting a missing item.',
            'I built the front end with React Native and Expo, then integrated Supabase for real-time data. The project connected my visual design decisions with state management and back-end integration.'
        ],
        images: [
            { src: '/assets/lost-findings-home.png', alt: 'LostFindings home screen showing recent lost and found items', width: 534, height: 1093 },
            { src: '/assets/lost-findings-chat.png', alt: 'LostFindings chat list screen', width: 534, height: 1093 },
            { src: '/assets/lost-findings-detail.png', alt: 'LostFindings item detail and claim screen', width: 534, height: 1093 }
        ],
        link: 'https://github.com/jadabyanza24/LostFindings',
        linkLabel: 'View LostFindings on GitHub'
    },
    {
        id: 'dozzie',
        color: 'coral',
        year: '2025',
        title: 'Dozzie',
        subtitle: 'AI-Driven Student Productivity & Wellness Planner',
        role: 'UI/UX Designer and Interaction Conceptor',
        type: 'Class assignment, group',
        summary: 'A smart scheduling concept that balances academic workload with healthy sleep cycles by allocating time for studying, sleeping, and relaxing.',
        detailLabel: 'Design decisions',
        details: [
            'I designed the input flow so students can add deadlines and estimated workloads without adding more pressure to academic planning.',
            'A strong visual hierarchy makes the AI-generated schedule easier to read. This project deepened my understanding of HCI and communicating complex scheduling decisions in a transparent, actionable way.'
        ],
        images: [
            { src: '/assets/dozzie-dashboard.png', alt: 'Dozzie productivity and sleep dashboard', width: 576, height: 1136 },
            { src: '/assets/dozzie-splash.png', alt: 'Dozzie app launch screen', width: 576, height: 1135 }
        ],
        link: 'https://drive.google.com/file/d/1pdLIDeO89AcbxFOX51nVltnyxVlaSabh/view?usp=sharing',
        linkLabel: 'Open the Dozzie presentation'
    },
    {
        id: 'volumemate',
        color: 'yellow',
        year: '2026',
        title: 'VolumeMate',
        subtitle: 'Smart Procurement System',
        role: 'UI/UX Designer',
        type: 'Hackathon project, group',
        summary: 'A fertilizer procurement concept for agricultural cooperative admins, using AI-based predictions and collective buying to support purchasing decisions.',
        detailLabel: 'Design decisions',
        details: [
            'The interface simplifies AI recommendations and supplier price tiers into a high-contrast dashboard for rural cooperative admins with varied technical literacy.',
            'I designed Borong Bareng for pooled orders and an exportable audit log for financial reporting. The project showed how interface decisions can connect technical features with procurement outcomes.'
        ],
        images: [
            { src: '/assets/volumemate-dashboard.png', alt: 'VolumeMate procurement dashboard with demand prediction and active pools', width: 554, height: 1136 },
            { src: '/assets/volumemate-group-buying.png', alt: 'VolumeMate Borong Bareng group purchasing screen', width: 556, height: 1136 }
        ],
        link: 'https://drive.google.com/file/d/1m2m6UHduOUSH2gYlrLa823zPD2xasfkG/view?usp=sharing',
        linkLabel: 'Open the VolumeMate presentation'
    }
];

const organizationExperience = [
    {
        period: 'Feb 2026 to Present',
        title: 'General Manager of Commission 3',
        place: 'HIMTI BINUS University',
        detail: 'Research and Development',
        featured: true,
        image: { src: '/assets/gm-v2.webp', alt: 'General Manager of Commission 3 activities at HIMTI BINUS University' }
    },
    {
        period: 'Apr 2026 to Jun 2026',
        title: 'Staff of Design and Documentation, LDKCP 2026',
        place: 'HIMTI BINUS University',
        image: { src: '/assets/ldkcp.webp', alt: 'Design and documentation team at LDKCP 2026' }
    },
    {
        period: 'Mar 2026 to Apr 2026',
        title: 'Design and Documentation Coordinator, HIMTI Farewell 2026',
        place: 'HIMTI BINUS University',
        image: { src: '/assets/farewell.webp', alt: 'Design and documentation team at HIMTI Farewell 2026' }
    },
    {
        period: 'Mar 2025 to Feb 2026',
        title: 'Activist of Creative and Design, Commission 3',
        place: 'HIMTI BINUS University'
    },
    {
        period: 'May 2025 to Jan 2026',
        title: 'Design and Documentation Coordinator, HISHOT 2025',
        place: 'HIMTI BINUS University',
        image: { src: '/assets/hishot.webp', alt: 'Design and documentation team at HISHOT 2025' }
    },
    {
        period: 'Nov 2025 to Dec 2025',
        title: 'Design and Documentation Coordinator, HILET 2026',
        place: 'HIMTI BINUS University',
        image: { src: '/assets/hilet.webp', alt: 'Design and documentation team at HILET 2026' }
    },
    {
        period: 'Sep 2025 to Oct 2025',
        title: 'Design and Documentation Vice Coordinator, SESVENT 2025',
        place: 'HIMTI BINUS University',
        image: { src: '/assets/sesvent.webp', alt: 'Design and documentation team at SESVENT 2025' }
    },
    {
        period: 'Jul 2025 to Oct 2025',
        title: 'Design and Documentation Coordinator, PKM HIMTI 2025',
        place: 'HIMTI BINUS University',
        image: { src: '/assets/pkm-v2.webp', alt: 'Design and documentation team at PKM HIMTI 2025' }
    },
    {
        period: 'Jul 2025 to Sep 2025',
        title: 'Staff of Design and Documentation, HIMTI Workshop x NVIDIA 2025',
        place: 'HIMTI BINUS University',
        image: { src: '/assets/nvidia.webp', alt: 'Design and documentation team at HIMTI Workshop with NVIDIA 2025' }
    },
    {
        period: 'Jul 2024 to Aug 2024',
        title: 'Staff of PDD Desa Binaan',
        place: 'BEM FMIPA UNS',
        image: { src: '/assets/desa-binaan-v2.webp', alt: 'PDD team activities at Desa Binaan', position: 'center 65%' }
    },
    {
        period: 'May 2024 to Aug 2024',
        title: 'Staff of Riset dan Data',
        place: 'BEM FMIPA UNS',
        detail: 'Data Visualization',
        image: { src: '/assets/riset-data-v2.webp', alt: 'Research and data team activities at BEM FMIPA UNS' }
    },
    {
        period: 'Mar 2024 to Aug 2024',
        title: 'Staff of Media and Branding',
        place: 'HIMASTA UNS',
        detail: 'Video Production and Photography',
        image: { src: '/assets/media-branding-v2.webp', alt: 'Media and branding team activities at HIMASTA UNS' }
    }
];

const volunteerExperience = [
    {
        period: 'Jul 2026 to Sep 2026',
        title: 'Freshmen Leader B30',
        place: 'BINUS University @Alam Sutera',
        image: { src: '/assets/freshmen-leader-v2.webp', alt: 'Jad serving as Freshmen Leader B30 at BINUS Alam Sutera' }
    },
    {
        period: 'May 2026',
        title: 'Documentation Volunteer Coordinator',
        place: 'CODEAVOUR International 7.0',
        image: { src: '/assets/codeavour.webp', alt: 'Documentation volunteer team at CODEAVOUR International 7.0' }
    },
    {
        period: 'Jun 2024 to Jul 2024',
        title: 'Educator Volunteer',
        place: 'UNICEF Indonesia',
        detail: 'Lombok, Indonesia',
        image: { src: '/assets/lombok.webp', alt: 'Educator volunteer activities in Lombok with UNICEF Indonesia' }
    }
];

const timelineMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const timelineDate = (period) => {
    const [month, year] = period.split(' ');
    return Number(year) * 12 + timelineMonths.indexOf(month);
};

const timelineEntries = [
    ...organizationExperience.map((item) => ({ ...item, category: 'Organization' })),
    ...volunteerExperience.map((item) => ({ ...item, category: 'Volunteer' })),
].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || timelineDate(b.period) - timelineDate(a.period));

export { projects, timelineEntries, cvPath, pdfPath };
