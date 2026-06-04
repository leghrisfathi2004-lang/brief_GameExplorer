const API_KEY = import.meta.env.VITE_RAWG_API_KEY;
const BASE = "https://api.rawg.io/api";
 
async function request(endpoint, params = {}) {
  const url = new URL(`${BASE}${endpoint}`);
  url.searchParams.set("key", API_KEY);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, v);
  });

  const res = await fetch(url);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export function fetchGames({ page = 1, pageSize = 8, search, genres, ordering } = {}) {
  return request("/games", { page, page_size: pageSize, search, genres, ordering });
}

export function fetchTrendingGames() {
  return request("/games", { ordering: "-rating", page_size: 6 });
}

export function fetchGameDetail(id) {
  return request(`/games/${id}`);
}

export function fetchGameDevelopers(id) {
  return request(`/games/${id}/development-team`);
}

export function fetchGenres() {
  return request("/genres");
}

export function fetchCreators({ page = 1, pageSize = 8 } = {}) {
  return request("/creators", { page, page_size: pageSize });
}

export function fetchCreatorDetail(id) {
  return request(`/creators/${id}`);
}
