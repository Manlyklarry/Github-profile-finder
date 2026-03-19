const input = document.getElementById("searchInput");
const button = document.getElementById("searchBtn");
const profileContainer = document.getElementById("profile");

function displayProfile(user) {
  profileContainer.innerHTML = `
      <div class="card">
         <img src="${user.avatar_url}" alt="Profile Imae" />
         <h2>${user.name}</h2>
         <p>${user.bio}</p>
         <p>Followers: ${user.followers}</p>
         <p>Following: ${user.following}</p>
         <p>Repos: ${user.public_repos}</p>
      </div>
    `;
}

button.addEventListener("click", async () => {
  const username = input.value;

  if (username === "") {
    alert("Please enter a username");
    return;
  }

  const response = await fetch(`https://api.github.com/users/${username}`);
  console.log(response);
  const data = await response.json();

  displayProfile(data);
});
