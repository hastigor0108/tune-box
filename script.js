let movies = [];

const movieContainer = document.getElementById("movieContainer");
const searchInput = document.getElementById("searchInput");
const songModal = document.getElementById("songModal");
const modalMovieTitle = document.getElementById("modalMovieTitle");
const songsList = document.getElementById("songsList");

async function loadMovies() {
  try {
    const response = await fetch("movies.json");
    const data = await response.json();

    const savedMovies = JSON.parse(localStorage.getItem("tuneboxMovies")) || [];
    movies = [...data, ...savedMovies];

    displayMovies(movies);
  } catch (error) {
    console.error("Error loading movies:", error);
    movieContainer.innerHTML = "<p style='text-align:center;'>Failed to load movies.</p>";
  }
}

function displayMovies(movieList) {
  movieContainer.innerHTML = "";

  if (movieList.length === 0) {
    movieContainer.innerHTML = "<p style='text-align:center; width:100%;'>No movie found.</p>";
    return;
  }

  movieList.forEach((movie, index) => {
    movieContainer.innerHTML += `
      <div class="movie-card">
        <img src="${movie.poster}" alt="${movie.title}">
        <div class="movie-info">
          <h3>${movie.title}</h3>
          <p>Release Year: ${movie.year}</p>
          <button onclick="openSongs(${index})">View Songs</button>
        </div>
      </div>
    `;
  });
}

function searchMovie() {
  const searchText = searchInput.value.toLowerCase().trim();

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchText)
  );

  displayMovies(filteredMovies);
}

function openSongs(index) {
  const movie = movies[index];
  modalMovieTitle.textContent = `${movie.title} Songs`;
  songsList.innerHTML = "";

  movie.songs.forEach(song => {
    songsList.innerHTML += `
      <div class="song-card">
        <h4>${song.name}</h4>
        <p>Singer: ${song.singer}</p>
        <iframe 
          src="${song.youtube}" 
          title="${song.name}" 
          frameborder="0" 
          allowfullscreen>
        </iframe>
      </div>
    `;
  });

  songModal.style.display = "block";
}

function closeModal() {
  songModal.style.display = "none";
  songsList.innerHTML = "";
}

window.onclick = function(event) {
  if (event.target == songModal) {
    closeModal();
  }
};

function addSongField() {
  const songInputs = document.getElementById("songInputs");

  const newSongField = document.createElement("div");
  newSongField.classList.add("song-input-group");
  newSongField.innerHTML = `
    <input type="text" class="songName" placeholder="Song Name" />
    <input type="text" class="songSinger" placeholder="Singer Name" />
    <input type="text" class="songYoutube" placeholder="YouTube Link" />
  `;

  songInputs.appendChild(newSongField);
}

function addMovie() {
  const title = document.getElementById("movieTitle").value.trim();
  const year = document.getElementById("movieYear").value.trim();
  const poster = document.getElementById("moviePoster").value.trim();

  const songNames = document.querySelectorAll(".songName");
  const songSingers = document.querySelectorAll(".songSinger");
  const songYoutubes = document.querySelectorAll(".songYoutube");

  let songs = [];

  for (let i = 0; i < songNames.length; i++) {
    if (
      songNames[i].value.trim() !== "" &&
      songSingers[i].value.trim() !== "" &&
      songYoutubes[i].value.trim() !== ""
    ) {
      songs.push({
        name: songNames[i].value.trim(),
        singer: songSingers[i].value.trim(),
        youtube: convertToEmbed(songYoutubes[i].value.trim())
      });
    }
  }

  if (title === "" || year === "" || poster === "" || songs.length === 0) {
    alert("Please fill all movie details and at least one song.");
    return;
  }

  const newMovie = {
    title,
    year: Number(year),
    poster,
    songs
  };

  movies.push(newMovie);

  let savedMovies = JSON.parse(localStorage.getItem("tuneboxMovies")) || [];
  savedMovies.push(newMovie);
  localStorage.setItem("tuneboxMovies", JSON.stringify(savedMovies));

  displayMovies(movies);
  clearForm();
  alert("Movie added successfully!");
}

function convertToEmbed(url) {
  if (url.includes("watch?v=")) {
    return url.replace("watch?v=", "embed/");
  }
  if (url.includes("youtu.be/")) {
    return url.replace("youtu.be/", "www.youtube.com/embed/");
  }
  return url;
}

function clearForm() {
  document.getElementById("movieTitle").value = "";
  document.getElementById("movieYear").value = "";
  document.getElementById("moviePoster").value = "";

  document.getElementById("songInputs").innerHTML = `
    <div class="song-input-group">
      <input type="text" class="songName" placeholder="Song Name" />
      <input type="text" class="songSinger" placeholder="Singer Name" />
      <input type="text" class="songYoutube" placeholder="YouTube Link" />
    </div>
  `;
}

loadMovies();