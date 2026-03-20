// Navigation links
export const navLinks = [
  { name: 'ABOUT US', path: '/about' },
  { name: 'SERVICE', path: '/services' },
  { name: 'PRODUCTS', path: '/products' },
  { name: 'EXPERT TEAM', path: '/expert-team' },
  { name: 'CONTACT US', path: '/contact' },
]

// Quick links for home page columns
export const quickLinks = {
  aboutUs: [
    'Our Values',
    'Our Team',
    'Join Suvtex',
    'Why Choose Suvtex India?',
  ],
  expertTeam: [
    'Textiles Technologists',
    'Leather Technologists',
    'Utensils Technologists',
    'Plastics Technologists',
    'Non stick ware Technologists',
  ],
  expertise: [
    'Hardline',
    'Softline',
    'Factory Audits',
    'Product Inspection',
    'Quality Control',
  ],
}

// Services data
import { Users, Leaf, Wrench, Lock } from 'lucide-react';

// ... (rest of the file)

export const factoryAuditServices = [
  {
    title: 'Social compliance audit',
    description: 'A social compliance audit ensures companies meet ethical labor standards, protect workers\' rights, using interviews and inspections to ensure compliance.',
    icon: Users,
  },
  {
    title: 'Environmental audit',
    description: 'An environmental audit verifies whether the company has met the environmental objectives, policies, and performance set by management.',
    icon: Leaf,
  },
  {
    title: 'Technical audit',
    description: 'A technical audit is an examination of a company\'s technical processes, systems, and infrastructure to assess their efficiency with industry standards and best practices.',
    icon: Wrench,
  },
  {
    title: 'Security Audits',
    description: 'Security audits assess the effectiveness of a company\'s security measures to identify and address potential vulnerabilities and risks.',
    icon: Lock,
  },
]

export const productServices = [
  {
    title: 'Fabric Inspection',
    description: 'Fabric inspection is the process of evaluating the quality, defects, and specifications of fabric materials to ensure they meet the required standards for use in manufacturing. It is done using 4 Point System.',
  },
  {
    title: 'PP Sample Inspection / Gold Seal Sample',
    description: 'Pre-production (PP) sample inspection is a quality control process conducted before mass production begins.',
  },
  {
    title: 'Pre-production Inspection',
    description: 'It means checking the quality of materials used before they go into making the final product.',
  },
  {
    title: 'During Production Inspection',
    description: 'They only inspect some of the finished products, not all. They look for problems with the products being made and solve them immediately.',
  },
  {
    title: 'Inline inspection',
    description: 'It is basically catching quality problems as products are being made.',
  },
  {
    title: 'Final Random Inspection',
    description: 'Is a quality control process conducted at the end of garment production, where a random sample of finished garments is selected and inspected to ensure they meet specified quality standards before shipment.',
  },
  {
    title: 'Container Loading and Unloading Supervision',
    description: 'Container Loading Inspection involves overseeing the loading of goods into shipping containers to ensure safety, quality, and adherence to specific requirements.',
  },
  {
    title: 'Production Monitoring',
    description: 'Production monitoring involves tracking quality during production to identify issues early and maintain standards.',
  },
]

// Values data
export const values = [
  {
    title: 'Integrity',
    description: 'We prioritize fair and honest decision-making, uphold uncompromising standards for product quality and service, respect all employees, adhere to organizational rules and standards, politely decline unfair requests, and maintain transparency and honesty in every action.',
  },
  {
    title: 'Commitment',
    description: 'We improve the quality of our services by keeping promises, responding positively to complaints, and working to create a harmonious and productive environment for both our company and the communities we serve.',
  },
  {
    title: 'Customer satisfaction',
    description: 'We prioritize customer satisfaction by keeping our promises, responding positively to feedback, and continuously improving the quality of our products and services.',
  },
  {
    title: 'Innovation',
    description: 'We fuel progress and inspire transformation by valuing our employees\' knowledge and ideas. Together, we relentlessly create best practices and develop proactive solutions to empower ourselves and the communities we serve.',
  },
  {
    title: 'Service',
    description: 'Going above and beyond to exceed customer expectations and deliver exceptional experiences.',
  },
]

// Priorities data
export const priorities = [
  { title: 'Assurance', description: 'Ensuring that products meet specified quality standards and requirements.' },
  { title: 'Compliance', description: 'Verifying that products comply with relevant regulations, standards, and specifications.' },
  { title: 'Timely Delivery', description: 'Conducting inspections at key stages of production to prevent delays and ensure on-time delivery.' },
  { title: 'Defect Detection', description: 'Identifying and addressing any defects or issues to maintain product integrity and customer satisfaction.' },
  { title: 'Risk Management', description: 'Assessing and mitigating risks associated with product production, transportation, and storage.' },
  { title: 'Impartiality', description: 'Maintaining independence and impartiality in conducting inspections and reporting findings.' },
  { title: 'Transparency', description: 'Providing clear and comprehensive inspection reports to clients, detailing findings and recommendations.' },
]

// Why choose us data
export const whyChooseUs = [
  {
    title: 'Expertise',
    description: 'Our team comprises seasoned professionals with in-depth knowledge of both hardline and Softline goods, ensuring a thorough and accurate assessment of your products.',
  },
  {
    title: 'Services',
    description: 'From factory inspections and product testing to quality control and compliance checks, we offer a comprehensive suite of services designed to safeguard your brand reputation.',
  },
  {
    title: 'Global Reach',
    description: 'Suvtex India operates on a global scale, providing inspection services across borders. We understand the complexities of international trade and are equipped to meet the diverse needs of our clients worldwide.',
  },
  {
    title: 'Transparency',
    description: 'We believe in transparent communication and provide detailed inspection reports that offer insights into the quality and compliance of your products.',
  },
]

// Team members data
export const teamMembers = [
  {
    title: 'Textiles Technologists',
    description: 'These specialists ensure the highest quality fabrics, considering factors like durability, comfort, and performance.',
  },
  {
    title: 'Leather Technologists',
    description: 'Our leather experts source and work with the finest materials, guaranteeing a luxurious and long-lasting product.',
  },
  {
    title: 'Plastics Technologists',
    description: 'They ensure the perfect balance of strength, flexibility, and sustainability in our plastic components.',
  },
  {
    title: 'Utensils Technologists',
    description: 'Metals Technologists: Our metals experts select and treat metals for optimal durability, weight, and functionality.',
  },
]

// Product categories
export const productCategories = [
  { name: 'Home Decor', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=300&fit=crop' },
  { name: 'Textile', image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&h=300&fit=crop' },
  { name: 'Fashion Apparels', image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&h=300&fit=crop' },
  { name: 'Hardline', image: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=400&h=300&fit=crop' },
  { name: 'Softline', image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&h=300&fit=crop' },
]

// Hardline products
export const hardlineProducts = [
  'Kitchen Tool And Gadgets',
  'Dinnerware And Cookware',
  'Furniture',
  'Adult & Childrens Jewelery',
  'Watch And Clock',
  'Sporting Goods',
  'Garment Hangers',
  'Candles And Candle Accessories',
  'Household & Decorative Accessories',
  'Luggage and Accessories',
  'Hardware And Tools',
  'Electrical Household Appliances',
  'Lighting',
  'Office Supplies',
  'Packaging And Transit Test',
  'Seasonal Products',
  'Tools',
  'Giftware Inspection',
  'Ceramic Inspection',
  'Promotional Products Inspection',
  'Kitchen Ware Inspection',
  'Crafts Inspection',
  'Christmas Items Inspection',
  'Stationery Inspection',
]

// Softline products
export const softlineProducts = [
  'Women\'s Wear',
  'Menswear',
  'Kids Wear',
  'Footwear',
  'Lingerie',
  'Cosmetics',
  'Perfumes',
  'Accessories',
  'Home Furniture',
  'Fabrics',
  'Fashion Apparel',
  'Leather Products',
  'Home Textiles',
]

// Detailed product categories for Products page
export const detailedProductCategories = [
  {
    title: 'Furniture & Home Deco',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
    items: ['Sofas & Beds', 'Chairs & Stools', 'Tables & Desks', 'Sanitary Ware', 'Paintings & Artificial Plants'],
  },
  {
    title: 'Household Utensils',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=400&h=300&fit=crop',
    items: ['Cutlery', 'Pots & Pans', 'Bowls & Dishes', 'Food Containers', 'Cups & Mugs'],
  },
  {
    title: 'Baby Products',
    image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=400&h=300&fit=crop',
    items: ['Diapers', 'Wet Wipes', 'Baby Safety', 'Bath & Skin Care', 'Feeding Essentials'],
  },
  {
    title: 'Toys & Gifts',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&h=300&fit=crop',
    items: ['Plush Toys', 'Ride-Ons', 'Play Tables', 'Wooden Toys', 'Educational Toys'],
  },
  {
    title: 'Stationery',
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=300&fit=crop',
    items: ['Staplers', 'Pens', 'Folders', 'Scissors', 'Notebooks'],
  },
  {
    title: 'Jewelry',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop',
    items: ['Rings', 'Necklaces', 'Bracelets', 'Watches', 'Earrings & Ear Studs'],
  },
  {
    title: 'Pet Products',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop',
    items: ['Pet Beds', 'Pet Dishes', 'Pet Toys', 'Pet Carriers', 'Scratching Board'],
  },
  {
    title: 'Stainless Steel Products',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    items: ['Cutlery', 'Pots & Pans', 'Bowls & Dishes', 'Food Containers', 'Cups & Mugs'],
  },
]

// Footer links
export const footerLinks = {
  quickLinks: [
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ],
  contact: {
    address: '202 D 41 SAGAR CHS SECTOR 2 CHARKOP KANDIVALI WEST MUMBAI',
    email: 'padhisatyavan@gmail.com',
  },
}
