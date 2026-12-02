const input = document.getElementById("searchInput");
const cards = document.querySelectorAll(".PokeTemplate");

const normalize = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

input.addEventListener("input", () => {
  const query = normalize(input.value);

  cards.forEach((card) => {
    const name = normalize(card.querySelector(".PokeTitre h1").textContent);
    card.style.display = name.includes(query) ? "" : "none";
  });
});

const overlay = document.createElement("div");
overlay.className = "PokeOverlay";
document.body.appendChild(overlay);

let big = null;

function openCard(card) {
  big = card.cloneNode(true);
  big.classList.add("PokeBig");
  big.style.display = "";

  const s = Math.min(1.8, (innerHeight * 0.9) / 400, (innerWidth * 0.9) / 280);
  big.style.setProperty("--s", s);

  const sweep = document.createElement("span");
  sweep.className = "PokeSweep";
  big.appendChild(sweep);

  overlay.innerHTML = "";
  overlay.appendChild(big);
  overlay.classList.add("open");
}

function closeCard() {
  overlay.classList.remove("open");
  big = null;
}

cards.forEach((card) => card.addEventListener("click", () => openCard(card)));

overlay.addEventListener("pointermove", (e) => {
  if (!big) return;

  const tx = e.clientX / innerWidth - 0.5;
  const ty = e.clientY / innerHeight - 0.5;
  big.style.setProperty("--ry", `${tx * 20}deg`);
  big.style.setProperty("--rx", `${-ty * 20}deg`);

  const r = big.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * 100;
  const y = ((e.clientY - r.top) / r.height) * 100;
  big.style.setProperty("--mx", `${x}%`);
  big.style.setProperty("--my", `${y}%`);
});

overlay.addEventListener("click", closeCard);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCard();
});

const catBtn = document.getElementById("catFactBtn");
const catText = document.getElementById("catFactText");

catBtn.addEventListener("click", async () => {
  catBtn.disabled = true;
  catText.textContent = "Chargement…";

  try {
    const res = await fetch("https://catfact.ninja/fact");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    catText.textContent = data.fact;
  } catch (err) {
    catText.textContent = "Impossible de récupérer un fait sur les chats 😿";
    console.error(err);
  } finally {
    catBtn.disabled = false;
  }
});

console.log(" Mon pokémon préféré c'est amphynobi ");

const pokemons = [
  { nom: "Draco" },
  { nom: "Amphi" },
  { nom: "Pikachu" },
  { nom: "Bulbizard" },
  { nom: "Groudon" },
];

console.log(pokemons[0].nom);
console.log(pokemons[1].nom);
console.log(pokemons[2].nom);
console.log(pokemons[3].nom);
console.log(pokemons[4].nom);

const pokebouton = document.getElementById("pokeFactBtn");
const pokebouton2 = document.getElementById("pokeFactBtn2");

pokebouton.addEventListener("click", async () => {
  pokebouton.disabled = true;

  document.querySelector(".PokeApi")?.remove();

  try {
    const [resPoke, resEsp] = await Promise.all([
      fetch("https://pokeapi.co/api/v2/pokemon/greninja"),
      fetch("https://pokeapi.co/api/v2/pokemon-species/greninja"),
    ]);
    if (!resPoke.ok || !resEsp.ok) throw new Error("Erreur HTTP");

    const data = await resPoke.json();
    const espece = await resEsp.json();

    const nom = espece.names.find((n) => n.language.name === "fr").name;
    const pv = data.stats.find((s) => s.stat.name === "hp").base_stat;
    const attaques = data.moves.slice(0, 2).map((m) => m.move.name);
    const image =
      data.sprites.other["official-artwork"].front_default ||
      data.sprites.front_default;
    const description = espece.flavor_text_entries
      .find((e) => e.language.name === "fr")
      .flavor_text.replace(/[\n\f]/g, " ");

    const carte = document.createElement("div");
    carte.className = "PokeTemplate eau PokeApi";
    carte.innerHTML = `
      <div class="PokeTitre">
        <h1>${nom}</h1><h1>${pv}PV</h1>
      </div>
      <div class="PokePhoto">
        <img class="TempPokePhoto" src="${image}" alt="${nom}">
        <ol class="PokeDesc">
          <li>${attaques[0]}</li>
          <br>
          <li>${attaques[1]}</li>
        </ol>
        <p class="blabla">${description}</p>
      </div>
    `;

    carte.addEventListener("click", () => openCard(carte));

    cards.forEach((card) => (card.style.display = "none"));
    document.querySelector(".Pokedex").appendChild(carte);
  } catch (err) {
    console.error(err);
    alert("Impossible de charger Amphinobi 😿");
  } finally {
    pokebouton.disabled = false;
  }
});

pokebouton2.addEventListener("click", () => {
  document.querySelector(".PokeApi")?.remove();
  input.value = "";
  cards.forEach((card) => (card.style.display = ""));
});

async function chargerDonnees() {
  const reponse = await fetch("https://pokeapi.co/api/v2/pokemon/drakloak");
  const data = await reponse.json();

  console.log(data.name);
  console.log(data.sprites.front_default);
}

chargerDonnees();