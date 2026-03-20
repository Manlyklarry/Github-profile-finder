const input = document.getElementById("searchInput");
const button = document.getElementById("searchBtn");
const profileContainer = document.getElementById("profile");

function displayProfile(user, repos) {
  const repoList = repos
    .slice(0, repos.length)
    .map((repo) => {
      return `<li>${repo.name}</li>`;
    })
    .join("");

  profileContainer.innerHTML = `
      <div class="card">
         <img src="${user.avatar_url}" alt="Profile Imae" />
         <h2>${user.name || user.login}</h2>
         <p>${user.bio || "No bio available"}</p>

        <div class="stats">
          <div>
          <strong>${user.followers}</strong>
          <p>Followers</p>
          </div>
           <div>
           <strong>${user.following}</strong>
            <p>Following</p>
           </div>
           <div>
           <strong>${user.public_repos}</strong>
            <p>Repos</p>
           </div>
        </div>

        <h3>Repositories</h3>
        <ul>${repoList}</ul>
      </div>
    `;
}

button.addEventListener("click", async () => {
  const username = input.value;

  if (username === "") {
    alert("Please enter a username");
    return;
  }

  profileContainer.innerHTML = `<p>Loading...</p>`;

  //try using the try catch block to implement the fetch logic
  const userResponse = await fetch(`https://api.github.com/users/${username}`);
  const userData = await userResponse.json();
  console.log(userData);

  if (userData.message === "Not Found") {
    profileContainer.innerHTML = `
     <p>User not found</p>
    `;
    return;
  }

  const repoResponse = await fetch(
    `https://api.github.com/users/${username}/repos`,
  );
  const repoData = await repoResponse.json();
  console.log(repoData);

  displayProfile(userData, repoData);
});

input.addEventListener("keypress", (event) => {
  console.log(event);
  if (event.key === "Enter") {
    button.click();
  }
});
