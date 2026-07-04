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
    logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-w8nksBEtXtgPqcNrfPt457pFzhk1K8.png', // Add your HealthKart logo URL here
  },
  {
    id: 'brand-b',
    name: 'Plix',
    description: 'Beauty and Wellness',
    color: '#2c3e50',
    logo: '/uploads/brand-b/logo.png', // Add your Plix logo URL here
  },
  {
    id: 'brand-c',
    name: 'Fast&Up and Chic Nutrix',
    description: 'Beauty and Wellness',
    color: '#34495e',
    logo: '/uploads/brand-c/logo.png', // Add your Fast&Up logo URL here
  },
  {
    id: 'brand-d',
    name: 'Mustela',
    description: 'Beauty Cosmetics',
    color: '#1f3a93',
    logo: '/uploads/brand-d/logo.png', // Add your Mustela logo URL here
  },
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
}
