import {
  Leaf,
  LayoutTemplate,
  Mountain,
  Sofa,
  Flame,
  Lightbulb,
  Sprout,
  Droplet,
  Umbrella,
  CheckCircle2,
  Award,
  ShieldCheck,
  Star,
  Clock,
  ThumbsUp
} from 'lucide-react';

export const services = [
  {
    title: 'Landscape Design',
    description: 'Custom, blueprint-level designs tailored to your property\'s unique topography—so you know exactly what you\'re getting before a single shovel hits the dirt.',
    icon: LayoutTemplate,
  },
  {
    title: 'Patio Installation',
    description: 'Premium paver and natural stone patios built with an engineered foundation to prevent settling, ensuring lasting beauty for decades.',
    icon: Sofa,
  },
  {
    title: 'Retaining Walls',
    description: 'Structurally engineered walls that solve complex erosion issues while adding striking, functional architectural levels to your yard.',
    icon: Mountain,
  },
  {
    title: 'Outdoor Living Spaces',
    description: 'Complete outdoor kitchens, pergolas, and seating areas designed to seamlessly extend your home\'s square footage into the outdoors.',
    icon: Umbrella,
  },
  {
    title: 'Fire Pits & Features',
    description: 'Custom gas and wood-burning focal points that create a warm, inviting atmosphere, extending your outdoor season well into the fall.',
    icon: Flame,
  },
  {
    title: 'Landscape Lighting',
    description: 'Strategic low-voltage architectural lighting that enhances nighttime safety while showcasing your property\'s best features after dark.',
    icon: Lightbulb,
  },
];

export const trustIndicators = [
  { text: 'Fully Licensed & Insured', icon: ShieldCheck },
  { text: '15+ Years of Excellence', icon: Award },
  { text: '500+ Projects Completed', icon: CheckCircle2 },
  { text: '5-Star Customer Reviews', icon: Star },
];

export const problemPoints = [
  "You have unused outdoor space, but nowhere comfortable to relax, dine, or entertain guests.",
  "Your home is beautiful inside, but the exterior landscaping doesn't reflect that same premium quality.",
  "Standing water and poor drainage are silently threatening your foundation and ruining your lawn.",
  "Every weekend spent maintaining overgrown, outdated landscaping is time stolen from relaxing with your family."
];

export const whyChooseUs = [
  {
    title: 'Bespoke Architectural Design',
    description: 'We don\'t do cookie-cutter. Your design is meticulously crafted to complement your home\'s exact architecture and your family\'s lifestyle.'
  },
  {
    title: 'Uncompromising Material Quality',
    description: 'We source only premium, weather-tested stone, structural pavers, and climate-appropriate flora from exclusive local nurseries.'
  },
  {
    title: 'No-Surprises Communication',
    description: 'From the initial 3D renderings to the final walkthrough, you receive regular progress updates so you are never left guessing.'
  },
  {
    title: 'Master Craftsmen',
    description: 'Our installation teams are true artisans—specialized stonemasons and horticulturists who take immense pride in their precision.'
  },
  {
    title: 'Immaculate Job Sites',
    description: 'We respect your property and your neighbors. Our crews maintain an orderly site and clean up thoroughly at the end of every single day.'
  },
  {
    title: 'Guaranteed Timelines',
    description: 'We manage our schedules rigorously. When we give you a completion date for your project, we stick to it.'
  }
];

export const projects = [
  {
    name: 'The Hillside Retreat',
    shortDescription: 'Transforming a steep, unusable slope into a multi-tiered entertainment space.',
    challenge: 'The homeowners had a severe slope in their backyard that caused erosion and left them with zero usable space for outdoor living.',
    solution: 'We engineered a series of natural stone retaining walls to create three distinct terraced levels, including a dining area, a fire pit lounge, and a lush garden tier.',
    outcome: 'A completely stabilized hillside that now serves as the family\'s favorite gathering spot, significantly increasing the property\'s usable square footage.',
    image: '/project1.jpg'
  },
  {
    name: 'The Twilight Oasis',
    shortDescription: 'A complete backyard overhaul featuring custom hardscaping and ambient lighting.',
    challenge: 'A dark, uninviting backyard with an old, cracked concrete patio that the family rarely used after sunset.',
    solution: 'Installed a spacious, premium paver patio with a built-in seating wall, a custom gas fire feature, and a comprehensive low-voltage LED lighting system.',
    outcome: 'An elegant outdoor living room that extends the home\'s footprint, perfect for hosting evening cocktail parties and relaxing family nights.',
    image: '/project2.jpg'
  },
  {
    name: 'The Modern Estate Frontage',
    shortDescription: 'Elevating curb appeal with a structured, contemporary landscape design.',
    challenge: 'The home\'s front yard featured overgrown, dated shrubs that hid the beautiful modern architecture of the house.',
    solution: 'We cleared the old vegetation and implemented a minimalist design using geometric paver walkways, architectural plantings, and fresh premium sod.',
    outcome: 'A striking, high-contrast entrance that perfectly complements the home\'s modern aesthetic and instantly boosted the neighborhood curb appeal.',
    image: '/project3.jpg'
  },
  {
    name: 'The Verdant Escape',
    shortDescription: 'A lush, immersive garden design bringing nature closer to home.',
    challenge: 'A barren outdoor space that lacked character and greenery.',
    solution: 'Introduced a diverse mix of native plants and softscape elements to create a natural, immersive environment.',
    outcome: 'A vibrant garden retreat that provides a peaceful escape right in the backyard.',
    image: '/jan-canty-KcQuXaHCSPE-unsplash.jpg'
  },
  {
    name: 'The Stonework Sanctuary',
    shortDescription: 'Expert masonry blending natural aesthetics with structural integrity.',
    challenge: 'Uneven terrain requiring a durable, yet visually appealing retaining solution.',
    solution: 'Designed and installed custom stonework and terracing that complements the natural landscape.',
    outcome: 'A secure, beautifully structured outdoor space that seamlessly integrates with its surroundings.',
    image: '/raelle-cameron-JUNyb_cetns-unsplash.jpg'
  }
];

export const testimonials = [
  {
    name: 'Sarah & James T.',
    location: 'Oakwood Hills',
    text: 'Oakline completely transformed our chaotic backyard into a peaceful sanctuary. The stone patio and fire pit look like they belong in a luxury resort. Their team was incredibly professional and left the site spotless every single day.',
  },
  {
    name: 'Michael R.',
    location: 'Maplewood Estate',
    text: 'We hired Oakline to fix a severe drainage issue and redesign our front landscaping. Not only is our basement finally dry, but our house is now the best-looking one on the block. The attention to detail in the stonework is unmatched.',
  },
  {
    name: 'Elena C.',
    location: 'Pine Valley',
    text: 'From the initial 3D design to the final plant going into the ground, working with Oakline was a premium experience. They listened to our vision for an outdoor kitchen and executed it flawlessly. It has completely changed how we entertain.',
  },
  {
    name: 'David W.',
    location: 'Cedar Ridge',
    text: 'I am a perfectionist, and I rarely leave reviews. But the craftsmanship Oakline delivered on our retaining walls exceeded my expectations. They are true professionals who take immense pride in their work. Worth every penny.',
  }
];

export const processSteps = [
  {
    title: '1. On-Site Discovery',
    description: 'We meet at your property to listen to your vision, assess the terrain, and explore exactly what is possible for your space and budget.'
  },
  {
    title: '2. 3D Architectural Design',
    description: 'Our designers create a detailed 3D blueprint of your new landscape, allowing you to see and refine the layout before we break ground.'
  },
  {
    title: '3. Professional Build',
    description: 'Our expert crews bring the design to life with precision, handling all permits and maintaining a clean, respectful job site throughout.'
  },
  {
    title: '4. Final Walkthrough',
    description: 'We walk through the completed project together. We don\'t consider the job finished until every detail meets our strict standards and you are completely thrilled.'
  }
];

export const faqs = [
  {
    question: 'How much does a custom landscaping project cost?',
    answer: 'Every project is unique. Costs vary based on the size of the area, the materials chosen (e.g., natural stone vs. concrete pavers), and the complexity of the design. During your free consultation, we will provide a transparent, detailed estimate based on your specific vision.'
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Timelines depend on the scope of work. A simple planting and mulch refresh might take a few days, while a comprehensive outdoor living space with hardscaping and lighting can take several weeks. We provide a clear schedule before work begins and prioritize on-time completion.'
  },
  {
    question: 'Do you offer ongoing landscape maintenance?',
    answer: 'While our primary focus is on design and installation to transform your space, we do offer seasonal maintenance packages exclusively for our installation clients to ensure your new landscape matures beautifully.'
  },
  {
    question: 'Can you work with my existing landscape features?',
    answer: 'Absolutely. If you have mature trees, existing structures, or specific elements you want to keep, our designers will seamlessly integrate them into the new landscape plan to create a cohesive look.'
  },
  {
    question: 'What areas do you serve?',
    answer: 'We proudly serve homeowners throughout the greater metro area and surrounding premium suburbs. Contact us to confirm if we service your specific neighborhood.'
  },
  {
    question: 'How do I get started?',
    answer: 'Getting started is simple. Click the "Book a Consultation" button to fill out a brief form, or give us a call. We\'ll schedule a time to visit your property and discuss how we can transform your outdoor space.'
  }
];
