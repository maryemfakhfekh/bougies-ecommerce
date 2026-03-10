// Sélectionner les éléments nécessaires avec querySelector '(.prev-btn classe)
const prevButton = document.querySelector('.prev-btn');
const nextButton = document.querySelector('.next-btn');
const slider = document.querySelector('.candles-slider');//selectionne l'element contenat toutes les bougies

// Index de la diapositive actuelle
let slideIndex = 0;//premiere dispsitive est affichée

// Nombre d'éléments visibles par diapositive
const itemsPerSlide = 2.55;  

// Liste des produits avant la recherche(tableau pour stocker toutes les produits)
let allProducts = [];

// Fonction pour mettre à jour la position du slider
function updateSliderPosition() {
  const offset = -(slideIndex * (100 / itemsPerSlide)) + '%';//offset calcule le deplacement du slider(deplacer le slider horizontalement)
  slider.style.transform = `translateX(${offset})`;// applique la transformation css pour deplacer le slider
}

// Fonction pour passer à la diapositive précédente
prevButton.addEventListener('click', () => {//(click est un event)(=> remplace la syntaxe classique de fonction)
  if (slideIndex === 0) {
    slideIndex = Math.ceil(slider.children.length / itemsPerSlide) - 1;//(slider.children donne nombre total d'element slider)(-1 pour revenir a la derniere diapositive)
  } else {
    slideIndex--;//(fait defiler les diapositives vers la gauche)
  }
  updateSliderPosition();//(mettre a jour la position de slider)
});

// Fonction pour passer à la diapositive suivante
nextButton.addEventListener('click', () => {
  if (slideIndex >= Math.ceil(slider.children.length / itemsPerSlide) - 1) {//calculer le nombre total de page necessaire
    slideIndex = 0;
  } else {
    slideIndex++;
  }
  updateSliderPosition();
});

// Fonction pour initialiser les produits
function initializeProducts() {
  allProducts = Array.from(document.querySelectorAll('.candle-card')); // Récupère toutes les bougies ont la classe '.candle-card'(arry convertit une liste en tableau)
  allProducts.forEach(product => {//(forEach est utiliser pour parcourir chaque element dans le tableau)
    product.style.display = 'block';  // Affiche tous les produits au départ
  });
  updateSliderPosition();
}

// Initialiser les produits au chargement de la page
initializeProducts();

// Fonction de recherche des bougies
function filterCandles() {
  const searchQuery = document.getElementById('search-box').value.toLowerCase(); // Récupère le texte de la recherche(searchQuery c'est le input)
  const candles = document.querySelectorAll('.candle-card'); // Sélectionne toutes les bougies
  //afficher ou cacher les produits selon la recherche
  let foundAny = false;

  candles.forEach(candle => {
    const candleName = candle.querySelector('h3').textContent.toLowerCase(); // Récupère le nom de la bougie
    
    if (candleName.includes(searchQuery)) {
      candle.style.display = 'block'; // Affiche la bougie si elle correspond
      foundAny = true;
    } else {
      candle.style.display = 'none'; // Cache la bougie si elle ne correspond pas
    }
  });

  if (foundAny) {
    scrollToFirstMatch(); // Si des résultats sont trouvés, fait défiler vers le premier produit visible
  }
}

// Fonction pour faire défiler la page vers le premier produit trouvé
function scrollToFirstMatch() {
  const firstMatch = document.querySelector('.candle-card:not([style="display: none;"])');
  if (firstMatch) {
      firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// Écouteur d'événements pour la barre de recherche
document.getElementById('search-box').addEventListener('input', filterCandles);

// Ajouter un événement pour ajouter un produit au panier
document.addEventListener("DOMContentLoaded", function() {
  const cart = [];  // Tableau pour stocker les articles du panier
  const cartCount = document.getElementById("cart-count");  // Compteur du panier
  const cartItems = document.getElementById("cart-items");  // Liste des articles du panier
  const addToCartButtons = document.querySelectorAll(".add-to-cart");  // Boutons "Add to cart"
  
  addToCartButtons.forEach(button => {
    button.addEventListener("click", function(event) {
      const productId = event.target.getAttribute("data-product-id");
      const productName = event.target.closest(".candle-card").querySelector("h3").textContent;
      
      // Ajouter l'article au panier a la fin du tableau
      cart.push({ id: productId, name: productName });
      
      // Mettre à jour le compteur du panier
      cartCount.textContent = cart.length;
      
      // Afficher le panier dans la modale
      displayCart();
    });
  });
  

  // Alerte quand l'utilisateur clique sur l'icône du panier
  document.getElementById('cart').addEventListener('click', function() {
    alert('Vous avez ' + cart.length + ' produit(s) dans votre panier.');
  });
});


// Sélectionner les éléments nécessaires pour "Gift Ideas"
const prevButtonGift = document.querySelector('#Gift\\ ideas .prev-btn');
const nextButtonGift = document.querySelector('#Gift\\ ideas .next-btn');
const sliderGift = document.querySelector('#Gift\\ ideas .candles-slider');

// Index de la diapositive actuelle
let slideIndexGift = 0;

// Nombre d'éléments visibles par diapositive
const itemsPerSlideGift = 3;  // Par exemple, vous pouvez changer cette valeur

// Fonction pour mettre à jour la position du slider
function updateSliderPositionGift() {
  const offset = -(slideIndexGift * (100 / itemsPerSlideGift)) + '%';
  sliderGift.style.transform = `translateX(${offset})`;
}

// Fonction pour passer à la diapositive précédente
prevButtonGift.addEventListener('click', () => {
  if (slideIndexGift === 0) {
    slideIndexGift = Math.ceil(sliderGift.children.length / itemsPerSlideGift) - 1;
  } else {
    slideIndexGift--;
  }
  updateSliderPositionGift();
});

// Fonction pour passer à la diapositive suivante
nextButtonGift.addEventListener('click', () => {
  if (slideIndexGift >= Math.ceil(sliderGift.children.length / itemsPerSlideGift) - 1) {
    slideIndexGift = 0;
  } else {
    slideIndexGift++;
  }
  updateSliderPositionGift();
});

// Fonction pour initialiser les produits
function initializeGiftProducts() {
  allProductsGift = Array.from(document.querySelectorAll('#Gift\\ ideas .candle-card')); // Récupère toutes les bougies
  allProductsGift.forEach(product => {
    product.style.display = 'block';  // Affiche tous les produits au départ
  });
  updateSliderPositionGift();
}

// Initialiser les produits au chargement de la page (home deco)
initializeGiftProducts();

// Sélectionner les éléments nécessaires pour "Home Deco"
const prevButtonHome = document.querySelector('#Home\\ Deco .prev-btn');
const nextButtonHome = document.querySelector('#Home\\ Deco .next-btn');
const sliderHome = document.querySelector('#Home\\ Deco .candles-slider');

// Index de la diapositive actuelle
let slideIndexHome = 0;

// Nombre d'éléments visibles par diapositive
const itemsPerSlideHome = 3;  // Par exemple, vous pouvez changer cette valeur

// Fonction pour mettre à jour la position du slider
function updateSliderPositionHome() {
  const offset = -(slideIndexHome * (100 / itemsPerSlideHome)) + '%';
  sliderHome.style.transform = `translateX(${offset})`;
}

// Fonction pour passer à la diapositive précédente
prevButtonHome.addEventListener('click', () => {
  if (slideIndexHome === 0) {
    slideIndexHome = Math.ceil(sliderHome.children.length / itemsPerSlideHome) - 1;
  } else {
    slideIndexHome--;
  }
  updateSliderPositionHome();
});

// Fonction pour passer à la diapositive suivante
nextButtonHome.addEventListener('click', () => {
  if (slideIndexHome >= Math.ceil(sliderHome.children.length / itemsPerSlideHome) - 1) {
    slideIndexHome = 0;
  } else {
    slideIndexHome++;
  }
  updateSliderPositionHome();
});

// Fonction pour initialiser les produits
function initializeHomeProducts() {
  allProductsHome = Array.from(document.querySelectorAll('#Home\\ Deco .candle-card')); // Récupère tous les produits "Home Deco"
  allProductsHome.forEach(product => {
    product.style.display = 'block';  // Affiche tous les produits au départ
  });
  updateSliderPositionHome();
}

// Initialiser les produits au chargement de la page
initializeHomeProducts();

// Sélectionner tous les boutons "Ajouter au panier"
const addToCartButtons = document.querySelectorAll('.add-to-cart');

// Ajouter un écouteur d'événements à chaque bouton
addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    alert("Produit ajouté au panier !");
  });
});

// Variable pour suivre le nombre d'articles dans le panier
let cartItemCount = 0;

// Fonction pour mettre à jour l'affichage du compteur dans l'icône du panier
function updateCartCount() {
    const cartCountElement = document.getElementById("cart-count");
    cartCountElement.innerText = cartItemCount; // Met à jour le texte du compteur
}

// Fonction pour ajouter un article au panier
function addToCart() {
    cartItemCount++;
    updateCartCount(); // Met à jour le compteur après l'ajout d'un article
}

// Attacher l'événement de clic à chaque bouton "Ajouter au panier"
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', addToCart);
});

// Affichage du panier lorsque l'icône du panier est cliquée
document.querySelector('.cart-icon').addEventListener('click', function() {
    alert(`Vous avez ${cartItemCount} article(s) dans votre panier.`);
});

