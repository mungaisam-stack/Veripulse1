const input = document.getElementById("cityInput");
const findBtn = document.getElementById("findBtn");
const resetBtn = document.getElementById("resetBtn");
const resultDisplay = document.getElementById("resultDisplay");

const API_KEY = "c3cc2121852acc00fcde0ae590bb51cf"; // TEMP (see security section)

async function fetchNews(query) {
    const url = `https://gnews.io/api/v4/search?q=${query}&lang=en&max=5&apikey=${API_KEY}`;

    resultDisplay.innerHTML = "<p>Verifying signals…</p>";

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (!data.articles || data.articles.length === 0) {
            resultDisplay.innerHTML = "<p>No verified reports found.</p>";
            return;
        }

        displayNews(data.articles);
    } catch (err) {
        resultDisplay.innerHTML = "<p style='color:red'>Verification failed.</p>";
        console.error(err);
    }
}

function displayNews(articles) {
    resultDisplay.innerHTML = "";

    articles.forEach(article => {
        const card = document.createElement("div");
        card.className = "news-card";

        card.innerHTML = `
            <img src="${article.image || 'https://via.placeholder.com/300x150'}">
            <div class="card-content">
                <h3>${article.title}</h3>
                <p>${article.description || "No description available."}</p>
                <div class="card-footer">
                    <span>${article.source.name}</span>
                    <button class="share-btn" onclick="window.open('${article.url}')">
                        Read More
                    </button>
                </div>
            </div>
        `;

        resultDisplay.appendChild(card);
    });
}

findBtn.addEventListener("click", () => {
    if (input.value.trim()) fetchNews(input.value.trim());
});

resetBtn.addEventListener("click", () => {
    input.value = "";
    resultDisplay.innerHTML = "<p>Waiting for a topic…</p>";
});


