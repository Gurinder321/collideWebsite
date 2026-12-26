export const booksdata = [
  {
    id: '01',
    title: 'Collide',
    titleimg: '/collidetitle.png',
    subtitle: 'OFF THE ICE #1',
    imgSrc: '/collidecover.jpg',
    bookcover: '/collidebook.png',
    bgColor: '#6e9277',
    isavailable: 'OUT NOW!',
    releaseDate: 'May, 2024 ',
    character: 'Aiden & Summer',
    read: 'https://www.penguinrandomhouse.com/books/761855/collide-by-bal-khabra/',
    amazonUrl: 'https://www.amazon.com/s?k=Collide+Bal+Khabra',
    goodreads: 'https://www.goodreads.com/book/show/197306586-collide ',
    contentwarings: [
      'Parental neglect',
      'Sexual content',
      'Death of parents (past)',
      'Alcohol use',
      'Explicit language',
    ],
    description: `
      <p>An ultimatum from her professor thrusts Summer Preston into an unexpected collision with hockey captain Aiden Crawford. She's caught in a delicate balance between fulfilling her lifelong dream of becoming a sport psychologist and veering far away from this god-awful sport.</p>
      <p>Summer can't stand his blasé approach to life, and Aiden doesn't understand her uptight, scheduled one. They are off to a rocky start, and provoking each other is what they do best, but defeat isn't something either of them is willing to accept.</p>
    `,
  },
  {
    id: '02',
    title: 'Spiral',
    subtitle: 'OFF THE ICE #2',
    titleimg: '/spiraltitle.png',
    bookcover: '/spiralbook.png',
    imgSrc: '/spiralcover.jpg',
    bgColor: '#c87faa',
    isavailable: 'OUT NOW!',
    releaseDate: 'January, 2025',
    read: 'https://www.penguinrandomhouse.com/books/761858/spiral-by-bal-khabra/9780593818282/ ',
    amazonUrl: 'https://www.amazon.com/s?k=Spiral+Bal+Khabra',
    goodreads: 'https://www.goodreads.com/book/show/199246937-spiral',
    character: 'Elias & Sage',
    contentwarings: [
      'Parental neglect',
      'Parental drug use',
      'Alcohol use',
      'Sexual content',
      'Explicit language',
    ],
    description: `
      <p>Elias Westbrook, a newly drafted hockey player for the Toronto Thunder, is facing the challenges of fame, and a scoring drought. Enter ballerina Sage Beaumont with dreams of joining Nova Ballet Theatre. When Sage finds herself with the perfect opportunity to make her dreams come true by fake dating Elias, she takes her shot.</p>
      <p>Soon enough, their flimsy fake-dating rules fall way, but before things spiral out of control, Sage and Elias will hove to decide if they're willing to take the leap together or if they'll call it quits.</p>
    `,
  },
  {
    id: '03',
    title: 'Revolve',
    subtitle: 'OFF THE ICE #3',
    titleimg: '/revolvetitle.png',
    bookcover: '/revolvebook.png',
    imgSrc: '/revolvecover.jpg',
    bgColor: '#96A3DE',
    isavailable: 'OUT NOW!',
    releaseDate: 'October, 2025',
    read: 'https://www.penguinrandomhouse.com/books/761859/revolve-by-bal-khabra/ ',
    amazonUrl: 'https://www.amazon.com/s?k=Revolve+Bal+Khabra',
    goodreads: 'https://www.goodreads.com/book/isbn/9780593818305',
    character: 'Dylan & Sierra',
    contentwarings: [
      'Mental health (anxiety)',
      'Toxic partnerships',
      'Alcohol/drug use',
      'Sexual content',
      'Explicit language',
    ],
    description: `
      <p>Olympian skater Sierra Romanova is determined to reclaim her the spotlight after an accident left her battling panic attacks. Enter Dylan Donovan, a cocky hockey player whose NHL dreams are slipping away after being kicked off his team. Desperate to stay on the rink, Dylan turns to figure skating—and to Sierra. </p>
      <p>When she needs a new pairs partner, she's only got one option and it just so happens to be the cocky hockey player she can't stand. She's disciplined, he's a wildcard, but together, they might just be the perfect match.</p>
    `,
  },
  {
    id: '04',
    title: 'Embrace',
    subtitle: 'OFF THE ICE #4',
    titleimg:'/embracetitle.png',
    bookcover: '/embracebook.png',
    imgSrc: '/embracecover.jpeg',
    bgColor: '#F7A33E',
    isavailable: 'OUT NOW!',
    releaseDate: 'August, 2026',
    read: 'https://www.penguinrandomhouse.com/books/815798/embrace-by-bal-khabra',
    amazonUrl: 'https://www.amazon.com/s?k=Embrace+Bal+Khabra',
    // goodreads: "https://www.goodreads.com/book/isbn/9780593818305",
    character: 'Kian & Scarlett',
    contentwarings: [
      'Alcohol use & party culture',
      'Academic pressure and stress',
      'Parental pressure / expectations',
      'Reference to a deceased parent (Kian\u2019s father)',
      'Secrets / power-imbalance dynamics (relationship with coach\u2019s daughter)',
    ],
    description: `
      <p>Kian Ishida is all about parties, hockey, and living in the moment. But he's headed to the NHL without the degree his late dad wished for him, so he joins a study group led by Scarlett Kilner. Too bad he doesn't know she's his coach's daughter.</p>
      <p>Scarlett just wants to graduate without tarnishing her father's name. But as study sessions turn into stolen glances, Kian has to decide what matters more: the dream he's worked for his whole life or the girl he never saw coming.</p>
    `,
  },
];

// The new series. The label flips to "OUT NOW!" by itself on the release date.
export const newRelease = {
  title: 'Last Call',
  series: 'Moonlit Meadows',
  bookcover: '/last-call-cover.png',
  releaseDate: 'May, 2027',
  outOn: new Date(2027, 4, 4), // May 4, 2027 (months count from 0)
  comingLabel: 'MAY 4TH, 2027',
  amazonUrl: 'https://www.amazon.com/s?k=Last+Call+Bal+Khabra',
};
