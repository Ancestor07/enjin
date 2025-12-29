// data/mockData.js
export const gallery = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    url: `https://placehold.co/400x400/6366f1/ffffff?text=Ride+Photo+${i + 1}`,
    label: `Ride Photo ${i + 1}`,
}));