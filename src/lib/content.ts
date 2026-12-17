export type Project = {
  title: string
  slug: string
  category: string
  location: string
  year: number
  size: string
  status: 'Completed' | 'Ongoing'
  image: string
  imageAlt: string
  summary: string
  overview: string
  challenge: string
  solution: string
  gallery: { src: string; alt: string; caption: string }[]
}

export const projects: Project[] = [
  {
    title: 'Kololo Ridge Residence', slug: 'kololo-ridge-residence', category: 'Residential', location: 'Kololo, Kampala', year: 2026, size: '480 m²', status: 'Completed',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrCiP238VyDOi9Yk-F1OjZQyjcKnXN7f6v2VR1ibHmFGwc9mDLIABHgo5kVkSjSxZFazIqssIgAsvzyWdTKONYw9Q-RGIia22V00HsgNgq_ImXVmtr_V24BpFfzGmR_mX4x5Tc9EKXMwBW4tUmTZMLjG9sw55etgdEhv1axzMwv6fDLxqqyYi5Tt8lducco0yL_owc78mUD75e_4giqpL_NyAIjjmAyzjp-ow_ySXvn6uOfQugGdj0XPPQ', imageAlt: 'Kololo Ridge Residence in Kampala',
    summary: 'A private family home with a calm, light-filled interior and generous views across the hillside.',
    overview: 'A contemporary residence designed around family life, framed views, and a close relationship between indoor and outdoor spaces.',
    challenge: 'The sloping site called for careful foundation planning, drainage, and solar control without losing the open hillside outlook.',
    solution: 'We stepped the foundation into two terraced plinths, added perimeter drainage, and used deep eaves with carefully placed steel louvers to manage the sun.',
    gallery: [
      { src: 'https://lh3.googleusercontent.com/aida/ALJJyrDOGJOfw7S_pumW5mRK4d6yIoTbtyfohte0bBmHQ5KxvhXHXWldzNpEwrtelHL3wlcAY3Tpk_lEQMAfHwyr9lP5Hz4d2VTgimgonZY-aGpRRRnMkHzqggIfHLPGThEHKCbpCEQvQfrVS7l9zhSI4rThqSOSJLyLSRB88aSGN7VbNQhj7Y2K6etdeBqcPH5wDrhOgt0u34M7mywpCcdeKiIFDHJBS3Ly8zPDHsp2ju1_BjDFLC-7oAg6sm8', alt: 'Double-height living room interior', caption: 'Double-height living room with timber ceiling and steel-framed glazing' },
      { src: 'https://lh3.googleusercontent.com/aida/ALJJyrAWAdRsRs7BPDNZQFcmMPloNHKHcczviL82NxP_aUHO_Ntl2t6KoRSWqYJ9JF-ryMlzHNMHe4w-tX86XZ8_p0T7bGbWG-MIlXnc-Z2klCbdMz6uKF86tB1r6dXpri1SkNC01t8HbBgDfYrpGIbysYSFAAJAQe384yhh_HsvHk1pah2i3_MyfU3ZheaRj2YYxRe1Lr_nXfJotjhil-q3FcEQHbA_MSSI61TNTGQamnt6dxnQWMH0-THYohbs', alt: 'Shaded stone terrace courtyard', caption: 'Shaded stone terrace and timber pergola courtyard' },
      { src: 'https://lh3.googleusercontent.com/aida/ALJJyrCiP238VyDOi9Yk-F1OjZQyjcKnXN7f6v2VR1ibHmFGwc9mDLIABHgo5kVkSjSxZFazIqssIgAsvzyWdTKONYw9Q-RGIia22V00HsgNgq_ImXVmtr_V24BpFfzGmR_mX4x5Tc9EKXMwBW4tUmTZMLjG9sw55etgdEhv1axzMwv6fDLxqqyYi5Tt8lducco0yL_owc78mUD75e_4giqpL_NyAIjjmAyzjp-ow_ySXvn6uOfQugGdj0XPPQ', alt: 'North-east exterior facade', caption: 'Primary north-east facade with cantilevered upper terrace' },
      { src: 'https://lh3.googleusercontent.com/aida/ALJJyrCvVANyrIJQX39AXAYrxoGeSIzsaHyppd5nVhD-v5Dx-W8ezXm-E4ijHgBMx_T-ixCL4C4pXj_hzKanrtBAuHimXjcPCOLH_I0ET3KlHNUOgmKRVDpBXpDjunQzWExIFCrT21TzX2hrdHk5_WAxQbjZvGTfqOixljat5QbCiG8nJG5rZ2qhUw7YawkIiOTXKe3Xc4RNZ9LSa8F82bZJdyaJqJpu_oCpAQSJrWAFJDL8BQzyOshmBqk5', alt: 'Foundation work at the residence', caption: 'Early reinforced concrete footing and stepped plinth works' },
    ],
  },
  {
    title: 'Nakasero Corporate Tower', slug: 'nakasero-corporate-tower', category: 'Commercial', location: 'Nakasero, Kampala', year: 2026, size: '3,200 m²', status: 'Ongoing',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDsjwyQCb4ElnC5toKkG6D9jX2Wrlg_F6rzF3aJOIAY0uU1-BEFP-gTAOnkwMZJJGocdjMmfr5fgP_j633L92jtWfZcxMyGZf2GUPiNnqRNrazEfsaURPAZuJTqwiiuZIBJNwRopCjU9iSehbkRJX2icEp6REpsne3wWhfhIYwRbszUI_ZH_WNXRnubzaXpKYnQ0LkVOJl1JvdML3SNLGp5i5r3m3l3TfqnhCC2P_SvUpuz3p9XF7AfDtxHcHNKU7Sw3KE', imageAlt: 'Nakasero Corporate Tower under construction in Kampala',
    summary: 'A contemporary workplace designed for flexible business and a busy city centre.', overview: 'A multi-storey commercial building with flexible office floors, clear circulation, and a confident urban presence.', challenge: 'A compact central site required careful construction sequencing and close attention to its neighbours.', solution: 'Coordinated structural planning and disciplined site management keep access, safety, and programme in view.', gallery: [],
  },
  {
    title: 'Entebbe Commercial Plaza', slug: 'entebbe-commercial-plaza', category: 'Commercial', location: 'Entebbe, Wakiso', year: 2025, size: '1,450 m²', status: 'Completed',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrBBozoWQVEtYUPvyFYpzQD7d3VGXIWc1CztrFvKp4iCyEZMJNuU4zW0esV7des44jIygeCgsyW_ecBYduzEjHfzj0b1ZmE2M2sgJMDFslBZvCa2TK-cGQ06XQZu1AMsKH68MZDrxDfp-62k8Mm0XIWt5w5VyqTVnFpjFkhhw5wk5CKVBycflCXQWhOg6nFRsUPhFuvFSZsMmO27TwhDQDOSQNVwKsSmKHI8X-aJf9BtCUAAzkyaJZulRnw', imageAlt: 'Entebbe Commercial Plaza',
    summary: 'A welcoming commercial destination with flexible spaces for local businesses.', overview: 'The plaza brings retail and office uses together in a contemporary building designed for everyday convenience.', challenge: 'The brief required clear circulation and adaptable spaces for a variety of tenants.', solution: 'Flexible floor plates, a legible public frontage, and carefully planned building services support the changing needs of tenants.', gallery: [],
  },
  {
    title: 'Munyonyo Courtyard Villa', slug: 'munyonyo-courtyard-villa', category: 'Residential', location: 'Munyonyo, Kampala', year: 2025, size: '540 m²', status: 'Completed',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDvV3_9gsdubrnB_-dNJwVu1fXTZ94CS2pjkmRxGmLKnqaoWP-lZ6tUhSwVQBUSkE0f0muos1Ak0K4mv7SUuq_lq4brK5D9Ku9M8vTM_Rb9pTitfgScdon75gslYA8P7zhow318m2VxWos3oBofSeeFOqQvKcOG2M9aJPxZ1ayw8-zL07MNA_pyUIzPibzZNHwq2z7kGCQ9G0wUfSnA5z3cwLrvFQeZuBjIxSz0W3kwn-pWFT0CopJiOWkjDsR72ymw', imageAlt: 'Munyonyo Courtyard Villa in Kampala', summary: 'A peaceful courtyard home that welcomes daylight and garden views.', overview: 'A family villa organized around a planted courtyard and shaded outdoor living spaces.', challenge: 'The family wanted privacy while keeping the centre of the home open and bright.', solution: 'A protected courtyard and layered screens let daylight in while creating calm, private rooms.', gallery: [],
  },
  {
    title: 'Jinja Lakeside Pavilion', slug: 'jinja-lakeside-pavilion', category: 'Renovation', location: 'Jinja, Uganda', year: 2026, size: '620 m²', status: 'Completed',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDlsOWAzDZqrnIoygi2mmvmcgGg3JEMD-rwFShmzVN50L2SSj1IQjEzCYhnedt7o0B-MdxiR27nQGup9MLfCbzhU1am3Xt8lb2P85JzJSrVMIV2Bu5gxeC5-UNk_CpPOoZT6Lzab764CTMOeynO1Ru48c8gCmsibxNKIlxleNzE0-K2Qfx1QjoDqhbRCTY4FIkrreI6W9U-JZ5h1jvTHH1rT16yK6Cs0lDmplTi1uZpCqKhbR5Vqoui', imageAlt: 'Renovated lakeside pavilion in Jinja', summary: 'A renewed gathering place shaped around the lakeside landscape.', overview: 'A thoughtful renovation that refreshes a lakeside pavilion while keeping its open, welcoming character.', challenge: 'The existing building needed updated services and weather protection with minimal disruption to its setting.', solution: 'We retained the generous pavilion form and paired it with durable finishes, improved drainage, and updated building systems.', gallery: [],
  },
  {
    title: 'Bugolobi Terracotta Apartments', slug: 'bugolobi-terracotta-apartments', category: 'Residential', location: 'Bugolobi, Kampala', year: 2026, size: '920 m²', status: 'Ongoing',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrB8RVtmSm8BwfXGfgHJqGp6t42nOZLzGaOZUK0ToxUBhsCCC2U9Rhi__BliYPQG2YgJmW8KWXFLFiUYOKXpoJSl7CCQmF4Ii8fAicwrZbwtgMMT-7DKcNmGMti0_UKa0_gTq6zNaJdeAGszkvVHRiweI24DZGM6kH3SjWiStQCh4PYxEp67L1MgfsiRSoQ5j4usyfEi6Ty13m0aKtyn8Oe3eNSp62Z-EBcvKbRIJNMTlfB0L3RetkCrXmqk81A-9WaEdDmEtFo', imageAlt: 'Bugolobi Terracotta Apartments in Kampala', summary: 'Contemporary apartments with a warm material palette and generous shared spaces.', overview: 'A residential project using textured terracotta and shaded balconies to create comfortable urban homes.', challenge: 'The brief called for efficient apartment layouts that still feel open and connected to the outdoors.', solution: 'Deep balconies, cross ventilation, and shared garden spaces bring light and fresh air into daily life.', gallery: [],
  },
  {
    title: 'Muyenga Heritage Retrofit', slug: 'muyenga-heritage-retrofit', category: 'Renovation', location: 'Muyenga, Kampala', year: 2024, size: '760 m²', status: 'Completed',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDrayUwY_OwgcooSQqbrA7Ue6szJKs9wGqNPy1kmja7QQCm9SoLs7xm1SK6jzVFetStR5T9Z2HOgfcLY-X8GLMH38m8q6tFJ4Gg4rZtj2nj077Oh3sStwwDcTIySxx6LPkJ9i3HjsHEnnMYRJMzCVkytFUCtMJnowAkq18Dh-whK4JOF4ZEqu4ZKwf5CJZQhqMY8nhPK1RIentMN_HESuj4RoW2XJfYmLC38U1c9cHux_EjMWsv_cnkmK9Kpg', imageAlt: 'Muyenga Heritage Retrofit', summary: 'A careful renewal of a much-loved family home.', overview: 'A sensitive retrofit that improves comfort and performance while preserving the character of an established home.', challenge: 'The original house needed structural upgrades, better daylight, and improved energy performance.', solution: 'Targeted structural work, updated openings, and a considered material palette give the home a new chapter.', gallery: [],
  },
]

export const services = [
  {
    title: 'Architectural Design', icon: 'architecture',
    description: 'From first sketch to construction-ready drawings, we shape buildings around your brief, your site, and the way you want to live.',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDsjOmLaLBBobFS3cSGQbI0nlYAzHedQFNx3XWOj9of9Ei1TpDwJOlleFi1j9N4NJY8eTrsp_GmOy0Z3zopxf1bwpToZZQYrR6SCOLl73hznvhqAFtMGMnwIbCzOzLazp_8iZB0gcRhlKT3js_uNGZwO34Z6cCi3DiHa6FvXZFQpnhK3RFHvPKSJTiD3RhJVDonR5j2ZTKfJfw3eMwjBpPybB73fYd5fFfa2HcnxdGV4BcKga64e-MKQTg8N_8pLgo',
    points: ['Concept studies & photorealistic 3D visualization', 'Architectural, structural & MEP drawings', 'KCCA & municipal planning submissions', 'Bills of Quantities & material specifications'],
  },
  {
    title: 'Turnkey Construction', icon: 'construction',
    description: 'One accountable team takes your project from a prepared site through construction, finishes, and handover.',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDrayUwY_OwgcooSQqbrA7Ue6szJKs9wGqNPy1kmja7QQCm9SoLs7xm1SK6jzVFetStR5T9Z2HOgfcLY-X8GLMH38m8q6tFJ4Gg4rZtj2nj077Oh3sStwwDcTIySxx6LPkJ9i3HjsHEnnMYRJMzCVkytFUCtMJnowAkq18Dh-whK4JOF4ZEqu4ZKwf5CJZQhqMY8nhPK1RIentMN_HESuj4RoW2XJfYmLC38U1c9cHux_EjMWsv_cnkmK9Kpg',
    points: ['Site clearing, excavation & reinforced foundations', 'Concrete framing, masonry & roofing', 'Plumbing, electrical, solar & HVAC installation', 'Quality-tested finishes and handover'],
  },
  {
    title: 'Renovation & Remodeling', icon: 'home_repair_service',
    description: 'Make an existing place work better with considered structural upgrades, new finishes, and renewed interiors.',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDlsOWAzDZqrnIoygi2mmvmcgGg3JEMD-rwFShmzVN50L2SSj1IQjEzCYhnedt7o0B-MdxiR27nQGup9MLfCbzhU1am3Xt8lb2P85JzJSrVMIV2Bu5gxeC5-UNk_CpPOoZT6Lzab764CTMOeynO1Ru48c8gCmsibxNKIlxleNzE0-K2Qfx1QjoDqhbRCTY4FIkrreI6W9U-JZ5h1jvTHH1rT16yK6Cs0lDmplTi1uZpCqKhbR5Vqoui',
    points: ['Structural integrity audits & load-bearing alterations', 'Facade modernization, glazing & roof replacement', 'Commercial office & retail interior fit-outs', 'Waterproofing, drainage & energy retrofits'],
  },
  {
    title: 'Project Management', icon: 'engineering',
    description: 'Clear reporting, careful coordination, and practical cost control keep every part of your build accountable.',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDsjwyQCb4ElnC5toKkG6D9jX2Wrlg_F6rzF3aJOIAY0uU1-BEFP-gTAOnkwMZJJGocdjMmfr5fgP_j633L92jtWfZcxMyGZf2GUPiNnqRNrazEfsaURPAZuJTqwiiuZIBJNwRopCjU9iSehbkRJX2icEp6REpsne3wWhfhIYwRbszUI_ZH_WNXRnubzaXpKYnQ0LkVOJl1JvdML3SNLGp5i5r3m3l3TfqnhCC2P_SvUpuz3p9XF7AfDtxHcHNKU7Sw3KE',
    points: ['Contractor pre-qualification & bid evaluation', 'Weekly photo updates and budget reports', 'Structural quality checks and sign-offs', 'Valuation reviews before milestone payments'],
  },
]

export const testimonials = [
  { name: 'Sarah N.', role: 'Homeowner, Kololo', message: 'Hanta managed our Kololo residence from soil testing through to interior joinery. Every weekly site report matched the budget, and they delivered three weeks ahead of schedule.' },
  { name: 'David K.', role: 'Commercial Client, Entebbe', message: 'Their architectural team solved complex drainage and solar-shading challenges on our Entebbe office block without inflating structural steel costs.' },
]

export const faqs = [
  { question: 'How long do KCCA and municipal building approvals take?', answer: 'Timelines depend on the project scope and the review process. We prepare complete submission drawings and keep you updated as approvals progress.' },
  { question: 'Can you manage a build if I am based abroad?', answer: 'Yes. We provide regular progress updates, photographs, budget reporting, and scheduled calls so you can make decisions from wherever you are.' },
  { question: 'Do you work from existing architectural drawings?', answer: 'Yes. We can review existing drawings, coordinate engineering and approvals, and manage construction from a design prepared by another architect.' },
  { question: 'How are construction payments structured?', answer: 'Payments are agreed against a detailed Bill of Quantities and delivered milestones. Every project proposal explains the schedule before work begins.' },
]

export const team = [
  { name: 'Arch. Ivan Kato', role: 'Principal Architect & Founder', bio: 'Registered with the Uganda Society of Architects with 16 years leading residential and civic developments.', image: 'https://lh3.googleusercontent.com/aida/ALJJyrB1bT9RaCtMgMoXo5ahQBYwJEB-i04Tg-_E5VypuoQ5994YFx3SNuHHJnDGwjLTw4aNBN_U1Zx9270o8h9XZSAIefaTqOXG98iQecL7Z7BxbMstgOzttQ2iuTKuQEkrPhHCa9wR_-XnjxvSndCQiwI6iUoOTk4_kf4cnT6xgm9W-0P0GWoruC00NI2hIn2ySl7RH50eLyR86oH-V3JuloOnH4qQopT-20EUU31FtHKunKEKNKXB8eZw' },
  { name: 'Eng. Patience Namirembe', role: 'Lead Structural Engineer', bio: 'Specializes in multi-storey reinforced concrete structures, hillside foundations, and seismic resilience.', image: 'https://lh3.googleusercontent.com/aida/ALJJyrAPBhqPzkq9K12rXT0c1-Vg1F_dwW1T1BRmEbAZfqO1MCbTFXLcC0SEPy0eQp3KnW58HKsF9ENyJwHajRNuuYK_JRL3gS0uINxO_XkNx_ji0OhiWlJFRziz-uPgST15J2GsG-M2Ptd6ZOmX2XLzepZtnI_-PCqXiQ-nybzjY78DC3tEqQIu0jm2c9gmu-0Iuhse1BtnfGWuYJVBUlUDB-JJrqxGVLCcw_sckZr0PGHvmjcnFMCyZhn1' },
  { name: 'Moses Ssemogerere', role: 'Senior Construction Manager', bio: 'Oversees site safety, artisan quality control, and weekly client reporting across Kampala and Entebbe.', image: 'https://lh3.googleusercontent.com/aida/ALJJyrCBVor3VTZV5a8Nt3VwDFfqJsZx8UzB2OmeUQuflDeXW9iH0lJ96y3xijaSt1SRk9aUl_Z06YXm2FmEfPiAylSUSroxRq_o05BGwOrMjqfjbFCVwygDoHOtpaGQTBGVo6RuTX6Ov_3-pIq3PWT4KhxLgRzmcyi859uf1pQKGqFy29xvH-kRFrE1AlV53Rvt-vo77PuIs8wAr8NcJA0zOgGOUgtYIO5Yz4QOuEqqgZR8DM4' },
]
