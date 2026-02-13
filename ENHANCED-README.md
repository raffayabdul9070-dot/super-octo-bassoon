# SM Sales - Enhanced React E-Commerce Application

## 🎉 New Features Added

### ✨ What's New

1. **Real Clothing Images**
   - Replaced placeholder SVGs with high-quality clothing images from Unsplash
   - Professional product photography for all 15 products
   - Beautiful dress, top, outerwear, and accessory images

2. **Expanded Product Catalog**
   - Increased from 12 to 15 products
   - Added stock tracking for each item
   - Product tags (New, Chic, Elegant, Bestseller, etc.)
   - Multiple product images for detailed viewing

3. **Landing Page Slider**
   - Auto-rotating dress image slider on the hero section
   - 4 beautiful dress images that rotate every 3 seconds
   - Clickable dots for manual navigation
   - Smooth transitions with Framer Motion animations

4. **Inventory Management Page**
   - Complete inventory tracking system
   - Real-time stock statistics dashboard
   - Filter products by category
   - Search functionality across products
   - Visual indicators for low stock items
   - Professional table layout with product thumbnails

5. **Interactive Hero Elements**
   - "New", "Chic", and "Elegant" badges are now clickable
   - Click any badge to navigate directly to the Inventory page
   - Hover effects for better user feedback

6. **Enhanced Navigation**
   - New "Inventory" link in main navigation
   - Easy access to inventory management

## 📦 Product Data Structure

Each product now includes:
```javascript
{
  id: Number,
  name: String,
  category: String,
  price: Number,
  image: String (Unsplash URL),
  images: Array (Multiple product images),
  description: String,
  sizes: Array,
  stock: Number (NEW!),
  tags: Array (NEW!)
}
```

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

## 📱 Features Overview

### Home Page
- Hero section with rotating dress slider
- Clickable "New", "Chic", "Elegant" badges → Navigate to Inventory
- Featured products showcase
- Customer testimonials
- Newsletter signup

### Shop Page
- Browse all 15 products
- Add items to cart with size selection
- Product filtering by category
- Responsive grid layout

### Inventory Page (NEW!)
- Dashboard with 4 key metrics:
  - Total Products
  - Items in Stock
  - Total Inventory Value
  - Low Stock Alerts
- Advanced filtering:
  - Search by name or category
  - Filter by category (All, Dresses, Tops, Outerwear, Skirts, Pants)
- Comprehensive product table showing:
  - Product thumbnail
  - Name and category
  - Price and stock levels
  - Status badges (In Stock/Out of Stock)
  - Product tags
  - Quick view action button
- Visual indicators for low stock items (highlighted rows)

### Product Detail
- Large product images
- Detailed descriptions
- Size selection
- Add to cart functionality
- Price display

### Shopping Cart
- View cart items
- Adjust quantities
- Remove items
- Calculate totals
- Checkout button

## 🎨 Design Features

- **Color Scheme**: Warm, elegant palette
  - Primary: #2C1810 (Rich Brown)
  - Accent: #D4AF37 (Gold)
  - Light: #F5F1E8 (Cream)
  - Rose: #E8C4B8 (Soft Pink)

- **Typography**:
  - Headers: Playfair Display (Serif)
  - Body: Montserrat (Sans-serif)

- **Animations**:
  - Framer Motion for smooth transitions
  - Parallax scrolling effects
  - Hover animations
  - Loading states

## 🛠️ Technologies Used

- **React 18**: Modern React with hooks
- **Framer Motion**: Advanced animations
- **CSS3**: Custom styling with CSS variables
- **Responsive Design**: Mobile-first approach

## 📋 Product Categories

1. **Dresses** (6 items)
   - Silk Evening Gown
   - Linen Summer Dress
   - Knit Sweater Dress
   - Velvet Cocktail Dress
   - Cotton Shirt Dress
   - Floral Maxi Dress
   - Wrap Dress

2. **Tops** (2 items)
   - Cashmere Cardigan
   - Silk Blouse

3. **Outerwear** (4 items)
   - Tailored Blazer
   - Wool Trench Coat
   - Leather Jacket
   - Denim Jacket

4. **Skirts** (1 item)
   - Pleated Midi Skirt

5. **Pants** (1 item)
   - Wide Leg Trousers

## 🎯 Key Interactions

### Landing Page
1. Click the auto-rotating dress images to pause/play
2. Click "New", "Chic", or "Elegant" badges → Go to Inventory
3. Click "Explore Collection" → Go to Shop
4. Click any featured product → View product details

### Inventory Page
1. Use search bar to find products by name
2. Click category filters to narrow results
3. Click "View" button to see product details
4. Monitor stock levels with color-coded badges

### Shopping Flow
1. Browse products in Shop or from Home featured items
2. Click product to view details
3. Select size and add to cart
4. View cart from navigation (shows item count)
5. Adjust quantities or remove items in cart
6. Proceed to checkout

## 📊 Inventory Statistics

The inventory page displays:
- **Total Products**: 15 unique items
- **Total Stock**: Sum of all inventory
- **Total Value**: Calculated inventory worth
- **Low Stock Alerts**: Items with < 15 units

## 🎨 Styling Notes

### Inventory Page Specific Styles
- Modern card-based statistics dashboard
- Professional table design with zebra striping
- Color-coded stock indicators:
  - Green: Normal stock (15+ items)
  - Yellow: Low stock (< 15 items)
  - Red: Out of stock (0 items)
- Responsive layout for mobile devices

### Slider Styles
- Smooth fade transitions between images
- Positioned indicator dots
- Auto-rotation with 3-second intervals
- Manual control via dot navigation

## 🔧 Customization

### Changing Slider Speed
In `HomePage.js`, modify the interval time (currently 3000ms):
```javascript
setInterval(() => {
  setCurrentSlide((prev) => (prev + 1) % dressImages.length);
}, 3000); // Change this value
```

### Adding New Products
Edit `src/data/products.js` and add new product objects with all required fields including stock and tags.

### Modifying Color Scheme
Edit CSS variables in `App.css`:
```css
:root {
  --primary: #2C1810;
  --accent: #D4AF37;
  /* etc. */
}
```

## 📱 Mobile Responsive

- Adaptive grid layouts
- Touch-friendly navigation
- Optimized images for mobile
- Scrollable tables on small screens
- Stacked statistics cards

## 🎭 Animations

- Hero parallax effects
- Scroll-triggered animations
- Product card hover effects
- Page transitions
- Loading states
- Slider transitions

## 🚀 Performance

- Optimized images from Unsplash
- Lazy loading for images
- Efficient React rendering
- CSS animations for smooth performance

## 📄 License

This project is provided as-is for educational and commercial use.

## 🙏 Credits

- Images: Unsplash (free high-quality stock photos)
- Fonts: Google Fonts
- Icons: Unicode/Emoji
- Framework: React
- Animation: Framer Motion

---

**Enjoy your enhanced SM Sales application!** 🛍️✨
