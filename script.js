const linkContainer = document.getElementById("linkContainer");
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const siteName = document.getElementById("siteName");
const siteURL = document.getElementById("siteURL");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const addBtn = document.getElementById("addBtn");
const search = document.getElementById("search");

let links = JSON.parse(localStorage.getItem("amanat_links")) || [];
let editIndex = -1;

function saveLinks() {
    localStorage.setItem("amanat_links", JSON.stringify(links));
}

function openPopup(title) {
    popupTitle.textContent = title;
    popup.classList.remove("hidden");
}

function closePopup() {
    popup.classList.add("hidden");
    siteName.value = "";
    siteURL.value = "";
    editIndex = -1;
}

addBtn.onclick = function () {
    openPopup("Add Website");
};

cancelBtn.onclick = closePopup;

function renderLinks() {

    linkContainer.innerHTML = "";

    const keyword = search.value.toLowerCase();

    links.forEach((link, index) => {

        if (!link.name.toLowerCase().includes(keyword)) return;

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${link.name}</h3>

            <div class="actions">
                <button class="editBtn" data-index="${index}">✏️</button>
                <button class="deleteBtn" data-index="${index}">🗑️</button>
            </div>
        `;

        card.addEventListener("click", function (e) {

            if (e.target.tagName === "BUTTON") return;

            window.open(link.url, "_blank");

        });

        linkContainer.appendChild(card);

    });

}

saveBtn.onclick = function () {

    const name = siteName.value.trim();
    let url = siteURL.value.trim();

    if (name === "" || url === "") {
        alert("Please fill all fields.");
        return;
    }

    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
    }

    links.push({
        name: name,
        url: url
    });

    saveLinks();
    renderLinks();
    closePopup();

};

search.addEventListener("input", renderLinks);

renderLinks();
// ===== Edit & Delete =====

linkContainer.addEventListener("click", function (e) {

    // Edit
    if (e.target.classList.contains("editBtn")) {

        const index = Number(e.target.dataset.index);

        editIndex = index;

        siteName.value = links[index].name;
        siteURL.value = links[index].url;

        popupTitle.textContent = "Edit Website";
        popup.classList.remove("hidden");

    }

    // Delete
    if (e.target.classList.contains("deleteBtn")) {

        const index = Number(e.target.dataset.index);

        if (confirm("Delete this website?")) {

            links.splice(index, 1);

            saveLinks();

            renderLinks();

        }

    }

});


// Replace the old saveBtn.onclick with this one

saveBtn.onclick = function () {

    const name = siteName.value.trim();
    let url = siteURL.value.trim();

    if (name === "" || url === "") {

        alert("Please fill all fields.");

        return;

    }

    if (!url.startsWith("http://") &&
        !url.startsWith("https://")) {

        url = "https://" + url;

    }

    if (editIndex === -1) {

        links.push({

            name: name,
            url: url

        });

    } else {

        links[editIndex] = {

            name: name,
            url: url

        };

    }

    saveLinks();

    renderLinks();

    closePopup();

};