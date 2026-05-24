import api from './api';

// Simulates fetching restaurants list
export const getRestaurants = async () => {
  return [
    {
      id: "1",
      name: "Burger Joint",
      cuisine: "American · Burgers",
      image: "https://picsum.photos/seed/10/400/300",
      rating: "4.5",
      time: "15-25",
      delivery: "Free delivery",
      isPopular: true,
    },
    {
      id: "2",
      name: "Pizza Paradise",
      cuisine: "Italian · Pizza",
      image: "https://picsum.photos/seed/11/400/300",
      rating: "4.2",
      time: "20-30",
      delivery: "$1.99 delivery",
      isPopular: true,
    },
    {
      id: "3",
      name: "Sushi Master",
      cuisine: "Japanese · Ramen",
      image: "https://picsum.photos/seed/12/400/300",
      rating: "4.8",
      time: "30-45",
      delivery: "$2.99 delivery",
      isPopular: true,
    },
    {
      id: "4",
      name: "Taco Express",
      cuisine: "Mexican · Tacos",
      image: "https://picsum.photos/seed/13/400/300",
      rating: "4.0",
      time: "10-20",
      delivery: "Free delivery",
      isPopular: false,
    },
    {
      id: "5",
      name: "Green Bowl",
      cuisine: "Healthy · Salads",
      image: "https://picsum.photos/seed/14/400/300",
      rating: "4.6",
      time: "15-30",
      delivery: "$0.99 delivery",
      isPopular: false,
    }
  ];
};

// Simulates fetching featured restaurants
export const getFeatured = async () => {
  return [
    {
      id: "1",
      name: "Burger Joint",
      image: "https://picsum.photos/seed/20/400/300",
      rating: "4.5",
      time: "15-25",
    },
    {
      id: "2",
      name: "Pizza Paradise",
      image: "https://picsum.photos/seed/21/400/300",
      rating: "4.2",
      time: "20-30",
    },
    {
      id: "3",
      name: "Sushi Master",
      image: "https://picsum.photos/seed/22/400/300",
      rating: "4.8",
      time: "30-45",
    },
    {
      id: "4",
      name: "Taco Express",
      image: "https://picsum.photos/seed/23/400/300",
      rating: "4.0",
      time: "10-20",
    }
  ];
};

// Simulates fetching a single restaurant's dishes
export const getDishes = async (restaurantId) => {
  return [
    {
      id: "1",
      name: "Margherita DOC",
      price: 1695,
      image: "https://picsum.photos/seed/30/400/300",
      description: "Fresh mozzarella, tomato sauce, basil, and olive oil.",
      rating: "4.8",
      isPopular: true,
    },
    {
      id: "2",
      name: "Spicy Sopressata",
      price: 1895,
      image: "https://picsum.photos/seed/31/400/300",
      description: "Tomato sauce, mozzarella, spicy sopressata, chili flakes.",
      rating: "4.6",
      isPopular: false,
    },
    {
      id: "3",
      name: "Tiramisu Cup",
      price: 895,
      image: "https://picsum.photos/seed/32/400/300",
      description: "Classic Italian dessert with espresso and mascarpone.",
      rating: "4.9",
      isPopular: false,
    },
    {
      id: "4",
      name: "Caesar Salad",
      price: 1295,
      image: "https://picsum.photos/seed/33/400/300",
      description: "Romaine lettuce, croutons, parmesan cheese, and Caesar dressing.",
      rating: "4.2",
      isPopular: false,
    },
    {
      id: "5",
      name: "Garlic Bread",
      price: 495,
      image: "https://picsum.photos/seed/34/400/300",
      description: "Toasted bread with garlic butter and herbs.",
      rating: "4.5",
      isPopular: false,
    },
    {
      id: "6",
      name: "Penne Arrabbiata",
      price: 1395,
      image: "https://picsum.photos/seed/35/400/300",
      description: "Penne pasta in a spicy tomato sauce.",
      rating: "4.4",
      isPopular: false,
    }
  ];
};