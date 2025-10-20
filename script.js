function verifierMotDePasse() {
const motDePasse = document.getElementById("password").value;
const message = document.getElementById("message");


if (motDePasse === "01052025") { // 💖 tu peux changer le mot de passe ici
    message.style.color = "#d63384";
    message.style.fontSize = "1.1em";
    message.style.lineHeight = "1.6";
    message.innerHTML = `
        Hey baby this is from me <b>Adel</b> 💞<br>
        like you know it I don’t have money to come see you and sorry about that <br>
        but I do have <b>skill in tech</b>... so I made this for you with love and code 💌<br><br>
        <span style="font-size:0.9em; color:#ff4081;">(Tap anywhere or press Enter to continue)</span>
    `;

    // Désactiver le bouton après succès pour éviter le double clic
    const btn = document.querySelector("button");
    btn.disabled = true;

    // Attendre une interaction après le message
    setTimeout(() => {
        const proceed = () => window.location.href = "main.html";

        // Clique n'importe où (mais pas sur le bouton déjà cliqué)
        document.body.addEventListener("click", proceed, { once: true });

        // Ou appui sur Entrée
        document.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                proceed();
            }
        }, { once: true });
    }, 500); // petit délai pour éviter le clic du bouton
} else {
    message.textContent = "not the right one 😓​";
    message.style.color = "red";
}


}
