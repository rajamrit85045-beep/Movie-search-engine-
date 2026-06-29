const movies = [
  {
    name: "Interstellar",
    year: "2014",
    genre: "Science Fiction",
    rating: "8.7",
    description: "A space movie about finding a new home for humans."
  },
  {
    name: "The Dark Knight",
    year: "2008",
    genre: "Action",
    rating: "9.0",
    description: "Batman fights Joker to save Gotham city."
  },
  {
    name: "3 Idiots",
    year: "2009",
    genre: "Comedy Drama",
    rating: "8.4",
    description: "A story about friendship, education, and following passion."
  },
  {
    name: "Dangal",
    year: "2016",
    genre: "Sports Drama",
    rating: "8.3",
    description: "A father trains his daughters to become wrestling champions."
  },
  {
    name: "Avengers Endgame",
    year: "2019",
    genre: "Superhero",
    rating: "8.4",
    description: "The Avengers come together for one final battle."
  },
  {
    name: "Inception",
    year: "2010",
    genre: "Science Fiction",
    rating: "8.8",
    description: "A thief enters dreams to steal and plant ideas."
  }
];

const movieList = document.getElementById("movieList");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const message = document.getElementById("message");

function displayMovies(movieArray) {
  movieList.innerHTML = "";

  if (movieArray.length === 0) {
    message.textContent = "No movie found. Try another name.";
    return;
  }

  message.textContent = "";

  movieArray.forEach(function(movie) {
    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
      <h2>${movie.name}</h2>
      <p><strong>Year:</strong> ${movie.year}</p>
      <p><strong>Rating:</strong> ${movie.rating}</p>
      <p>${movie.description}</p>
      <span class="tag">${movie.genre}</span>
    `;

    movieList.appendChild(card);
  });
}

function searchMovie() {
  const searchText = searchInput.value.toLowerCase().trim();

  const filteredMovies = movies.filter(function(movie) {
    return movie.name.toLowerCase().includes(searchText);
  });

  displayMovies(filteredMovies);
}

searchButton.addEventListener("click", searchMovie);

searchInput.addEventListener("keyup", function(event) {
  if (event.key === "Enter") {
    searchMovie();
  }
});

displayMovies(movies);
