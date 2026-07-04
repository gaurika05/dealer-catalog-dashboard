# File Management Guide

This guide explains how to add, update, and manage files (PDFs, Excel sheets, images) for each brand in your dealer catalog.

## File Structure

All files are stored in the `/public/uploads/` directory, organized by brand:

```
public/uploads/
├── brand-a/          # HealthKart files
│   ├── catalog.pdf
│   ├── specs.xlsx
│   └── gallery.zip
├── brand-b/          # Plix files
│   ├── catalog.pdf
│   ├── specs.xlsx
│   └── gallery.zip
├── brand-c/          # Fast&Up and Chic Nutrix files
│   ├── catalog.pdf
│   ├── specs.xlsx
│   └── gallery.zip
└── brand-d/          # Mustela files
    ├── catalog.pdf
    ├── specs.xlsx
    └── gallery.zip
```

## How to Add Files

### Step 1: Add Your Files to GitHub

Navigate to your GitHub repository and:
1. Go to `public/uploads/brand-x/` (where x is the brand you want to update)
2. Upload your files:
   - `catalog.pdf` - Official product catalog
   - `specs.xlsx` - Technical specifications
   - `gallery.zip` - Product images (can also be individual images)

### Step 2: Update the Constants File

Edit `/lib/constants.ts` and update the file URLs for the brand:

```typescript
'brand-a': [
  {
    id: 'pdf-a',
    brandId: 'brand-a',
    type: 'pdf',
    name: 'Official PDF Catalog',
    url: '/uploads/brand-a/catalog.pdf',  // ← Update this URL
  },
  {
    id: 'excel-a',
    brandId: 'brand-a',
    type: 'excel',
    name: 'Specifications Excel Sheet',
    url: '/uploads/brand-a/specs.xlsx',   // ← Update this URL
  },
  {
    id: 'gallery-a',
    brandId: 'brand-a',
    type: 'gallery',
    name: 'Product Image Gallery',
    url: '/uploads/brand-a/gallery.zip',  // ← Update this URL
  },
]
```

### Step 3: Commit and Push

1. Commit the changes: `git add . && git commit -m "Add files for Brand A"`
2. Push to GitHub: `git push`
3. Vercel auto-deploys your changes
4. Files appear on your live site within seconds

## File Naming Convention

Use consistent naming for easy management:
- **PDFs**: `catalog.pdf`, `brochure.pdf`, `guide.pdf`
- **Excel**: `specs.xlsx`, `pricing.xlsx`, `inventory.xlsx`
- **Images/Gallery**: `gallery.zip` (zipped images), or individual files like `product-1.jpg`

## Updating Existing Files

### To Replace a File:

1. Delete the old file from GitHub
2. Upload the new file with the **same filename**
3. No code changes needed - the system uses the same URL
4. Changes deploy automatically

### To Change the File Name:

1. Upload the new file to `/public/uploads/brand-x/`
2. Update the URL in `/lib/constants.ts`
3. Commit and push
4. Your site updates automatically

## File Size Limits

- **PDFs**: Up to 50MB recommended
- **Excel**: Up to 10MB recommended
- **Images/ZIP**: Up to 100MB recommended
- All files must be less than 512MB (Vercel limit)

## File Access

Once uploaded:
- PDFs automatically open in the browser when "View" is clicked
- Excel and ZIP files download automatically
- Image galleries can be viewed in-browser or downloaded

## Example: Adding a New Brand

1. Create a new folder: `public/uploads/new-brand-id/`
2. Add your files to that folder
3. Update `lib/constants.ts` to include the new brand and file paths
4. Commit and push to GitHub
5. Your new brand appears on the dashboard

## Troubleshooting

### Files Not Showing?
- Check that the URL in `lib/constants.ts` matches the file path exactly
- Verify the file exists in GitHub's `/public/uploads/` folder
- Clear your browser cache (Ctrl+Shift+Del) and refresh

### File Not Downloading?
- Check the file format matches the `type` field (pdf, excel, gallery)
- Verify the file isn't corrupted by downloading from GitHub directly

### Changes Not Reflecting?
- Wait 2-3 minutes for Vercel to redeploy
- Check the GitHub Actions tab to see deployment status
- Clear browser cache if needed

## Summary

**Add files → Update constants.ts → Push to GitHub → Auto-deploys to live site**

That's it! Files persist permanently and are accessible to all users.
