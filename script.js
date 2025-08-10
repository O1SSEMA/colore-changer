// Attendre que le contenu du DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    
    // Sélectionner les éléments color-box et change-color-btn
    const colorBox = document.getElementById('color-box');
    const changeColorBtn = document.getElementById('change-color-btn');
    
    // Fonction pour générer une couleur aléatoire
    function getRandomColor() {
        // Générer des valeurs hexadécimales aléatoires
        const letters = '0123456789ABCDEF';
        let color = '#';
        
        // Construire le code couleur hexadécimal
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        
        return color;
    }
    
    // Ajouter un écouteur d'événement au bouton
    changeColorBtn.addEventListener('click', function() {
        // Générer une nouvelle couleur aléatoire
        const newColor = getRandomColor();
        
        // Changer la couleur d'arrière-plan de la boîte de couleurs
        colorBox.style.backgroundColor = newColor;
    });
    
});