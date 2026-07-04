export interface Brand {
  id: string
  name: string
  description: string
  color: string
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
  },
  {
    id: 'brand-b',
    name: 'Plix',
    description: 'Beauty and Wellness',
    color: '#2c3e50',
  },
  {
    id: 'brand-c',
    name: 'Fast&Up and Chic Nutrix',
    description: 'Beauty and Wellness',
    color: '#34495e',
  },
  {
    id: 'brand-d',
    name: 'Mustela',
    description: 'Beauty Cosmetics',
    color: '#1f3a93',
  },
]

export const defaultFiles: Record<string, CatalogFile[]> = {
  'brand-a': [
    {
      id: 'pdf-a',
      brandId: 'brand-a',
      type: 'pdf',
      name: 'Official PDF Catalog',
      url: '/uploads/brand-a/catalog.pdf', // Add your PDF file here
    },
    {
      id: 'excel-a',
      brandId: 'brand-a',
      type: 'excel',
      name: 'Specifications Excel Sheet',
      url: '/uploads/brand-a/specs.xlsx', // Add your Excel file here
    },
    {
      id: 'gallery-a',
      brandId: 'brand-a',
      type: 'gallery',
      name: 'Product Image Gallery',
      url: '/uploads/brand-a/gallery.zip', // Add your gallery/images here
    },
  ],
  'brand-b': [
    {
      id: 'pdf-b',
      brandId: 'brand-b',
      type: 'pdf',
      name: 'Official PDF Catalog',
      url: '/uploads/brand-b/catalog.pdf',
    },
    {
      id: 'excel-b',
      brandId: 'brand-b',
      type: 'excel',
      name: 'Specifications Excel Sheet',
      url: '/uploads/brand-b/specs.xlsx',
    },
    {
      id: 'gallery-b',
      brandId: 'brand-b',
      type: 'gallery',
      name: 'Product Image Gallery',
      url: '/uploads/brand-b/gallery.zip',
    },
  ],
  'brand-c': [
    {
      id: 'pdf-c',
      brandId: 'brand-c',
      type: 'pdf',
      name: 'Official PDF Catalog',
      url: '/uploads/brand-c/catalog.pdf',
    },
    {
      id: 'excel-c',
      brandId: 'brand-c',
      type: 'excel',
      name: 'Specifications Excel Sheet',
      url: '/uploads/brand-c/specs.xlsx',
    },
    {
      id: 'gallery-c',
      brandId: 'brand-c',
      type: 'gallery',
      name: 'Product Image Gallery',
      url: '/uploads/brand-c/gallery.zip',
    },
  ],
  'brand-d': [
    {
      id: 'pdf-d',
      brandId: 'brand-d',
      type: 'pdf',
      name: 'Official PDF Catalog',
      url: '/uploads/brand-d/catalog.pdf',
    },
    {
      id: 'excel-d',
      brandId: 'brand-d',
      type: 'excel',
      name: 'Specifications Excel Sheet',
      url: '/uploads/brand-d/specs.xlsx',
    },
    {
      id: 'gallery-d',
      brandId: 'brand-d',
      type: 'gallery',
      name: 'Product Image Gallery',
      url: '/uploads/brand-d/gallery.zip',
    },
  ],
}
