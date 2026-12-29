// The shop's details. Change them here and the whole site follows.
export const TIENDA = {
  phone: '(843) 347-4915',
  address: ['1701 SC-544', 'Conway, SC 29526'],
  rating: { score: 4.5, count: 83 }, // from Google, December 2026
  // Opening and closing hour for each day, Sunday first (24-hour clock).
  hours: [[9, 20], [9, 21], [9, 21], [9, 21], [9, 21], [9, 21], [9, 20]],
  // One-off days. Use null for a day the shop is closed.
  special: { '2026-12-31': [9, 16], '2027-01-01': [12, 17] },
};

// The 16 lotería cards. Pictures live in images/cartas/<id>.svg
export const CARTAS = [
  { id: 'concha', es: 'La concha', en: 'Sweet bread', bg: ['#8fd3e4', '#4fb3c9'], di: ['Suavecita por dentro, vestida de azúcar.', 'Soft inside, dressed in sugar.'] },
  { id: 'chile', es: 'El chile', en: 'Chile', bg: ['#ffd98a', '#f4b63c'], di: ['Chiquito, pero picoso.', 'Small, but it bites.'] },
  { id: 'elote', es: 'El elote', en: 'Corn', bg: ['#f9b5cf', '#ee86ad'], di: ['Vestido de verde, con dientes de oro.', 'Dressed in green, with teeth of gold.'] },
  { id: 'aguacate', es: 'El aguacate', en: 'Avocado', bg: ['#ffc9a1', '#f79b5f'], di: ['Agua pasa por mi casa, cate de mi corazón.', 'Tough skin, soft heart.'] },
  { id: 'tortilla', es: 'La tortilla', en: 'Tortillas', bg: ['#b5dfb0', '#79bf7c'], di: ['Redonda como la luna, nunca falta en la mesa.', 'Round as the moon, never missing from the table.'] },
  { id: 'limon', es: 'El limón', en: 'Lime', bg: ['#f9b5cf', '#ee86ad'], di: ['A todo le queda bien.', 'Goes on everything.'] },
  { id: 'refresco', es: 'El refresco', en: 'Soda', bg: ['#8fd3e4', '#4fb3c9'], di: ['Bien frío, por favor.', 'Ice cold, please.'] },
  { id: 'veladora', es: 'La veladora', en: 'Candle', bg: ['#a9b6ec', '#6f82d0'], di: ['Una lucecita para quien más quieres.', 'A little light for the one you love most.'] },
  { id: 'pinata', es: 'La piñata', en: 'Piñata', bg: ['#ffd98a', '#f4b63c'], di: ['Dale, dale, dale, no pierdas el tino.', 'Hit it, hit it, hit it, don’t lose your aim.'] },
  { id: 'olla', es: 'La olla', en: 'Pot of beans', bg: ['#8fd3e4', '#4fb3c9'], di: ['De frijoles, y que alcance para todos.', 'Full of beans, with enough for everyone.'] },
  { id: 'jarrito', es: 'El jarrito', en: 'Clay mug', bg: ['#b5dfb0', '#79bf7c'], di: ['El café sabe mejor en barro.', 'Coffee tastes better out of clay.'] },
  { id: 'mango', es: 'El mango', en: 'Mango', bg: ['#a9b6ec', '#6f82d0'], di: ['Con chile y limón, pura felicidad.', 'With chile and lime, pure happiness.'] },
  { id: 'nopal', es: 'El nopal', en: 'Cactus', bg: ['#ffc9a1', '#f79b5f'], di: ['Espinas por fuera, ternura por dentro.', 'Spines outside, tender inside.'] },
  { id: 'sandia', es: 'La sandía', en: 'Watermelon', bg: ['#ffd98a', '#f4b63c'], di: ['La rebanada más grande es la mía.', 'The biggest slice is mine.'] },
  { id: 'queso', es: 'El queso', en: 'Cheese', bg: ['#f9b5cf', '#ee86ad'], di: ['Se derrite solito en la quesadilla.', 'Melts all by itself in a quesadilla.'] },
  { id: 'molcajete', es: 'El molcajete', en: 'Stone mortar', bg: ['#b5dfb0', '#79bf7c'], di: ['La salsa de la abuela empieza aquí.', 'Grandma’s salsa starts here.'] },
];

// The painted houses, and which pictures stand on their shelves.
export const CASAS = [
  { t: 'cocina', items: ['tortilla', 'chile', 'queso', 'nopal', 'aguacate', 'molcajete'] },
  { t: 'antojo', items: ['concha', 'refresco', 'mango', 'elote', 'sandia', 'jarrito'] },
  { t: 'fiesta', items: ['pinata', 'veladora', 'limon', 'olla'] },
];
