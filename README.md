# LaFa - Natural Soap Shop

A modern, Shopify-inspired e-commerce website for LaFa, specializing in high-quality natural ingredient soaps.

## Features

- 🛍️ **Product Catalog**: Browse a beautiful collection of handcrafted natural soaps
- 🛒 **Shopping Cart**: Add products to cart with quantity management
- 💳 **Checkout Flow**: Complete checkout process with order confirmation
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- 🎨 **Modern UI**: Clean, Shopify-like design with natural/organic theme
- 💾 **Persistent Cart**: Cart data saved in localStorage

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
lafa-soap-shop/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Homepage
│   ├── products/          # Product pages
│   ├── cart/              # Shopping cart page
│   ├── checkout/          # Checkout page
│   └── order-confirmation/ # Order confirmation page
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Footer
│   ├── ProductCard.tsx   # Product card component
│   └── AddToCartButton.tsx # Add to cart button
├── contexts/              # React contexts
│   └── CartContext.tsx   # Shopping cart state management
└── data/                  # Data files
    └── products.ts        # Product data
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React Context** - State management for cart

## Product Collection

LaFa offers 12 unique soap varieties:
- Lavender Dream
- Eucalyptus Mint
- Honey Oat
- Rose Petal
- Charcoal Detox
- Citrus Burst
- Vanilla Bean
- Tea Tree & Aloe
- Coconut Milk
- Jasmine Garden
- Oatmeal & Honey
- Peppermint Twist

Each product includes detailed information about ingredients, benefits, and pricing.

## Build for Production

```bash
npm run build
npm start
```

## License

MIT
