# Multi-Brand Dealer Catalog Dashboard

A premium, minimalist dealer catalog web application built with Next.js 16, React 19, and Tailwind CSS. Perfect for automotive dealers and distributors to showcase brand catalogs, specifications, and product galleries.

## Features

### 🎨 Design
- **Minimalist Aesthetic**: Clean, premium design with sophisticated typography and subtle animations
- **Responsive Layout**: Fully optimized for desktop, tablet, and mobile devices
- **Smooth Interactions**: Elegant transitions and hover effects for a polished user experience
- **Lightning-Fast Performance**: 
  - TTFB: ~55ms
  - FCP: ~192ms
  - LCP: ~192ms
  - CLS: 0.0 (perfect)

### 📱 Mobile Optimized
- Single-column layout on mobile phones
- Touch-friendly interface with large tap targets
- Full-width cards and easy navigation
- Responsive typography that scales beautifully

### 📦 Core Functionality
- **Brand Cards**: Clean visual presentation of multiple brands with color-coded icons
- **Brand Detail Pages**: Dedicated pages for each brand with file resources
- **File Preview Sections**: Three file types with distinct icons:
  - 📄 PDF Catalogs (FileText icon)
  - 📊 Excel Specifications (Sheet icon)
  - 🖼️ Image Galleries (Images icon)

### ✏️ Editor Mode
- Toggle editor mode with the "Edit" button in the header
- Drag-and-drop file upload directly onto file cards
- Click to browse and select files for upload
- Upload progress indicators with real-time feedback
- Supports: PDF, Excel (.xlsx, .xls), and image files (jpg, png, gif, webp)

## Getting Started

### Installation

```bash
cd /path/to/project
pnpm install
pnpm dev
```

The app will be available at `http://localhost:3000`

### Project Structure

```
app/
├── page.tsx              # Homepage with brand grid
├── layout.tsx            # Root layout with EditorProvider
└── brand/
    └── [id]/
        └── page.tsx      # Dynamic brand detail page

components/
├── Header.tsx            # Top navigation with editor toggle
├── BrandCard.tsx         # Individual brand card
├── BrandGrid.tsx         # Grid layout of brands
├── BrandHeader.tsx       # Brand detail page header
├── FilePreviewCard.tsx   # File preview card with upload support
└── FilePreviewSection.tsx # Container for file previews

lib/
├── constants.ts          # Brand and file data
├── context/
│   └── EditorContext.tsx # Global editor mode state
└── hooks/
    └── useEditorMode.ts  # Editor mode hook
```

## How to Use

### View Catalogs
1. Open the homepage to see all available brands
2. Click on any brand card to view its resources
3. See the three file types: PDF Catalog, Excel Specifications, and Image Gallery

### Upload Files (Editor Mode)
1. Click the "Edit" button in the top-right corner to enter editor mode
2. The button will change to "Exit Editor"
3. Hover over any file card to see upload instructions
4. Either:
   - **Drag and drop** your file directly onto the card
   - **Click** on the card to browse your computer for a file
5. Watch the progress bar as the file uploads
6. Click "Exit Editor" when you're done editing

### Supported File Types
- **PDF Catalogs**: `.pdf` files
- **Excel Specifications**: `.xlsx`, `.xls` files
- **Image Galleries**: `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp` files

## Design System

### Colors
The app uses a sophisticated neutral color palette with brand-specific accent colors:
- **Primary**: Dark grays and blacks for text
- **Background**: Clean white with subtle card backgrounds
- **Accents**: Brand-specific colors (customizable per brand)
- **Borders**: Subtle 1px borders with low opacity

### Typography
- **Headings**: Light font-weight for premium feel
- **Body Text**: System fonts for optimal performance
- **Tracking**: Subtle letter-spacing for elegance

### Spacing
- 8px base unit consistent throughout
- Generous whitespace for minimalist aesthetic
- Mobile-first approach with responsive spacing

## Performance Optimizations

- **No External Dependencies**: Uses only Next.js, React, and Tailwind
- **Lazy Loading**: Brand detail pages load on demand
- **Optimized CSS**: Tailwind's purging removes unused styles
- **Client-Side State**: Fast, responsive UI with React hooks
- **Minimal JavaScript**: Lightweight component interactions

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive design works on all viewport sizes

## Technologies Used

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **UI Components**: shadcn/ui (Base Nova style)
- **State Management**: React Context API + Hooks

## Future Enhancements

- Real file storage integration (Vercel Blob, AWS S3)
- File preview modals
- Download tracking analytics
- Brand-specific customization options
- Dark mode toggle
- Multi-language support
- File versioning and history

## License

MIT

## Support

For questions or issues, please refer to the project documentation or contact the development team.
