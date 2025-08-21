# 📸 Slideshow Images Folder

This folder contains images that will be displayed in the slideshow banner at the bottom of the parking fine tracker app.

## 🖼️ How to Add Your Own Images

1. **Place your images in this folder** (`public/images/slideshow/`)
2. **Supported formats**: JPG, PNG, GIF, SVG
3. **Recommended size**: 400x200 pixels (or similar aspect ratio)
4. **File naming**: Use descriptive names like `parking-lot-1.jpg`, `fine-day.png`, etc.

## 📁 Current Images

- `placeholder1.svg` - Parking Adventure #1
- `placeholder2.svg` - Fine Alert!
- `placeholder3.svg` - Freedom Day!
- `placeholder4.svg` - Close Call!

## 🔧 Adding Custom Images

To add your own images to the slideshow:

1. **Add image files** to this folder
2. **Update the component** (optional): Edit `src/components/ImageSlideshow.tsx` and add your images to the `additionalImages` array:

```typescript
const additionalImages = [
  { src: '/images/slideshow/your-image1.jpg', alt: 'Your Image 1' },
  { src: '/images/slideshow/your-image2.png', alt: 'Your Image 2' },
  { src: '/images/slideshow/parking-fail.gif', alt: 'Epic Parking Fail' },
];
```

## 🎨 Image Guidelines

- **Aspect Ratio**: 2:1 (width:height) works best
- **File Size**: Keep under 1MB for better performance
- **Content**: Parking-related, funny, or motivational images work great!
- **Alt Text**: Provide descriptive alt text for accessibility

## 🔄 Auto-Slideshow

The slideshow automatically changes images every 4 seconds. Users can also:
- Click the arrow buttons to navigate manually
- Click the dots to jump to a specific image
- The slideshow will cycle through all available images

## 🚀 Examples of Good Images

- Photos of parking lots
- Funny parking signs
- Memes about parking fines
- Motivational quotes
- Sansar's actual parking adventures!

Enjoy customizing your slideshow! 🚗💸😅
