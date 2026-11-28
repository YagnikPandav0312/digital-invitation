export type InvitationFormat = 'Video Invite' | 'E-Card / PDF' | 'Caricature Video';

export interface CategoryOption {
  slug: string;
  label: string;
  tagline: string;
  accent: string;
  icon: string;
}

export interface InvitationTemplate {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  format: InvitationFormat;
  durationOrPages: string;
  price: number;
  originalPrice: number;
  badge?: 'Best Seller' | 'Trending' | 'New' | 'Royal Edit';
  languages: string[];
  palette: {
    bgFrom: string;
    bgTo: string;
    accent: string;
    text: string;
  };
  motif: 'mandala' | 'floral' | 'celebration' | 'cradle' | 'ring' | 'lamp';
  sampleHeadline: string;
  sampleCoupleOrHost: string;
  sampleDate: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  subtitle: string;
  price: string;
  turnaround: string;
  featured?: boolean;
  features: string[];
}

export interface CustomerReview {
  name: string;
  city: string;
  event: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CATEGORIES: readonly CategoryOption[] = [
  { slug: 'all', label: 'All Invites', tagline: 'Full collection', accent: '#f47a1f', icon: '✦' },
  { slug: 'wedding', label: 'Wedding', tagline: 'Royal & traditional', accent: '#c2410c', icon: '🪷' },
  { slug: 'birthday', label: 'Birthday', tagline: 'Kids & milestone', accent: '#db2777', icon: '🎂' },
  { slug: 'baby-shower', label: 'Baby Shower', tagline: 'Godh Bharai & Seemantham', accent: '#0284c7', icon: '🧸' },
  { slug: 'engagement', label: 'Engagement', tagline: 'Ring ceremony & sagai', accent: '#9333ea', icon: '💍' },
  { slug: 'save-the-date', label: 'Save The Date', tagline: 'Short reels & teasers', accent: '#e11d48', icon: '📅' },
  { slug: 'housewarming', label: 'Housewarming', tagline: 'Vastu & Griha Pravesh', accent: '#d97706', icon: '🪔' },
  { slug: 'anniversary', label: 'Anniversary', tagline: 'Silver & golden jubilee', accent: '#b45309', icon: '🥂' },
  { slug: 'naming-ceremony', label: 'Naming Ceremony', tagline: 'Namakaran & cradle', accent: '#0d9488', icon: '👶' },
  { slug: 'festive-corporate', label: 'Festive & Corporate', tagline: 'Opening & events', accent: '#2563eb', icon: '✨' },
];

export const INVITATION_TEMPLATES: readonly InvitationTemplate[] = [
  {
    id: 'royal-peacock-mandap',
    title: 'Royal Peacock Palace Wedding',
    category: 'wedding',
    categoryLabel: 'Wedding',
    format: 'Video Invite',
    durationOrPages: '0:55 HD Video',
    price: 999,
    originalPrice: 1499,
    badge: 'Best Seller',
    languages: ['English', 'Hindi', 'Gujarati'],
    palette: { bgFrom: '#4a1220', bgTo: '#881337', accent: '#fbbf24', text: '#fff7ed' },
    motif: 'mandala',
    sampleHeadline: 'Shubh Vivah',
    sampleCoupleOrHost: 'Aarav & Meera',
    sampleDate: '14 Dec • Udaipur',
    description: 'Grand palace archways, animated peacock motifs, itinerary slides for Haldi, Mehendi, Sangeet & Pheras with custom shehnai music.',
    deliverables: ['1080×1920 WhatsApp MP4', 'Custom Background Music', '3 Ceremony Slides', '1 Free Revision Round'],
  },
  {
    id: 'blossom-vows-floral',
    title: 'Blossom Vows Pastel Floral',
    category: 'wedding',
    categoryLabel: 'Wedding',
    format: 'Caricature Video',
    durationOrPages: '0:48 HD Video',
    price: 1299,
    originalPrice: 1999,
    badge: 'Trending',
    languages: ['English', 'Hindi', 'Punjabi', 'Marathi'],
    palette: { bgFrom: '#fdf2f8', bgTo: '#fce7f3', accent: '#be185d', text: '#500724' },
    motif: 'floral',
    sampleHeadline: 'Together Forever',
    sampleCoupleOrHost: 'Rohan & Ananya',
    sampleDate: '22 Jan • Jaipur',
    description: 'Illustrated couple caricature surrounded by watercolor peonies and soft golden sparkles, ideal for modern daytime weddings.',
    deliverables: ['Custom Couple Caricature', 'Full HD Portrait Video', 'Matching PDF E-Card', '24-Hour Delivery'],
  },
  {
    id: 'gujarati-kankotri-classic',
    title: 'Heritage Gujarati Kankotri',
    category: 'wedding',
    categoryLabel: 'Wedding',
    format: 'E-Card / PDF',
    durationOrPages: '4-Page PDF',
    price: 499,
    originalPrice: 799,
    languages: ['Gujarati', 'Hindi', 'English'],
    palette: { bgFrom: '#7c2d12', bgTo: '#b45309', accent: '#fde68a', text: '#fffbeb' },
    motif: 'lamp',
    sampleHeadline: 'શુભ લગ્ન કંકોત્રી',
    sampleCoupleOrHost: 'દર્શન અને ક્રિષ્ના',
    sampleDate: '08 Feb • Surat',
    description: 'Traditional Ganesha invocation, bandhani border patterns, clickable Google Maps venue pin, and crisp typography.',
    deliverables: ['Multi-Page Interactive PDF', 'Clickable Map & RSVP Links', 'Print-Ready High Res', 'Same-Day Draft'],
  },
  {
    id: 'little-prince-balloon',
    title: 'Hot Air Balloon 1st Birthday',
    category: 'birthday',
    categoryLabel: 'Birthday',
    format: 'Video Invite',
    durationOrPages: '0:40 HD Video',
    price: 699,
    originalPrice: 999,
    badge: 'Best Seller',
    languages: ['English', 'Hindi', 'Gujarati'],
    palette: { bgFrom: '#e0f2fe', bgTo: '#bae6fd', accent: '#0369a1', text: '#0c4a6e' },
    motif: 'celebration',
    sampleHeadline: 'Turns One!',
    sampleCoupleOrHost: 'Baby Reyansh',
    sampleDate: 'Saturday • 6:30 PM',
    description: 'Cheerful animated sky clouds, floating hot-air balloons, photo frame slots for your little one, and upbeat party music.',
    deliverables: ['3 Baby Photo Slots', '1080×1920 WhatsApp Video', 'Custom Theme Song', 'Fast 12-Hour Turnaround'],
  },
  {
    id: 'unicorn-sparkles-party',
    title: 'Magical Unicorn Wonderland',
    category: 'birthday',
    categoryLabel: 'Birthday',
    format: 'Caricature Video',
    durationOrPages: '0:45 HD Video',
    price: 899,
    originalPrice: 1299,
    badge: 'New',
    languages: ['English', 'Hindi', 'Tamil'],
    palette: { bgFrom: '#f3e8ff', bgTo: '#fbcfe8', accent: '#9333ea', text: '#3b0764' },
    motif: 'celebration',
    sampleHeadline: 'Sparkle & Celebrate',
    sampleCoupleOrHost: 'Kiara’s 5th Birthday',
    sampleDate: 'Sunday • 5:00 PM',
    description: 'Pastel rainbow clouds, shimmering unicorn animation, dress-code highlight, and joyful voiceover-ready pacing.',
    deliverables: ['Animated Theme Graphics', 'Voiceover Compatible', 'HD MP4 + JPEG Card', '1 Free Text Revision'],
  },
  {
    id: 'ganesha-godh-bharai',
    title: 'Lotus Pond Godh Bharai',
    category: 'baby-shower',
    categoryLabel: 'Baby Shower',
    format: 'Video Invite',
    durationOrPages: '0:45 HD Video',
    price: 799,
    originalPrice: 1199,
    badge: 'Trending',
    languages: ['Hindi', 'Gujarati', 'Marathi', 'English'],
    palette: { bgFrom: '#ecfdf5', bgTo: '#d1fae5', accent: '#047857', text: '#064e3b' },
    motif: 'cradle',
    sampleHeadline: 'Seemantham & Blessings',
    sampleCoupleOrHost: 'Neha & Siddharth',
    sampleDate: '19 Nov • Ahmedabad',
    description: 'Serene lotus pond backdrop with traditional floral toran, mother-to-be illustration, and auspicious flute soundtrack.',
    deliverables: ['Traditional Motif Animation', 'Custom Host Names', 'HD Vertical Video', 'WhatsApp Optimized Size'],
  },
  {
    id: 'teddy-cloud-shower',
    title: 'Sweet Teddy Bear Baby Shower',
    category: 'baby-shower',
    categoryLabel: 'Baby Shower',
    format: 'E-Card / PDF',
    durationOrPages: '1-Page HD Card',
    price: 449,
    originalPrice: 699,
    languages: ['English', 'Hindi', 'Kannada'],
    palette: { bgFrom: '#fffbeb', bgTo: '#fef3c7', accent: '#d97706', text: '#78350f' },
    motif: 'cradle',
    sampleHeadline: 'A Little Miracle',
    sampleCoupleOrHost: 'Pooja & Vikram',
    sampleDate: '03 Dec • Bengaluru',
    description: 'Warm storybook teddy illustration with neutral beige-and-gold palette, RSVP contact badge, and instant mobile share format.',
    deliverables: ['High-Res JPEG & PDF', 'Clickable Venue Location', 'Custom Color Accent', 'Same-Day Delivery'],
  },
  {
    id: 'starlight-sagai-ring',
    title: 'Starlight Diamond Ring Ceremony',
    category: 'engagement',
    categoryLabel: 'Engagement',
    format: 'Video Invite',
    durationOrPages: '0:38 HD Video',
    price: 749,
    originalPrice: 1150,
    badge: 'Royal Edit',
    languages: ['English', 'Hindi', 'Punjabi'],
    palette: { bgFrom: '#1e1b4b', bgTo: '#312e81', accent: '#f59e0b', text: '#eef2ff' },
    motif: 'ring',
    sampleHeadline: 'Ring Ceremony',
    sampleCoupleOrHost: 'Kabir & Tara',
    sampleDate: '29 Nov • New Delhi',
    description: 'Velvet midnight indigo sky, golden bokeh lights, sparkling ring reveal, and romantic instrumental score.',
    deliverables: ['Couple Photo Reveal', '1080p Vertical Reel', 'Custom Date Countdown', '24-Hour Express Option'],
  },
  {
    id: 'cinema-save-the-date',
    title: 'Cinematic Save The Date Reel',
    category: 'save-the-date',
    categoryLabel: 'Save The Date',
    format: 'Video Invite',
    durationOrPages: '0:25 Reel',
    price: 599,
    originalPrice: 899,
    badge: 'Trending',
    languages: ['English', 'Hindi', 'Telugu'],
    palette: { bgFrom: '#881337', bgTo: '#be123c', accent: '#fde047', text: '#fff1f2' },
    motif: 'floral',
    sampleHeadline: 'Block Your Calendar',
    sampleCoupleOrHost: 'Dev & Ishita',
    sampleDate: '16–18 Feb • Goa',
    description: 'Punchy 25-second reel made for WhatsApp Status and Instagram Stories with kinetic typography and couple photo transitions.',
    deliverables: ['9:16 Status & Reel Ready', 'Pre-Wedding Photo Slots', 'Synced Beat Transitions', 'Delivered Within 24h'],
  },
  {
    id: 'vastu-griha-pravesh',
    title: 'Shubh Griha Pravesh & Vastu',
    category: 'housewarming',
    categoryLabel: 'Housewarming',
    format: 'Video Invite',
    durationOrPages: '0:42 HD Video',
    price: 649,
    originalPrice: 999,
    languages: ['Hindi', 'Gujarati', 'Marathi', 'English'],
    palette: { bgFrom: '#fff7ed', bgTo: '#ffedd5', accent: '#ea580c', text: '#7c2d12' },
    motif: 'lamp',
    sampleHeadline: 'Griha Pravesh',
    sampleCoupleOrHost: 'The Sharma Family',
    sampleDate: '11 Dec • Pune',
    description: 'Marigold garland entrance, sacred Kalash & Diya animation, Pooja timings, and warm lunch/dinner invitation slide.',
    deliverables: ['Pooja & Prasad Timings', 'Address + Map Card', 'HD Video + Image Invite', 'Regional Language Support'],
  },
  {
    id: 'golden-25th-anniversary',
    title: '25th Silver & Gold Jubilee',
    category: 'anniversary',
    categoryLabel: 'Anniversary',
    format: 'Video Invite',
    durationOrPages: '0:45 HD Video',
    price: 799,
    originalPrice: 1199,
    languages: ['English', 'Hindi', 'Bengali'],
    palette: { bgFrom: '#1f2937', bgTo: '#111827', accent: '#fbbf24', text: '#f9fafb' },
    motif: 'ring',
    sampleHeadline: '25 Years of Love',
    sampleCoupleOrHost: 'Rajesh & Sunita',
    sampleDate: '05 Jan • Mumbai',
    description: 'Champagne gold foil typography, milestone photo timeline, and elegant dinner reception invitation.',
    deliverables: ['Milestone Photo Montage', 'Gold Foil Motion Graphics', 'WhatsApp HD Video', 'Free Music Change'],
  },
  {
    id: 'namakaran-cradle-bloom',
    title: 'Namakaran Cradle Ceremony',
    category: 'naming-ceremony',
    categoryLabel: 'Naming Ceremony',
    format: 'Video Invite',
    durationOrPages: '0:35 HD Video',
    price: 649,
    originalPrice: 950,
    languages: ['English', 'Hindi', 'Telugu', 'Kannada'],
    palette: { bgFrom: '#f0fdfa', bgTo: '#ccfbf1', accent: '#0f766e', text: '#134e4a' },
    motif: 'cradle',
    sampleHeadline: 'Naming Ceremony',
    sampleCoupleOrHost: 'Little Aaradhya',
    sampleDate: '18 Dec • Hyderabad',
    description: 'Gentle floral cradle swing animation with soft lullaby melody and parents & grandparents welcome note.',
    deliverables: ['1080×1920 Portrait Video', 'Baby Photo Frame', 'Family Host Details', 'Same-Day Draft Preview'],
  },
  {
    id: 'grand-opening-launch',
    title: 'Grand Store Opening & Launch',
    category: 'festive-corporate',
    categoryLabel: 'Festive & Corporate',
    format: 'Video Invite',
    durationOrPages: '0:35 HD Video',
    price: 899,
    originalPrice: 1399,
    badge: 'New',
    languages: ['English', 'Hindi', 'Gujarati'],
    palette: { bgFrom: '#0f172a', bgTo: '#1e3a8a', accent: '#38bdf8', text: '#f8fafc' },
    motif: 'celebration',
    sampleHeadline: 'Grand Inauguration',
    sampleCoupleOrHost: 'Aurelia Jewels',
    sampleDate: '24 Dec • Surat',
    description: 'Clean ribbon-cutting and spotlight reveal for showroom openings, Diwali get-togethers, and corporate milestone galas.',
    deliverables: ['Brand Logo Integration', 'QR / Location Map Slide', 'HD Video + Social Square', 'Priority Delivery'],
  },
];

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    step: '01',
    title: 'Choose Your Design',
    description: 'Browse curated wedding, birthday, baby shower & ceremony templates and pick the vibe you love.',
  },
  {
    step: '02',
    title: 'Share Event Details',
    description: 'Send names, dates, venue, photos, and preferred language right on WhatsApp in 2 minutes.',
  },
  {
    step: '03',
    title: 'Preview & Refine',
    description: 'Receive your personalized draft video or e-card and request text, timing, or music tweaks.',
  },
  {
    step: '04',
    title: 'Share Worldwide',
    description: 'Get your watermark-free Full HD MP4 / PDF ready to forward to family and friends on WhatsApp.',
  },
];

export const SUPPORTED_LANGUAGES: readonly string[] = [
  'English',
  'Hindi',
  'Gujarati',
  'Marathi',
  'Punjabi',
  'Tamil',
  'Telugu',
  'Kannada',
  'Bengali',
  'Malayalam',
  'Sindhi',
  'Rajasthani',
];

export const PRICING_PLANS: readonly PricingPlan[] = [
  {
    name: 'Digital E-Card / PDF',
    subtitle: 'Crisp single or multi-page static invites',
    price: '₹449',
    turnaround: 'Delivered in 6–12 hours',
    features: [
      'High-resolution JPEG & Interactive PDF',
      'Clickable Google Maps venue link',
      'Any regional or English language',
      '1 round of free text adjustments',
    ],
  },
  {
    name: 'Signature Video Invite',
    subtitle: 'Our most loved WhatsApp-ready 9:16 video',
    price: '₹799',
    turnaround: 'Delivered within 24 hours',
    featured: true,
    features: [
      'Full HD 1080×1920 MP4 vertical video',
      'Custom background song or shehnai track',
      'Up to 4 ceremony / itinerary slides',
      'Optional human voiceover add-on',
    ],
  },
  {
    name: 'Caricature & Bespoke',
    subtitle: 'Custom illustrated couple or family characters',
    price: '₹1,299',
    turnaround: 'Delivered in 24–48 hours',
    features: [
      'Hand-crafted couple or kid caricature',
      'Matching HD video + printable PDF card',
      'Custom outfits, outfits & venue backdrop',
      'Priority WhatsApp designer support',
    ],
  },
];

export const CUSTOMER_REVIEWS: readonly CustomerReview[] = [
  {
    name: 'Krina & Harshil Patel',
    city: 'Surat, Gujarat',
    event: 'Gujarati Wedding Video',
    rating: 5,
    quote: 'Every relative complimented the peacock wedding video on WhatsApp! Revisions were done within an hour and the Gujarati font looked super clean.',
  },
  {
    name: 'Neha Deshmukh',
    city: 'Pune, Maharashtra',
    event: 'Godh Bharai Invite',
    rating: 5,
    quote: 'Ordered on short notice with 1-day express delivery. The lotus baby shower theme and soft flute music matched our decor beautifully.',
  },
  {
    name: 'Vikramjit Singh',
    city: 'Chandigarh',
    event: '1st Birthday Caricature',
    rating: 5,
    quote: 'They turned our baby’s photos into an adorable hot-air balloon invite. Lightweight file size made sharing across family groups effortless.',
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'formats',
    question: 'What formats will I receive for my digital invitation?',
    answer: 'Video invitations are delivered in Full HD 1080×1920 MP4 format optimized for WhatsApp, Instagram Stories, and mobile viewing. Static invitations are delivered as high-resolution JPEG images and interactive PDFs with clickable location links.',
  },
  {
    id: 'turnaround',
    question: 'How fast is the delivery time?',
    answer: 'E-cards are typically delivered within 6–12 hours, and video invitations within 24 hours after you share your details. Need it urgently? Ask us on WhatsApp for express same-day delivery.',
  },
  {
    id: 'languages',
    question: 'Can you create invitations in regional Indian languages?',
    answer: 'Yes! We design invitations in English, Hindi, Gujarati, Marathi, Punjabi, Tamil, Telugu, Kannada, Bengali, Malayalam, Sindhi, and bilingual combinations.',
  },
  {
    id: 'changes',
    question: 'Can I customize music, add photos, or request a voiceover?',
    answer: 'Absolutely. You can share your preferred song, couple or baby photos, and even request a warm human voiceover narration for an extra personal touch.',
  },
  {
    id: 'revisions',
    question: 'Are revisions included before final delivery?',
    answer: 'Yes, we first share a preview draft so you can verify all names, dates, timings, and venue details. Minor text or timing corrections are included before we send your final file.',
  },
];
