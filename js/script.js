let allGames = [];

fetch("getgames.php")
  .then(res => res.text())
  .then(text => {

    console.log("RAW 👉", text);

    if (text.includes("<br") || text.includes("Warning")) {
      console.error("PHP ERROR ❌", text);
      return;
    }

    const data = JSON.parse(text);

    allGames = data;
    renderGames(data);

    // DEFAULT CATEGORY
    filterGames("playstation");
  });


let swiper;
function renderGames(data) {

  const wrapper = document.getElementById("gameWrapper");
  if (!wrapper) return;

  if (!Array.isArray(data)) {
    console.log("Not array ❌", data);
    wrapper.innerHTML = "<h2 style='color:white'>Data error</h2>";
    return;
  }

  let html = "";

  if (data.length === 0) {
    wrapper.innerHTML = "<h2 style='color:white'>No games found</h2>";
    return;
  }

  data.forEach(game => {

    let featuresHTML = "";

    if (Array.isArray(game.features)) {
      featuresHTML = game.features
        .map(f => `<li>✔ ${f}</li>`)
        .join("");
    }

    html += `
    <div class="swiper-slide">
        <img src="${game.image}">

        <div class="banner">
            <div class="left">
                <h1>${game.title}</h1>
                <div class="action-buttons">
                <button class="add-btn" data-id="${game.id}">➕</button>
                <button class="play-btn glass" onclick="playGame('${game.play_link}')">▶ Play</button>
                </div>
            </div>

            <img src="${game.character_img}" class="character">

            <div class="right">
                <div class="top-content">
                    <h2>${game.description}</h2>
                    <ul class="features">${featuresHTML}</ul>
                </div>

                <div class="trailer">
                    <iframe src="${game.trailer}" allowfullscreen></iframe>
                </div>
            </div>
        </div>
    </div>
    `;
  });

  wrapper.innerHTML = html;

  // swiper safe init
  if (typeof swiper !== "undefined" && swiper) {
    swiper.destroy(true, true);
  }

  swiper = new Swiper('.swiper', {
    loop: true,
    pagination: { el: '.swiper-pagination' },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });
}

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("add-btn")) {
    const gameId = e.target.getAttribute("data-id");
    console.log("Clicked ID:", gameId);

    addToList(gameId);
  }
});

function addToList(gameId) {
  fetch("addtolist.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ game_id: gameId })
  })
    .then(res => res.json())
    .then(data => {

      console.log(data);

      if (data.status === "added") {
        alert("Added to My List ❤️");
      } else if (data.status === "already_added") {
        alert("Already in list ⚠️");
      } else if (data.status === "not_logged_in") {
        alert("Please login first ❌");
      } else {
        alert("Error ❌");
      }

    });
}

fetch("getmylist.php")
  .then(res => res.json())
  .then(data => {

    const container = document.getElementById("myListContainer");

    if (!container) {
      console.log("Container not found ❌");
      return;
    }

    if (data.length === 0) {
      container.innerHTML = "<h2 style='color:white'>No games in your list</h2>";
      return;
    }

    let html = "";

    data.forEach(game => {
      html += `
  <div class="game-card">
      <div class="img-box">
          <img src="${game.image}">
          <div class="overlay">
              <button onclick="removeFromList(${game.id})">❌</button>
          </div>
      </div>

      <div class="game-info">
          <h3>${game.title}</h3>
          <p>${game.description}</p>
      </div>
  </div>
  `;
    });

    container.innerHTML = html;
  });

function removeFromList(gameId) {
  fetch("removeFromList.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ game_id: gameId })
  })
    .then(res => res.text())
    .then(data => {
      alert("Removed ❌");
      location.reload(); // refresh list
    });
}

function playGame(link) {
  window.open(link, "_blank");
}




// login 
function closeLogout() {
  document.getElementById("dropdownMenu").style.display = "none";
}
function openLogin() {
  document.getElementById("loginPopup").style.display = "flex";
}

function closeLogin() {
  document.getElementById("loginPopup").style.display = "none";
}

function loginUser() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  fetch("login.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.status === "success") {
        closeLogin();
        checkLoginStatus(); // 🔥 refresh UI with username
      }
      else {
        alert(data.status);
      }
    });
}

// register toggle

function showRegister() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("registerForm").style.display = "block";
}

function showLogin() {
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("registerForm").style.display = "none";
}

function registerUser() {
  const username = document.getElementById("username").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;

  fetch("register.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password })
  })
    .then(res => res.text())
    .then(data => {
      alert("Registered Successfully 🎉");
      showLogin(); // switch back
    });
}

let isLoggedIn = false;

document.addEventListener("DOMContentLoaded", () => {
  checkLoginStatus();
});

function checkLoginStatus() {
  fetch("checklogin.php")
    .then(res => res.json())
    .then(data => {
      const btn = document.getElementById("authBtn");

      if (!btn) {
        console.log("Button not found ❌");
        return;
      }

      if (data.loggedIn) {
        isLoggedIn = true;
        btn.innerText = data.username;

        btn.onclick = () => {
          document.getElementById("dropdownMenu").style.display = "block";
        };

      } else {
        isLoggedIn = false;
        btn.innerText = "Login";

        btn.onclick = () => {
          openLogin(); // 🔥 THIS MUST WORK
        };
      }
    });
}


function logoutUser() {
  fetch("logout.php")
    .then(res => res.json())
    .then(data => {
      console.log(data);

      // update UI instantly
      isLoggedIn = false;

      const btn = document.getElementById("authBtn");
      btn.innerText = "Login";
      btn.onclick = openLogin;

      // hide dropdown
      document.getElementById("dropdownMenu").style.display = "none";

      alert("Logged out 👋");
    });
}

document.getElementById("authBtn").addEventListener("click", () => {
  console.log("Button Clicked 🔥");
});



document.addEventListener("DOMContentLoaded", () => {

  const searchBox = document.getElementById("searchInput");

  if (searchBox) {
    searchBox.addEventListener("input", function () {

      const value = this.value.toLowerCase();

      const filteredGames = allGames.filter(game =>
        game.title.toLowerCase().includes(value)
      );

      renderGames(filteredGames);
    });
  }

});

// nav catagories
function filterGames(category) {

  const filteredGames = allGames.filter(game =>
    game.category === category
  );

  renderGames(filteredGames);

}


// trending games fetching

const trendingGames = allGames.filter(game =>
  game.trending === "yes"
);

renderTrendingGames(trendingGames);



function renderTrendingGames(data) {

  const wrapper = document.getElementById("trendingWrapper");

  if (!wrapper) {
    console.log("Trending wrapper not found ❌");
    return;
  }

  let html = "";

  data.forEach(game => {

    html += `
        <div class="trend-card">

            <img src="${game.image}">

            <div class="trend-info">
                <h3>${game.title}</h3>

                <a href="${game.play_link}" target="_blank">
                    <button>▶ Play</button>
                </a>
            </div>

        </div>
        `;
  });

  wrapper.innerHTML = html;
}



function showTrending() {

  const trendingGames = allGames.filter(game =>
    game.trending === "yes"
  );

  renderGames(trendingGames);
}
// mylist login section 


function openMyList(event) {

  event.preventDefault();

  if (!isLoggedIn) {

    openLogin();
    return;
  }

  window.location.href = "mylist.php";
}

fetch("getgames.php")
  .then(res => res.json())
  .then(data => {

    allGames = data;

    renderGames(data);

    const trendingGames = allGames.filter(game =>
      game.trending === "yes"
    );

    renderTrendingGames(trendingGames);

//playstation games

    const playGames = allGames.filter(game =>
      game.category?.toLowerCase() === "playstation"
    );

    console.log("PLAY GAMES:", playGames);

    renderplayGames(playGames);

//free games 

    const freeGames = allGames.filter(game =>
      game.category?.toLowerCase() === "free"
    );

    console.log("FREE GAMES:", freeGames);

    renderfreeGames(freeGames);
  });

// playstation hits 


function renderplayGames(data) {

  const wrapper = document.getElementById("playstationWrapper");


  if (!wrapper) {
    console.log("play wrapper not found ❌");
    return;
  }

  let html = "";

  data.forEach(game => {

    html += `
        <div class="play-card">

            <img src="${game.image}">

            <div class="play-info">
                <h3>${game.title}</h3>

                <a href="${game.play_link}" target="_blank">
                    <button>▶ Play</button>
                </a>
            </div>

        </div>
        `;
  });

  wrapper.innerHTML = html;
}


function showplaystation() {

  const playGames = allGames.filter(game =>
    game.playstation === "yes"
  );

  renderGames(playGames);
}

// free games

function renderfreeGames(data) {

  const wrapper = document.getElementById("freeWrapper");


  if (!wrapper) {
    console.log("free play wrapper not found ❌");
    return;
  }

  let html = "";

  data.forEach(game => {

    html += `
        <div class="play-card">

            <img src="${game.image}">

            <div class="play-info">
                <h3>${game.title}</h3>

                <a href="${game.play_link}" target="_blank">
                    <button>▶ Play</button>
                </a>
            </div>

        </div>
        `;
  });

  wrapper.innerHTML = html;
}


function showfree() {

  const freeGames = allGames.filter(game =>
    game.free === "yes"
  );

  renderGames(freeGames);
}