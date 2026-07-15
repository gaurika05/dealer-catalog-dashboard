export interface Brand {
  id: string
  name: string
  description: string
  color: string
  logo?: string // Optional logo URL (if not provided, colored box will be used as fallback)
}

export interface CatalogFile {
  id: string
  brandId: string
  type: 'pdf' | 'excel' | 'gallery'
  name: string
  url?: string
}

export const brands: Brand[] = [
  {
    id: 'brand-a',
    name: 'HealthKart',
    description: 'Health and Wellness',
    color: '#1a1a1a',
    logo: '/uploads/brand-a/healthkart_logo.png', 
  },
  {
    id: 'brand-b',
    name: 'Plix',
    description: 'Beauty and Wellness',
    color: '#2c3e50',
    logo: '/uploads/brand-b/plix_logo.png', 
  },
  {
    id: 'brand-c',
    name: 'Fast&Up and Chic Nutrix',
    description: 'Beauty and Wellness',
    color: '#34495e',
    logo: '/uploads/brand-c/fast_up_logo.webp', 
  },
  {
    id: 'brand-d',
    name: 'Foxtale',
    description: 'Beauty Cosmetics',
    color: '#1f3a93',
    logo: '/uploads/brand-d/foxtale_logo.png', 
  },
  {
    id: 'brand-e',
    name: 'Whimsy',
    description: 'Teenage Beauty Cosmetics',
    color: '#1f3a93',
    logo: '/uploads/brand-e/whimsy_logo.jpeg', 
  },
  {
    id: 'brand-f',
    name: 'Mee Mee',
    description: 'Baby Care',
    color: '#1f3a93',
    logo: '/uploads/brand-f/mee_mee_logo.jpeg', 
  },
  {
    id: 'brand-g',
    name: 'Ustraa',
    description: 'Men Grooming',
    color: '#1f3a93',
    logo: '/uploads/brand-g/ustraa_logo.png', 
  },
  {
    id: 'brand-h',
    name: 'Skillmatics',
    description: 'STEM Toys',
    color: '#1f3a93',
    logo: '/uploads/brand-h/skillmatics_logo.png', 
  },
  {
    id: 'brand-i',
    name: 'LUVLAP',
    description: 'Baby Care',
    color: '#1f3a93',
    logo: '/uploads/brand-i/luvlap_logo.png', 
  },
  {
    id: 'brand-j',
    name: 'Pigeon',
    description: 'Baby and Adult Care',
    color: '#1f3a93',
    logo: '/uploads/brand-j/pigeon_logo.jpg',
  },
  {
    id: 'brand-k',
    name: 'Fixderma',
    description: 'Skincare',
    color: '#1f3a93',
    logo: '/uploads/brand-k/fixderma_logo.png', 
  },
  {
    id: 'brand-l',
    name: 'Mother Sparsh',
    description: 'Baby Care',
    color: '#1f3a93',
    logo: '/uploads/brand-l/mother_sparsh_logo.jpg', // Add your Mustela logo URL here
  },
  {
    id: 'brand-m',
    name: 'Minimalist',
    description: 'Derma Care',
    color: '#1f3a93',
    logo: '/uploads/brand-m/minimalist_logo.png', // Add your Mustela logo URL here
  },
  {
    id: 'brand-n',
    name: 'VLCC',
    description: 'Beauty Wellness',
    color: '#1f3a93',
    logo: '/uploads/brand-n/vlcc_logo.png', // Add your Mustela logo URL here
  },
  {
    id: 'brand-o',
    name: 'Philips Avent',
    description: 'Baby Care',
    color: '#1f3a93',
    logo: '/uploads/brand-o/philips_avent_logo.png', // Add your Mustela logo URL here
  },
  {
    id: 'brand-p',
    name: 'Chicco',
    description: 'Baby Care',
    color: '#1f3a93',
    logo: '/uploads/brand-p/chicco_logo.png', // Add your Mustela logo URL here
  }
]

export const defaultFiles: Record<string, CatalogFile[]> = {
  'brand-a': [
    // PDF Catalogs - Add multiple PDFs by increasing the number in id (pdf-a-1, pdf-a-2, etc.)
    {
      id: 'pdf-a-1',
      brandId: 'brand-a',
      type: 'pdf',
      name: 'HealthKart Catalogue.pdf',
      url: '/uploads/brand-a/HealthKart Catalogue.pdf',
    },
    // Uncomment to add more PDFs:
    // {
    //   id: 'pdf-a-2',
    //   brandId: 'brand-a',
    //   type: 'pdf',
    //   name: '2023 Product Catalog',
    //   url: '/uploads/brand-a/catalog-2023.pdf',
    // },
    // {
    //   id: 'pdf-a-3',
    //   brandId: 'brand-a',
    //   type: 'pdf',
    //   name: 'Price List',
    //   url: '/uploads/brand-a/price-list.pdf',
    // },

    // Excel Specifications - Add multiple Excel files
    {
      id: 'excel-a-1',
      brandId: 'brand-a',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-a/specs.xlsx',
    },
    // Uncomment to add more Excel files:
    // {
    //   id: 'excel-a-2',
    //   brandId: 'brand-a',
    //   type: 'excel',
    //   name: 'Pricing Sheet',
    //   url: '/uploads/brand-a/pricing.xlsx',
    // },

    // Image Gallery - Add multiple image files/galleries
    {
      id: 'gallery-a-1',
      brandId: 'brand-a',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-a/gallery.zip',
    },
    // Uncomment to add more image files:
    // {
    //   id: 'gallery-a-2',
    //   brandId: 'brand-a',
    //   type: 'gallery',
    //   name: 'Lifestyle Photos',
    //   url: '/uploads/brand-a/lifestyle.zip',
    // },
  ],
  'brand-b': [
    {
      id: 'pdf-b-1',
      brandId: 'brand-b',
      type: 'pdf',
      name: 'Retail Catalogue (7).pdf',
      url: '/uploads/brand-b/Retail Catalogue (7).pdf',
    },
    {
      id: 'excel-b-1',
      brandId: 'brand-b',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-b/specs.xlsx',
    },
    {
      id: 'gallery-b-1',
      brandId: 'brand-b',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-b/gallery.zip',
    },
  ],
  'brand-c': [
    {
      id: 'pdf-c-1',
      brandId: 'brand-c',
      type: 'pdf',
      name: 'OTC_CATALOGUE price updated_compressed.pdf',
      url: '/uploads/brand-c/OTC_CATALOGUE price updated_compressed.pdf',
    },
    {
      id: 'excel-c-1',
      brandId: 'brand-c',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-c/specs.xlsx',
    },
    {
      id: 'gallery-c-1',
      brandId: 'brand-c',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-c/gallery.zip',
    },
  ],
  'brand-d': [
    {
      id: 'pdf-d-1',
      brandId: 'brand-d',
      type: 'pdf',
      name: 'V6 - Cataloge - C2C (Compressed).pdf',
      url: '/uploads/brand-d/V6 - Cataloge - C2C (Compressed).pdf',
    },
    {
      id: 'pdf-d-2',
      brandId: 'brand-d',
      type: 'pdf',
      name: 'Product Cataloge - 13 Nov 24.pdf',
      url: '/uploads/brand-d/Product Cataloge - 13 Nov 24.pdf'
    },
    {
      id: 'excel-d-1',
      brandId: 'brand-d',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-d/specs.xlsx',
    },
    {
      id: 'gallery-d-1',
      brandId: 'brand-d',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-d/gallery.zip',
    },
  ],
  'brand-e': [
    {
      id: 'pdf-e-1',
      brandId: 'brand-e',
      type: 'pdf',
      name: 'Catalog 2026.pdf',
      url: '/uploads/brand-e/Catalog 2026.pdf',
    },
    {
      id: 'excel-e-1',
      brandId: 'brand-e',
      type: 'excel',
      name: 'New Catalog 2026.xlsx',
      url: '/uploads/brand-e/New Catalog 2026.xlsx',
    },
    {
      id: 'gallery-e-1',
      brandId: 'brand-e',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-e/gallery.zip',
    },
  ],
    'brand-f': [
    {
      id: 'pdf-f-1',
      brandId: 'brand-f',
      type: 'pdf',
      name: 'IFU catalogue 2024.pdf',
      url: '/uploads/brand-f/IFU catalogue 2024.pdf',
    },
    {
      id: 'excel-f-1',
      brandId: 'brand-f',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-f/specs.xlsx',
    },
    {
      id: 'gallery-f-1',
      brandId: 'brand-f',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-f/gallery.zip',
    },
  ],
    'brand-g': [
    {
      id: 'pdf-g-1',
      brandId: 'brand-g',
      type: 'pdf',
      name: 'Ustraa Catalog 2025.pdf',
      url: '/uploads/brand-g/Ustraa Catalog 2025.pdf',
    },
    {
      id: 'excel-g-1',
      brandId: 'brand-g',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-g/specs.xlsx',
    },
    {
      id: 'gallery-g-1',
      brandId: 'brand-g',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-g/gallery.zip',
    },
  ],
    'brand-h': [
    {
      id: 'pdf-h-1',
      brandId: 'brand-h',
      type: 'pdf',
      name: 'abc.pdf',
      url: '/uploads/brand-h/abc.pdf',
    },
    {
      id: 'excel-h-1',
      brandId: 'brand-h',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-h/specs.xlsx',
    },
    {
      id: 'gallery-h-1',
      brandId: 'brand-h',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-h/gallery.zip',
    },
  ],
    'brand-i': [
    {
      id: 'pdf-i-1',
      brandId: 'brand-i',
      type: 'pdf',
      name: 'LUVLAP Catalogue 2025_V4.pdf',
      url: '/uploads/brand-i/LUVLAP Catalogue 2025_V4.pdf',
    },
    {
      id: 'excel-i-1',
      brandId: 'brand-i',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-i/specs.xlsx',
    },
    {
      id: 'gallery-i-1',
      brandId: 'brand-i',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-i/gallery.zip',
    },
  ],
    'brand-j': [
    {
      id: 'pdf-j-1',
      brandId: 'brand-j',
      type: 'pdf',
      name: 'Pigeon Catalogue 2025.pdf',
      url: '/uploads/brand-j/Pigeon Catalogue 2025.pdf',
    },
    {
      id: 'excel-j-1',
      brandId: 'brand-j',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-j/specs.xlsx',
    },
    {
      id: 'gallery-j-1',
      brandId: 'brand-j',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-j/gallery.zip',
    },
  ],
    'brand-k': [
    {
      id: 'pdf-k-1',
      brandId: 'brand-k',
      type: 'pdf',
      name: 'DOC-20251011-WA0009..pdf',
      url: '/uploads/brand-k/DOC-20251011-WA0009..pdf',
    },
    {
      id: 'excel-k-1',
      brandId: 'brand-k',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-k/specs.xlsx',
    },
    {
      id: 'gallery-k-1',
      brandId: 'brand-k',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-k/gallery.zip',
    },
  ],
    'brand-l': [
    {
      id: 'pdf-l-1',
      brandId: 'brand-l',
      type: 'pdf',
      name: '060825_New Main Brochure (1).pdf',
      url: '/uploads/brand-l/060825_New Main Brochure (1).pdf',
    },
    {
      id: 'excel-l-1',
      brandId: 'brand-l',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-l/specs.xlsx',
    },
    {
      id: 'gallery-l-1',
      brandId: 'brand-l',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-l/gallery.zip',
    },
  ],
    'brand-m': [
    {
      id: 'pdf-m-1',
      brandId: 'brand-m',
      type: 'pdf',
      name: 'MINIMALIST PRICE LIST.pdf',
      url: '/uploads/brand-m/MINIMALIST PRICE LIST.pdf',
    },
    {
      id: 'excel-m-1',
      brandId: 'brand-m',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-m/specs.xlsx',
    },
    {
      id: 'gallery-m-1',
      brandId: 'brand-m',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-m/gallery.zip',
    },
  ],
    'brand-n': [
    {
      id: 'pdf-n-1',
      brandId: 'brand-n',
      type: 'pdf',
      name: 'Sales Presenter - Final-2022-cc.pdf',
      url: '/uploads/brand-n/Sales Presenter - Final-2022-cc.pdf',
    },
    {
      id: 'excel-n-1',
      brandId: 'brand-n',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-n/specs.xlsx',
    },
    {
      id: 'gallery-n-1',
      brandId: 'brand-n',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-n/gallery.zip',
    },
  ],
    'brand-o': [
    {
      id: 'pdf-o-1',
      brandId: 'brand-o',
      type: 'pdf',
      name: 'Avent Catalogue-compressed.pdf',
      url: '/uploads/brand-o/Avent Catalogue-compressed.pdf',
    },
    {
      id: 'excel-o-1',
      brandId: 'brand-o',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-o/specs.xlsx',
    },
    {
      id: 'gallery-o-1',
      brandId: 'brand-o',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-o/gallery.zip',
    },
  ],
    'brand-p': [
    {
      id: 'pdf-p-1',
      brandId: 'brand-p',
      type: 'pdf',
      name: 'NSA PDF.pdf',
      url: '/uploads/brand-p/NSA PDF.pdf',
    },
    {
      id: 'pdf-p-2',
      brandId: 'brand-p',
      type: 'pdf',
      name: 'New Doc 01-06-2025 13.52.pdf',
      url: '/uploads/brand-p/New Doc 01-06-2025 13.52.pdf',
    },
    {
      id: 'excel-p-1',
      brandId: 'brand-p',
      type: 'excel',
      name: 'Product Specifications',
      url: '/uploads/brand-p/specs.xlsx',
    },
    {
      id: 'gallery-p-1',
      brandId: 'brand-p',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-p/WhatsApp Image 2026-01-10 at 20.39.19 (2).jpeg',
    },
    {
      id: 'gallery-p-2',
      brandId: 'brand-p',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-p/WhatsApp Image 2026-01-10 at 20.39.19.jpeg',
    },
    {
      id: 'gallery-p-3',
      brandId: 'brand-p',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-p/WhatsApp Image 2026-01-10 at 20.39.20 (1).jpeg',
    },
    {
      id: 'gallery-p-4',
      brandId: 'brand-p',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-p/WhatsApp Image 2026-01-10 at 20.39.20 (2).jpeg',
    },
    {
      id: 'gallery-p-5',
      brandId: 'brand-p',
      type: 'gallery',
      name: 'Product Images',
      url: '/uploads/brand-p/WhatsApp Image 2026-01-10 at 20.39.20.jpeg',
    },
  ]
}
