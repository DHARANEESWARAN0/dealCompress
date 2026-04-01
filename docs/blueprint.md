# **App Name**: DealCompass

## Core Features:

- User Authentication: Secure user authentication using Google Sign-In and Email/Password, with user profiles stored in Firestore.
- Price Comparison Module: Compare prices for products across online and offline stores (Amazon, Flipkart, Croma, Reliance Digital) using mock APIs.
- Travel Comparison: Compare prices for flights, trains, and buses using mock APIs (Skyscanner/RedBus style data).
- Ride & Service Comparison: Compare ride prices (Uber, Rapido, Ola) using mock API data and display a map preview.
- Trending Deals Carousel: Display trending deals in a carousel format on the home page.
- AI Recommendation Tool: Provide 'Best time to buy' recommendations using the OpenAI API. This feature should function as a tool which uses reasoning to incorporate additional data.
- Firestore Integration: Store user data, saved deals, and search logs in Firestore collections (`users`, `favorites`, `search_logs`).

## Style Guidelines:

- Primary color: Bright blue (#2563eb) for a modern and trustworthy feel.
- Background color: Very light blue (#E6F0FB), almost white, creating a clean, uncluttered backdrop.
- Accent color: Orange (#f97316) for highlighting important CTAs and best deal tags.
- Font: 'Inter', a grotesque-style sans-serif, is recommended for both headlines and body text, providing a modern, machined, objective look.
- Maintain a minimal, responsive layout using TailwindCSS for mobile-friendliness.
- Use GSAP or Framer Motion for smooth page transitions, hover effects, and carousel animations.
- Incorporate modern and intuitive icons to enhance user experience and visual appeal.