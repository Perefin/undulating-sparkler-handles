# Undulating Sparkler Handle Shop

A premium e-commerce website featuring handcrafted sparkler handles with a modern, accessible design system.

## 🎨 Design System Features

### Brand Identity
- **Theme**: "Undulating Sparkler" - Celebrating special moments with elegant, flowing designs
- **Color Palette**: Vibrant purples, blues, and golds with dynamic gradients
- **Typography**: Elegant serif headings (Playfair Display) paired with clean sans-serif body text (Inter)
- **Animations**: Subtle undulating effects and sparkler particle animations

### Design Tokens
- Comprehensive CSS custom properties for colors, typography, spacing, and shadows
- Consistent spacing scale (4px base unit)
- Semantic color system with accessibility in mind
- Responsive breakpoints for mobile, tablet, and desktop

### Component Library
- Buttons (Primary, Secondary, Ghost) with ripple effects
- Product cards with hover states and badges
- Navigation with mobile hamburger menu
- Shopping cart with slide-out sidebar
- Form elements with proper validation states

## 🌐 Pages

### 1. Homepage (`index.html`)
- Hero section with animated sparkler effects
- Featured product grid
- Feature highlights
- About section
- Responsive navigation

### 2. Product Detail (`product-detail.html`)
- Image gallery with thumbnail navigation
- Product information and specifications
- Customer reviews and ratings
- Related products
- Quantity selector and add to cart

### 3. Checkout (`checkout.html`)
- Multi-step checkout process
- Contact and shipping forms
- Payment method selection
- Order summary with real-time calculations
- Security badges and trust indicators

## ✨ Key Features

### Accessibility
- Semantic HTML5 structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Skip links for screen readers
- High contrast ratios (WCAG AA compliant)
- Focus outlines and indicators

### Responsive Design
- Mobile-first approach
- Fluid typography using clamp()
- Flexible grid layouts
- Touch-friendly interaction areas
- Optimized images with lazy loading

### Micro-interactions
- Button ripple effects
- Smooth hover states
- Loading animations
- Cart feedback notifications
- Scroll-triggered animations
- Sparkler particle effects

### Shopping Experience
- Functional shopping cart with localStorage
- Product quantity management
- Real-time price calculations
- Multiple payment options
- Order confirmation flow

## 🛠 Technologies Used

### Frontend
- **HTML5**: Semantic markup and accessibility features
- **CSS3**: Custom properties, Grid, Flexbox, animations
- **Vanilla JavaScript**: No framework dependencies
- **Google Fonts**: Playfair Display and Inter

### Design Patterns
- **CSS Custom Properties**: Design token system
- **BEM-like naming**: Consistent CSS class structure
- **Progressive Enhancement**: Works without JavaScript
- **Component-based architecture**: Reusable UI patterns

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🎯 Performance Considerations

- Lazy loading for images
- Optimized animations using CSS transforms
- Efficient JavaScript event delegation
- Minimal external dependencies
- Semantic HTML for better SEO

## 🔧 Development

### Local Development
```bash
# Start development server
python3 -m http.server 8000

# Open in browser
http://localhost:8000
```

### File Structure
```
├── index.html              # Homepage
├── product-detail.html      # Product detail page
├── checkout.html           # Checkout page
├── css/
│   └── styles.css          # Main stylesheet with design system
├── js/
│   └── script.js           # Interactive functionality
└── .gitignore              # Version control exclusions
```

## 🎨 Design System Architecture

### Color System
- **Primary**: Purple gradient theme (Undulating Sparkler)
- **Secondary**: Blue accents
- **Accent**: Gold highlights
- **Neutral**: Gray scale for text and backgrounds
- **Semantic**: Success, warning, error colors

### Typography Scale
- Uses CSS clamp() for fluid typography
- Consistent line heights for readability
- Font weights from 300-700 for hierarchy

### Spacing System
- 4px base unit for consistency
- Scale from 4px to 128px
- Applied to margins, padding, and gaps

## ✅ Accessibility Checklist

- [x] Semantic HTML5 elements
- [x] ARIA labels and roles
- [x] Keyboard navigation
- [x] Focus management
- [x] Color contrast ratios
- [x] Screen reader support
- [x] Touch targets (44px minimum)
- [x] Skip links
- [x] Form labels and descriptions

## 🚀 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

This project is for demonstration purposes showcasing modern web development practices and design system implementation.