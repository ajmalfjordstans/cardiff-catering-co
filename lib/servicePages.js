// Content for the three service pages. They live at the same URLs as the old site's
// service pages (/event-catering, /corporate-catering, /private-chef-hire) so existing
// Google results and shared links keep working.
// Visible text is the old site's own wording, kept as it was; only the meta
// descriptions (for Google) are new.

export const SERVICE_PAGES = {
  'event-catering': {
    slug: 'event-catering',
    blurb: 'Bespoke event catering for unforgettable experiences. Fresh, local ingredients. Book now!',
    heroButton: 'Get in touch',
    label: 'Event catering',
    metaTitle: 'Event Catering in Cardiff | Weddings, Parties & BBQ',
    metaDescription:
      'Event catering in Cardiff for weddings, corporate events, birthdays, hen and stag dos. BBQ, wood-fired pizza, finger, hot and breakfast buffets, made with fresh, local ingredients.',
    title: 'Elevating Your Event with Cardiff Catering Company',
    intro:
      'Planning an unforgettable event? Let Cardiff Catering Company take the stress out of the catering. We bring fresh, local ingredients and exceptional service to weddings, corporate events, and more. Discover how we can make your event a culinary experience to remember.',
    photo: { src: '/gallery/chef-live-fire-grill.jpg', alt: 'Chef cooking over a live-fire grill at an event' },
    occasionsTitle: 'Event Catering Services',
    occasionsText:
      'Cardiff Catering Company specialises in providing bespoke catering solutions for a wide range of events, ensuring a delightful culinary experience for you and your guests. We pride ourselves on using fresh, local ingredients to create memorable menus.',
    occasions: [
      {
        title: 'Weddings',
        text: 'Create the perfect wedding feast with our customisable menus. From canapés to a full sit-down meal, we cater to your vision.',
      },
      {
        title: 'Corporate Events',
        text: 'Impress your clients and colleagues with our professional catering services. Ideal for conferences, seminars, and company celebrations.',
      },
      {
        title: 'Parties & Celebrations',
        text: 'Celebrate in style with our versatile catering options, perfect for birthday parties, hen dos, stag dos and more.',
      },
    ],
    feature: {
      title: 'Catering Styles',
      text: 'We offer a variety of catering styles to suit your event, including BBQ, wood fired pizza oven, finger buffets, hot buffets, and breakfast buffets. Our experienced team will work with you to create a menu that perfectly complements your event.',
      photo: { src: '/gallery/seared-steak-grill.jpg', alt: 'Seared steak slices fresh off the grill' },
    },
    extra: {
      title: 'Popular Menu Options',
      text: 'Our BBQ menu is always a hit, with plenty of choices ranging from tomahawk steaks to giant king prawns or lamb koftas. We’re happy to tailor the menu to your specific preferences.',
    },
    cta: {
      title: 'Fresh, Local, Unforgettable',
      text: 'At Cardiff Catering Company, we’re passionate about creating exceptional food experiences using the finest local ingredients. Let us bring our culinary expertise to your next event.',
      button: 'Get a quote',
    },
  },

  'corporate-catering': {
    slug: 'corporate-catering',
    blurb: 'Tailored catering for your business needs. Professional service. Enquire today!',
    heroButton: 'Let’s get started',
    label: 'Corporate catering',
    metaTitle: 'Corporate Catering in Cardiff | Meetings, Conferences & Office Parties',
    metaDescription:
      'Corporate catering in Cardiff for meetings, conferences, seminars and company celebrations. Fresh, local food delivered hot to your office, from breakfast to lunch.',
    title: 'Elevate your corporate events',
    intro:
      'Fuel your team’s success with Cardiff Catering Company’s exceptional corporate catering services. From important meetings to celebratory parties, we deliver fresh, delicious food directly to your office. Experience the difference fresh, local ingredients make. We’re glad you’re here to discover how we can enhance your next corporate event.',
    photo: { src: '/photos/buffet-2.jpg', alt: 'Finger buffet spread with spring rolls and sandwiches' },
    occasionsTitle: 'Our corporate catering services',
    occasionsText:
      'Cardiff Catering Company provides comprehensive corporate catering solutions designed to meet the diverse needs of businesses in Cardiff. We handle everything from initial enquiry to on-time delivery, ensuring a seamless and satisfying experience.',
    occasions: [
      {
        title: 'Meetings',
        text: 'Impress your clients and energise your team with our delicious and convenient meeting catering options.',
      },
      {
        title: 'Conferences',
        text: 'Keep attendees fueled and focused with our diverse conference catering packages. We handle everything from breakfast to lunch and refreshments.',
      },
      {
        title: 'Parties',
        text: 'Celebrate your company’s success with our party catering services. We’ll make your event memorable and stress-free.',
      },
    ],
    feature: {
      title: 'Popular menu options',
      text: 'Delight your team with our popular corporate menu options. We have something for everyone, from classic dishes to international flavours:',
      items: [
        'Sweet and sour chicken with rice',
        'Lamb kofta with rice and flatbread',
        'Thai green curry with sticky rice',
        'Smash burgers and fries',
        'Veggie burritos',
      ],
      photo: { src: '/photos/home-3.png', alt: 'Hot buffet trays of rice and tomato sauce' },
    },
    steps: {
      title: 'Easy ordering process',
      text: 'Ordering corporate catering from Cardiff Catering Company is simple and convenient:',
      items: [
        'Browse our menus.',
        'Place an order specifying date and time.',
        'Our team will confirm the order.',
        'We turn up at your door with hot food.',
      ],
    },
    cta: {
      title: 'Fresh, local, flavourful',
      text: 'At Cardiff Catering Company, we believe in quality. That’s why we use only the freshest, locally sourced ingredients in all our corporate catering menus. Taste the difference and support local businesses with every bite.',
      button: 'Get a quote',
    },
  },

  'private-chef-hire': {
    slug: 'private-chef-hire',
    blurb: 'Personalized dining experiences in your own home. Exceptional chefs. Contact us now!',
    heroButton: 'Enquire now',
    label: 'Private chef hire',
    metaTitle: 'Private Chef Hire in Cardiff | Birthdays, Hen Dos & Dinners at Home',
    metaDescription:
      'Hire a private chef in Cardiff for birthdays, hen dos and dinners at home. Canapés and cocktails, Sunday roasts and afternoon tea, with menus tailored to you.',
    title: 'Elevate Your Event with a Private Chef',
    intro:
      'Experience restaurant-quality dining in the comfort of your own home. Cardiff Catering Company offers bespoke private chef hire, perfect for creating unforgettable moments. Let us take care of every detail, from menu creation to impeccable service, using the freshest, local ingredients.',
    photo: { src: '/gallery/lamb-tenderstem.jpg', alt: 'Roast lamb with tenderstem broccoli and jus' },
    occasionsTitle: 'Perfect Occasions for a Private Chef',
    occasionsText:
      'Our private chef hire service is ideal for a variety of special events. Whether you’re hosting an intimate gathering or a grand celebration, we’ll tailor the experience to your exact needs.',
    occasions: [
      {
        title: 'Birthday Parties',
        text: 'Celebrate in style with a customised menu that caters to all tastes. From elegant canapés to indulgent desserts, we’ll make your birthday unforgettable.',
      },
      {
        title: 'Hen Dos',
        text: 'Treat the bride-to-be to a luxurious dining experience. Whether it’s a sophisticated afternoon tea or a fun-filled cocktail party, we’ll create the perfect atmosphere.',
      },
      {
        title: 'Impressing Guests',
        text: 'Wow your guests with a culinary experience they won’t forget. Our private chefs will create a stunning menu using the finest ingredients, ensuring a memorable evening.',
      },
    ],
    feature: {
      title: 'Culinary Styles and Menu Options',
      text: 'From elegant canapés to hearty Sunday roasts, our private chefs offer a diverse range of culinary styles. Each menu is tailored to your specific preferences, using fresh, locally sourced ingredients to create an unforgettable dining experience.',
      sub: {
        title: 'Canapés & Cocktails',
        text: 'Start your event with a sophisticated selection of handcrafted canapés. Paired with bespoke cocktails, it’s the perfect way to welcome your guests and set the tone for a memorable occasion.',
      },
      photo: { src: '/gallery/roast-pork-gravy.jpg', alt: 'Gravy poured over roast pork, sprouts and potatoes' },
    },
    cta: {
      title: 'Why Choose Cardiff Catering Company?',
      text: 'What sets Cardiff Catering Company apart in South Wales is our dedication to exceptional, personalised service. As a small family company with over ten years of experience, we pour our heart and soul into every event, ensuring the best possible experience for our guests. We use fresh, local ingredients in all our dishes, supporting local suppliers and reducing our carbon footprint.',
      button: 'Book your chef',
    },
  },
};

export const SERVICE_ORDER = ['event-catering', 'corporate-catering', 'private-chef-hire'];
