export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  { id: 'pen-set', categoryId: 'stationery', name: 'Campus Gel Pen Set', price: 149, quantity: 'Pack of 5', image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=300' },
  { id: 'notebook', categoryId: 'stationery', name: 'A5 Lecture Notebook', price: 99, quantity: '200 pages', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=300' },
  { id: 'highlighter', categoryId: 'stationery', name: 'Pastel Highlighter Set', price: 129, quantity: 'Pack of 4', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300' },
  { id: 'nachos', categoryId: 'snacks', name: 'Wholegrain Nachos', price: 85, quantity: '150 g', image: 'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=300' },
  { id: 'trail-mix', categoryId: 'snacks', name: 'Study Break Trail Mix', price: 175, quantity: '200 g', image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=300' },
  { id: 'protein-bars', categoryId: 'snacks', name: 'Chocolate Protein Bars', price: 240, quantity: 'Pack of 6', image: 'https://images.unsplash.com/photo-1622480916113-9000ac49b8f3?w=300' },
  { id: 'desk-lamp', categoryId: 'study', name: 'LED Desk Lamp', price: 799, quantity: 'USB powered', image: 'https://images.unsplash.com/photo-1534281418007-c3e9e4c8c2f1?w=300' },
  { id: 'calculator', categoryId: 'study', name: 'Scientific Calculator', price: 645, quantity: '1 unit', image: 'https://images.unsplash.com/photo-1613243555978-636c48dc653c?w=300' },
  { id: 'sticky-notes', categoryId: 'study', name: 'Sticky Notes Pack', price: 69, quantity: '6 pads', image: 'https://images.unsplash.com/photo-1586282023697-cd6c67e4c2b4?w=300' },
  { id: 'steel-bottle', categoryId: 'bottles', name: 'Insulated Steel Bottle', price: 499, quantity: '750 ml', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300' },
  { id: 'sports-bottle', categoryId: 'bottles', name: 'Campus Sports Bottle', price: 299, quantity: '1 L', image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=300' },
  { id: 'laundry-basket', categoryId: 'room', name: 'Foldable Laundry Basket', price: 549, quantity: '1 unit', image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=300' },
  { id: 'desk-organizer', categoryId: 'room', name: 'Desktop Storage Box', price: 399, quantity: '3 sections', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300' },
];
