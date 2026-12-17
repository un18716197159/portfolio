// Site content. Edit texts, prices and links here, no need to touch the layout.
window.SITE = {
  email: 'nazarnaymov07@gmail.com',
  github: 'https://github.com/un18716197159',

  projects: [
    {
      id: 'vitrina',
      name: 'Vitrina',
      type: 'Website builder for small shops',
      img: 'assets/img/vitrina.jpg',
      alt: 'Vitrina editor with design controls on the left and a live coffee shop website on the right',
      text: 'A no-code builder: a shop owner picks what they sell, sets colours, fonts and products, and watches a real storefront update live. Then downloads the whole site as one file.',
      points: ['Live preview on desktop and phone', 'Working cart that sends orders to WhatsApp or email', 'Sites in English, Norwegian or Russian', 'Undo, autosave, photo upload, one-file export'],
      stack: ['JavaScript modules', 'Shadow DOM', 'Container queries', 'No build step'],
      live: 'https://un18716197159.github.io/vitrina/',
      code: 'https://github.com/un18716197159/vitrina'
    },
    {
      id: 'taiski',
      name: 'TAISKI.DES',
      type: 'Art gallery for a creative channel',
      img: 'assets/img/taiski.jpg',
      alt: 'TAISKI.DES home page: a white engraved ouroboros turning on black above a thin serif title and a go to archive button',
      text: 'A dark, mysterious gallery for an artist from Telegram. A turning ouroboros opens the site, then an archive of 35 works in black and white that turn to colour when you look closer.',
      points: ['Looping ouroboros film, cut to repeat without a seam', 'Irregular archive wall and an index with hover previews', 'Every work links back to its post in the channel', 'Fashion-house mood: monochrome, thin serif, silence'],
      stack: ['React', 'Vite', 'CSS', 'GitHub Actions'],
      live: 'https://un18716197159.github.io/-/',
      code: 'https://github.com/un18716197159/-'
    },
    {
      id: 'tracker',
      name: 'Deadlock Tracker',
      type: 'Full-stack web app',
      img: 'assets/img/tracker-tiers.jpg',
      alt: 'Deadlock Tracker tier list page with heroes ranked S to C by win rate',
      text: 'Match analytics for the game Deadlock. Players look up any profile, follow the live meta and find the builds that win.',
      points: ['Live data from real matches', 'Sign in with Steam and favorites', '12 interface languages', 'Own API on a Postgres database'],
      stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Postgres', 'Vercel'],
      live: 'https://deadlocktracker.vercel.app',
      code: 'https://github.com/un18716197159/deadlocktracker'
    },
    {
      id: 'psy',
      name: 'PSYHOSISCLUB',
      type: 'Brand site for a music label',
      img: 'assets/img/psy.jpg',
      alt: 'PSYHOSISCLUB home page, a split collage of two artworks',
      text: 'A site with a strong mood for an underground label: enter screen, film grain, artist pages, releases and an archive of 100+ covers.',
      stack: ['HTML', 'CSS', 'JavaScript', 'Audio'],
      live: 'https://un18716197159.github.io/psyhosisclub216/',
      code: 'https://github.com/un18716197159/psyhosisclub216'
    },
    {
      id: 'planner',
      name: 'Planner',
      type: 'Productivity app',
      img: 'assets/img/planner.jpg',
      alt: 'Planner app with notes, to-do, day plans and calendar in a side menu',
      text: 'Notes, to-do lists, day plans and a calendar in one calm app. Accounts with Google sign-in, sync across devices, English and Norwegian.',
      stack: ['JavaScript', 'Auth', 'Cloud sync'],
      live: 'https://un18716197159.github.io/plannerapp/',
      code: 'https://github.com/un18716197159/plannerapp'
    }
  ],

  // Ready-made business templates. Each one is its own repo on GitHub.
  templates: [
    {
      name: 'Grønn',
      type: 'Online store',
      img: 'assets/img/plant-shop.jpg',
      alt: 'Grønn plant shop home page with illustrated plants on a deep green banner',
      text: 'A full online store: catalog with filters, product options that change the picture and price, cart with a free-delivery bar, promo codes and checkout.',
      fits: 'Shops, brands, makers',
      live: 'https://un18716197159.github.io/plant-shop/',
      code: 'https://github.com/un18716197159/plant-shop'
    },
    {
      name: 'Kopp & Kanel',
      type: 'Order ahead',
      img: 'assets/img/cafe-preorder.jpg',
      alt: 'Kopp and Kanel café menu with drinks and a cart with pickup times',
      text: 'Customers order on their phone, pick a pickup time and skip the queue. Live order status and a digital loyalty card.',
      fits: 'Cafés, bakeries, food trucks',
      live: 'https://un18716197159.github.io/cafe-preorder/',
      code: 'https://github.com/un18716197159/cafe-preorder'
    },
    {
      name: 'Blade Room',
      type: 'Online booking',
      img: 'assets/img/barber-booking.jpg',
      alt: 'Blade Room barbershop site with a booking widget showing free times',
      text: 'Clients book a service, a person and a free time in under a minute. The owner sees every booking on a day board.',
      fits: 'Barbers, salons, studios',
      live: 'https://un18716197159.github.io/barber-booking/',
      code: 'https://github.com/un18716197159/barber-booking'
    }
  ],

  // Prices are starting points. Change them to your own.
  services: [
    {
      name: 'Landing page',
      price: 'from 3 000 kr',
      time: '3–5 days',
      text: 'One page that sells one thing: a product, an event, a release or you.',
      items: ['Design made for your brand', 'Works on every phone', 'Contact or order form', 'Fast loading and basic SEO']
    },
    {
      name: 'Business website',
      price: 'from 7 000 kr',
      time: '1–2 weeks',
      text: 'A full site for a shop, studio, artist or small company.',
      items: ['Up to 6 pages', 'Content you can edit', 'Gallery, menu or portfolio', 'Domain and hosting set up'],
      top: true
    },
    {
      name: 'Web app',
      price: 'from 15 000 kr',
      time: '3+ weeks',
      text: 'Accounts, a database and real features, like Deadlock Tracker.',
      items: ['Sign-in and user profiles', 'Database and own API', 'Dashboards and search', 'Support after launch']
    }
  ],

  steps: [
    ['Brief', 'You tell me what you need. I reply within a day with questions and a price.'],
    ['Design', 'I show you how the site will look before writing the code.'],
    ['Build', 'I build it and send a live link so you can watch it grow.'],
    ['Launch', 'We go live on your domain. You get the code and a short guide.']
  ],

  faq: [
    ['How do I pay?', 'Half before the start, half when you are happy with the result.'],
    ['Do I own the site?', 'Yes. You get all the code and access to hosting and domain.'],
    ['Can you fix or redesign my existing site?', 'Yes. Send me the link and what bothers you, and I will tell you what it takes.'],
    ['What languages can the site be in?', 'Any. I work in English, Norwegian and Russian myself.']
  ]
};
