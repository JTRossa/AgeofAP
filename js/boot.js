// Chooses between the world map hub and a city.
const q = new URLSearchParams(location.search);
if (q.get('city')) import('./main.js'); else import('./map.js');
