// Changer la photo de profil
const profile = document.getElementById("profilePhoto");
profile.addEventListener("click", () => {
  const file = document.createElement("input");
  file.type = "file";
  file.accept = "image/*";

  file.onchange = e => {
    const img = e.target.files[0];
    if (!img) return;

    const reader = new FileReader();
    reader.onload = ev => profile.src = ev.target.result;
    reader.readAsDataURL(img);
  };

  file.click();
});

const btn = document.getElementById("darkModeBtn");

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        btn.textContent = " Mode clair";
    } else {
        btn.textContent = "Mode sombre";
    }
});

// Formulaire de contact (démo)
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("cf-name").value;
  alert("Merci " + name + "! (démonstration : message non envoyé)");

  e.target.reset();
});
