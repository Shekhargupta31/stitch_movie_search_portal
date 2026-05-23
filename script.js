/**
 * Cinematic Noir Movie Search Portal - Core Logic
 */

// ==========================================================================
// 1. MOCK DATABASE (Fallback when no TMDB API Key is provided)
// ==========================================================================
const MOCK_MOVIES = [
  {
    id: "mock-1",
    title: "Neon Horizon",
    year: "2024",
    release_date: "2024-03-15",
    runtime: "135m",
    genres: ["Sci-Fi", "Thriller", "Action"],
    vote_average: 8.9,
    vote_count: 12402,
    overview: "In a decaying megacity where memories can be bought and sold, a disillusioned detective discovers a fragment of his own forgotten past hidden within a high-stakes conspiracy. As the lines between artificial reality and truth blur, he must navigate a labyrinth of corporate espionage and technological betrayal to reclaim his identity before it's erased forever.",
    poster_path: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&auto=format&fit=crop&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=1200&auto=format&fit=crop&q=80",
    cast: [
      { name: "Elena Vance", character: "Aria Sterling", profile_path: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80" },
      { name: "Marcus Chen", character: "Detective Kael", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" },
      { name: "Sophia Thorne", character: "The Oracle", profile_path: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80" },
      { name: "Julian Drax", character: "Director", profile_path: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80" }
    ],
    trailer_id: "dQw4w9WgXcQ", // RickRoll as sample, or other public trailers
    reviews: [
      { author: "Oliver Bennet", content: "A masterpiece of visual storytelling. The cinematography in the second act is genuinely breathtaking. Neon Horizon doesn't just ask questions about identity; it forces you to live them. Easily the best sci-fi film of the decade.", rating: 5, date: "2 days ago" },
      { author: "Sarah Jenkins", content: "Strong performances all around, especially from Elena Vance. The pacing is a bit slow in the middle, but the payoff is well worth the wait. It’s rare to see a film with this much philosophical depth today.", rating: 4, date: "1 week ago" }
    ]
  },
  {
    id: "mock-2",
    title: "Dune: Prophecy",
    year: "2024",
    release_date: "2024-02-28",
    runtime: "166m",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    vote_average: 8.7,
    vote_count: 8520,
    overview: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future only he can foresee.",
    poster_path: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=500&auto=format&fit=crop&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1547234935-80c7145ec969?w=1200&auto=format&fit=crop&q=80",
    cast: [
      { name: "Timothée Chalamet", character: "Paul Atreides", profile_path: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80" },
      { name: "Zendaya", character: "Chani", profile_path: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80" },
      { name: "Rebecca Ferguson", character: "Lady Jessica", profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" }
    ],
    trailer_id: "Way9Dexny3w",
    reviews: [
      { author: "ArrakisFan", content: "Absolutely stellar adaptation. Denis Villeneuve is a master of scale. The sound design shook the entire cinema seat. Flawless.", rating: 5, date: "3 weeks ago" }
    ]
  },
  {
    id: "mock-3",
    title: "Interstellar",
    year: "2014",
    release_date: "2014-11-07",
    runtime: "169m",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    vote_average: 8.6,
    vote_count: 32410,
    overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
    poster_path: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&auto=format&fit=crop&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200&auto=format&fit=crop&q=80",
    cast: [
      { name: "Matthew McConaughey", character: "Cooper", profile_path: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150&auto=format&fit=crop&q=80" },
      { name: "Anne Hathaway", character: "Brand", profile_path: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80" },
      { name: "Jessica Chastain", character: "Murph", profile_path: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80" }
    ],
    trailer_id: "zSWdZVtXT7U",
    reviews: [
      { author: "CosmoNerd", content: "Hans Zimmer's pipe organ soundtrack combined with Nolan's space visual elements creates an emotional heavy-hitter. One of the best movies of all time.", rating: 5, date: "1 year ago" }
    ]
  },
  {
    id: "mock-4",
    title: "Oppenheimer",
    year: "2023",
    release_date: "2023-07-21",
    runtime: "180m",
    genres: ["History", "Drama", "Biography"],
    vote_average: 8.5,
    vote_count: 14205,
    overview: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb, illustrating the cost and brilliance of human discovery.",
    poster_path: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=500&auto=format&fit=crop&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=1200&auto=format&fit=crop&q=80",
    cast: [
      { name: "Cillian Murphy", character: "J. Robert Oppenheimer", profile_path: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80" },
      { name: "Emily Blunt", character: "Kitty Oppenheimer", profile_path: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&auto=format&fit=crop&q=80" },
      { name: "Robert Downey Jr.", character: "Lewis Strauss", profile_path: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80" }
    ],
    trailer_id: "uYPbbksJxIg",
    reviews: [
      { author: "CinematicLover", content: "Cillian Murphy acts with his eyes. The Trinity Test scene was a technical marvel with the tension built out of sheer silence. Incredible film.", rating: 5, date: "8 months ago" }
    ]
  },
  {
    id: "mock-5",
    title: "Spider-Man: Across the Spider-Verse",
    year: "2023",
    release_date: "2023-06-02",
    runtime: "140m",
    genres: ["Animation", "Action", "Sci-Fi"],
    vote_average: 8.8,
    vote_count: 10450,
    overview: "After reuniting with Gwen Stacy, Brooklyn's full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
    poster_path: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=500&auto=format&fit=crop&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&auto=format&fit=crop&q=80",
    cast: [
      { name: "Shameik Moore", character: "Miles Morales (voice)", profile_path: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80" },
      { name: "Hailee Steinfeld", character: "Gwen Stacy (voice)", profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" },
      { name: "Oscar Isaac", character: "Miguel O'Hara (voice)", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" }
    ],
    trailer_id: "shW9i6k8McA",
    reviews: [
      { author: "ArtStudent", content: "Every single frame is an art piece. The fusion of comic styles, water colors, and punk aesthetic is groundbreaking. The cliffhanger is painful but the movie is fantastic.", rating: 5, date: "6 months ago" }
    ]
  },
  {
    id: "mock-6",
    title: "Everything Everywhere All at Once",
    year: "2022",
    release_date: "2022-03-25",
    runtime: "139m",
    genres: ["Action", "Sci-Fi", "Comedy"],
    vote_average: 8.4,
    vote_count: 9840,
    overview: "A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save existence by exploring other universes and connecting with the lives she could have led.",
    poster_path: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=500&auto=format&fit=crop&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?w=1200&auto=format&fit=crop&q=80",
    cast: [
      { name: "Michelle Yeoh", character: "Evelyn Wang", profile_path: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80" },
      { name: "Ke Huy Quan", character: "Waymond Wang", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" },
      { name: "Jamie Lee Curtis", character: "Deirdre Beaubeirdre", profile_path: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&auto=format&fit=crop&q=80" }
    ],
    trailer_id: "wxN1T1uxQ2g",
    reviews: [
      { author: "BagelBite", content: "I cried over two animated googly-eye rocks. That tells you everything you need to know. A beautiful, chaotic, philosophical masterpiece.", rating: 5, date: "1 year ago" }
    ]
  },
  {
    id: "mock-7",
    title: "The Dark Knight",
    year: "2008",
    release_date: "2008-07-18",
    runtime: "152m",
    genres: ["Action", "Drama", "Crime"],
    vote_average: 9.0,
    vote_count: 31200,
    overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    poster_path: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&auto=format&fit=crop&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80",
    cast: [
      { name: "Christian Bale", character: "Bruce Wayne / Batman", profile_path: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150&auto=format&fit=crop&q=80" },
      { name: "Heath Ledger", character: "Joker", profile_path: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80" },
      { name: "Gary Oldman", character: "Jim Gordon", profile_path: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80" }
    ],
    trailer_id: "EXeTwQWrcwY",
    reviews: [
      { author: "GothamHero", content: "Heath Ledger's performance is legendary. This is not just a superhero movie; it's a stellar crime thriller that happens to feature Batman.", rating: 5, date: "3 years ago" }
    ]
  },
  {
    id: "mock-8",
    title: "Inception",
    year: "2010",
    release_date: "2010-07-16",
    runtime: "148m",
    genres: ["Sci-Fi", "Action", "Adventure"],
    vote_average: 8.8,
    vote_count: 34500,
    overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project.",
    poster_path: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&auto=format&fit=crop&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&auto=format&fit=crop&q=80",
    cast: [
      { name: "Leonardo DiCaprio", character: "Cobb", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" },
      { name: "Joseph Gordon-Levitt", character: "Arthur", profile_path: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80" },
      { name: "Elliot Page", character: "Ariadne", profile_path: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80" }
    ],
    trailer_id: "YoHD9XEInc0",
    reviews: [
      { author: "DreamWalk", content: "Mind-bending concepts executed with practical visual effects. The hallway rotating fight scene is cinematic history. Nolan's structure keeps you hooked until the very last frame.", rating: 5, date: "2 years ago" }
    ]
  },
  {
    id: "mock-9",
    title: "Blade Runner 2049",
    year: "2017",
    release_date: "2017-10-06",
    runtime: "164m",
    genres: ["Sci-Fi", "Drama", "Mystery"],
    vote_average: 8.1,
    vote_count: 12500,
    overview: "A new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
    poster_path: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&auto=format&fit=crop&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?w=1200&auto=format&fit=crop&q=80",
    cast: [
      { name: "Ryan Gosling", character: "K", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" },
      { name: "Harrison Ford", character: "Rick Deckard", profile_path: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80" },
      { name: "Ana de Armas", character: "Joi", profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" }
    ],
    trailer_id: "gCcx85zLyR4",
    reviews: [
      { author: "Cinephile99", content: "Visually stunning. Roger Deakins' cinematography is outstanding. It handles the legacy of the original Blade Runner with absolute respect.", rating: 5, date: "1 year ago" }
    ]
  },
  {
    id: "mock-10",
    title: "Parasite",
    year: "2019",
    release_date: "2019-05-30",
    runtime: "132m",
    genres: ["Thriller", "Drama", "Comedy"],
    vote_average: 8.5,
    vote_count: 17520,
    overview: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    poster_path: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=500&auto=format&fit=crop&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&auto=format&fit=crop&q=80",
    cast: [
      { name: "Song Kang-ho", character: "Ki-taek", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" },
      { name: "Lee Sun-kyun", character: "Mr. Park", profile_path: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80" },
      { name: "Cho Yeo-jeong", character: "Mrs. Park", profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" }
    ],
    trailer_id: "5xH0HfJH968",
    reviews: [
      { author: "BongJoonHoFan", content: "A thrilling ride that morphs genres halfway through. Incredible commentary on social class structure wrapped in a highly engaging puzzle box of a house.", rating: 5, date: "2 years ago" }
    ]
  }
];

// ==========================================================================
// 2. STATE CONFIGURATION
// ==========================================================================
const state = {
  // Navigation / UI
  activeTab: "home", // "home", "trending", "favorites", "watchlist", "about"
  searchQuery: "",
  selectedGenre: "",
  sortBy: "popularity", // "popularity", "rating", "year"
  currentPage: 1,
  isLoading: false,
  hasMoreResults: true,
  
  // Storage Lists
  favorites: JSON.parse(localStorage.getItem("movies_bro_favorites")) || [],
  watchlist: JSON.parse(localStorage.getItem("movies_bro_watchlist")) || [],
  
  // TMDb API Configuration
  apiKey: localStorage.getItem("movies_bro_tmdb_key") || "",
  
  // Auth state (Mocked)
  user: JSON.parse(localStorage.getItem("movies_bro_user")) || null,
  
  // Dynamic list of active items returned from active search / load
  loadedMovies: [],
  genreMap: {} // Map genre IDs to text for TMDB integration
};

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

// ==========================================================================
// 3. API CLIENT LAYER (Handles fallback logic)
// ==========================================================================
const ApiClient = {
  // Check if live TMDb mode is active
  isLive() {
    return state.apiKey && state.apiKey.trim() !== "";
  },

  // Helper fetch with headers and query parameters
  async fetchLive(endpoint, params = {}) {
    const queryParams = new URLSearchParams({
      api_key: state.apiKey,
      language: "en-US",
      ...params
    });
    
    try {
      const response = await fetch(`${TMDB_BASE_URL}${endpoint}?${queryParams}`);
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("Invalid API Key. Please verify your TMDB key in settings.");
        }
        throw new Error(`API returned HTTP ${response.status}`);
      }
      return await response.json();
    } catch (err) {
      console.error("Live fetch error:", err);
      throw err;
    }
  },

  // Load genres map
  async initGenres() {
    if (this.isLive()) {
      try {
        const data = await this.fetchLive("/genre/movie/list");
        data.genres.forEach(g => {
          state.genreMap[g.id] = g.name;
        });
      } catch (err) {
        console.warn("Failed to load TMDB genres list, using defaults.");
        this.loadMockGenres();
      }
    } else {
      this.loadMockGenres();
    }
  },

  loadMockGenres() {
    state.genreMap = {
      28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy",
      80: "Crime", 99: "Documentary", 18: "Drama", 10751: "Family",
      14: "Fantasy", 36: "History", 27: "Horror", 10402: "Music",
      9648: "Mystery", 10749: "Romance", 878: "Sci-Fi", 53: "Thriller",
      10752: "War", 37: "Western"
    };
  },

  // Fetch movie listings based on current settings
  async fetchMovies(page = 1) {
    if (this.isLive()) {
      let endpoint = "/movie/popular";
      let params = { page };

      if (state.activeTab === "trending") {
        endpoint = "/trending/movie/week";
      } else if (state.searchQuery) {
        endpoint = "/search/movie";
        params.query = state.searchQuery;
        params.include_adult = false;
      }

      const data = await this.fetchLive(endpoint, params);
      
      // Parse results to consistent format
      const formatted = data.results.map(m => ({
        id: m.id,
        title: m.title,
        year: m.release_date ? m.release_date.split("-")[0] : "N/A",
        release_date: m.release_date || "",
        genres: m.genre_ids.map(id => state.genreMap[id] || "Movie"),
        vote_average: parseFloat(m.vote_average.toFixed(1)),
        overview: m.overview || "No overview available.",
        poster_path: m.poster_path ? `${TMDB_IMAGE_BASE}/w500${m.poster_path}` : "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop&q=80",
        backdrop_path: m.backdrop_path ? `${TMDB_IMAGE_BASE}/w1280${m.backdrop_path}` : "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&auto=format&fit=crop&q=80"
      }));

      return {
        results: formatted,
        hasMore: data.page < data.total_pages
      };
    } else {
      // MOCK DATABASE LOGIC
      let list = [...MOCK_MOVIES];

      // Handle search filtering
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        list = list.filter(m => m.title.toLowerCase().includes(query) || m.overview.toLowerCase().includes(query));
      }

      // Handle filters & sorting in mock
      if (state.selectedGenre) {
        list = list.filter(m => m.genres.includes(state.selectedGenre));
      }

      if (state.sortBy === "rating") {
        list.sort((a, b) => b.vote_average - a.vote_average);
      } else if (state.sortBy === "year") {
        list.sort((a, b) => parseInt(b.year) - parseInt(a.year));
      } else {
        // default mock sorting based on list order
      }

      // Mock Pagination (6 items per page)
      const limit = 6;
      const start = (page - 1) * limit;
      const end = start + limit;
      const paginatedResults = list.slice(start, end);

      return {
        results: paginatedResults,
        hasMore: end < list.length
      };
    }
  },

  // Fetch detailed info for modal popup
  async fetchMovieDetails(movieId) {
    if (this.isLive() && !String(movieId).startsWith("mock-")) {
      const data = await this.fetchLive(`/movie/${movieId}`, { append_to_response: "videos,credits,reviews" });
      
      const trailer = data.videos?.results.find(v => v.type === "Trailer" && v.site === "YouTube") || data.videos?.results.find(v => v.site === "YouTube");
      
      return {
        id: data.id,
        title: data.title,
        year: data.release_date ? data.release_date.split("-")[0] : "N/A",
        release_date: data.release_date,
        runtime: data.runtime ? `${data.runtime}m` : "N/A",
        genres: data.genres.map(g => g.name),
        vote_average: parseFloat(data.vote_average.toFixed(1)),
        overview: data.overview || "No plot synopsis is available.",
        poster_path: data.poster_path ? `${TMDB_IMAGE_BASE}/w500${data.poster_path}` : "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop&q=80",
        backdrop_path: data.backdrop_path ? `${TMDB_IMAGE_BASE}/w1280${data.backdrop_path}` : "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&auto=format&fit=crop&q=80",
        cast: data.credits?.cast.slice(0, 4).map(c => ({
          name: c.name,
          character: c.character,
          profile_path: c.profile_path ? `${TMDB_IMAGE_BASE}/w185${c.profile_path}` : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"
        })) || [],
        trailer_id: trailer ? trailer.key : null,
        reviews: data.reviews?.results.slice(0, 2).map(r => ({
          author: r.author,
          content: r.content,
          rating: r.author_details?.rating ? Math.round(r.author_details.rating / 2) : 5,
          date: r.created_at ? new Date(r.created_at).toLocaleDateString() : "some time ago"
        })) || []
      };
    } else {
      // Lookup mock movie
      const found = MOCK_MOVIES.find(m => String(m.id) === String(movieId));
      if (!found) throw new Error("Mock movie details not found.");
      return found;
    }
  },

  // Search suggestions autocomplete list
  async fetchSuggestions(query) {
    if (!query || query.trim() === "") return [];
    if (this.isLive()) {
      try {
        const data = await this.fetchLive("/search/movie", { query, include_adult: false });
        return data.results.slice(0, 5).map(m => ({
          id: m.id,
          title: m.title,
          year: m.release_date ? m.release_date.split("-")[0] : "N/A",
          poster_path: m.poster_path ? `${TMDB_IMAGE_BASE}/w92${m.poster_path}` : "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=92&auto=format&fit=crop"
        }));
      } catch (err) {
        return [];
      }
    } else {
      const q = query.toLowerCase();
      return MOCK_MOVIES.filter(m => m.title.toLowerCase().includes(q))
        .slice(0, 5)
        .map(m => ({
          id: m.id,
          title: m.title,
          year: m.year,
          poster_path: m.poster_path
        }));
    }
  }
};

// ==========================================================================
// 4. DEBOUNCE UTILITY
// ==========================================================================
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ==========================================================================
// 5. DOM ELEMENTS CACHE
// ==========================================================================
const DOM = {
  html: document.documentElement,
  navbar: document.querySelector(".navbar"),
  navLinks: document.querySelectorAll(".navbar-link"),
  searchInput: document.getElementById("search-input"),
  searchWrapper: document.querySelector(".search-wrapper"),
  suggestionsBox: document.getElementById("suggestions-box"),
  voiceSearchBtn: document.getElementById("voice-search-btn"),
  themeToggleBtn: document.getElementById("theme-toggle"),
  themeIcon: document.querySelector("#theme-toggle .material-symbols-outlined"),
  profileBtn: document.getElementById("profile-btn"),
  profileImg: document.querySelector("#profile-btn img"),
  watchlistNavBtn: document.getElementById("watchlist-nav-btn"),
  navbarLogo: document.getElementById("navbar-logo"),
  footerSettingsLink: document.getElementById("footer-settings-link"),
  
  // Hero Container
  heroSection: document.getElementById("hero-section"),
  heroBackdrop: document.getElementById("hero-backdrop"),
  heroTitle: document.getElementById("hero-title"),
  heroMeta: document.getElementById("hero-meta"),
  heroPlot: document.getElementById("hero-plot"),
  heroRatingStar: document.getElementById("hero-rating-star"),
  heroRatingHeart: document.getElementById("hero-rating-heart"),
  heroGenreBadge: document.getElementById("hero-genre-badge"),
  heroPlayBtn: document.getElementById("hero-play-btn"),
  heroWatchlistBtn: document.getElementById("hero-watchlist-btn"),
  
  // Filters & State
  controlsBar: document.getElementById("controls-bar"),
  genreFilter: document.getElementById("genre-filter"),
  sortSelect: document.getElementById("sort-select"),
  activeFiltersBox: document.getElementById("active-filters"),
  
  // Movie List Elements
  gridTitle: document.getElementById("grid-title"),
  movieGrid: document.getElementById("movie-grid"),
  spinner: document.getElementById("spinner"),
  loadMoreBtn: document.getElementById("load-more-btn"),
  paginationContainer: document.getElementById("pagination-container"),
  
  // Modals
  detailsModal: document.getElementById("details-modal"),
  modalCloseBtn: document.getElementById("modal-close-btn"),
  modalBackdropImage: document.getElementById("modal-backdrop-image"),
  modalPoster: document.getElementById("modal-poster"),
  modalTitle: document.getElementById("modal-title"),
  modalMetaYear: document.getElementById("modal-meta-year"),
  modalMetaRuntime: document.getElementById("modal-meta-runtime"),
  modalMetaRating: document.getElementById("modal-meta-rating"),
  modalPlot: document.getElementById("modal-plot"),
  trailerContainer: document.getElementById("trailer-container"),
  modalGenres: document.getElementById("modal-genres"),
  modalCast: document.getElementById("modal-cast"),
  modalReviews: document.getElementById("modal-reviews"),
  
  // Settings Modal
  settingsBtn: document.getElementById("settings-btn"),
  settingsModal: document.getElementById("settings-modal"),
  settingsForm: document.getElementById("settings-form"),
  tmdbKeyInput: document.getElementById("tmdb-key-input"),
  settingsCancel: document.getElementById("settings-cancel"),
  liveBadge: document.getElementById("live-badge"),
  
  // Auth Modal
  authModal: document.getElementById("auth-modal"),
  authForm: document.getElementById("auth-form"),
  usernameInput: document.getElementById("username-input"),
  authCancel: document.getElementById("auth-cancel"),
  
  // About Page
  aboutSection: document.getElementById("about-section")
};

// ==========================================================================
// 6. UI RENDER FUNCTIONS
// ==========================================================================

// Initialize Theme
function initTheme() {
  const savedTheme = localStorage.getItem("movies_bro_theme") || "dark";
  if (savedTheme === "light") {
    DOM.html.classList.remove("dark");
    DOM.html.classList.add("light");
    DOM.themeIcon.textContent = "dark_mode";
  } else {
    DOM.html.classList.add("dark");
    DOM.html.classList.remove("light");
    DOM.themeIcon.textContent = "light_mode";
  }
}

// Toggle Theme
function toggleTheme() {
  if (DOM.html.classList.contains("light")) {
    DOM.html.classList.remove("light");
    DOM.html.classList.add("dark");
    DOM.themeIcon.textContent = "light_mode";
    localStorage.setItem("movies_bro_theme", "dark");
  } else {
    DOM.html.classList.add("light");
    DOM.html.classList.remove("dark");
    DOM.themeIcon.textContent = "dark_mode";
    localStorage.setItem("movies_bro_theme", "light");
  }
}

// Synchronize Settings Modal Status indicators
function updateStatusBadges() {
  if (ApiClient.isLive()) {
    DOM.liveBadge.innerHTML = `<span class="material-symbols-outlined text-xs" style="color: var(--tertiary);">cloud</span> Live TMDb Connected`;
    DOM.liveBadge.style.color = "var(--tertiary)";
  } else {
    DOM.liveBadge.innerHTML = `<span class="material-symbols-outlined text-xs">cloud_off</span> Mock Sandbox Mode`;
    DOM.liveBadge.style.color = "var(--secondary-text)";
  }
}

// Render skeleton loading cards
function showSkeletons() {
  DOM.movieGrid.innerHTML = Array(6)
    .fill(0)
    .map(
      () => `
      <div class="skeleton-card">
        <div class="skeleton-shimmer"></div>
      </div>
    `
    )
    .join("");
  DOM.paginationContainer.style.display = "none";
}

// Populate Genre dropdown based on current map
function populateGenreFilter() {
  DOM.genreFilter.innerHTML = '<option value="">All Genres</option>';
  const uniqueGenres = new Set();
  
  if (ApiClient.isLive()) {
    // TMDB contains a list, let's sort them alphabetically
    Object.values(state.genreMap).forEach(g => uniqueGenres.add(g));
  } else {
    // Harvest from mock movies
    MOCK_MOVIES.forEach(m => m.genres.forEach(g => uniqueGenres.add(g)));
  }
  
  Array.from(uniqueGenres).sort().forEach(genreName => {
    const opt = document.createElement("option");
    opt.value = genreName;
    opt.textContent = genreName;
    DOM.genreFilter.appendChild(opt);
  });
}

// Generate star rating display
function renderStars(rating10) {
  const stars5 = rating10 / 2;
  const full = Math.floor(stars5);
  const half = (stars5 - full) >= 0.4 ? 1 : 0;
  const empty = 5 - full - half;
  
  let html = "";
  for (let i = 0; i < full; i++) html += `<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1;">star</span>`;
  if (half) html += `<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 0.5;">star_half</span>`;
  for (let i = 0; i < empty; i++) html += `<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 0;">star</span>`;
  
  return html;
}

// Render movie list cards
function renderMovieCards(movies, append = false) {
  if (movies.length === 0 && !append) {
    DOM.movieGrid.innerHTML = `
      <div class="no-results" style="grid-column: 1 / -1;">
        <span class="material-symbols-outlined no-results-icon">movie_filter</span>
        <p>No matching films found. Adjust your search or filters!</p>
      </div>
    `;
    DOM.paginationContainer.style.display = "none";
    return;
  }

  const cardsHtml = movies.map(movie => {
    const isFav = state.favorites.includes(String(movie.id));
    const favClass = isFav ? "active" : "";
    const heartFill = isFav ? "1" : "0";

    return `
      <div class="movie-card" data-id="${movie.id}">
        <div class="movie-poster-wrap">
          <button class="favorite-btn-overlay ${favClass}" data-id="${movie.id}" title="Toggle Favorite" onclick="event.stopPropagation(); toggleFavorite('${movie.id}')">
            <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' ${heartFill};">${isFav ? 'favorite' : 'favorite_border'}</span>
          </button>
          <img class="movie-card-poster" src="${movie.poster_path}" alt="${movie.title} Poster" loading="lazy">
          <div class="rating-badge">
            <span class="material-symbols-outlined star" style="font-variation-settings: 'FILL' 1;">star</span>
            <span>${movie.vote_average}</span>
          </div>
        </div>
        <div class="movie-card-info">
          <h3 class="movie-card-title" title="${movie.title}">${movie.title}</h3>
          <div class="movie-card-meta">
            <span>${movie.year}</span>
            <span>${movie.genres.slice(0, 2).join(", ")}</span>
          </div>
        </div>
      </div>
    `;
  }).join("");

  if (append) {
    DOM.movieGrid.insertAdjacentHTML("beforeend", cardsHtml);
  } else {
    DOM.movieGrid.innerHTML = cardsHtml;
  }

  // Bind click event to trigger Modal details
  document.querySelectorAll(".movie-card").forEach(card => {
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-id");
      openDetailsModal(id);
    });
  });

  // Manage pagination load-more button
  DOM.paginationContainer.style.display = state.hasMoreResults ? "flex" : "none";
}

// Render active filter chips below toolbar
function renderFilterChips() {
  let chips = "";
  if (state.searchQuery) {
    chips += `
      <div class="filter-chip" onclick="clearSearchQuery()">
        Query: "${state.searchQuery}"
        <span class="material-symbols-outlined text-xs">close</span>
      </div>
    `;
  }
  if (state.selectedGenre) {
    chips += `
      <div class="filter-chip" onclick="clearGenreFilter()">
        Genre: ${state.selectedGenre}
        <span class="material-symbols-outlined text-xs">close</span>
      </div>
    `;
  }
  
  DOM.activeFiltersBox.innerHTML = chips;
}

// Render Hero showcase movie
function renderHeroMovie(movie) {
  if (!movie) return;
  DOM.heroBackdrop.style.backgroundImage = `url('${movie.backdrop_path}')`;
  DOM.heroTitle.textContent = movie.title;
  DOM.heroMeta.textContent = `${movie.year} • ${movie.genres.slice(0, 2).join(", ")}`;
  DOM.heroPlot.textContent = movie.overview.length > 250 ? movie.overview.substring(0, 250) + "..." : movie.overview;
  
  DOM.heroRatingStar.textContent = movie.vote_average;
  DOM.heroRatingHeart.textContent = movie.vote_count ? `${Math.round(movie.vote_average * 10)}%` : "N/A";
  
  DOM.heroGenreBadge.textContent = movie.genres[0] || "Featured";

  // Watchlist check
  const inWatchlist = state.watchlist.includes(String(movie.id));
  DOM.heroWatchlistBtn.innerHTML = `
    <span class="material-symbols-outlined">${inWatchlist ? 'done' : 'add'}</span>
    ${inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
  `;
  
  // Set play trailer logic
  DOM.heroPlayBtn.onclick = () => {
    openDetailsModal(movie.id, true);
  };
  
  DOM.heroWatchlistBtn.onclick = () => {
    toggleWatchlist(movie.id);
    renderHeroMovie(movie); // refresh status text
  };
}

// ==========================================================================
// 7. FAVORITES & WATCHLIST CONTROLLERS
// ==========================================================================

function toggleFavorite(id) {
  const index = state.favorites.indexOf(String(id));
  if (index === -1) {
    state.favorites.push(String(id));
  } else {
    state.favorites.splice(index, 1);
  }
  localStorage.setItem("movies_bro_favorites", JSON.stringify(state.favorites));
  
  // Re-sync UI states
  if (state.activeTab === "favorites") {
    loadTabContent();
  } else {
    // Just refresh current cards to show toggle updates
    const favButtons = document.querySelectorAll(`.favorite-btn-overlay[data-id="${id}"]`);
    favButtons.forEach(btn => {
      const isFav = state.favorites.includes(String(id));
      btn.classList.toggle("active", isFav);
      btn.querySelector(".material-symbols-outlined").textContent = isFav ? "favorite" : "favorite_border";
      btn.querySelector(".material-symbols-outlined").style.fontVariationSettings = `'FILL' ${isFav ? 1 : 0}`;
    });
  }
}

function toggleWatchlist(id) {
  const index = state.watchlist.indexOf(String(id));
  if (index === -1) {
    state.watchlist.push(String(id));
  } else {
    state.watchlist.splice(index, 1);
  }
  localStorage.setItem("movies_bro_watchlist", JSON.stringify(state.watchlist));
  
  if (state.activeTab === "watchlist") {
    loadTabContent();
  } else {
    // update watchlist button icon if viewing matching details modal
    if (DOM.detailsModal.classList.contains("active")) {
      const modalWatchBtn = document.getElementById("modal-watchlist-btn");
      if (modalWatchBtn && modalWatchBtn.getAttribute("data-id") === String(id)) {
        const inWatchlist = state.watchlist.includes(String(id));
        modalWatchBtn.innerHTML = `
          <span class="material-symbols-outlined">${inWatchlist ? 'done' : 'add'}</span>
          ${inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
        `;
      }
    }
  }
}

// ==========================================================================
// 8. DATA LOADING AND PAGINATION FLOW
// ==========================================================================

async function loadTabContent(append = false) {
  if (state.isLoading) return;
  state.isLoading = true;
  
  if (!append) {
    state.currentPage = 1;
    showSkeletons();
  } else {
    DOM.loadMoreBtn.textContent = "Loading...";
  }

  try {
    // Hide panels that don't match list mode
    DOM.controlsBar.style.display = "flex";
    DOM.aboutSection.style.display = "none";
    DOM.movieGrid.style.display = "grid";

    // Manage title based on navigation tabs
    if (state.activeTab === "favorites") {
      DOM.gridTitle.textContent = "Your Favorites";
      DOM.controlsBar.style.display = "none"; // Hide filtering tools for custom lists
      
      const loaded = [];
      for (const id of state.favorites) {
        try {
          const detail = await ApiClient.fetchMovieDetails(id);
          loaded.push(detail);
        } catch (e) {
          console.warn(`Failed to fetch favorite ID: ${id}`);
        }
      }
      state.loadedMovies = loaded;
      state.hasMoreResults = false;
      renderMovieCards(state.loadedMovies);
    } 
    else if (state.activeTab === "watchlist") {
      DOM.gridTitle.textContent = "Your Watchlist";
      DOM.controlsBar.style.display = "none";
      
      const loaded = [];
      for (const id of state.watchlist) {
        try {
          const detail = await ApiClient.fetchMovieDetails(id);
          loaded.push(detail);
        } catch (e) {
          console.warn(`Failed to fetch watchlist ID: ${id}`);
        }
      }
      state.loadedMovies = loaded;
      state.hasMoreResults = false;
      renderMovieCards(state.loadedMovies);
    } 
    else if (state.activeTab === "about") {
      DOM.gridTitle.textContent = "About Movies Bro";
      DOM.controlsBar.style.display = "none";
      DOM.movieGrid.style.display = "none";
      DOM.paginationContainer.style.display = "none";
      DOM.aboutSection.style.display = "block";
    } 
    else {
      // Home / Trending
      DOM.gridTitle.textContent = state.activeTab === "trending" ? "Trending This Week" : "Popular Movies";
      
      const data = await ApiClient.fetchMovies(state.currentPage);
      state.hasMoreResults = data.hasMore;
      
      if (append) {
        state.loadedMovies = [...state.loadedMovies, ...data.results];
        renderMovieCards(data.results, true);
      } else {
        state.loadedMovies = data.results;
        renderMovieCards(state.loadedMovies);
      }
    }
  } catch (err) {
    console.error("Load failed:", err);
    DOM.movieGrid.innerHTML = `
      <div class="error-banner">
        <span class="material-symbols-outlined text-red-500 text-3xl mb-2">warning</span>
        <h3>Failed to fetch movies</h3>
        <p>${err.message || "Please check your network connection or API configuration."}</p>
        <button class="btn btn-secondary py-2 px-4 text-sm mt-2" onclick="loadTabContent()">Try Again</button>
      </div>
    `;
    DOM.paginationContainer.style.display = "none";
  } finally {
    state.isLoading = false;
    DOM.loadMoreBtn.textContent = "Load More Results";
  }
  
  renderFilterChips();
}

async function loadNextPage() {
  if (state.hasMoreResults && !state.isLoading) {
    state.currentPage++;
    await loadTabContent(true);
  }
}

// Load Hero contents on startup
async function initHeroBanner() {
  try {
    if (ApiClient.isLive()) {
      const data = await ApiClient.fetchLive("/movie/now_playing", { page: 1 });
      if (data.results && data.results.length > 0) {
        const top = await ApiClient.fetchMovieDetails(data.results[0].id);
        renderHeroMovie(top);
        return;
      }
    }
    // Fallback to top mock movie
    renderHeroMovie(MOCK_MOVIES[0]);
  } catch (err) {
    renderHeroMovie(MOCK_MOVIES[0]);
  }
}

// ==========================================================================
// 9. DETAILS MODAL LOGIC & TRAILERS
// ==========================================================================

async function openDetailsModal(movieId, autoPlayTrailer = false) {
  DOM.detailsModal.classList.add("active");
  document.body.style.overflow = "hidden"; // disable scroll
  
  // Show spinner inside modal during load
  DOM.modalTitle.textContent = "Loading Movie Info...";
  DOM.modalPlot.textContent = "";
  DOM.modalGenres.innerHTML = "";
  DOM.modalCast.innerHTML = "";
  DOM.modalReviews.innerHTML = "";
  DOM.trailerContainer.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--secondary-text)"><span class="material-symbols-outlined spinner" style="display:block;margin:0;">cached</span></div>`;
  DOM.modalBackdropImage.style.backgroundImage = "none";
  DOM.modalPoster.src = "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=92&auto=format&fit=crop";

  try {
    const movie = await ApiClient.fetchMovieDetails(movieId);
    
    // Backdrop & Poster
    DOM.modalBackdropImage.style.backgroundImage = `url('${movie.backdrop_path}')`;
    DOM.modalPoster.src = movie.poster_path;
    
    // Titles & metadata
    DOM.modalTitle.textContent = movie.title;
    DOM.modalMetaYear.textContent = movie.year;
    DOM.modalMetaRuntime.textContent = movie.runtime;
    DOM.modalMetaRating.innerHTML = `
      <span class="material-symbols-outlined text-sm text-tertiary" style="font-variation-settings: 'FILL' 1;">star</span>
      <strong>${movie.vote_average}</strong> <span style="font-size:0.8rem;color:var(--secondary-text)">/10</span>
    `;

    // Synopsis
    DOM.modalPlot.textContent = movie.overview;

    // Genre badges
    DOM.modalGenres.innerHTML = movie.genres.map(g => `<span class="genre-badge">${g}</span>`).join("");

    // Cast members
    if (movie.cast && movie.cast.length > 0) {
      DOM.modalCast.innerHTML = movie.cast.map(c => `
        <div style="display:flex;align-items:center;gap:12px;background:var(--surface-container-low);padding:8px 12px;border-radius:var(--radius-md)">
          <img src="${c.profile_path}" alt="${c.name}" style="width:40px;height:40px;border-radius:var(--radius-full);object-fit:cover;border:1px solid var(--glass-border)">
          <div style="display:flex;flex-direction:column">
            <strong style="font-size:0.85rem;color:#fff">${c.name}</strong>
            <span style="font-size:0.75rem;color:var(--secondary-text)">${c.character}</span>
          </div>
        </div>
      `).join("");
    } else {
      DOM.modalCast.innerHTML = `<p style="font-size:0.9rem;color:var(--secondary-text)">Cast information not available.</p>`;
    }

    // Trailer
    if (movie.trailer_id) {
      const autoPlayParam = autoPlayTrailer ? "&autoplay=1" : "";
      DOM.trailerContainer.innerHTML = `
        <iframe class="trailer-iframe" 
                src="https://www.youtube.com/embed/${movie.trailer_id}?enablejsapi=1&rel=0${autoPlayParam}" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
        </iframe>
      `;
    } else {
      DOM.trailerContainer.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:var(--secondary-text);gap:8px">
          <span class="material-symbols-outlined" style="font-size:2.5rem">videocam_off</span>
          <span style="font-size:0.9rem">No official trailer available.</span>
        </div>
      `;
    }

    // Reviews
    if (movie.reviews && movie.reviews.length > 0) {
      DOM.modalReviews.innerHTML = movie.reviews.map(r => `
        <div class="review-item">
          <div class="review-header">
            <div class="reviewer-profile">
              <span class="material-symbols-outlined" style="font-size:2rem;color:var(--secondary-text)">account_circle</span>
              <div>
                <div class="reviewer-name">${r.author}</div>
                <div style="font-size:0.7rem;color:var(--secondary-text)">${r.date || 'Reviewer'}</div>
              </div>
            </div>
            <div class="review-stars">${renderStars(r.rating * 2)}</div>
          </div>
          <p class="review-content">${r.content}</p>
        </div>
      `).join("");
    } else {
      DOM.modalReviews.innerHTML = `
        <div style="text-align:center;padding:20px;color:var(--secondary-text)">
          <p>No user reviews available yet. Be the first to write one!</p>
        </div>
      `;
    }

    // Add favorites/watchlist action tools in modal sidebar
    const isFav = state.favorites.includes(String(movie.id));
    const inWatch = state.watchlist.includes(String(movie.id));

    const actionRow = document.createElement("div");
    actionRow.className = "info-group";
    actionRow.style.marginTop = "10px";
    actionRow.innerHTML = `
      <span class="info-label">Actions</span>
      <div style="display:flex;gap:10px;margin-top:4px">
        <button id="modal-fav-btn" class="btn btn-secondary" style="flex:1;padding:8px" onclick="toggleFavorite('${movie.id}'); updateModalButtons('${movie.id}')">
          <span class="material-symbols-outlined" style="font-variation-settings:'FILL' ${isFav ? 1 : 0}">${isFav ? 'favorite' : 'favorite_border'}</span>
          ${isFav ? 'Liked' : 'Favorite'}
        </button>
        <button id="modal-watchlist-btn" data-id="${movie.id}" class="btn btn-secondary" style="flex:1;padding:8px" onclick="toggleWatchlist('${movie.id}')">
          <span class="material-symbols-outlined">${inWatch ? 'done' : 'add'}</span>
          ${inWatch ? 'Watchlist' : 'Add Watch'}
        </button>
      </div>
    `;
    
    // Clear any previous actions and append
    const sidebarInfo = document.querySelector(".modal-sidebar-info");
    const oldActions = sidebarInfo.querySelector(".info-group:last-child");
    if (oldActions && oldActions.querySelector("button")) {
      sidebarInfo.removeChild(oldActions);
    }
    sidebarInfo.appendChild(actionRow);

  } catch (err) {
    console.error("Modal load error:", err);
    DOM.modalTitle.textContent = "Error Loading Details";
    DOM.modalPlot.textContent = "Unable to fetch movie data. Please try again.";
  }
}

function updateModalButtons(id) {
  const isFav = state.favorites.includes(String(id));
  const favBtn = document.getElementById("modal-fav-btn");
  if (favBtn) {
    favBtn.innerHTML = `
      <span class="material-symbols-outlined" style="font-variation-settings:'FILL' ${isFav ? 1 : 0}">${isFav ? 'favorite' : 'favorite_border'}</span>
      ${isFav ? 'Liked' : 'Favorite'}
    `;
  }
}

function closeDetailsModal() {
  DOM.detailsModal.classList.remove("active");
  document.body.style.overflow = ""; // enable scroll
  
  // Stop iframe video stream instantly
  DOM.trailerContainer.innerHTML = "";
}

// ==========================================================================
// 10. VOICE SEARCH FLOW (Web Speech API Wrapper)
// ==========================================================================
let recognition;
function initVoiceSearch() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    DOM.voiceSearchBtn.style.display = "none";
    return;
  }

  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    DOM.voiceSearchBtn.classList.add("listening");
    DOM.searchInput.placeholder = "Listening...";
  };

  recognition.onspeechend = () => {
    recognition.stop();
  };

  recognition.onend = () => {
    DOM.voiceSearchBtn.classList.remove("listening");
    DOM.searchInput.placeholder = "Search films...";
  };

  recognition.onerror = (e) => {
    console.error("Voice recognition error:", e.error);
    DOM.voiceSearchBtn.classList.remove("listening");
    DOM.searchInput.placeholder = "Speech error. Type search...";
  };

  recognition.onresult = (event) => {
    const resultText = event.results[0][0].transcript;
    DOM.searchInput.value = resultText;
    triggerSearch(resultText);
  };
}

function toggleVoiceSearch() {
  if (!recognition) return;
  if (DOM.voiceSearchBtn.classList.contains("listening")) {
    recognition.stop();
  } else {
    try {
      recognition.start();
    } catch (e) {
      console.warn("Speech recognition already running.");
    }
  }
}

// ==========================================================================
// 11. SEARCH AND AUTOCOMPLETE CONTROL
// ==========================================================================

async function handleSearchInput(e) {
  const query = e.target.value.trim();
  
  if (!query) {
    hideSuggestions();
    if (state.searchQuery) {
      clearSearchQuery();
    }
    return;
  }

  // Show suggestions drop-down
  const suggestions = await ApiClient.fetchSuggestions(query);
  renderSuggestions(suggestions);
}

function renderSuggestions(suggestions) {
  if (suggestions.length === 0) {
    hideSuggestions();
    return;
  }

  DOM.suggestionsBox.innerHTML = suggestions.map(item => `
    <div class="suggestion-item" data-id="${item.id}" data-title="${item.title}">
      <img class="suggestion-poster" src="${item.poster_path}" alt="">
      <div class="suggestion-info">
        <span class="suggestion-title">${item.title}</span>
        <span class="suggestion-meta">${item.year}</span>
      </div>
    </div>
  `).join("");

  DOM.suggestionsBox.style.display = "block";

  // Bind clicks to items
  document.querySelectorAll(".suggestion-item").forEach(el => {
    el.addEventListener("click", () => {
      const title = el.getAttribute("data-title");
      const id = el.getAttribute("data-id");
      DOM.searchInput.value = title;
      hideSuggestions();
      openDetailsModal(id);
    });
  });
}

function hideSuggestions() {
  DOM.suggestionsBox.style.display = "none";
}

function triggerSearch(query) {
  state.searchQuery = query;
  state.activeTab = "home";
  
  // Update active links styling
  DOM.navLinks.forEach(l => l.classList.remove("active"));
  document.getElementById("nav-home").classList.add("active");
  
  loadTabContent();
}

function clearSearchQuery() {
  state.searchQuery = "";
  DOM.searchInput.value = "";
  loadTabContent();
}

function clearGenreFilter() {
  state.selectedGenre = "";
  DOM.genreFilter.value = "";
  loadTabContent();
}

// ==========================================================================
// 12. EVENT LISTENERS SETUP
// ==========================================================================
function setupEventListeners() {
  // Parallax Header
  DOM.heroSection.addEventListener("mousemove", (e) => {
    if (window.innerWidth < 768) return; // Skip on mobile
    const { clientX, clientY } = e;
    const xPos = (clientX / window.innerWidth - 0.5) * 15;
    const yPos = (clientY / window.innerHeight - 0.5) * 15;
    DOM.heroBackdrop.style.transform = `scale(1.05) translate(${xPos}px, ${yPos}px)`;
  });

  DOM.heroSection.addEventListener("mouseleave", () => {
    DOM.heroBackdrop.style.transform = "scale(1) translate(0, 0)";
    DOM.heroBackdrop.style.transition = "transform 0.5s ease-out";
  });

  // Scroll effect on Navbar
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      DOM.navbar.classList.add("scrolled");
    } else {
      DOM.navbar.classList.remove("scrolled");
    }
  });

  // Autocomplete bindings
  DOM.searchInput.addEventListener("input", debounce(handleSearchInput, 300));
  DOM.searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      hideSuggestions();
      triggerSearch(DOM.searchInput.value.trim());
    }
  });

  // Clear suggestions on outer click
  document.addEventListener("click", (e) => {
    if (!DOM.searchWrapper.contains(e.target)) {
      hideSuggestions();
    }
  });

  // Logo redirect to home
  DOM.navbarLogo.addEventListener("click", (e) => {
    e.preventDefault();
    triggerSearch("");
  });

  // Watchlist nav trigger click event
  DOM.watchlistNavBtn.addEventListener("click", (e) => {
    e.preventDefault();
    DOM.navLinks.forEach(l => l.classList.remove("active"));
    state.activeTab = "watchlist";
    state.selectedGenre = "";
    DOM.genreFilter.value = "";
    loadTabContent();
  });

  // Footer settings link click
  DOM.footerSettingsLink.addEventListener("click", (e) => {
    e.preventDefault();
    DOM.settingsBtn.click();
  });

  // Nav items navigation click events
  DOM.navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      DOM.navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      
      const tab = link.getAttribute("data-tab");
      state.activeTab = tab;
      
      // Clear filters on tab change to prevent confusing results
      state.selectedGenre = "";
      DOM.genreFilter.value = "";
      
      loadTabContent();
    });
  });

  // Load More button
  DOM.loadMoreBtn.addEventListener("click", loadNextPage);

  // Filters change events
  DOM.genreFilter.addEventListener("change", (e) => {
    state.selectedGenre = e.target.value;
    loadTabContent();
  });

  DOM.sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    loadTabContent();
  });

  // Modal actions
  DOM.modalCloseBtn.addEventListener("click", closeDetailsModal);
  DOM.detailsModal.addEventListener("click", (e) => {
    if (e.target === DOM.detailsModal) closeDetailsModal();
  });

  // Voice Search triggers
  DOM.voiceSearchBtn.addEventListener("click", toggleVoiceSearch);

  // Theme triggers
  DOM.themeToggleBtn.addEventListener("click", toggleTheme);

  // API Key Settings Modals
  DOM.settingsBtn.addEventListener("click", () => {
    DOM.tmdbKeyInput.value = state.apiKey;
    DOM.settingsModal.classList.add("active");
  });

  DOM.settingsCancel.addEventListener("click", () => {
    DOM.settingsModal.classList.remove("active");
  });

  DOM.settingsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const key = DOM.tmdbKeyInput.value.trim();
    state.apiKey = key;
    localStorage.setItem("movies_bro_tmdb_key", key);
    DOM.settingsModal.classList.remove("active");
    
    // Reinitialize application with live keys
    updateStatusBadges();
    populateGenreFilter();
    loadTabContent();
    initHeroBanner();
  });

  // User Profile / Auth triggers
  DOM.profileBtn.addEventListener("click", () => {
    if (state.user) {
      // Simple sign out if logged in
      if (confirm(`Do you want to log out from account: ${state.user.username}?`)) {
        state.user = null;
        localStorage.removeItem("movies_bro_user");
        DOM.profileImg.src = "https://lh3.googleusercontent.com/aida-public/AB6AXuAh64CVenEAk-EEmxtLc5L7rO17-0C0WzhpEjRUA4MihFmZV188Uroj3Tw6_wuAcO-HurDZn3aEaFaa5FU6f7tE9M5G1y6uiB-bCZzwgoH3eXKmY8-uM79Z2RNpRo7-WZ0Jwj-nRDRMvnVQB7goccYjLLy5CUH6zedvalJI3x5VTygNivC9_AXql_8j1ANF-38c_VjhvoGGiKo40Dm8jDz8oZ5LXNocPAkMCP7_tVBstP0dhmZnTewh2SVOntRhB84fvHuQPVsughU";
        alert("You have logged out.");
      }
    } else {
      DOM.usernameInput.value = "";
      DOM.authModal.classList.add("active");
    }
  });

  DOM.authCancel.addEventListener("click", () => {
    DOM.authModal.classList.remove("active");
  });

  DOM.authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = DOM.usernameInput.value.trim();
    if (username) {
      state.user = { username };
      localStorage.setItem("movies_bro_user", JSON.stringify(state.user));
      
      // Update profile button avatar
      DOM.profileImg.src = `https://api.dicebear.com/7.x/bottts/svg?seed=${username}`;
      DOM.authModal.classList.remove("active");
      alert(`Welcome, ${username}! Your watchlist and favorites are synced.`);
    }
  });
}

// ==========================================================================
// 13. BOOTSTRAP INITIALIZATION
// ==========================================================================
async function init() {
  initTheme();
  setupEventListeners();
  initVoiceSearch();
  updateStatusBadges();
  
  // Set starting state profile picture if logged in
  if (state.user) {
    DOM.profileImg.src = `https://api.dicebear.com/7.x/bottts/svg?seed=${state.user.username}`;
  }

  // Load configuration and data
  await ApiClient.initGenres();
  populateGenreFilter();
  await loadTabContent();
  await initHeroBanner();
}

// Run app
document.addEventListener("DOMContentLoaded", init);
