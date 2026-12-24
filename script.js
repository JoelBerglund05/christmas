const btn = document.getElementById("top");
const params = new URLSearchParams(window.location.search);

const name = params.get("name") ?? "Unknown";

const htmlName = document.getElementById("name");

htmlName.textContent = name;

btn.addEventListener("click", (e) => {
    btn.setAttribute("class", "top is-clicked");
});
