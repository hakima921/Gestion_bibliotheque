const API_URL = "http://127.0.0.1:8000/api/livres";

const HEADERS = {
  "Content-Type": "application/json",
  "Accept": "application/json"
};

const CHAMPS = ["titre", "auteur", "prix", "quantite"];


const form = document.getElementById("livreForm");
const tableBody = document.getElementById("tableBody");
const modal = new bootstrap.Modal(document.getElementById("modalSuppression"));

let idASupprimer = null;

function echapper(texte) {
  const div = document.createElement("div");
  div.textContent = texte;
  return div.innerHTML;
}

function afficherMessage(texte, type = "success") {
  const zone = document.getElementById("alerte");
  const icone = type === "success" ? "check-circle" : "exclamation-circle";

  zone.innerHTML = `
    <div class="alert alert-${type} shadow d-flex align-items-start" role="alert">
      <i class="bi bi-${icone} me-2 fs-5"></i>
      <div>${texte}</div>
    </div>`;

  setTimeout(() => (zone.innerHTML = ""), 4500);
}

function formatPrix(valeur) {
  return Number(valeur).toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + " DH";
}

function badgeStock(quantite) {
  if (quantite === 0) return `<span class="badge text-bg-danger">Épuisé</span>`;
  return `<span class="badge text-bg-success">${quantite}</span>`;
}


function effacerErreurs() {
  CHAMPS.forEach(nom => {
    const input = document.getElementById(nom);
    input.classList.remove("is-invalid");
    input.nextElementSibling.textContent = "";
  });
}

function afficherErreursChamps(erreurs) {
  Object.entries(erreurs).forEach(([nom, messages]) => {
    const input = document.getElementById(nom);
    if (input) {
      input.classList.add("is-invalid");
      input.nextElementSibling.textContent = messages.join(" ");
    }
  });
}


async function chargerLivres() {
  try {
    const reponse = await fetch(API_URL, { headers: { Accept: "application/json" } });
    const json = await reponse.json();
    const livres = json.data;

    document.getElementById("compteur").textContent =
      livres.length + " livre(s) au catalogue";

    if (livres.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="6" class="text-center text-muted py-5">
            <i class="bi bi-inbox fs-2 d-block mb-2"></i>
            Aucun livre dans le catalogue.
          </td>
        </tr>`;
      return;
    }

    tableBody.innerHTML = livres.map(livre => `
      <tr>
        <td class="ps-4 text-muted">#${livre.id}</td>
        <td class="texte fw-semibold">${echapper(livre.titre)}</td>
        <td class="texte">${echapper(livre.auteur)}</td>
        <td class="text-end">${formatPrix(livre.prix)}</td>
        <td class="text-center">${badgeStock(livre.quantite)}</td>
        <td class="text-end pe-4">
          <button class="btn btn-sm btn-outline-primary me-1"
                  onclick="editer(${livre.id})">
            <i class="bi bi-pencil"></i> Modifier
          </button>
          <button class="btn btn-sm btn-outline-danger"
                  onclick="demanderSuppression(${livre.id})">
            <i class="bi bi-trash"></i> Supprimer
          </button>
        </td>
      </tr>`).join("");

  } catch (erreur) {
    afficherMessage("Impossible de contacter l'API. Vérifiez que le serveur Laravel est lancé.", "danger");
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  effacerErreurs();

  const id = document.getElementById("livreId").value;

  const livre = {
    titre: document.getElementById("titre").value.trim(),
    auteur: document.getElementById("auteur").value.trim(),
    prix: document.getElementById("prix").value,
    quantite: document.getElementById("quantite").value
  };

  try {
    const reponse = await fetch(id ? `${API_URL}/${id}` : API_URL, {
      method: id ? "PUT" : "POST",
      headers: HEADERS,
      body: JSON.stringify(livre)
    });
    const data = await reponse.json();

    if (reponse.ok) {
      afficherMessage(id ? "Livre modifié avec succès." : "Livre ajouté avec succès.");
      reinitialiser();
      chargerLivres();
    } else if (reponse.status === 422) {
      afficherErreursChamps(data.errors || {});
      afficherMessage("Veuillez corriger les champs en erreur.", "danger");
    } else {
      afficherMessage(data.message || "Une erreur est survenue.", "danger");
    }

  } catch (erreur) {
    afficherMessage("Impossible de contacter l'API.", "danger");
  }
});

async function editer(id) {
  try {
    const reponse = await fetch(`${API_URL}/${id}`, { headers: { Accept: "application/json" } });

    if (!reponse.ok) {
      afficherMessage("Livre introuvable.", "danger");
      return;
    }

    const { data } = await reponse.json();

    effacerErreurs();
    document.getElementById("livreId").value = data.id;
    document.getElementById("titre").value = data.titre;
    document.getElementById("auteur").value = data.auteur;
    document.getElementById("prix").value = data.prix;
    document.getElementById("quantite").value = data.quantite;

    document.getElementById("formTitre").textContent = "Modifier le livre #" + data.id;
    document.getElementById("formIcone").className = "bi bi-pencil-square me-2";
    window.scrollTo({ top: 0, behavior: "smooth" });

  } catch (erreur) {
    afficherMessage("Impossible de contacter l'API.", "danger");
  }
}

async function demanderSuppression(id) {
  idASupprimer = id;

  let titre = "#" + id;
  try {
    const reponse = await fetch(`${API_URL}/${id}`, { headers: { Accept: "application/json" } });
    if (reponse.ok) {
      const { data } = await reponse.json();
      titre = data.titre;
    }
  } catch (erreur) { }

  document.getElementById("modalTexte").innerHTML =
    `Voulez-vous vraiment supprimer <strong>${echapper(titre)}</strong> ? Cette action est irréversible.`;
  modal.show();
}

document.getElementById("confirmerSuppression").addEventListener("click", async () => {
  modal.hide();

  try {
    const reponse = await fetch(`${API_URL}/${idASupprimer}`, {
      method: "DELETE",
      headers: { Accept: "application/json" }
    });

    if (reponse.ok) {
      afficherMessage("Livre supprimé avec succès.");
      if (document.getElementById("livreId").value == idASupprimer) reinitialiser();
    } else {
      afficherMessage("Suppression impossible : livre introuvable.", "danger");
    }
    chargerLivres();

  } catch (erreur) {
    afficherMessage("Impossible de contacter l'API.", "danger");
  }
});

function reinitialiser() {
  form.reset();
  effacerErreurs();
  document.getElementById("livreId").value = "";
  document.getElementById("formTitre").textContent = "Ajouter un livre";
  document.getElementById("formIcone").className = "bi bi-plus-circle me-2";
}

document.getElementById("annuler").addEventListener("click", reinitialiser);


chargerLivres();