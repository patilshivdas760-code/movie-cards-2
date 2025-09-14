const moviecontainer = document.getElementById('moviecontainer');
let result = '';

myCard.forEach(movie => {
  result += `
    <div class="col-md-4 mb-4 d-flex justify-content-center">
      <div class="moviecard">
        <img src="${movie.image}" alt="${movie.title}">
        <div class="titleInfo">
          <h2>${movie.title}</h2>
          <span class="badge bg-success">${movie.rating}</span>
        </div>
        <div class="overview">
          <h5>${movie.title}</h5>
          <p>${movie.overview}</p>
        </div>
      </div>
    </div>`;
});

moviecontainer.innerHTML = result;