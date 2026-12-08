const usersContainer = document.querySelector("#users");
const generateButton = document.querySelector("#generateUsers");

async function userGenerator() {
    try {
        const response = await fetch("https://randomuser.me/api/");
        if (!response.ok){
            throw Error("error");
        }

        const data = await response.json();
        const user = data.results[0];

        usersContainer.innerHTML = `
            <div class="col-12 col-md-6 col-lg-4 mx-auto">
                <div class="card">
                    <img src="${user.picture.large}" class="card-img-top" alt="Profile photo">
                    <div class="card-body">
                        <h2 class="card-title h5">${user.name.first} ${user.name.last}</h2>
                        <p class="card-text">${user.email}</p>
                        <p class="card-text">${user.location.city}, ${user.location.country}</p>
                        <p class="card-text">${user.phone}</p>
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        usersContainer.textContent = "try again.";
        console.error(error);
    }
}

generateButton.addEventListener("click", userGenerator);
userGenerator();