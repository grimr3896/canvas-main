# **App Name**: Canvas & Co.

## Core Features:

- Product Catalog Display: Showcase a collection of fine art canvases, including a detailed view for each product with specifications and variations across Home, Shop, and Product Detail pages.
- Shopping Cart Management: Allow users to add, remove, and update quantities of products in their shopping cart. Display cart contents, apply simulated promotions, and show estimated totals.
- Simulated Multi-Step Checkout: A frontend-only multi-page form to collect contact information, shipping address, shipping method, and payment details, simulating a complete order placement.
- Order Confirmation & Post-Order Guidance: Display a successful order confirmation with a unique simulated order number and provide information on preparation, dispatch, and delivery after checkout.
- AI-Powered Product Recommendation Tool: Suggest complementary canvas products or art materials based on the user's viewed item or cart contents, leveraging an AI tool to understand their artistic needs.

## Style Guidelines:

- Background color: Cream (#F5F0E8), used as the primary warm background for lighter sections, paired with Warm White (#FAF8F4) as a secondary background.
- Primary dark color: Charcoal (#1A1A18), designated for main text, headings, and prominent dark sections like banners or cards.
- Primary accent color: Gold (#B8934A), for interactive elements, labels, borders, highlights, and subtle brand emphasis.
- Secondary accent color: Taupe (#8C7B6E), providing muted accents, body text in lighter sections, and subtle divider elements. Lighter Gold (#D4B077) for prices and hovers.
- Functional colors include a warning/error red (#C0392B) for validation, and a success green (#2E7D52) for 'Added' confirmations.
- Display and heading font: 'Cormorant Garamond' (serif), in weights 300, 400, and 600, including italic variants. Note: currently only Google Fonts are supported.
- Body copy, navigation, labels, and buttons font: 'Lato' (sans-serif), in weights 300, 400, and 700. Note: currently only Google Fonts are supported.
- All numerical prices and totals will consistently be displayed using the Kenyan Shillings (KSh) currency symbol and format.
- Custom mouse cursor designed as a gold circle expanding to a ring on interactive elements. Icons include decorative emoji for payment methods, and an animated checkmark for order confirmation.
- Structured layouts utilizing a responsive two-column CSS grid system (e.g., hero, product detail, cart). Content sections employ a max-width and consistent horizontal padding (e.g., 80px) for an elegant, professional presentation. Sticky navigation and filter bars maintain context.
- Smooth, cinematic page transitions are achieved using a full-screen charcoal overlay that slides up. Content in sections beyond the hero area will utilize a staggered scroll-reveal system driven by `IntersectionObserver`. Key interactive elements like buttons and product cards will feature subtle hover effects and dynamic animations (e.g., product card scaling, navigation underline slides).