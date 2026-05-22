// Format currency: 1999 → "$19.99"
export const formatPrice = (cents) => {
  return `$${(cents / 100).toFixed(2)}`;
};

// Format delivery time: 30 → "30 min"
export const formatDeliveryTime = (minutes) => {
  if (minutes >= 60) {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
  }
  return `${minutes} min`;
};

// Format rating: 4.5 → "4.5"
export const formatRating = (rating) => {
  return parseFloat(rating).toFixed(1);
};

// Truncate long text: "Very long restaurant name here" → "Very long re..."
export const truncate = (text, maxLength = 30) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};