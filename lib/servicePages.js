// Content for the three service pages. They live at the same URLs as the old site's
// service pages (/event-catering, /corporate-catering, /private-chef-hire) so existing
// Google results and shared links keep working.

export const SERVICE_PAGES = {
  'event-catering': {
    slug: 'event-catering',
    label: 'Event catering',
    metaTitle: 'Event Catering in Cardiff | Weddings, Parties & BBQ',
    metaDescription:
      'Event catering in Cardiff for weddings, corporate events, birthdays, hen and stag dos. BBQ, wood-fired pizza, finger, hot and breakfast buffets, made with fresh, local ingredients.',
    title: 'Event catering that guests remember',
    intro:
      'Planning an event? Let us take the catering off your hands. We bring fresh, local ingredients and friendly, professional service to weddings, corporate events, parties and everything in between.',
    photo: { src: '/gallery/chef-live-fire-grill.jpg', alt: 'Chef cooking over a live-fire grill at an event' },
    occasionsKicker: 'What we cater',
    occasionsTitle: 'Bespoke menus for every occasion',
    occasions: [
      {
        title: 'Weddings',
        text: 'Create the perfect wedding feast with a menu built around you, from canapés on arrival to a full sit-down wedding breakfast.',
      },
      {
        title: 'Corporate events',
        text: 'Impress clients and colleagues with professional catering for conferences, seminars and company celebrations.',
      },
      {
        title: 'Parties & celebrations',
        text: 'Birthday parties, hen dos, stag dos and every celebration in between, with food that suits the mood and the crowd.',
      },
    ],
    feature: {
      kicker: 'Catering styles',
      title: 'Five ways to feed your guests',
      text: 'Our team will work with you on a menu that suits your event, your guests and your venue.',
      items: [
        ['BBQ', 'Fired on the day'],
        ['Wood-fired pizza oven', 'Made to order'],
        ['Finger buffets', 'Easy grazing'],
        ['Hot buffets', 'Hearty and warming'],
        ['Breakfast buffets', 'Morning events'],
      ],
      photo: { src: '/gallery/seared-steak-grill.jpg', alt: 'Seared steak slices fresh off the grill' },
    },
    extra: {
      kicker: 'Popular menu options',
      title: 'Our BBQ menu is always a hit',
      text: 'Plenty of choice, from show-stopping steaks to seafood, and we are always happy to tailor it to your tastes.',
      items: [
        ['Tomahawk steaks', 'Show-stopping cuts'],
        ['Giant king prawns', 'Straight off the grill'],
        ['Lamb koftas', 'Spiced and chargrilled'],
      ],
    },
    ctaTitle: 'Tell us about your event',
  },

  'corporate-catering': {
    slug: 'corporate-catering',
    label: 'Corporate catering',
    metaTitle: 'Corporate Catering in Cardiff | Meetings, Conferences & Office Parties',
    metaDescription:
      'Corporate catering in Cardiff for meetings, conferences, seminars and company celebrations. Fresh, local food delivered hot to your office, from breakfast to lunch.',
    title: 'Corporate catering, delivered',
    intro:
      'Fuel your team with fresh, delicious food delivered straight to your office. From important meetings to celebration parties, we handle everything from the first enquiry to on-time delivery.',
    photo: { src: '/photos/buffet-2.jpg', alt: 'Finger buffet spread with spring rolls and sandwiches' },
    occasionsKicker: 'Our corporate catering',
    occasionsTitle: 'Catering for every part of the working week',
    occasions: [
      {
        title: 'Meetings',
        text: 'Impress clients and energise your team with convenient, delicious meeting catering.',
      },
      {
        title: 'Conferences & seminars',
        text: 'Keep attendees fuelled and focused with conference packages covering breakfast, lunch and refreshments.',
      },
      {
        title: 'Company celebrations',
        text: 'Celebrate your company’s success with party catering that is memorable and stress-free.',
      },
    ],
    feature: {
      kicker: 'Popular menu options',
      title: 'Something for everyone',
      text: 'From classic dishes to international flavours, all made with fresh, locally sourced ingredients.',
      items: [
        ['Sweet and sour chicken', 'with rice'],
        ['Lamb kofta', 'with rice and flatbread'],
        ['Thai green curry', 'with sticky rice'],
        ['Smash burgers', 'and fries'],
        ['Veggie burritos', 'vegetarian'],
      ],
      photo: { src: '/photos/home-3.png', alt: 'Hot buffet trays of rice and tomato sauce' },
    },
    steps: {
      kicker: 'Easy ordering',
      title: 'Four simple steps',
      items: [
        'Browse our menus.',
        'Place your order with the date and time.',
        'Our team confirms the order.',
        'We turn up at your door with hot food.',
      ],
    },
    ctaTitle: 'Get a quote for your team',
  },

  'private-chef-hire': {
    slug: 'private-chef-hire',
    label: 'Private chef hire',
    metaTitle: 'Private Chef Hire in Cardiff | Dinner Parties, Birthdays & Hen Dos',
    metaDescription:
      'Hire a private chef in Cardiff for birthdays, hen dos and dinner parties at home. Canapés and cocktails, Sunday roasts and afternoon tea, with menus tailored to you.',
    title: 'A private chef, in your own home',
    intro:
      'Enjoy restaurant-quality dining without leaving home. We take care of every detail, from creating the menu to serving it, using the freshest local ingredients.',
    photo: { src: '/gallery/lamb-tenderstem.jpg', alt: 'Roast lamb with tenderstem broccoli and jus' },
    occasionsKicker: 'Perfect occasions',
    occasionsTitle: 'Intimate gatherings to grand celebrations',
    occasions: [
      {
        title: 'Birthday parties',
        text: 'A menu made for the guest of honour, from elegant canapés to indulgent desserts.',
      },
      {
        title: 'Hen dos',
        text: 'Treat the bride-to-be to a sophisticated afternoon tea or a fun-filled cocktail party.',
      },
      {
        title: 'Impressing guests',
        text: 'A stunning menu and an evening your guests won’t forget, cooked and served in your home.',
      },
    ],
    feature: {
      kicker: 'Culinary styles',
      title: 'From canapés to Sunday roasts',
      text: 'Every menu is tailored to your preferences and made with fresh, locally sourced ingredients.',
      items: [
        ['Canapés & cocktails', 'A stylish welcome'],
        ['Sunday roasts', 'Hearty and classic'],
        ['Afternoon tea', 'Cakes and pastries'],
        ['Indulgent desserts', 'To finish'],
      ],
      photo: { src: '/gallery/roast-pork-gravy.jpg', alt: 'Gravy poured over roast pork, sprouts and potatoes' },
    },
    ctaTitle: 'Book your chef',
  },
};

export const SERVICE_ORDER = ['event-catering', 'corporate-catering', 'private-chef-hire'];
