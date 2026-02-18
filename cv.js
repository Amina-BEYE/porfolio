document.addEventListener("DOMContentLoaded", function () {
    console.log("Le script fonctionne !");
    
    const words = ["Développeur", "Cartographe", "Géomaticienne"];
    let index = 0;
    const textElement = document.getElementById("animatedText");

    if (!textElement) {
        console.error("L'élément #animatedText n'existe pas !");
        return;
    }

    function typeEffect(word, callback) {
        textElement.textContent = "";
        let i = 0;

        function typeLetter() {
            if (i < word.length) {
                textElement.textContent += word[i];
                i++;
                setTimeout(typeLetter, 100); // 100ms entre chaque lettre
            } else {
                setTimeout(callback, 1000); // Attente avant le mot suivant
            }
        }

        typeLetter();
    }

    function startAnimation() {
        typeEffect(words[index], function () {
            index = (index + 1) % words.length;
            startAnimation();
        });
    }

    startAnimation(); // Démarrer l'animation
});

function changerCarte(carteId) {
    const images = {
        "carte1": "/image/carte1.jpeg",
        "carte2": "/image/carte2.jpeg",
        "carte3": "/image/carte3.jpeg"
    };

    document.getElementById("carte-image").src = images[carteId];
}
