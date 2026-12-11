// 1. Apparition des blocs quand on fait défiler la page
const observateur = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => {
    if (entree.isIntersecting) {
      entree.target.classList.add('visible');
      // Lance les compteurs s'il y en a dans ce bloc
      entree.target.querySelectorAll('.count').forEach(compter);
      observateur.unobserve(entree.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => observateur.observe(el));

// 2. Compteurs animés (0 -> valeur)
function compter(el) {
  const cible = Number(el.dataset.target);
  let valeur = 0;
  const pas = Math.max(1, Math.ceil(cible / 30));
  const timer = setInterval(() => {
    valeur += pas;
    if (valeur >= cible) { valeur = cible; clearInterval(timer); }
    el.textContent = valeur;
  }, 50);
}

// 3. Mini-calculateur statistique
function arrondi(x) {
  return Math.round(x * 100) / 100;
}

function calculer() {
  const texte = document.getElementById('nombres').value;
  const erreur = document.getElementById('erreur');

  // On découpe le texte et on garde seulement les nombres
  const valeurs = texte
    .split(/[\s,;]+/)
    .filter((v) => v !== '')
    .map((v) => Number(v.replace(',', '.')));

  if (valeurs.length === 0 || valeurs.some(isNaN)) {
    erreur.textContent = 'Entre uniquement des nombres, par exemple : 12, 15, 9, 20';
    return;
  }
  erreur.textContent = '';

  const n = valeurs.length;
  const moyenne = valeurs.reduce((a, b) => a + b, 0) / n;

  const tries = [...valeurs].sort((a, b) => a - b);
  const mediane = n % 2 === 1
    ? tries[(n - 1) / 2]
    : (tries[n / 2 - 1] + tries[n / 2]) / 2;

  // Écart-type (population)
  const variance = valeurs.reduce((s, x) => s + (x - moyenne) ** 2, 0) / n;
  const ecartType = Math.sqrt(variance);

  document.getElementById('r-n').textContent = n;
  document.getElementById('r-moy').textContent = arrondi(moyenne);
  document.getElementById('r-med').textContent = arrondi(mediane);
  document.getElementById('r-et').textContent = arrondi(ecartType);
  document.getElementById('r-min').textContent = tries[0];
  document.getElementById('r-max').textContent = tries[n - 1];
}

document.getElementById('calculer').addEventListener('click', calculer);
document.getElementById('nombres').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') calculer();
});

// 4. Année automatique dans le pied de page
document.getElementById('annee').textContent = new Date().getFullYear();
