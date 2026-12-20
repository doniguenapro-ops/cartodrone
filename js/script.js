// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== MENU =====
//--Menu burger--//
const burger=document.querySelector(".burger");
const navigation=document.querySelector(".menu")


burger.addEventListener("click", function() {
    burger.classList.toggle("ouvert");
    navigation.classList.toggle("ouvert");

    
    const menuOuvert = burger.classList.contains("ouvert");
    burger.setAttribute("aria-expanded", menuOuvert);
    burger.setAttribute("aria-label", menuOuvert ? "Fermer le menu" : "Ouvrir le menu");
})

const liensMenu=document.querySelectorAll(".menu a");
liensMenu.forEach(function(lien) {
    lien.addEventListener("click", function() {
        burger.classList.remove("ouvert");
        navigation.classList.remove("ouvert");
        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", "Ouvrir le menu");
 });
});

// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====
const maÏs=document.querySelector("#maÏs");
const tomate=document.querySelector("#tomate");
const manioc=document.querySelector("#manioc");
const piment=document.querySelector("#piment");
const gombo=document.querySelector("#gombo");
const maubergine=document.querySelector("#maubergine");
const Cacao=document.querySelector("#Cacao");
const poivron=document.querySelector("#poivron");
const morenga=document.querySelector("#morenga");
const papaye=document.querySelector("#papaye");
const concombre=document.querySelector("#concombre");
let Reponse1=document.querySelector("#Reponse1");
let Reponse2=document.querySelector("#Reponse2");
let Reponse3=document.querySelector("#Reponse3");






// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====
