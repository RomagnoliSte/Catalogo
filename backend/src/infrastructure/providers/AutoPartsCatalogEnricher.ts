import { Product } from '../../domain/entities/Product.js';
import { VehicleOption } from '../../domain/entities/VehicleApplication.js';

export const VEHICLE_OPTIONS: VehicleOption[] = [
  {
    make: 'Volkswagen',
    models: [
      {
        name: 'Gol',
        engines: [
          { name: '1.0', years: ['2009', '2010', '2011', '2012', '2013', '2014', '2015', '2016'] },
          { name: '1.6', years: ['2009', '2010', '2011', '2012', '2013', '2014', '2015', '2016'] },
        ],
      },
      {
        name: 'Voyage',
        engines: [
          { name: '1.0', years: ['2009', '2010', '2011', '2012', '2013', '2014', '2015', '2016'] },
          { name: '1.6', years: ['2009', '2010', '2011', '2012', '2013', '2014', '2015', '2016'] },
        ],
      },
      {
        name: 'Saveiro',
        engines: [
          { name: '1.6', years: ['2009', '2010', '2011', '2012', '2013', '2014', '2015', '2016'] },
        ],
      },
      {
        name: 'Fox',
        engines: [
          { name: '1.0', years: ['2010', '2011', '2012', '2013', '2014'] },
          { name: '1.6', years: ['2010', '2011', '2012', '2013', '2014', '2015'] },
        ],
      },
    ],
  },
  {
    make: 'Fiat',
    models: [
      {
        name: 'Palio',
        engines: [
          { name: '1.0', years: ['2010', '2011', '2012', '2013', '2014'] },
          { name: '1.4', years: ['2010', '2011', '2012', '2013', '2014'] },
        ],
      },
      {
        name: 'Uno',
        engines: [
          { name: '1.0', years: ['2011', '2012', '2013', '2014', '2015'] },
        ],
      },
    ],
  },
  {
    make: 'Chevrolet',
    models: [
      {
        name: 'Onix',
        engines: [
          { name: '1.0', years: ['2013', '2014', '2015', '2016', '2017'] },
          { name: '1.4', years: ['2013', '2014', '2015', '2016', '2017'] },
        ],
      },
    ],
  },
];

// Catálogo canônico de autopeças (fidelidade visual e técnica ao Figma)
export const CANONICAL_AUTO_PARTS: Product[] = [
  {
    id: '1',
    title: 'Pastilha de freio dianteira',
    price: 189.90,
    category: 'Freios',
    brand: 'Fras-le',
    thumbnail: 'https://images.unsplash.com/photo-1600790142055-619df03207e6?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1600790142055-619df03207e6?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&auto=format&fit=crop&q=80',
    ],
    rating: 4.8,
    application: 'Gol / Voyage 1.6 · 2009–2016',
    referenceCode: 'PD/82',
    quantity: 48,
    unit: 'jg.',
    available: true,
    description: 'Jogo com 4 pastilhas. Reposição para o eixo dianteiro com qualidade de equipamento original. Alto poder de frenagem e baixa emissão de ruído.',
    compatibleVehicles: [
      { make: 'Volkswagen', model: 'Gol', engine: '1.0 / 1.6', yearRange: '2009–2016' },
      { make: 'Volkswagen', model: 'Voyage', engine: '1.0 / 1.6', yearRange: '2009–2016' },
      { make: 'Volkswagen', model: 'Saveiro', engine: '1.6', yearRange: '2009–2016' },
    ],
  },
  {
    id: '2',
    title: 'Filtro de óleo',
    price: 39.90,
    category: 'Filtros',
    brand: 'MAHLE',
    thumbnail: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format&fit=crop&q=80',
    ],
    rating: 4.9,
    application: 'Gol / Voyage 1.6 · 2009–2016',
    referenceCode: 'OC 90',
    quantity: 120,
    unit: 'un.',
    available: true,
    description: 'Filtro de óleo blindado de alta eficiência. Protege os componentes internos do motor contra partículas abrasivas e impurezas.',
    compatibleVehicles: [
      { make: 'Volkswagen', model: 'Gol', engine: '1.0 / 1.6', yearRange: '2009–2016' },
      { make: 'Volkswagen', model: 'Voyage', engine: '1.0 / 1.6', yearRange: '2009–2016' },
      { make: 'Volkswagen', model: 'Fox', engine: '1.0 / 1.6', yearRange: '2010–2015' },
    ],
  },
  {
    id: '3',
    title: 'Filtro de ar do motor',
    price: 54.90,
    category: 'Filtros',
    brand: 'MAHLE',
    thumbnail: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&auto=format&fit=crop&q=80',
    ],
    rating: 4.7,
    application: 'Gol / Voyage 1.6 · 2009–2016',
    referenceCode: 'LX 1780',
    quantity: 64,
    unit: 'un.',
    available: true,
    description: 'Elemento filtrante de ar em papel plissado de alta densidade. Assegura fluxo de ar ideal para a queima e protege contra poeira.',
    compatibleVehicles: [
      { make: 'Volkswagen', model: 'Gol', engine: '1.0 / 1.6', yearRange: '2009–2016' },
      { make: 'Volkswagen', model: 'Voyage', engine: '1.0 / 1.6', yearRange: '2009–2016' },
      { make: 'Volkswagen', model: 'Saveiro', engine: '1.6', yearRange: '2009–2016' },
    ],
  },
  {
    id: '4',
    title: 'Disco de freio ventilado',
    price: 159.90,
    category: 'Freios',
    brand: 'TRW',
    thumbnail: 'https://images.unsplash.com/photo-1600790142055-619df03207e6?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1600790142055-619df03207e6?w=800&auto=format&fit=crop&q=80',
    ],
    rating: 4.8,
    application: 'Gol / Voyage 1.6 · 2009–2016',
    referenceCode: 'RCDI 0880',
    quantity: 32,
    unit: 'un.',
    available: true,
    description: 'Disco de freio dianteiro ventilado com revestimento anticorrosão. Excelente dissipação térmica prevenindo fadiga sob frenagem pesada.',
    compatibleVehicles: [
      { make: 'Volkswagen', model: 'Gol', engine: '1.6', yearRange: '2009–2016' },
      { make: 'Volkswagen', model: 'Voyage', engine: '1.6', yearRange: '2009–2016' },
      { make: 'Volkswagen', model: 'Saveiro', engine: '1.6', yearRange: '2009–2016' },
    ],
  },
  {
    id: '5',
    title: 'Vela de ignição',
    price: 29.90,
    category: 'Ignição',
    brand: 'NGK',
    thumbnail: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format&fit=crop&q=80',
    ],
    rating: 4.9,
    application: 'Gol / Voyage 1.6 · 2009–2016',
    referenceCode: 'BKR6E',
    quantity: 96,
    unit: 'un.',
    available: true,
    description: 'Vela de ignição resistiva padrão original com eletrodo de cobre. Garante partida instantânea e economia de combustível.',
    compatibleVehicles: [
      { make: 'Volkswagen', model: 'Gol', engine: '1.0 / 1.6', yearRange: '2009–2016' },
      { make: 'Volkswagen', model: 'Voyage', engine: '1.0 / 1.6', yearRange: '2009–2016' },
      { make: 'Volkswagen', model: 'Fox', engine: '1.0 / 1.6', yearRange: '2010–2015' },
    ],
  },
  {
    id: '6',
    title: 'Amortecedor dianteiro',
    price: 289.90,
    category: 'Suspensão',
    brand: 'Monroe',
    thumbnail: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&auto=format&fit=crop&q=80',
    ],
    rating: 4.6,
    application: 'Gol / Voyage 1.6 · 2009–2016',
    referenceCode: 'SP031',
    quantity: 0,
    unit: 'un.',
    available: false,
    description: 'Amortecedor pressurizado a gás OESpectrum. Conforto e estabilidade de rolagem máxima para suspensão dianteira.',
    compatibleVehicles: [
      { make: 'Volkswagen', model: 'Gol', engine: '1.0 / 1.6', yearRange: '2009–2016' },
      { make: 'Volkswagen', model: 'Voyage', engine: '1.0 / 1.6', yearRange: '2009–2016' },
    ],
  },
];

