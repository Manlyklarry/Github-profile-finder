const input = document.getElementById("searchInput");
const button = document.getElementById("searchBtn");
const profileContainer = document.getElementById("profile");

function displayProfile(user) {
  profileContainer.innerHTML = `
      <div class="card">
         <img src="${user.avatar_url}" alt="Profile Imae" />
         <h2>${user.name || user.login}</h2>
         <p>${user.bio || "No bio available"}</p>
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

  profileContainer.innerHTML = `<p>Loading...</p>`;

  //try using the try catch block to implement the fetch logic
  const response = await fetch(`https://api.github.com/users/${username}`);
  console.log(response);
  const data = await response.json();
  console.log(data);

  if (data.message === "Not Found") {
    profileContainer.innerHTML = `
     <p>User not found</p>
    `;
    return;
  }

  displayProfile(data);
});
