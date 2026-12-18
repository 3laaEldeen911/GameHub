# GameHub

GameHub is a simple React + Vite project that displays games from the RAWG API. The app includes a home page with featured games, search, game categories, and a game details page.

## Features

- Home page with a featured hero slider
- Upcoming, trending, best seller, and best deal sections
- Search for games by name
- Game details page
- Lazy loading for better performance
- Simple and beginner-friendly React structure

## Tech Stack

- React
- Vite
- React Router DOM
- Tailwind CSS
- Axios
- Swiper
- React Icons

## Project Structure

```text
src/
├── Components/
│   ├── Footer.jsx
│   ├── GameCard.jsx
│   ├── HomePageSections.jsx
│   ├── InputComponent.jsx
│   └── NavBar.jsx
├── Pages/
│   ├── BrowsePage.jsx
│   ├── CartPage.jsx
│   ├── Categories.jsx
│   ├── CheckoutPage.jsx
│   ├── CheckoutSuccessPage.jsx
│   ├── GameDetailsPage.jsx
│   ├── HomePage.jsx
│   ├── PlaceholderPage.jsx
│   └── WishlistPage.jsx
├── api/
│   └── rawg.js
├── assets/
│   ├── G.svg
│   ├── hero.png
│   ├── react.svg
│   └── vite.svg
├── components/
│   └── Toast.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── ShoppingCart.jsx
│   ├── loginPage.jsx
│   └── registerPage.jsx
├── style/
│   └── loginPage.css
├── utils/
│   └── gamePrice.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

## Installation

1. Clone the repository
2. Install dependencies

```bash
npm install
```

3. Run the development server

```bash
npm run dev
```

## Build

To create a production build:

```bash
npm run build
```

## API

This project uses the RAWG API for game data. The current demo keeps its RAWG key in `src/api/rawg.js`, so it is visible in the repository and browser bundle. A production setup should keep the key on a server, not in client-side code.

## Notes

The project is built in a simple way so it is easy to understand and suitable for learning React and Vite.
