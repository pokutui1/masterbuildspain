export const CONTACT = {
  name: 'Masterbuild Spain',
  phones: ['+34 952 663 141', '+34 670 409 759'],
  phonesHref: ['tel:+34952663141', 'tel:+34670409759'],
  email: 'info@masterbuildspain.com',
  emailHref: 'mailto:info@masterbuildspain.com',
  region: 'Costa del Sol, Spain',
};

export const PEXELS = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const SERVICES = [
  {
    title: 'Building',
    description: 'Ground-up construction of luxury residences engineered to the highest standards.',
    image: 35069535,
  },
  {
    title: 'Renovation',
    description: 'Complete transformations that reimagine and elevate existing homes.',
    image: 2805126,
  },
  {
    title: 'Luxury Kitchens',
    description: 'Bespoke kitchens crafted with premium materials and flawless detail.',
    image: 16869705,
  },
  {
    title: 'Designer Bathrooms',
    description: 'Spa-like sanctuaries in natural stone, glass and brushed metals.',
    image: 8146211,
  },
  {
    title: 'Pool Construction',
    description: 'Infinity pools and resort-grade swimming pools designed for the climate.',
    image: 31817156,
  },
  {
    title: 'Carpentry & Joinery',
    description: 'Fine woodworking and joinery executed with master craftsmanship.',
    image: 18900199,
  },
  {
    title: 'Glass Curtains',
    description: 'Frameless glass enclosures that blur the line between inside and out.',
    image: 3876378,
  },
  {
    title: 'Tiling',
    description: 'Precision stone and ceramic tiling for floors, walls and facades.',
    image: 13203178,
  },
  {
    title: 'Painting',
    description: 'Interior and exterior finishes in refined, durable palettes.',
    image: 17906777,
  },
  {
    title: 'Plastering',
    description: 'Seamless plasterwork and microcement finishes for modern surfaces.',
    image: 13746766,
  },
  {
    title: 'Premium Doors',
    description: 'Architectural doors engineered for beauty, security and silence.',
    image: 8134757,
  },
  {
    title: 'Bespoke Wardrobes',
    description: 'Custom walk-in wardrobes and dressing rooms designed around you.',
    image: 6585750,
  },
  {
    title: 'Security Gates & Fencing',
    description: 'Elegant security gates and perimeter fencing for total peace of mind.',
    image: 31517290,
  },
  {
    title: 'Planning Permission',
    description: 'Full assistance navigating planning permission across Spain.',
    image: 8837511,
  },
] as const;

export const ABOUT_STATS = [
  { value: '35+', label: 'Years Experience' },
  { value: '500+', label: 'Projects Delivered' },
  { value: '100%', label: 'Family Owned' },
  { value: 'Costa', label: 'del Sol & Beyond' },
] as const;

export const PROJECTS = [
  { name: 'Casa del Mar', location: 'Marbella', category: 'Luxury Villa', image: 30781823, span: 'lg' },
  { name: 'Villa Aurelia', location: 'Benahavís', category: 'Modern Interior', image: 32631105, span: 'md' },
  { name: 'The Infinity Estate', location: 'Estepona', category: 'Swimming Pool', image: 31817157, span: 'lg' },
  { name: 'Marble Sanctuary', location: 'Sotogrande', category: 'Designer Bathroom', image: 30725660, span: 'sm' },
  { name: 'Chef’s Atelier', location: 'Marbella', category: 'Luxury Kitchen', image: 16869705, span: 'sm' },
  { name: 'Casa Contemporánea', location: 'Mijas', category: 'Exterior Renovation', image: 26859066, span: 'md' },
] as const;

export const WHY_CHOOSE = [
  { title: '35+ Years Experience', description: 'Three decades of building luxury homes on the Costa del Sol.' },
  { title: 'Fully Licensed', description: 'Fully licensed and insured across all construction disciplines.' },
  { title: 'Premium Materials', description: 'We source only the finest natural stone, wood and metals.' },
  { title: 'Expert Craftsmanship', description: 'Master tradespeople committed to precision in every detail.' },
  { title: 'Complete Project Management', description: 'A single point of contact from concept to final handover.' },
  { title: 'Luxury Finishes', description: 'Finishes worthy of the world’s most discerning residences.' },
  { title: 'Transparent Communication', description: 'Clear timelines, honest pricing and regular progress updates.' },
  { title: 'On-Time Delivery', description: 'We respect your schedule and deliver when we promise.' },
] as const;

export const PROCESS_STEPS = [
  { number: '01', title: 'Consultation', description: 'We meet to understand your vision, site and aspirations in detail.' },
  { number: '02', title: 'Planning & Design', description: 'Our architects and designers translate ideas into refined plans.' },
  { number: '03', title: 'Planning Permission', description: 'We handle all permissions and approvals with local authorities.' },
  { number: '04', title: 'Construction & Renovation', description: 'Master craftspeople build with precision and premium materials.' },
  { number: '05', title: 'Final Delivery', description: 'We hand over a finished home, meticulously inspected and ready.' },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      'Masterbuild Spain transformed our Marbella villa beyond anything we imagined. The craftsmanship is simply extraordinary and the team was a pleasure throughout.',
    author: 'Isabella & James Whitmore',
    role: 'Villa Owners, Marbella',
  },
  {
    quote:
      'From the first meeting to the final handover, the professionalism was unmatched. Our infinity pool and interiors are nothing short of spectacular.',
    author: 'Alexander Hofmann',
    role: 'Property Developer, Estepona',
  },
  {
    quote:
      'They delivered our dream home on time and on budget. The attention to detail in every finish is what sets Masterbuild apart from anyone else on the coast.',
    author: 'Sofia Navarro',
    role: 'Homeowner, Benahavís',
  },
  {
    quote:
      'We have worked with many builders over the years. Masterbuild Spain is in a different league entirely. Truly the benchmark for luxury construction.',
    author: 'Richard & Eleanor Pemberton',
    role: 'Villa Owners, Sotogrande',
  },
] as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const;
