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
    name: 'Luxury Motors',
    description: 'Premium automotive excellence',
    color: '#1a1a1a',
  },
  {
    id: 'brand-b',
    name: 'Elite Drive',
    description: 'Performance and sophistication',
    color: '#2c3e50',
  },
  {
    id: 'brand-c',
    name: 'Pinnacle Auto',
    description: 'Innovation meets heritage',
    color: '#34495e',
  },
  {
    id: 'brand-d',
    name: 'Velocity',
    description: 'Speed and precision engineered',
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
    },
    {
      id: 'excel-a',
      brandId: 'brand-a',
      type: 'excel',
      name: 'Specifications Excel Sheet',
    },
    {
      id: 'gallery-a',
      brandId: 'brand-a',
      type: 'gallery',
      name: 'Product Image Gallery',
    },
  ],
  'brand-b': [
    {
      id: 'pdf-b',
      brandId: 'brand-b',
      type: 'pdf',
      name: 'Official PDF Catalog',
    },
    {
      id: 'excel-b',
      brandId: 'brand-b',
      type: 'excel',
      name: 'Specifications Excel Sheet',
    },
    {
      id: 'gallery-b',
      brandId: 'brand-b',
      type: 'gallery',
      name: 'Product Image Gallery',
    },
  ],
  'brand-c': [
    {
      id: 'pdf-c',
      brandId: 'brand-c',
      type: 'pdf',
      name: 'Official PDF Catalog',
    },
    {
      id: 'excel-c',
      brandId: 'brand-c',
      type: 'excel',
      name: 'Specifications Excel Sheet',
    },
    {
      id: 'gallery-c',
      brandId: 'brand-c',
      type: 'gallery',
      name: 'Product Image Gallery',
    },
  ],
  'brand-d': [
    {
      id: 'pdf-d',
      brandId: 'brand-d',
      type: 'pdf',
      name: 'Official PDF Catalog',
    },
    {
      id: 'excel-d',
      brandId: 'brand-d',
      type: 'excel',
      name: 'Specifications Excel Sheet',
    },
    {
      id: 'gallery-d',
      brandId: 'brand-d',
      type: 'gallery',
      name: 'Product Image Gallery',
    },
  ],
}
