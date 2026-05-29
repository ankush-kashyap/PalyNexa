fetch("getmylist.php")
.then(res => res.json())
.then(data => {
    const container = document.getElementById("gameContainer");

    if (data.length === 0) {
        container.innerHTML = "<h2>No games in your list 😢</h2>";
        return;
    }

    data.forEach(game => {
        container.innerHTML += `
        <div class="game-card">
            <img src="${game.image}">
            <div class="game-info">
                <h3>${game.title}</h3>
                <div class="mylist-button">
                    <button onclick="removeFromList(${game.id})">Remove</button>
                    <a href="${game.play_link}" target="_blank">
                        <button>▶ Play</button>
                    </a>
                </div>    
            </div>
        </div>
        `;
    });
});

// remove button
function removeFromList(gameId) {
    fetch("removeFromList.php", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ game_id: gameId })
    })
    .then(res => res.text())
    .then(() => {
        alert("Removed ❌");
        location.reload();
    });
}