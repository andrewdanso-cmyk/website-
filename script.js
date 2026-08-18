const animeList = [
  {
    title: "Fullmetal Alchemist: Brotherhood",
    genre: "Action",
    mood: "Epic",
    rating: 9.8,
    tags: ["Adventure", "Drama"],
    blurb: "Two brothers sacrifice everything in pursuit of alchemy and forbidden knowledge. After a failed experiment, one loses his body while the other loses an arm, forcing them on a quest for redemption and the legendary Philosopher's Stone. A masterpiece of character development, moral complexity, and breathtaking action sequences.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/5-C5oDwh1r7v23.jpg",
    popularity: 950,
    favorites: 850,
    airing: false
  },
  {
    title: "Frieren: Beyond Journey's End",
    genre: "Fantasy",
    mood: "Heartfelt",
    rating: 9.5,
    tags: ["Adventure", "Emotional"],
    blurb: "A thousand-year journey in the aftermath of war. An elf warrior embarks on a melancholic quest across a post-apocalyptic continent, reflecting on loss, immortality, and what it truly means to live. Stunning visuals combine with a deeply philosophical narrative that will leave you contemplating life itself.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/114080-s69oCNiAl4Yf.jpg",
    popularity: 920,
    favorites: 880,
    airing: true
  },
  {
    title: "Death Note",
    genre: "Mystery",
    mood: "Mind-bending",
    rating: 9.3,
    tags: ["Thriller", "Psychological"],
    blurb: "A brilliant student discovers a notebook that kills anyone whose name is written in it, sparking an epic psychological warfare game with a mysterious detective. Intense cat-and-mouse tactics, moral dilemmas, and incredible plot twists will keep you on the edge of your seat every episode.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/1535-2ySsqDw3pWX1.jpg",
    popularity: 980,
    favorites: 920,
    airing: false
  },
  {
    title: "Spy x Family",
    genre: "Comedy",
    mood: "Cozy",
    rating: 8.9,
    tags: ["Family", "Action"],
    blurb: "A secret government agency employs a lovable dysfunctional family—a spy, an assassin, and their daughter—to work together and prove they can function as a normal household. Heartfelt comedy mixed with action, emotional growth, and genuinely hilarious moments about found family and acceptance.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/98443-NbWx1S9QETCT.jpg",
    popularity: 900,
    favorites: 750,
    airing: true
  },
  {
    title: "Your Name",
    genre: "Romance",
    mood: "Heartfelt",
    rating: 9.1,
    tags: ["Drama", "Fantasy"],
    blurb: "Two teenagers discover they've mysteriously swapped bodies across time and space. As they desperately try to reconnect and save each other's lives, they uncover a supernatural phenomenon that could end the world. A visually stunning film with an emotional gut-punch and unforgettable storytelling.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/21519-SChf7gHYdvUl.jpg",
    popularity: 950,
    favorites: 900,
    airing: false
  },
  {
    title: "Attack on Titan",
    genre: "Action",
    mood: "Dark",
    rating: 9.6,
    tags: ["Drama", "Mystery"],
    blurb: "Humanity faces extinction from colossal humanoid titans that mysteriously appeared behind massive walls. When the walls finally break, a young man seeks revenge against the creatures while uncovering dark governmental secrets. Epic scale, shocking plot twists, and one of anime's best endings.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/16498-KFz1Q8f0rplc.jpg",
    popularity: 970,
    favorites: 910,
    airing: false
  },
  {
    title: "KonoSuba",
    genre: "Comedy",
    mood: "Cozy",
    rating: 8.7,
    tags: ["Fantasy", "Parody"],
    blurb: "An adventuring party discovers the main character is actually powerless, yet his determination and strategies save the day repeatedly. This hilarious parody of RPG tropes combines laugh-out-loud comedy with surprisingly heartfelt moments about friendship and perseverance.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/21995-rO3BfEr0FjH9.jpg",
    popularity: 850,
    favorites: 720,
    airing: false
  },
  {
    title: "Vinland Saga",
    genre: "Adventure",
    mood: "Epic",
    rating: 9.4,
    tags: ["Drama", "Historical"],
    blurb: "A powerful coming-of-age epic filled with depth, justice, and growth. Following a young warrior's journey from revenge-driven fighter to someone who questions the morality of violence itself. Beautifully animated with complex characters, brutal combat, and genuine emotional transformation.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/85690-Qib4VEjLLc8j.jpg",
    popularity: 890,
    favorites: 820,
    airing: false
  },
  {
    title: "Psycho-Pass",
    genre: "Sci-Fi",
    mood: "Dark",
    rating: 8.8,
    tags: ["Thriller", "Dystopian"],
    blurb: "In a dystopian future, a psychometric system measures citizens' psychological fitness and assigns them to roles. A newly-recruited inspector must hunt down criminals while questioning if this seemingly perfect system is actually just. Cerebral, thought-provoking, and incredibly stylish.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/13601-l7LzYF7WpfRd.jpg"
  },
  {
    title: "One Punch Man",
    genre: "Action",
    mood: "Epic",
    rating: 8.9,
    tags: ["Comedy", "Superhero"],
    blurb: "An unstoppable bald hero with unbeatable strength searches for a worthy opponent. Beneath the gag premise lies incredible fight choreography, character depth, emotional storytelling, and some of the best action animation in the medium.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/30276-dFxwwKISLdFR.jpg"
  },
  {
    title: "One Piece",
    genre: "Adventure",
    mood: "Epic",
    rating: 10,
    tags: ["Action", "Comedy"],
    blurb: "The greatest adventure ever told. Follow Luffy and his ragtag pirate crew across vast oceans in search of legendary treasure. Epic world-building, unforgettable characters, incredible fight scenes, and a story that celebrates dreams, friendship, and the pursuit of freedom.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/21-kLK8V0YXc1nQ.jpg"
  },
  {
    title: "Demon Slayer",
    genre: "Action",
    mood: "Epic",
    rating: 9.2,
    tags: ["Adventure", "Supernatural"],
    blurb: "A young swordsman trains in the Demon Slayer corps to avenge his family and save his demon sister. Jaw-dropping animation sequences, incredible choreography, emotional storytelling, and a beautiful soundtrack combine to create pure spectacle that emotionally moves you.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/101922-MNSv9qHltvEp.jpg"
  },
  {
    title: "Jujutsu Kaisen",
    genre: "Action",
    mood: "Dark",
    rating: 9.4,
    tags: ["Supernatural", "School"],
    blurb: "A high school student befriends a powerful curse and joins a secret organization that exorcises evil spirits. Stylish dark action, a charismatic protagonist, sharp humor, and complex mythology create an addictive show that builds toward phenomenal battles and character arcs.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/113415-8fpglFX4Q8cJ.jpg"
  },
  {
    title: "Toradora",
    genre: "Romance",
    mood: "Cozy",
    rating: 8.8,
    tags: ["Comedy", "School"],
    blurb: "Two high school rivals discover they're forced to live together, but when one protagonist reveals their true self, a romance unexpectedly blooms. Sweet, funny, and emotionally genuine with character growth that feels earned and meaningful throughout.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/14713-1aT59qgGFEZl.jpg"
  },
  {
    title: "A Silent Voice",
    genre: "Romance",
    mood: "Heartfelt",
    rating: 9.0,
    tags: ["Drama", "School"],
    blurb: "A deaf girl and a boy who bullied her in the past meet again years later. He seeks redemption while she learns to open her heart again. A touching, respectful portrayal of disability, forgiveness, and connection that will move you to tears.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/56606-Fj5T9PH5s8ov.jpg"
  },
  {
    title: "Haikyu!!",
    genre: "Sports",
    mood: "Epic",
    rating: 9.3,
    tags: ["School", "Team"],
    blurb: "A high school volleyball team rises from complete mediocrity to compete at the national championship level. Beyond the incredible matches, you'll find the most compelling character growth and team dynamics. Pure adrenaline, genuine laughs, and moments that will make you cheer.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/20583-X4cKjFXJKz5z.jpg"
  },
  {
    title: "Free!",
    genre: "Sports",
    mood: "Cozy",
    rating: 8.5,
    tags: ["School", "Friendship"],
    blurb: "Four high school swimmers reunite after years apart to pursue their dreams together. A beautiful exploration of friendship, competition, and personal growth wrapped in gorgeous animation and a stellar soundtrack that captures both joy and melancholy.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/16508-GgP1mKwBN1tU.jpg"
  },
  {
    title: "Kuroko's Basketball",
    genre: "Sports",
    mood: "Epic",
    rating: 8.8,
    tags: ["School", "Action"],
    blurb: "A seemingly powerless middle schooler joins an elite basketball team and discovers his talent for copying other players' moves. Watch supernatural-level basketball with incredible technique, intense team rivalries, and characters you'll genuinely care about defeating.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/11379-nJEDgQGSpIkw.jpg"
  },
  {
    title: "Food Wars!",
    genre: "Cooking",
    mood: "Epic",
    rating: 8.9,
    tags: ["School", "Comedy"],
    blurb: "Food is weaponized at an elite culinary academy where aspiring chefs battle through cooking duels for survival. Stylish presentation, over-the-top reactions, genuine passion for food, and surprising character depth beneath the spectacle create an incredibly fun series.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/20619-pEJ2MchS3Ijh.jpg"
  },
  {
    title: "Sweetness & Lightning",
    genre: "Cooking",
    mood: "Cozy",
    rating: 8.3,
    tags: ["Slice of Life", "Family"],
    blurb: "A single father struggles to care for his young daughter but discovers cooking becomes their bonding activity. Heartwarming, slice-of-life moments filled with gentle humor, genuine emotion, and the comfort of watching a parent and child grow together.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/32828-d8b5L2jJrGqr.jpg"
  },
  {
    title: "Horimiya",
    genre: "Romance",
    mood: "Cozy",
    rating: 8.7,
    tags: ["Comedy", "School"],
    blurb: "A girl popular at school but bullied at home meets a boy who has the opposite problem. When they discover each other's true selves, romance blooms between two teenagers nobody else truly knows. Wholesome, funny, and genuinely romantic without being saccharine.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/87425-pBjQfbVJIm5x.jpg"
  },
  {
    title: "Kaguya-sama: Love is War",
    genre: "Romance",
    mood: "Cozy",
    rating: 9.1,
    tags: ["Comedy", "School"],
    blurb: "Two genius high school students play mind games trying to get the other to confess their love first. An intellectual romantic comedy filled with comedic inner monologues, clever strategies, and moments of genuine tenderness that balance the mind-games perfectly.",
    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/90674-9ybYLDBJFKvF.jpg"
  }
];

// Watchlist functionality
let reviews = JSON.parse(localStorage.getItem("animeReviews")) || {};

function saveReviews() {
  localStorage.setItem("animeReviews", JSON.stringify(reviews));
}

function addReview(title, reviewText, rating) {
  if (!reviews[title]) {
    reviews[title] = [];
  }
  reviews[title].push({
    text: reviewText,
    rating: rating,
    date: new Date().toLocaleDateString()
  });
  saveReviews();
}

function getReviews(title) {
  return reviews[title] || [];
}

function deleteReview(title, index) {
  if (reviews[title]) {
    reviews[title].splice(index, 1);
    saveReviews();
  }
}

let watchlist = JSON.parse(localStorage.getItem("animeWatchlist")) || [];

function saveWatchlist() {
  localStorage.setItem("animeWatchlist", JSON.stringify(watchlist));
}

function addToWatchlist(title) {
  if (!watchlist.find(item => item.title === title)) {
    const anime = animeList.find(a => a.title === title);
    if (anime) {
      watchlist.push(anime);
      saveWatchlist();
    }
  }
}

function removeFromWatchlist(title) {
  watchlist = watchlist.filter(item => item.title !== title);
  saveWatchlist();
}

function isInWatchlist(title) {
  return watchlist.some(item => item.title === title);
}

const animeGrid = document.getElementById("animeGrid");
const searchInput = document.getElementById("search");
const genreFilter = document.getElementById("genreFilter");
const moodButtons = document.querySelectorAll(".mood-btn");
const watchlistSection = document.getElementById("watchlist");
const watchlistGrid = document.getElementById("watchlistGrid");
const watchlistBtn = document.getElementById("watchlistBtn");

let activeMood = "All";
let currentView = "discover"; // "discover" or "watchlist"

function renderCards() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedGenre = genreFilter.value;

  const filteredAnime = animeList.filter((anime) => {
    const matchesSearch =
      anime.title.toLowerCase().includes(query) ||
      anime.genre.toLowerCase().includes(query) ||
      anime.tags.some((tag) => tag.toLowerCase().includes(query));

    const matchesGenre = selectedGenre === "All" || anime.genre === selectedGenre;
    const matchesMood = activeMood === "All" || anime.mood === activeMood;

    return matchesSearch && matchesGenre && matchesMood;
  });

  if (!filteredAnime.length) {
    animeGrid.innerHTML = `
      <div class="empty-state">
        <h3>No recommendations match that search.</h3>
        <p>Try another genre, mood, or keyword to discover more anime picks.</p>
      </div>
    `;
    return;
  }

  animeGrid.innerHTML = filteredAnime
    .map(
      (anime) => {
        const animeReviews = getReviews(anime.title);
        const reviewsHTML = animeReviews.map((review, idx) => `
          <div class="review-item">
            <div class="review-header">
              <span class="review-rating">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</span>
              <span class="review-date">${review.date}</span>
              <button class="review-delete" onclick="deleteAndRefresh('${anime.title}', ${idx})">✕</button>
            </div>
            <p class="review-text">${review.text}</p>
          </div>
        `).join("");

        return `
        <article class="anime-card">
          <div class="cover" aria-label="${anime.title} cover"><img src="${anime.image}" alt="${anime.title} poster" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(34, 211, 238, 0.3))'; this.parentElement.style.display='flex'; this.parentElement.style.alignItems='center'; this.parentElement.style.justifyContent='center';"></div>
          <div class="card-body">
            <div class="top-row">
              <h3>${anime.title}</h3>
              <span class="rating">★ ${anime.rating}</span>
            </div>
            <div class="meta">
              <span>${anime.genre}</span>
              <span>${anime.mood}</span>
            </div>
            <div class="blurb-container">
              <p class="blurb-text" data-full="${anime.blurb}" onclick="toggleBlurb(this)">
                <span class="blurb-preview">${anime.blurb.substring(0, 100)}...</span>
              </p>
            </div>
            <button class="card-button" data-title="${anime.title}" onclick="toggleWatchlist('${anime.title}', this)">${isInWatchlist(anime.title) ? "✓ In watchlist" : "Add to watchlist"}</button>
            
            <div class="review-section">
              <h4>Write a Review</h4>
              <textarea class="review-input" placeholder="Share your thoughts..." maxlength="300" data-anime="${anime.title}"></textarea>
              <div class="rating-selector" data-anime="${anime.title}">
                <span class="rating-label">Rating:</span>
                ${[1,2,3,4,5].map(star => `<button class="star-btn" data-value="${star}" onclick="setRating('${anime.title}', ${star})">★</button>`).join("")}
              </div>
              <button class="review-submit" onclick="submitReview('${anime.title}')">Post Review</button>
            </div>

            ${animeReviews.length > 0 ? `
            <div class="reviews-display">
              <h4>User Reviews (${animeReviews.length})</h4>
              ${reviewsHTML}
            </div>
            ` : ''}
          </div>
        </article>
      `;
      }
    )
    .join("");
}

searchInput.addEventListener("input", renderCards);
genreFilter.addEventListener("change", renderCards);

moodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeMood = button.dataset.mood;
    moodButtons.forEach((btn) => btn.classList.toggle("active", btn === button));
    renderCards();
  });
});

function toggleWatchlist(title, buttonElement) {
  if (isInWatchlist(title)) {
    removeFromWatchlist(title);
    buttonElement.textContent = "Add to watchlist";
    buttonElement.classList.remove("in-watchlist");
  } else {
    addToWatchlist(title);
    buttonElement.textContent = "✓ In watchlist";
    buttonElement.classList.add("in-watchlist");
  }
  // Update watchlist button count
  if (watchlist.length > 0) {
    watchlistBtn.textContent = `My Watchlist (${watchlist.length})`;
  } else {
    watchlistBtn.textContent = "My Watchlist";
  }
}

function renderWatchlist() {
  if (watchlist.length === 0) {
    watchlistGrid.innerHTML = `
      <div class="empty-state">
        <h3>Your watchlist is empty</h3>
        <p>Start adding anime to your watchlist to keep track of what you want to watch!</p>
        <a href="#discover" class="primary-btn" style="margin-top: 16px;">Explore recommendations</a>
      </div>
    `;
    return;
  }

  watchlistGrid.innerHTML = watchlist
    .map(
      (anime) => {
        const animeReviews = getReviews(anime.title);
        const reviewsHTML = animeReviews.map((review, idx) => `
          <div class="review-item">
            <div class="review-header">
              <span class="review-rating">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</span>
              <span class="review-date">${review.date}</span>
              <button class="review-delete" onclick="deleteAndRefresh('${anime.title}', ${idx})">✕</button>
            </div>
            <p class="review-text">${review.text}</p>
          </div>
        `).join("");

        return `
        <article class="anime-card">
          <div class="cover" aria-label="${anime.title} cover"><img src="${anime.image}" alt="${anime.title} poster" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(34, 211, 238, 0.3))'; this.parentElement.style.display='flex'; this.parentElement.style.alignItems='center'; this.parentElement.style.justifyContent='center';"></div>
          <div class="card-body">
            <div class="top-row">
              <h3>${anime.title}</h3>
              <span class="rating">★ ${anime.rating}</span>
            </div>
            <div class="meta">
              <span>${anime.genre}</span>
              <span>${anime.mood}</span>
            </div>
            <div class="blurb-container">
              <p class="blurb-text" data-full="${anime.blurb}" onclick="toggleBlurb(this)">
                <span class="blurb-preview">${anime.blurb.substring(0, 100)}...</span>
              </p>
            </div>
            <button class="card-button remove-btn" onclick="removeFromWatchlistUI('${anime.title}')">✕ Remove</button>
            
            <div class="review-section">
              <h4>Write a Review</h4>
              <textarea class="review-input" placeholder="Share your thoughts..." maxlength="300" data-anime="${anime.title}"></textarea>
              <div class="rating-selector" data-anime="${anime.title}">
                <span class="rating-label">Rating:</span>
                ${[1,2,3,4,5].map(star => `<button class="star-btn" data-value="${star}" onclick="setRating('${anime.title}', ${star})">★</button>`).join("")}
              </div>
              <button class="review-submit" onclick="submitReview('${anime.title}')">Post Review</button>
            </div>

            ${animeReviews.length > 0 ? `
            <div class="reviews-display">
              <h4>User Reviews (${animeReviews.length})</h4>
              ${reviewsHTML}
            </div>
            ` : ''}
          </div>
        </article>
      `;
      }
    )
    .join("");
}

function toggleBlurb(element) {
  const fullText = element.getAttribute("data-full");
  const isExpanded = element.getAttribute("data-expanded") === "true";
  
  if (!isExpanded) {
    // Expand to full text
    element.textContent = fullText;
    element.setAttribute("data-expanded", "true");
  } else {
    // Collapse to preview
    element.innerHTML = `<span class="blurb-preview">${fullText.substring(0, 100)}...</span>`;
    element.removeAttribute("data-expanded");
  }
}

let currentRating = {};

function setRating(title, rating) {
  currentRating[title] = rating;
  document.querySelectorAll(`.rating-selector[data-anime="${title}"] .star-btn`).forEach(btn => {
    btn.classList.remove("active");
    if (parseInt(btn.getAttribute("data-value")) <= rating) {
      btn.classList.add("active");
    }
  });
}

function submitReview(title) {
  const textarea = document.querySelector(`.review-input[data-anime="${title}"]`);
  const reviewText = textarea.value.trim();
  const rating = currentRating[title] || 0;
  
  if (!reviewText) {
    alert("Please write a review!");
    return;
  }
  
  if (rating === 0) {
    alert("Please select a rating!");
    return;
  }
  
  addReview(title, reviewText, rating);
  textarea.value = "";
  delete currentRating[title];
  renderCards();
}

function deleteAndRefresh(title, index) {
  deleteReview(title, index);
  renderCards();
}

function removeFromWatchlistUI(title) {
  removeFromWatchlist(title);
  renderWatchlist();
  renderCards();
  // Update watchlist button count
  if (watchlist.length > 0) {
    watchlistBtn.textContent = `My Watchlist (${watchlist.length})`;
  } else {
    watchlistBtn.textContent = "My Watchlist";
  }
}

function showWatchlist() {
  currentView = "watchlist";
  document.querySelectorAll("main > section:not(#watchlist)").forEach(section => {
    section.style.display = "none";
  });
  watchlistSection.style.display = "block";
  renderWatchlist();
}

function showDiscover() {
  currentView = "discover";
  watchlistSection.style.display = "none";
  document.querySelectorAll("main > section:not(#watchlist)").forEach(section => {
    section.style.display = "block";
  });
}

// Navigation
watchlistBtn.addEventListener("click", (e) => {
  e.preventDefault();
  if (currentView === "watchlist") {
    showDiscover();
    watchlistBtn.textContent = "My Watchlist";
  } else {
    showWatchlist();
    watchlistBtn.textContent = `My Watchlist (${watchlist.length})`;
  }
});

// Handle hash navigation
window.addEventListener("hashchange", () => {
  const hash = window.location.hash;
  if (hash === "#watchlist") {
    showWatchlist();
    watchlistBtn.textContent = `My Watchlist (${watchlist.length})`;
  } else {
    showDiscover();
    watchlistBtn.textContent = "My Watchlist";
  }
});

// Update watchlist button text on load
if (watchlist.length > 0) {
  watchlistBtn.textContent = `My Watchlist (${watchlist.length})`;
}

renderCards();

// Handle broken images gracefully
document.addEventListener("error", (e) => {
  if (e.target.tagName === "IMG") {
    e.target.style.display = "none";
    e.target.parentElement.style.background = "linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(34, 211, 238, 0.3))";
    e.target.parentElement.style.display = "flex";
    e.target.parentElement.style.alignItems = "center";
    e.target.parentElement.style.justifyContent = "center";
  }
}, true);
