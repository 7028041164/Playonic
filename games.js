let allGames = [];

// JSON LOAD
fetch("games.json")
  .then(res => res.json())
  .then(data => {
    
    allGames = data;
    
    console.log(
      "✅ Games Loaded:",
      allGames.length
    );
    
  })
  .catch(err =>
    console.error(
      "❌ JSON Error:",
      err
    )
  );


// SEARCH FUNCTION
function searchGames(query) {
  
  query =
    query.trim().toLowerCase();
  
  if (!query) return [];
  
  return allGames.filter(game => {
    
    const title =
      (game.title || "")
      .toLowerCase();
    
    const tags =
      Array.isArray(game.tags) ?
      game.tags.join(" ")
      .toLowerCase() :
      "";
    
    return (
      title.includes(query) ||
      tags.includes(query)
    );
    
  });
  
}


// INPUT EVENT
document.querySelector(
  ".search-input"
).addEventListener(
  "input",
  e => {
    
    const results =
      searchGames(e.target.value);
    
    console.log(
      "🔍 Results:",
      results
    );
    
    const container =
      document.getElementById(
        "search-result-card"
      );
    
    if (!container) return;
    
    // EMPTY
    if (
      e.target.value.trim() === ""
    ) {
      
      container.innerHTML = "";
      return;
      
    }
    
    // RESULTS
    container.innerHTML =
      results.length ?
      
      `
      <div class="search-results-wrapper">

        ${results.map(game => `

          <div class="search-result-card"
               data-id="${game.id}">

            <img src="${game.img}"
                 alt="${game.title}">

            <div class="search-game-info">
              <h3>${game.title}</h3>
                  <div class="search-developer">
      ${game.developer || "Playonic"}
    </div>
            </div>

          </div>

        `).join("")}

      </div>
      `
      
      :
      
      "<p style='color:white'>No games found</p>";
    
    
    
    // CLICK EVENT
    document.querySelectorAll(
      ".search-result-card"
    ).forEach(card => {
      
      card.addEventListener(
        "click",
        () => {
          
          const id =
            card.dataset.id;
          
          console.log(
            "🎮 CLICKED ID:",
            id
          );
          
          playGame(id);
          
        }
      );
      
    });
    
  }
);


// PLAY GAME
function playGame(id) {
  
  const game =
    allGames.find(g =>
      String(g.id) ===
      String(id)
    );
  
  console.log(
    "🚀 OPEN GAME:",
    game
  );
  
  if (!game) {
    
    console.error(
      "❌ GAME NOT FOUND"
    );
    
    return;
    
  }
  
  // SAVE
  localStorage.setItem(
    "selectedGameId",
    game.id
  );
  
  // OPEN
  window.location.href =
    `view-page.html?id=${game.id}`;
  
}





