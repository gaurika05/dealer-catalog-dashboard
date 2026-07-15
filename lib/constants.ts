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
    logo: '/uploads/brand-a/healthkart_logo.png', // Add your HealthKart logo URL here
  },
  {
    id: 'brand-b',
    name: 'Plix',
    description: 'Beauty and Wellness',
    color: '#2c3e50',
    logo: '/uploads/brand-b/plix_logo.png', // Add your Plix logo URL here
  },
  {
    id: 'brand-c',
    name: 'Fast&Up and Chic Nutrix',
    description: 'Beauty and Wellness',
    color: '#34495e',
    logo: '/uploads/brand-c/fast_up_logo.webp', // Add your Fast&Up logo URL here
  },
  {
    id: 'brand-d',
    name: 'Mustela',
    description: 'Beauty Cosmetics',
    color: '#1f3a93',
    logo: '/uploads/brand-d/mustela_logo.png', // Add your Mustela logo URL here
  },
  {
    id: 'brand-e',
    name: 'Whimsy',
    description: 'Teenage Beauty Cosmetics',
    color: '#1f3a93',
    logo: '/uploads/brand-e/whimsy_logo.jpeg', // Add your Mustela logo URL here
  },
  {
    id: 'brand-f',
    name: 'Mee Mee',
    description: 'Baby Care',
    color: '#1f3a93',
    logo: '/uploads/brand-f/mee_mee_logo.jpeg', // Add your Mustela logo URL here
  },
  {
    id: 'brand-g',
    name: 'Skillmatics',
    description: 'STEM Toys',
    color: '#1f3a93',
    logo: '/uploads/brand-d/skillmatics_logo.png', // Add your Mustela logo URL here
  },
  {
    id: 'brand-h',
    name: 'Kriiddaank',
    description: 'Disney Toys',
    color: '#1f3a93',
    logo: '/uploads/brand-h/kriiddaank_logo.png', // Add your Mustela logo URL here
  },
  {
    id: 'brand-i',
    name: 'LUVLAP',
    description: 'Baby Care',
    color: '#1f3a93',
    logo: '/uploads/brand-i/luvlap_logo.png', // Add your Mustela logo URL here
  }
  // {
  //   id: 'brand-j',
  //   name: '',
  //   description: 'Beauty Cosmetics',
  //   color: '#1f3a93',
  //   logo: '/uploads/brand-d/mustela_logo.png', // Add your Mustela logo URL here
  // },
  // {
  //   id: 'brand-k',
  //   name: 'Mustela',
  //   description: 'Beauty Cosmetics',
  //   color: '#1f3a93',
  //   logo: '/uploads/brand-d/mustela_logo.png', // Add your Mustela logo URL here
  // },
  // {
  //   id: 'brand-l',
  //   name: 'Mustela',
  //   description: 'Beauty Cosmetics',
  //   color: '#1f3a93',
  //   logo: '/uploads/brand-d/mustela_logo.png', // Add your Mustela logo URL here
  // }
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
      name: 'Mustela- Catalogue.pdf',
      url: '/uploads/brand-d/Mustela- Catalogue.pdf',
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
      name: 'Product Specifications',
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
      name: 'a_bc.pdf',
      url: '/uploads/brand-g/abc.pdf',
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
      name: 'Kriiddaank Catalogue 2024-25-2_240419_180050.pdf',
      url: '/uploads/brand-h/Kriiddaank Catalogue 2024-25-2_240419_180050.pdf',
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
  ]
  //   'brand-j': [
  //   {
  //     id: 'pdf-j-1',
  //     brandId: 'brand-j',
  //     type: 'pdf',
  //     name: '',
  //     url: '/uploads/brand-j/',
  //   },
  //   {
  //     id: 'excel-d-1',
  //     brandId: 'brand-d',
  //     type: 'excel',
  //     name: 'Product Specifications',
  //     url: '/uploads/brand-j/specs.xlsx',
  //   },
  //   {
  //     id: 'gallery-d-1',
  //     brandId: 'brand-j',
  //     type: 'gallery',
  //     name: 'Product Images',
  //     url: '/uploads/brand-j/gallery.zip',
  //   },
  // ],
  //   'brand-k': [
  //   {
  //     id: 'pdf-d-1',
  //     brandId: 'brand-d',
  //     type: 'pdf',
  //     name: 'Mustela- Catalogue.pdf',
  //     url: '/uploads/brand-d/Mustela- Catalogue.pdf',
  //   },
  //   {
  //     id: 'excel-d-1',
  //     brandId: 'brand-d',
  //     type: 'excel',
  //     name: 'Product Specifications',
  //     url: '/uploads/brand-d/specs.xlsx',
  //   },
  //   {
  //     id: 'gallery-d-1',
  //     brandId: 'brand-d',
  //     type: 'gallery',
  //     name: 'Product Images',
  //     url: '/uploads/brand-d/gallery.zip',
  //   },
  // ],
  //   'brand-l': [
  //   {
  //     id: 'pdf-d-1',
  //     brandId: 'brand-d',
  //     type: 'pdf',
  //     name: 'Mustela- Catalogue.pdf',
  //     url: '/uploads/brand-d/Mustela- Catalogue.pdf',
  //   },
  //   {
  //     id: 'excel-d-1',
  //     brandId: 'brand-d',
  //     type: 'excel',
  //     name: 'Product Specifications',
  //     url: '/uploads/brand-d/specs.xlsx',
  //   },
  //   {
  //     id: 'gallery-d-1',
  //     brandId: 'brand-d',
  //     type: 'gallery',
  //     name: 'Product Images',
  //     url: '/uploads/brand-d/gallery.zip',
  //   },
  // ],
}
