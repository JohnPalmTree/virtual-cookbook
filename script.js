const form = document.getElementById("recipe-form");
const nameInput = document.getElementById("recipe-name");
const instructionsInput = document.getElementById("recipe-instructions");
const recipeList = document.getElementById("recipe-list");

let recipes = JSON.parse(localStorage.getItem("recipes")) || [];

function saveRecipes() {
    localStorage.setItem("recipes", JSON.stringify(recipes));
}

form.addEventListener("submit", (e) => { // e = event object
    e.preventDefault(); // do not reload page after submitting!
    const name = nameInput.value.trim();
    const instructions = instructionsInput.value.trim();

    if (!name || !instructions) return;

    const recipe = { name, instructions };
    recipes.push(recipe);
    saveRecipes();
    renderRecipes();
    form.reset();
});

function renderRecipes() {
  recipeList.innerHTML = "";

  recipes.forEach((recipe, index) => {
    const li = document.createElement("li");
    li.textContent = `${recipe.name}: ${recipe.instructions} `;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.style.marginLeft = "10px";
    deleteBtn.addEventListener("click", () => {
      // Remove recipe from array
      recipes.splice(index, 1);
      // Update localStorage
      localStorage.setItem("recipes", JSON.stringify(recipes));
      // Re-render list
      renderRecipes();
    });

    li.appendChild(deleteBtn);
    recipeList.appendChild(li);
  });
}

const search = document.getElementById("search");
search.addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = recipes.filter(r =>
    r.name.toLowerCase().includes(term) ||
    r.instructions.toLowerCase().includes(term)
  );
  renderFilteredRecipes(filtered);
});

function renderFilteredRecipes(list) {
  recipeList.innerHTML = "";
  list.forEach((r, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${r.name}</strong>: ${r.instructions}`;
    recipeList.appendChild(li);
  });
}

renderRecipes();