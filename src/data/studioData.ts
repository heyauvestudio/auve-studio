import type { BlogPost, CaseStudy, FaqItem, Testimonial } from '../types';

export const HOME_FEATURED_IDS = [
  'almost-valentine',
  'soleva',
  'vorea',
  'aelia',
  'nazakat-jewels',
  'ambers-studio',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'almost-valentine',
    title: 'Almost Valentine',
    tagline: 'A Valentine concept café built on ribbons, warmth, and really good coffee.',
    cardCaption: 'A Valentine concept café built on ribbons, warmth, and really good coffee.',
    status: 'Featured',
    industry: 'Hospitality',
    scope: 'Brand Identity',
    timeline: '4 Weeks',
    year: '2026',
    pullQuote: 'Romantic without cliché — crafted to feel playful, intimate, and unforgettable.',
    closingQuote: 'Every cup arrives with a quiet wink.',
    challenge:
      'Hospitality concepts around seasonal romance quickly feel overly sweet or predictable. Almost Valentine needed a confident, modern café identity built to shine year-round.',
    approach:
      'We paired rich crimson-rose backgrounds with an expressive italic script wordmark, delicate ribbon linework, and tactile embossed coffee sleeves.',
    palette: [
      { name: 'Velvet Rose', hex: '#B83358' },
      { name: 'Studio Magenta', hex: '#D81159' },
      { name: 'Blush Silk', hex: '#F6DCE4' },
      { name: 'Espresso Ink', hex: '#231418' },
      { name: 'Cream Paper', hex: '#FBF7F5' },
    ],
    primaryFont: {
      name: 'Libre Baskerville',
      familyClass: 'font-serif',
      sampleNote: 'Italic display script lockups paired with crisp menu sans copy',
    },
    accentBg: '#B83358',
    accentFg: '#FFFFFF',
    applications: [
      {
        title: 'Takeaway Can Carrier',
        subtitle: 'Ribbon-tied crimson carrier — “Sip Me. Not Your Ex.”',
        image: '/assets/aistudio/design-01kh5y19d2-1770803553-3_3cfd16ed.jpg',
        imageClassName:
          'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Signature Cup System',
        subtitle: 'Hand-poured takeaway cup wrapped in the cream Almost script',
        image: '/assets/aistudio/Carousel_7_0bf532b2.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_52%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Printed Café Menu',
        subtitle: 'Crimson fold-out menu — “Things You Come Back For”',
        image: '/assets/aistudio/Asset_1_02df4392.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_56%] scale-[1.08] transition-transform duration-700 group-hover:scale-[1.12]',
      },
      {
        title: 'Campaign Poster',
        subtitle: '“A Love Story, Almost” editorial print and launch visual',
        image: '/assets/aistudio/Carousel_3_9c3e573b.jpg',
        imageClassName:
          'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Soft-Serve Cup',
        subtitle: 'Crimson takeaway gelato cup stamped with the cream ribbon bow',
        image: '/assets/aistudio/Untitled_Project_-_Mockup_90642084.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_62%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Barista Staff Uniform',
        subtitle: 'Oversized cream & crimson tee with sweeping ribbon linework',
        image: '/assets/aistudio/Carousel_12_6b74723b.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_40%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Crush in a Can',
        subtitle: 'Cherry Cola slim cans finished in velvet crimson, cream, and gold',
        image: '/assets/aistudio/Free_Soda_Cans_Mockup_1_56cc0a0c.jpg',
        imageClassName:
          'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]',
      },
    ],
    visualTheme: 'almost-valentine',
  },
  {
    id: 'soleva',
    title: 'Soleva',
    tagline: 'Step with certainty — bold modern footwear identity built on high-contrast energy.',
    cardCaption: 'Step with certainty — bold modern footwear packaging and identity.',
    status: 'Featured',
    industry: 'Footwear',
    scope: 'Brand Identity',
    timeline: '5 Weeks',
    year: '2026',
    pullQuote: 'Shaped by stride rhythm, graphic confidence, and unmistakable shelf presence.',
    closingQuote: 'Designed to step boldly and leave an impression.',
    challenge:
      'Launching into a crowded modern footwear market, Soleva needed a visual world bold enough to be spotted across a room while staying crisp and unmistakably minimal.',
    approach:
      'We crafted a custom geometric wordmark stamped boldly in jet black across signature electric-lime shoeboxes, paired with clean monochrome lookbook direction.',
    palette: [
      { name: 'Volt Lime', hex: '#C6EA39' },
      { name: 'Obsidian Black', hex: '#111111' },
      { name: 'Studio White', hex: '#F5F6F7' },
      { name: 'Graphite', hex: '#2F3136' },
      { name: 'Accent Rose', hex: '#D81159' },
    ],
    primaryFont: {
      name: 'Montserrat',
      familyClass: 'font-sans',
      sampleNote: 'Bold geometric custom wordmark paired with wide-tracked taglines',
    },
    accentBg: '#111111',
    accentFg: '#C6EA39',
    applications: [
      {
        title: 'Editorial Retail Bag',
        subtitle: 'Crisp white carry bag stamped with the volt-lime & black SOLEVA wordmark',
        image: '/assets/aistudio/Mockup_e9abda18.jpg',
        imageClassName:
          'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Terrace Lounge Set',
        subtitle: 'Branded sunbed canvas with electric-purple and volt-lime headrest cushions',
        image: '/assets/aistudio/Free_Sunbed_On_Terrace_Mockup_8f9de4bc.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_38%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Oversized Studio Hoodie',
        subtitle: 'Heavyweight white pullover featuring the “Step With Certainty” lockup',
        image: '/assets/aistudio/Artboard_20_copy_7_0714e74f.png',
        imageClassName:
          'w-full h-full object-cover object-[50%_26%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Clip-On Utility Pouch',
        subtitle: 'Volt-lime & purple zip pouch fitted with a brushed carabiner clip',
        image: '/assets/aistudio/Artboard_20_copy_9_0f265bd8.png',
        imageClassName:
          'w-full h-full object-cover object-[50%_56%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Stacked Ceramic Mugs',
        subtitle: 'Matte black & white studio mugs finished with lime handles and SO monogram',
        image: '/assets/aistudio/Artboard_20_copy_10_33003ff2.png',
        imageClassName:
          'w-full h-full object-contain bg-[#ECEEEB] p-3 transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Branded Packaging Tape',
        subtitle: 'Custom white parcel tape uniting the lime, purple, and black system',
        image: '/assets/aistudio/Free_2_Duct_Tapes_Mockup_0630198e.jpg',
        imageClassName:
          'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Unboxing Box & Note Card',
        subtitle: 'Volt-lime & matte black presentation box with tissue seal and thank-you card',
        image: '/assets/aistudio/Free_Box_and_Gift_Card_Mockup_69ef053e.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_46%] transition-transform duration-700 group-hover:scale-[1.03]',
      },
    ],
    visualTheme: 'soleva',
  },
  {
    id: 'vorea',
    title: 'b-noir',
    tagline: 'Quiet luxury in motion — sculpted minimalism, fluid silk, and calligraphic poise.',
    cardCaption: 'Quiet luxury in motion — a refined fashion identity built on drape, restraint, and movement.',
    status: 'Case Study',
    industry: 'Fashion & Luxury',
    scope: 'Brand Identity',
    timeline: '4 Weeks',
    year: '2026',
    pullQuote: 'Quiet luxury in motion — designed to feel like fluid silk held in silhouette.',
    closingQuote: 'Grace in movement, precision in stillness.',
    challenge:
      'Luxury fashion identities often rely on rigid symmetry or loud monograms. b-noir needed a visual world airy, tactile, and sculptural enough to honor movement without losing timeless authority.',
    approach:
      'We crafted a sweeping calligraphic ribbon emblem paired with a stark italic-and-serif wordmark, warm ivory stone tones, deep matte charcoal tags, and sunlit pleated-silk art direction.',
    palette: [
      { name: 'Matte Noir', hex: '#201E1E' },
      { name: 'Charcoal Silk', hex: '#3B3635' },
      { name: 'Warm Travertine', hex: '#D8CEC2' },
      { name: 'Pleated Ivory', hex: '#F2EFEA' },
      { name: 'Studio Rose', hex: '#D81159' },
    ],
    primaryFont: {
      name: 'Libre Baskerville',
      familyClass: 'font-serif',
      sampleNote: 'Slender serif capitals paired with an expressive italic b lockup',
    },
    accentBg: '#201E1E',
    accentFg: '#F2EFEA',
    applications: [
      {
        title: 'Storefront Window Poster',
        subtitle: 'Hanging boutique campaign print — “Quiet Luxury in Motion.”',
        image: '/assets/aistudio/Frame_1000012579_b1d87c1d.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_52%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Editorial Lookbook Card',
        subtitle: 'Tactile cotton campaign card staged against travertine stone',
        image: '/assets/aistudio/Frame_1000012580_40eff7cf.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_52%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Signature Hang Tag',
        subtitle: 'Matte charcoal garment tag featuring the sweeping emblem and b — NOIR lockup',
        image: '/assets/aistudio/Tag-1_7f9ab3e6.jpg',
        imageClassName:
          'w-full h-full object-contain bg-[#201E1E] p-2 transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Campaign Key Visual',
        subtitle: 'Pleated ivory silk portrait anchored by the black ribbon monogram',
        image: '/assets/aistudio/Frame_1000012576_e9e0539a.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_40%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
    ],
    visualTheme: 'vorea',
  },
  {
    id: 'aelia',
    title: 'Aelia',
    tagline: 'The fragrance of golden hours.',
    cardCaption: 'The fragrance of golden hours — a luminous visual identity for fine perfumery.',
    status: 'Featured',
    industry: 'Perfume & Fragrance',
    scope: 'Brand Identity',
    timeline: '4 Weeks',
    year: '2026',
    pullQuote: 'Warm skin, amber dusk, and a wordmark sculpted to catch the light.',
    closingQuote: 'Bottling the quiet radiance of late afternoon.',
    challenge:
      'Fine fragrance brands rely on emotion before logic. Aelia needed a visual identity sensual, sunlit, and iconic enough to feel instantly timeless on glass bottles and editorial campaigns.',
    approach:
      'We designed a bespoke curved serif wordmark paired with delicate ribbon monogram detailing, glowing golden-hour art direction, and tactile amber-and-ivory packaging.',
    palette: [
      { name: 'Golden Amber', hex: '#B97845' },
      { name: 'Sunlit Bronze', hex: '#8A522E' },
      { name: 'Espresso Dusk', hex: '#23140D' },
      { name: 'Warm Cream', hex: '#F7F1EA' },
      { name: 'Petal Accent', hex: '#D81159' },
    ],
    primaryFont: {
      name: 'Libre Baskerville',
      familyClass: 'font-serif',
      sampleNote: 'Sculpted luminous serif wordmark balanced by clean editorial sans',
    },
    accentBg: '#23140D',
    accentFg: '#F7F1EA',
    applications: [
      {
        title: 'Perfume Bottle System',
        subtitle: 'Frosted amber flacon — “Essence of the Dawn · Parfum 50 ML”',
        image: '/assets/aistudio/2_5ca9e132.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_46%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Primary Wordmark Campaign',
        subtitle: 'Sunlit mist photography paired with the white Aelia ribbon wordmark',
        image: '/assets/aistudio/8_33449468.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_52%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Ribbon Monogram Emblem',
        subtitle: 'Sculpted A-crest silhouette set over glowing amber glass and skin',
        image: '/assets/aistudio/3_dbc22069.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_50%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Visual Direction Moodboard',
        subtitle: 'Silk, iridescent pearl, golden water ripples, and warm sand palette',
        image: '/assets/aistudio/Aelia_323a72c8.jpg',
        imageClassName:
          'w-full h-full object-contain bg-white p-2 transition-transform duration-700 group-hover:scale-[1.03]',
      },
    ],
    visualTheme: 'aelia',
  },
  {
    id: 'nazakat-jewels',
    title: 'Nazakat Jewels',
    tagline: 'Delicate craftsmanship framed in modern heirloom elegance.',
    cardCaption: 'A luxury jewelry identity balancing luminous sparkle with refined editorial poise.',
    status: 'Case Study',
    industry: 'Luxury Jewelry',
    scope: 'Brand Identity',
    timeline: '4 Weeks',
    year: '2026',
    pullQuote: 'Grace in every curve, restraint in every frame.',
    closingQuote: 'Adornment made to outlast seasons.',
    challenge:
      'Nazakat Jewels wanted an identity sophisticated enough to honor fine stone craftsmanship while speaking clearly to modern bridal and occasion buyers online.',
    approach:
      'We crafted a tall, high-contrast serif wordmark anchored in sunlit bronze, warm ivory silk, and intimate close-up campaign framing.',
    palette: [
      { name: 'Champagne Gold', hex: '#C7A26B' },
      { name: 'Warm Bronze', hex: '#7A5437' },
      { name: 'Velvet Umber', hex: '#261B14' },
      { name: 'Silk Ivory', hex: '#F9F5F0' },
      { name: 'Studio Rose', hex: '#D81159' },
    ],
    primaryFont: {
      name: 'Libre Baskerville',
      familyClass: 'font-serif',
      sampleNote: 'Slender high-contrast serif wordmark with wide-tracked sublabel',
    },
    accentBg: '#261B14',
    accentFg: '#F9F5F0',
    applications: [
      {
        title: 'Velvet Ring Box & Card',
        subtitle: 'Warm umber velvet ring case foil-stamped in gold beside authenticity card',
        image: '/assets/aistudio/Gemini_Generated_Image_tl0m9htl0m9htl0m_d1c0f6f5.png',
        imageClassName:
          'w-full h-full object-cover object-[50%_46%] scale-[1.08] transition-transform duration-700 group-hover:scale-[1.12]',
      },
      {
        title: 'Velvet Drawstring Pouch',
        subtitle: 'Suede-finish travel pouch with braided cord ties and stamped wordmark',
        image: '/assets/aistudio/Gemini_Generated_Image_maprj3maprj3mapr_a857ea8b.png',
        imageClassName:
          'w-full h-full object-cover object-[50%_46%] scale-[1.08] transition-transform duration-700 group-hover:scale-[1.12]',
      },
      {
        title: 'Boutique Ribbon Bag',
        subtitle: 'Heavyweight matte brown carrier with black ribbon handles and gold foil',
        image: '/assets/aistudio/Nazakat_23_19dc575e.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_58%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Signature Brand Pattern',
        subtitle: 'Diagonal repeating serif wordmark system for tissue wrap and linings',
        image: '/assets/aistudio/Nazakat_3_9484e18f.jpg',
        imageClassName:
          'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Ivory Keepsake Box',
        subtitle: 'Textured heirloom presentation box with minimalist bronze arch linework',
        image: '/assets/aistudio/Nazakat_24_8be4e42c.jpg',
        imageClassName:
          'w-full h-full object-contain bg-[#EAE2D6] p-2 transition-transform duration-700 group-hover:scale-[1.03]',
      },
      {
        title: 'Pearl Campaign Poster',
        subtitle: 'Editorial portrait campaign featuring baroque pearls and white wordmark',
        image: '/assets/aistudio/Nazakat_22_7030d496.jpg',
        imageClassName:
          'w-full h-full object-contain bg-[#9E9C9D] p-2 transition-transform duration-700 group-hover:scale-[1.03]',
      },
    ],
    visualTheme: 'nazakat',
  },
  {
    id: 'ambers-studio',
    title: "Amber's Studio",
    tagline: 'Warm, tactile brand identity for a ceramic and interiors atelier.',
    cardCaption:
      'A grounded visual system that turns handcrafted objects into an unmistakable world.',
    status: 'Currently Building',
    industry: 'Ceramics & Interiors',
    scope: 'Brand Identity + Packaging',
    timeline: '5 Weeks',
    year: '2026',
    pullQuote: 'Soft geometry shaped to honor imperfection, warmth, and slow craft.',
    closingQuote: 'Crafted to linger long after the unboxing.',
    challenge:
      "Amber's Studio was growing from weekend studio drops to gallery stockists, but inconsistent labels and social visuals softened the perceived value of each piece.",
    approach:
      'We paired an editorial serif wordmark with unbleached paper textures, numbered edition stamps, and a warm ochre-and-ink color system that photographs cleanly in natural daylight.',
    palette: [
      { name: 'Kiln Ink', hex: '#1C1917' },
      { name: 'Terracotta', hex: '#B45B38' },
      { name: 'Warm Clay', hex: '#D9A782' },
      { name: 'Raw Linen', hex: '#F1EAE1' },
      { name: 'Soft Blush', hex: '#D81159' },
    ],
    primaryFont: {
      name: 'Libre Baskerville',
      familyClass: 'font-serif',
      sampleNote: 'Expressive serif for wordmarks, labels, and exhibition cards',
    },
    accentBg: '#2B1F1B',
    accentFg: '#F5EDE4',
    applications: [
      {
        title: 'Mobile Brand Splash',
        subtitle: 'Minimal cream app welcome screen anchored in rich amber studio lighting',
        image: '/assets/aistudio/Frame_1000012530_8bf31aaa.jpg',
        imageClassName:
          'w-full h-full object-cover object-[50%_58%] transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Branded Packaging Tape',
        subtitle: 'Burnt-orange wordmark tape paired with raw recycled kraft wrap',
        image: '/assets/aistudio/Frame_1000012515_c93a73f0.jpg',
        imageClassName:
          'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]',
      },
      {
        title: 'Storefront Signage',
        subtitle: 'Warm sienna exterior wordmark framed over cream architectural stone',
        image: '/assets/aistudio/Frame_1000012528_d4e783c6.jpg',
        imageClassName:
          'w-full h-full object-contain bg-[#EAE2D6] p-2 transition-transform duration-700 group-hover:scale-[1.03]',
      },
      {
        title: 'Instagram Presence',
        subtitle: 'Cohesive profile identity, highlight covers, and editorial launch grid',
        image: '/assets/aistudio/Frame_1000012529_277a39c6.png',
        imageClassName:
          'w-full h-full object-contain bg-[#EFE9DF] p-2 transition-transform duration-700 group-hover:scale-[1.03]',
      },
      {
        title: 'Wordmark & Monogram System',
        subtitle: 'Primary serif identity paired with circular light-and-form interior monogram',
        image: '/assets/aistudio/Frame_1000012494_6d2d2379.jpg',
        imageClassName:
          'w-full h-full object-contain bg-[#EFE9DF] p-2 transition-transform duration-700 group-hover:scale-[1.03]',
      },
    ],
    visualTheme: 'ambers',
  },
  {
    id: 'almost',
    title: 'Almost',
    tagline: 'Modern lifestyle identity engineered around tension and restraint.',
    cardCaption:
      'Where minimalism meets playful poise. Designed to stand out on shelves and screens.',
    status: 'Currently Building',
    industry: 'Lifestyle & Apparel',
    scope: 'Brand Identity + Social Kit',
    timeline: '4 Weeks',
    year: '2026',
    pullQuote: 'Built in the pause right before something becomes iconic.',
    closingQuote: 'Less explanation. Stronger recognition.',
    challenge:
      'Emerging lifestyle labels often blend into muted beige sameness. Almost needed an identity sharp enough to capture Gen-Z attention without relying on loud gimmicks.',
    approach:
      'We anchored the visual system on crisp black-and-white contrast with calculated pops of crimson, bold tight-tracked wordmarks, and modular carousel templates.',
    palette: [
      { name: 'Void Black', hex: '#0D0D0F' },
      { name: 'AUVÉ Magenta', hex: '#D81159' },
      { name: 'Chalk White', hex: '#FFFFFF' },
      { name: 'Ash Mist', hex: '#E4E4E7' },
      { name: 'Graphite', hex: '#3F3F46' },
    ],
    primaryFont: {
      name: 'Montserrat',
      familyClass: 'font-sans',
      sampleNote: 'Tight-tracked bold display lockups and garment care labels',
    },
    accentBg: '#0D0D0F',
    accentFg: '#FFFFFF',
    applications: [
      { title: 'Woven Garment Tags', subtitle: 'Contrast neck labels with concise edition numbers' },
      { title: 'Drop Posters', subtitle: 'Modular grid posters built for street and feed' },
      { title: 'Unboxing Box', subtitle: 'Minimal matte white sleeve with bold edge typography' },
      { title: 'Social Launch Kit', subtitle: 'Story and carousel system tailored for product drops' },
    ],
    visualTheme: 'almost',
  },
  {
    id: 'herbelle',
    title: 'Herbelle',
    tagline: 'Clean botanical skincare identity grounded in clinical honesty.',
    cardCaption:
      'Balancing apothecary calm with modern digital clarity for conscious beauty.',
    status: 'Case Study',
    industry: 'Botanical Skincare',
    scope: 'Brand Identity + Packaging',
    timeline: '5 Weeks',
    year: '2025',
    pullQuote: 'Clarity on the label reflects integrity inside the formula.',
    closingQuote: 'Quietly confident on every vanity.',
    challenge:
      'Skincare packaging is crowded with over-promising claims. Herbelle wanted transparent ingredient communication that still felt elevated and gift-worthy.',
    approach:
      'A crisp typographic grid puts active ingredients first while generous negative space, botanical hairline marks, and refined green-charcoal tones deliver poise.',
    palette: [
      { name: 'Deep Moss', hex: '#1E2A22' },
      { name: 'Sage Grey', hex: '#8A9A8F' },
      { name: 'Eucalyptus', hex: '#DCE5DE' },
      { name: 'Porcelain', hex: '#FAFBF9' },
      { name: 'Berry Stamp', hex: '#D81159' },
    ],
    primaryFont: {
      name: 'Montserrat',
      familyClass: 'font-sans',
      sampleNote: 'Clean legible label typography with crisp ingredient hierarchy',
    },
    accentBg: '#1E2A22',
    accentFg: '#FAFBF9',
    applications: [
      { title: 'Serum & Dropper Labels', subtitle: 'Waterproof matte labels built for visual alignment' },
      { title: 'Outer Carton Grid', subtitle: 'Clean side panels with morning/evening ritual symbols' },
      { title: 'Retail Display Shelf', subtitle: 'Calm countertop signage designed for boutique stockists' },
      { title: 'Ingredient Guide UI', subtitle: 'Interactive glossary screen for mobile shoppers' },
    ],
    visualTheme: 'herbelle',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'studio-at-20',
    title: 'Building a Design Studio at 20 Is Less Glamorous Than You Think',
    subtitle: 'Behind the curated portfolio grid: client calls, late invoices, and learning to lead.',
    mostRead: true,
    readTime: '5 min read',
    date: 'March 2026',
    category: 'Studio Diary',
    excerpt:
      'Social media makes running an independent studio look like iced lattes and neat Figma boards. Here is the honest version of building AUVÉ from scratch.',
    paragraphs: [
      'When people see a studio launch online, they see the polished case study grids, the smooth scroll animations, and the clean brand books. What rarely makes the carousel is the third rewrite of a proposal at 1 a.m. or learning how to price your time without shrinking your voice.',
      'Starting AUVÉ young meant becoming three people at once: the designer who obsesses over kerning, the strategist who translates vague founder feelings into crisp direction, and the project manager who sets gentle but firm boundaries around timelines and revisions.',
      'The unglamorous parts ended up teaching me the most about great design. Clarity in contracts creates calm in creativity. Saying no to misaligned briefs protects space for the clients who truly value depth.',
      'If you are building something independent right now, know that the messy middle is not a sign you are doing it wrong. It is simply the weight of building taste and trust simultaneously.',
    ],
    keyTakeaway: 'Consistency and clear boundaries outlast inspiration every single week.',
    visualPattern: 'studio',
  },
  {
    id: 'design-is-not-plastic',
    title: "Design Is Not Plastic — And It's Time We Stop Pricing It Like It Is",
    subtitle: 'Why thoughtful brand systems deserve strategic investment rather than rushed commodity rates.',
    mostRead: true,
    readTime: '6 min read',
    date: 'February 2026',
    category: 'Pricing & Value',
    excerpt:
      'Disposable graphics fill feeds for six seconds and disappear. Strategic brand identity shapes how customers trust you for the next six years.',
    paragraphs: [
      'We live in an era where templates make it effortless to generate something that looks vaguely acceptable in five minutes. That speed has quietly trained businesses to view design like plastic packaging — cheap, interchangeable, and disposable.',
      'Yet the brands people remember, share, and willingly pay more for are never built from disposable pieces. Every typeface pairing, grid margin, and tone choice compounds silently into perceived credibility.',
      'When a studio prices solely by hours or deliverables, both sides lose sight of the actual goal: clarity that converts, cohesion that saves time, and differentiation that protects margins.',
      'Good design is not decoration added at the end of a launch checklist. It is the architecture of how your business is understood on first glance.',
    ],
    keyTakeaway: 'You are never paying for a logo file — you are investing in instant recognition.',
    visualPattern: 'pricing',
  },
  {
    id: 'brain-turns-everything-business',
    title: 'When Your Brain Turns Everything Into a Business Decision',
    subtitle: 'Navigating the quiet tension between creating for joy and building a sustainable studio.',
    readTime: '4 min read',
    date: 'January 2026',
    category: 'Founder Life',
    excerpt:
      'What happens when every sketchbook doodle, café menu, and color combo starts asking: "Could this be a client offer or a carousel post?"',
    paragraphs: [
      'Before running a studio, walking through a bookstore was just walking through a bookstore. Now my eyes dissect paper grain, spine alignment, shelf psychology, and why one hardcover immediately earns trust over three others.',
      'Turning your craft into a business sharpens your instincts, but it can also steal the quiet joy of making something useless just because it feels right.',
      'My personal reset rule is keeping one private sandbox folder where nothing is allowed to become content, a case study, or a service tier. Pure curiosity stays alive there — and paradoxically, it feeds the client work better than any trend report.',
    ],
    keyTakeaway: 'Protect a creative corner that exists purely for curiosity, never for monetization.',
    visualPattern: 'business',
  },
  {
    id: 'designers-taste-references',
    title: "Most designers don't have taste. They have references. And I'm one of them.",
    subtitle: 'How curating, questioning, and synthesizing influences builds an original visual eye.',
    readTime: '5 min read',
    date: 'December 2025',
    category: 'Craft & Taste',
    excerpt:
      'Originality is rarely a lightning bolt from nowhere. It is the discipline of studying why good work works until your instincts know what to subtract.',
    paragraphs: [
      'Taste is often spoken about like an inherited superpower — either you are born with it or you are not. In reality, taste is just a library of noticed decisions paired with the restraint to leave half of them out.',
      'Every designer begins by echoing references. The shift happens when you stop copying the surface aesthetic and start interrogating the structure: why does this margin feel generous? Why does this color feel confident at 8% coverage instead of 60%?',
      'At AUVÉ, moodboards are starting questions, never blueprints. We strip away trends until only the client’s real personality remains.',
    ],
    keyTakeaway: 'Study the reason behind every reference, not just the visual surface.',
    visualPattern: 'taste',
  },
  {
    id: 'ai-prompt-digital-product',
    title: 'The Easiest Digital Product You Can Create Today Is an AI Prompt',
    subtitle: 'Packaging repeatable creative workflows into lightweight tools people actually use.',
    readTime: '4 min read',
    date: 'November 2025',
    category: 'Digital Products',
    excerpt:
      'Structured thinking is valuable. Turning a sharp creative brief framework into a reusable digital guide unlocks leverage beyond hourly client work.',
    paragraphs: [
      'Most digital products stall because creators assume they need a massive 90-page handbook or a complex app before shipping anything helpful.',
      'In truth, people pay for friction removed. A finely tuned discovery questionnaire, a structured brand-voice prompt pack, or a concise social content framework solves a real bottleneck in ten minutes.',
      'The magic is never the tool itself — it is the practitioner insight embedded inside the constraints you choose to give it.',
    ],
    keyTakeaway: 'Small, razor-sharp frameworks beat bloated templates every time.',
    visualPattern: 'ai',
  },
  {
    id: 'auve-where-design-becomes-identity',
    title: 'AUVÉ Studio: Where Design Becomes Identity',
    subtitle: 'The story, philosophy, and visual principles behind founding AUVÉ.',
    readTime: '3 min read',
    date: 'October 2025',
    category: 'About AUVÉ',
    excerpt:
      'Why AUVÉ exists, why restraint is our sharpest creative tool, and how we partner with founders who care deeply about the details.',
    paragraphs: [
      'I founded AUVÉ with a quiet conviction: brands do not need to shout to be remembered. In noisy feeds packed with fleeting aesthetics, intention stands out immediately.',
      'Every project begins by listening deeply — mapping the tension between where a business stands today and the clarity it wants its audience to feel tomorrow. From there, brand identity, UI/UX design, and social storytelling work together as one coherent system.',
      'AUVÉ is intentionally independent so every partner collaborates directly with the designer crafting the work. No telephone games, no watered-down handoffs — just thoughtful design built to last.',
    ],
    keyTakeaway: 'Strong design doesn’t decorate a brand — it clarifies what it already stands for.',
    visualPattern: 'auve',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Rabia is hardworking, result-oriented, and sincere. Her creativity and attention to detail brought value to every project she touched during her internship with us. Wishing her continued success in all her endeavors.',
    author: 'INAMIGOS FOUNDATION',
    role: '',
    company: 'INAMIGOS FOUNDATION',
    project: '',
  },
  {
    id: 't2',
    quote:
      'Rabia consistently delivered high-quality, creative designs that exceeded expectations. Her ability to understand and bring brand visions to life and attention to detail, made her an invaluable part of our projects.',
    author: 'REHANSA INDIA',
    role: '',
    company: 'REHANSA INDIA',
    project: '',
  },
  {
    id: 't3',
    quote:
      'Rabia crafted intuitive user interfaces for our web and mobile applications while providing creative graphic design solutions. Her attention to detail and design sensibility elevated our projects and exceeded expectations.',
    author: 'ORALENS HEALTHCARE, SHERIDAN',
    role: '',
    company: 'ORALENS HEALTHCARE, SHERIDAN',
    project: '',
  },
];

export const BRAND_PACKAGES = [
  {
    name: 'Brand Starter',
    description:
      'A foundational brand identity for early-stage businesses that need a strong visual starting point.',
    includes: [
      'Primary logo',
      'Color palette',
      'Typography selection',
      'Basic brand guidelines',
    ],
    price: 'Starting from 10,000 INR',
    cta: 'Book Service',
  },
  {
    name: 'Brand Identity',
    description:
      'A complete visual identity system designed to create a consistent and professional brand presence.',
    includes: [
      'Primary logo',
      'Secondary logo',
      'Icon mark',
      'Color system',
      'Typography system',
      'Brand guidelines',
    ],
    price: 'Starting from 18,000 INR',
    cta: 'Book Service',
  },
  {
    name: 'Brand Identity + Social Kit',
    description:
      'A full identity system with ready-to-use social media assets to maintain brand consistency online.',
    includes: [
      'Complete brand identity',
      'Brand guideline document',
      'Instagram post templates',
      'Story templates',
      'Highlight covers',
    ],
    price: 'Starting from 25,000 INR',
    cta: 'Book Service',
  },
  {
    name: 'Singular Brand Collateral',
    description:
      'Additional design assets that help extend your brand across different platforms and touchpoints.',
    includes: [
      'Email Signature',
      'Brochure',
      'Catalog',
      'Pitch Deck',
      'Business Card',
      'Presentation Design',
    ],
    price: 'Custom scope quote',
    cta: 'Submit Inquiry',
  },
];

export const UIUX_SERVICES = [
  {
    id: 'web-app',
    title: 'Web App UI Design',
    description: 'User interface design for web-based platforms and SaaS products.',
    detail: 'Structured component libraries, dashboard clarity, and state-complete interactive flows engineered for developer handoff.',
  },
  {
    id: 'mobile-app',
    title: 'Mobile App UI Design',
    description: 'Clean and modern interface design for iOS and Android applications.',
    detail: 'Thumb-friendly navigation, calm visual hierarchy, and crisp gesture patterns that keep daily tasks effortless.',
  },
  {
    id: 'website-ui',
    title: 'Website UI Design',
    description: 'User-focused website layouts designed for clarity and usability.',
    detail: 'Editorial marketing websites and portfolios built to hold attention, communicate value quickly, and drive inquiries.',
  },
];

export const SOCIAL_INDIVIDUAL_SERVICES = [
  {
    id: 'ig-post',
    title: 'Instagram Post Design',
    description: 'Custom-designed posts aligned with your brand’s visual identity.',
    price: 'Starting from ₹450 per post*',
  },
  {
    id: 'carousel',
    title: 'Carousel Design',
    description: 'Multi-slide content designed to communicate ideas clearly.',
    price: 'Starting from ₹650*',
  },
  {
    id: 'story',
    title: 'Story Templates',
    description: 'Branded story layouts for promotions and announcements.',
    price: 'Starting from ₹400 per post*',
  },
  {
    id: 'motion',
    title: 'Simple Motion Graphics',
    description:
      'Light animated visuals and textual motion designs for social media posts and reels. (High-end video editing is not included.)',
    price: 'Starting from ₹800 per post*',
  },
];

export const SOCIAL_MONTHLY_PLANS = [
  {
    id: 'starter',
    title: 'Starter',
    description: '8–10 social media designs per month.',
    price: 'Starting from ₹400 per post*',
  },
  {
    id: 'growth',
    title: 'Growth',
    description: '15–20 social media designs per month.',
    price: 'Starting from ₹400 per post*',
  },
  {
    id: 'priority',
    title: 'Priority',
    description: 'Dedicated design support with faster turnaround.',
    price: 'Custom monthly retainer',
  },
];

export const BRAND_FAQS: FaqItem[] = [
  {
    question: 'How long does the branding project take?',
    answer:
      'Most complete brand identity projects take 4 weeks from discovery to final asset handoff. Brand Starter packages typically wrap in 2–3 weeks depending on feedback speed.',
  },
  {
    question: 'How many revisions are included?',
    answer:
      'Each package includes two structured rounds of refinement after concept presentation, ensuring we land on a direction that feels crisp and intentional without endless loops.',
  },
  {
    question: 'What file formats will I receive?',
    answer:
      'You receive scalable vector masters (SVG, AI, EPS, PDF) for print plus high-resolution PNG and JPG exports optimized for web, social media, and light/dark backgrounds.',
  },
  {
    question: 'Can I request additional brand assets?',
    answer:
      'Absolutely. Packaging, pitch decks, brochures, email signatures, business cards, and social kits can be added during kickoff or requested later through Singular Brand Collateral.',
  },
  {
    question: 'Do you require an upfront deposit to book a slot?',
    answer:
      'Yes, a 50% booking deposit reserves your studio slot for the month, with the remaining 50% due upon final approval prior to master file delivery.',
  },
  {
    question: 'Will I own full commercial rights to my identity?',
    answer:
      'Yes. Once final payment is complete, all approved brand identity deliverables and rights transfer completely to your business.',
  },
];

export const UIUX_FAQS: FaqItem[] = [
  {
    question: 'How many screens are included in a project?',
    answer:
      'Screen counts are tailored to your product scope during discovery. Starter web projects typically include 5–8 key screens, while SaaS dashboards and full apps are scoped in clear milestone bundles.',
  },
  {
    question: 'Do you design both web and mobile interfaces?',
    answer:
      'Yes. Every interface is designed responsively across desktop, tablet, and mobile viewports—or crafted specifically for native iOS and Android patterns.',
  },
  {
    question: 'Will I receive the Figma files?',
    answer:
      'Yes. You receive an organized Figma workspace containing clean auto-layout frames, reusable components, color/type variables, and developer-ready annotations.',
  },
  {
    question: 'Can you redesign an existing product?',
    answer:
      'Definitely. We begin with a UX clarity audit of your current flows to spot friction before refreshing hierarchy, visual consistency, and interaction polish.',
  },
];

export const SOCIAL_FAQS: FaqItem[] = [
  {
    question: 'Do you also manage posting and scheduling?',
    answer:
      'Our core focus is cohesive visual design and ready-to-publish assets. Scheduling support can be added upon request for Growth and Priority retainer partners.',
  },
  {
    question: 'Can I request revisions?',
    answer:
      'Yes—every post batch includes two focused rounds of edits for copy adjustments, spacing, or alignment before final high-resolution export.',
  },
  {
    question: 'Do you provide captions?',
    answer:
      'We focus on visual design and crisp on-graphic messaging, though we happily polish slide headlines and hooks so every carousel reads effortlessly.',
  },
  {
    question: 'Can you follow my existing brand guidelines?',
    answer:
      'Yes! Share your logo files, fonts, and palette and we will build a cohesive social template system around your established visual identity.',
  },
];
