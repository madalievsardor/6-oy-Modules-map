const products = [
  {
    id: 1,
    title: "iPhone 15 Pro",
    price: 1200,
    discount: 10,
    category: "phone",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500",
    description: "Apple iPhone 15 Pro with A17 chip and Pro camera system."
  },
  {
    id: 2,
    title: "Samsung Galaxy S21 Ultra",
    price: 1050,
    discount: 15,
    category: "phone",
    image: "https://www.afisha.uz/uploads/media/2021/02/0406472.jpeg",
    description: "Samsung flagship smartphone with AI features."
  },
  {
    id: 3,
    title: "Google Pixel 8",
    price: 900,
    discount: 12,
    category: "phone",
    image: "https://www.zdnet.com/a/img/resize/f2c84b10135f62698ab1c094cabff3e109d369eb/2023/10/02/291be3ef-2e02-460b-87bc-b7623900a2e0/google-pixel-8-in-hand.jpg?auto=webp&fit=crop&height=1200&width=1200",
    description: "Pixel phone with best-in-class camera and clean Android."
  },
  {
    id: 4,
    title: "MacBook Air M2",
    price: 1400,
    discount: 10,
    category: "laptop",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    description: "Ultra thin laptop with Apple M2 performance."
  },
  {
    id: 5,
    title: "Dell XPS 13",
    price: 1300,
    discount: 8,
    category: "laptop",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500",
    description: "Premium ultrabook with InfinityEdge display."
  },
  {
    id: 6,
    title: "HP Pavilion 15",
    price: 900,
    discount: 12,
    category: "laptop",
    image: "https://www.cnet.com/a/img/resize/68ca7954467fc2f80134cdbdda92ae2ce486b271/hub/2023/11/23/7617fee8-492f-4c66-8595-8a47309d4274/hp-pavilion-15t-eg300-4.jpg?auto=webp&width=1200",
    description: "Everyday laptop for work and study."
  },
  {
    id: 7,
    title: "Sony WH-1000XM5",
    price: 400,
    discount: 20,
    category: "headphone",
    image: "https://vinilbox.ru/media/posts/57/sony-wh-1000xm5-obzor-besprovodnyh-naushnikov.webp",
    description: "Best noise cancelling wireless headphones."
  },
  {
    id: 8,
    title: "AirPods Pro 2",
    price: 250,
    discount: 10,
    category: "headphone",
    image: "https://img.jabko.ua/image/cache//catalog/products/2022/09/281537/b6bc64c5bae569936668d3f19ab070acfull.jpg.webp",
    description: "Apple earbuds with active noise cancellation."
  },
  {
    id: 9,
    title: "JBL Charge 5",
    price: 180,
    discount: 15,
    category: "speaker",
    image: "https://i.rtings.com/assets/products/sVaiMndk/jbl-charge-5/design-medium.jpg?format=auto",
    description: "Portable waterproof Bluetooth speaker."
  },
  {
    id: 10,
    title: "Apple Watch Series 9",
    price: 450,
    discount: 10,
    category: "watch",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500",
    description: "Smartwatch with health tracking features."
  },
  {
    id: 11,
    title: "Samsung Galaxy Watch 6",
    price: 380,
    discount: 12,
    category: "watch",
    image: "https://msk-katalog.ru/image/catalog/Yulia/121212/csm_SamsungGalaxyWatch6Intro1Angepasst_6960abd5ed1.jpeg",
    description: "Android smartwatch with AMOLED display."
  },
  {
    id: 12,
    title: "iPad Pro 11",
    price: 900,
    discount: 10,
    category: "tablet",
    image: "https://cdn.mos.cms.futurecdn.net/qf8VEqFqS8B9LLJJJkaaaT-1920-80.jpg",
    description: "Powerful tablet for design and productivity."
  },
  {
    id: 13,
    title: "Samsung Galaxy Tab S9",
    price: 850,
    discount: 15,
    category: "tablet",
    image: "https://frankfurt.apollo.olxcdn.com/v1/files/q86mqedq92e93-UZ/image",
    description: "High-end Android tablet with S-Pen."
  },
  {
    id: 14,
    title: "Logitech MX Master 3S",
    price: 120,
    discount: 20,
    category: "accessory",
    image: "https://club.dns-shop.ru/api/v1/image/getOriginal/q93_482b3e1f75e22cf6a4475a0a17a13adbfa015ec0ee26426f4ed9a04cafd741b1.jpg/",
    description: "Ergonomic wireless mouse for professionals."
  },
  {
    id: 15,
    title: "Keychron K6 Keyboard",
    price: 100,
    discount: 15,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
    description: "Mechanical keyboard with RGB lighting."
  },
  {
    id: 16,
    title: "Canon EOS M50",
    price: 700,
    discount: 18,
    category: "camera",
    image: "https://i.rtings.com/assets/products/d1V9k7yG/canon-eos-m50/design-medium.jpg?format=auto",
    description: "Mirrorless camera for vlog and photography."
  },
  {
    id: 17,
    title: "Sony Alpha A6400",
    price: 950,
    discount: 12,
    category: "camera",
    image: "https://amateurphotographer.com/wp-content/uploads/sites/7/2019/03/Sony-Alpha-6400_03-e1723117945843.jpg?w=900",
    description: "Fast autofocus mirrorless camera."
  },
  {
    id: 18,
    title: "PlayStation 5",
    price: 600,
    discount: 5,
    category: "gaming",
    image: "https://cdn.mos.cms.futurecdn.net/HkdMToxijoHfz4JwUgfh3G-1920-80.jpg",
    description: "Next-gen gaming console from Sony."
  },
  {
    id: 19,
    title: "Xbox Series X",
    price: 580,
    discount: 7,
    category: "gaming",
    image: "https://cdn.mos.cms.futurecdn.net/dFsfEXNYJAUmEPDxZ7P8MP.jpg",
    description: "Powerful gaming console by Microsoft."
  },
  {
    id: 20,
    title: "DJI Mini 3 Drone",
    price: 500,
    discount: 10,
    category: "drone",
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500",
    description: "Lightweight drone with 4K camera."
  }
];

export default products;