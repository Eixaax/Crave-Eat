import api from './api';

// We use JSONPlaceholder as a mock backend.
// In a real app these endpoints would be your actual API.
// The shape of data gets transformed in each function.

// Simulates fetching restaurants list
export const getRestaurants = async () => {
  // Using /users endpoint and mapping to restaurant shape
  const response = await api.get('/users');

  return response.data.map((user, index) => ({
    id:       String(user.id),
    name:     user.company.name,
    cuisine:  ['Italian · Pizza', 'Japanese · Ramen', 'American · Burgers',
               'Mexican · Tacos', 'Healthy · Salads'][index % 5],
    image:    `https://picsum.photos/seed/${user.id + 10}/400/300`,
    rating:   (4.0 + Math.random()).toFixed(1),
    time:     `${15 + (index * 5) % 25}-${25 + (index * 5) % 25}`,
    delivery: index % 3 === 0 ? 'Free delivery' : `$${(1.99 + index * 0.5).toFixed(2)} delivery`,
    isPopular: index < 3,
  }));
};

// Simulates fetching featured restaurants
export const getFeatured = async () => {
  const response = await api.get('/users?_limit=4');

  return response.data.map((user) => ({
    id:     String(user.id),
    name:   user.company.name,
    image:  `https://picsum.photos/seed/${user.id + 20}/400/300`,
    rating: (4.0 + Math.random()).toFixed(1),
    time:   `${15 + user.id * 3}-${25 + user.id * 3}`,
  }));
};

// Simulates fetching a single restaurant's dishes
export const getDishes = async (restaurantId) => {
  const response = await api.get(`/posts?userId=${restaurantId}&_limit=6`);

  return response.data.map((post, index) => ({
    id:          String(post.id),
    name:        ['Margherita DOC', 'Spicy Sopressata', 'Tiramisu Cup',
                  'Caesar Salad', 'Garlic Bread', 'Penne Arrabbiata'][index % 6],
    price:       [1695, 1895, 895, 1295, 495, 1395][index % 6],
    image:       `https://picsum.photos/seed/${post.id + 30}/400/300`,
    description: post.body.slice(0, 80) + '...',
    rating:      (4.0 + Math.random()).toFixed(1),
    isPopular:   index === 0,
  }));
};