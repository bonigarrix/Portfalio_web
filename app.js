const urlApi = 'https://api.github.com/users/bonigarrix';

CargarUsuario = () => {
    fetch(urlApi)
        .then(response => response.json())
        .then(usuario => {
            console.log("Datos recibidos:", usuario);
            mostrarUsuario(usuario);
        });
};

mostrarUsuario = (usuario) => {
    const contenedor = document.getElementById("perfil-container");
    contenedor.innerHTML = "";

    const tarjeta = document.createElement("div");
    tarjeta.innerHTML = `
        <img src="${usuario.avatar_url}" alt="Avatar" class="profile-img mb-3">
        <h1 class="display-5">${usuario.name || usuario.login}</h1>
        <p class="lead">${usuario.bio || "Huejutla de Reyes, Hidalgo"}</p>
        <div class="d-flex justify-content-center gap-3 flex-wrap">
            <span class="badge bg-primary">${usuario.location || "GitHub"}</span>
            <span class="badge bg-success">Repos: ${usuario.public_repos}</span>
            <span class="badge bg-dark">Followers: ${usuario.followers}</span>
        </div>
    `;
    contenedor.appendChild(tarjeta);
};

mostrarRepos = () => {
    fetch(`${urlApi}/repos?sort=updated&per_page=6&direction=desc`)
        .then(response => response.json())
        .then(data => {
            const contenedor = document.getElementById("repos-container");
            contenedor.innerHTML = "";

            data.forEach(repo => {
                const tarjeta = document.createElement("div");
                tarjeta.classList.add("col");
                tarjeta.innerHTML = `
                    <div class="card repo-card border-0 shadow-sm h-100">
                        <div class="card-body">
                            <h5 class="card-title text-primary">${repo.name}</h5>
                            <p class="card-text text-muted small">
                                ${repo.description || "Repositorio sin descripción"}
                            </p>
                            <a href="${repo.html_url}" target="_blank"
                               class="btn btn-sm btn-outline-dark">
                               Ver Código
                            </a>
                        </div>
                    </div>
                `;
                contenedor.appendChild(tarjeta);
            });
        });
};

mostrarSeguidores = () => {
    fetch(`${urlApi}/followers?per_page=12`)
        .then(response => response.json())
        .then(data => {
            const lista = document.getElementById("followers-container");
            lista.innerHTML = "";

            data.forEach(seguidor => {
                const tarjeta = document.createElement("div");
                tarjeta.classList.add("text-center");
                tarjeta.innerHTML = `
                    <img src="${seguidor.avatar_url}" alt="Avatar" class="follower-img">
                    <p class="small mt-1">${seguidor.login}</p>
                `;
                lista.appendChild(tarjeta);
            });
        });
};

CargarUsuario();
mostrarRepos();
mostrarSeguidores();
