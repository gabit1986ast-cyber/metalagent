const PRICES = [
  { id: '3A',  label: '3А',  desc: 'Кусковой, толщ. ≥6 мм',       price: 65, maxDirt: 2  },
  { id: '5A',  label: '5А',  desc: 'Смешанный, толщ. ≥3 мм',       price: 55, maxDirt: 3  },
  { id: '5B',  label: '5Б',  desc: 'Смешанный, толщ. <3 мм',        price: 48, maxDirt: 5  },
  { id: '12A', label: '12А', desc: 'Чугун кусковой',                 price: 38, maxDirt: 2  },
  { id: '17A', label: '17А', desc: 'Стружка стальная и чугунная',    price: 30, maxDirt: 10 },
  { id: '20A', label: '20А', desc: 'Лом с термообработкой',          price: 58, maxDirt: 2  },
];

function getPriceById(id) {
  return PRICES.find(p => p.id === id) || null;
}
