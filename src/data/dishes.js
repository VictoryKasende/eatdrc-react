// Données des plats du restaurant
export const dishes = {
  liboke: {
    name: 'Liboke ya Mbika',
    price: '25.000fc',
    image: 'https://i.pinimg.com/1200x/52/34/ae/5234aec41dd7e88af62c73e1c4b289a3.jpg',
    description: 'Notre recette traditionnelle cuit à l\'étouffée pendant des heures pour un goût incomparable.'
  },
  fumbwa: {
    name: 'Plat de Fumbwa',
    price: '28.000fc',
    image: 'https://i.pinimg.com/1200x/fa/59/96/fa59969d6b9a0fc13711a9f77b07b3a0.jpg',
    description: 'Fumbwa cuisine avec une recette made in DRC, servies avec ses accompagnements au choix.'
  },
  pondu: {
    name: 'Pondu Safu',
    price: '35.000fc',
    image: 'https://i.pinimg.com/736x/98/26/b4/9826b41ad90389af1371cc4efb008cb4.jpg',
    description: 'Feuilles de manioc cuisine avec une recette made in DRC, servies avec du Safu.'
  }
};

// Données du menu complet
export const menuData = {
  entrees: [
    {
      name: 'Samosas',
      price: '1.500fc',
      description: 'Un samosa croustillant de la RDC, garni d\'une farce épicée et savoureuse qui révèle toute la richesse des saveurs locales.'
    },
    {
      name: 'Beignets',
      price: '700fc',
      description: 'Beignets dorés et moelleux, au goût simple et irrésistible qui rappelle la convivialité congolaise.'
    },
    {
      name: 'Chips de Plantain',
      price: '2.000fc',
      description: 'Chips de plantain croquantes et légèrement sucrées, un incontournable des saveurs congolaises.'
    }
  ],
  plats: [
    {
      name: 'Plat de Fumbwa',
      price: '28.000fc',
      description: 'Fumbwa tendre et parfumé, mijoté aux arachides pour un goût authentiquement congolais.'
    },
    {
      name: 'Liboke ya Mbika',
      price: '25.000fc',
      description: 'Liboke ya mbika, un mets traditionnel congolais où les graines de courge sont subtilement mijotées et enveloppées dans des feuilles pour révéler des saveurs riches et profondes.'
    },
    {
      name: 'Pondu Safu',
      price: '35.000fc',
      description: 'Pondu au safou, un plat congolais emblématique où les feuilles de manioc s\'allient à la douceur acidulée du safou pour une saveur unique et réconfortante.'
    }
  ],
  desserts: [
    {
      name: 'Petits Gateaux',
      price: '5.000fc',
      description: 'Petits gâteaux moelleux et délicatement sucrés, parfaits pour une touche gourmande et conviviale.'
    },
    {
      name: 'Gateaux au Chocolat',
      price: '10.000fc',
      description: 'Gâteau au chocolat fondant et riche en saveur, une douceur irrésistible pour les amateurs de gourmandise.'
    },
    {
      name: 'Creme Glace',
      price: '15.000fc',
      description: 'Crème glacée onctueuse et rafraîchissante, idéale pour une pause gourmande pleine de douceur.'
    }
  ]
};

// Images de la galerie
export const galleryImages = [
  'https://images.unsplash.com/photo-1720799359126-2cda1a741c52?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://i.pinimg.com/1200x/ee/8f/f2/ee8ff2a6b58918691abc557c6a41b05a.jpg',
  'https://i.pinimg.com/736x/14/11/7a/14117a76a3fe219ecb4c5484f18fef74.jpg',
  'https://i.pinimg.com/1200x/2b/de/ec/2bdeec082dd7c7bc08fb640a2f3a4fee.jpg',
  'https://i.pinimg.com/736x/03/04/52/03045238291dc7662e5c13b12afdf216.jpg',
  'https://i.pinimg.com/1200x/3b/b4/43/3bb4439887b86f395544d0d2e07f2ef6.jpg',
  'https://images.unsplash.com/photo-1702827482755-cb3c3fdef0c7?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1527&q=80'
];

// Avis clients
export const reviews = [
  {
    rating: 5,
    date: '12/06/2025',
    comment: 'Excellente expérience culinaire. Service impeccable et ambiance chaleureuse.',
    author: 'Marie Kas.'
  },
  {
    rating: 4.5,
    date: '28/05/2025',
    comment: 'EatDRC charmant avec une cuisine raffinée. Nous reviendrons certainement.',
    author: 'Pierre Kal.'
  },
  {
    rating: 5,
    date: '15/05/2025',
    comment: 'Cadre agréable, personnel attentionné et plats délicieux. Je recommande vivement ce restaurant.',
    author: 'Sophie Mali.'
  }
];
