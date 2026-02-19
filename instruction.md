# 📷 Brief Développeur — Portfolio Photographe Fictif
### *"Through My Lens"* — Le portfolio de Léa Voss

---

## 🎯 Vision Globale

Tu crées le portfolio en ligne d'une photographe indépendante, **Léa Voss**, spécialisée en photographie de portrait, de mode et de reportage urbain. Son travail est brut, émotionnel et cinématographique. Elle veut un site qui **respire son univers** — pas un simple catalogue d'images, mais une **expérience visuelle immersive** qui donne envie de la contacter immédiatement.

> Le site doit faire ressentir quelque chose. Pas juste montrer. **Faire ressentir.**

---

## 🧠 Persona du Client Cible

Les visiteurs du site sont :
- Des **agences de mode ou de publicité** qui cherchent un photographe pour une campagne
- Des **particuliers** voulant un shooting portrait ou mariage
- Des **éditeurs de magazines** en quête de reportages originaux
- Des **curieux** attirés par l'esthétique du travail

Ils arrivent sur le site, et en **moins de 5 secondes**, ils doivent se dire : *"C'est exactement ce que je cherche."*

---

## 🎨 Direction Artistique & Style

| Élément | Détail |
|---|---|
| Ambiance | Sombre, cinématographique, émotionnelle |
| Palette | Noir profond `#0a0a0a`, blanc cassé `#f5f0eb`, gris anthracite `#1f1f1f`, accent doré `#c9a84c` |
| Typographie principale | Serif élégant (ex. : *Playfair Display*, *Cormorant Garamond*) |
| Typographie secondaire | Sans-serif épuré (ex. : *Inter*, *DM Sans*) |
| Humeur générale | Galerie d'art contemporaine meets magazine de mode |

### Ce que le design doit éviter absolument :
- Les boutons trop colorés et criards
- Les grilles de photos uniformes et génériques
- Les fonds blancs plats sans texture
- Les animations trop rapides ou tape-à-l'œil

---

## 🏗️ Architecture du Site

### Page 1 — Hero / Accueil

- **Plein écran** avec une photo de portrait en noir et blanc, légèrement granuleuse
- Animation d'entrée : **fade-in lent** du nom "Léa Voss" lettre par lettre
- Sous-titre qui apparaît après : *"Portrait · Mode · Rue"*
- Un scroll indicator discret (flèche animée ou ligne qui pulse)
- **Pas de navbar visible au départ** — elle apparaît en scrollant (sticky, sobre)

---

### Page 2 — Galerie / Travaux

Pas une grille classique. Pense à :

- Un **layout Masonry asymétrique** : les images sont de tailles différentes, créant un rythme visuel
- Catégories filtrables en haut : `Tous` | `Portrait` | `Mode` | `Urbain`
- Au **hover d'une image** : un léger zoom + un overlay sombre avec le titre du projet en serif
- Au **clic** : ouverture d'un lightbox minimaliste (fond noir, navigation gauche/droite, titre + courte description)
- Intègre des **placeholders visuels** (utilise des images libres de droit de type Unsplash via URL ou des blocs colorés en attendant)

---

### Page 3 — À Propos

Structure narrative, **pas une liste de faits** :

> *"Je ne photographie pas des gens. Je photographie ce qu'ils n'osent pas montrer."*

- Photo de Léa (fictive) — cadrée de façon artistique, pas un portrait corporate
- Texte en deux colonnes : son histoire à gauche, sa philosophie à droite
- Timeline créative : moments clés de sa carrière (2017 – premiers shootings / 2019 – collaboration avec Vogue FR fictif / 2022 – exposition à Montréal)
- Section "Ce que je propose" : 3 cartes sobres (Portrait, Mode, Reportage) avec icône minimaliste

---

### Page 4 — Services & Tarifs

- 3 formules présentées sous forme de **cartes glassmorphism** sur fond sombre :

| Formule | Contenu |
|---|---|
| **Instant** | 1h de shooting · 10 photos retouchées · 350€ |
| **Signature** | Demi-journée · 30 photos · Direction artistique incluse · 800€ |
| **Édition** | Journée complète · Usage commercial · Livrable haute-résolution · Sur devis |

- Chaque carte a un micro-effet au hover (légère élévation, bordure qui s'illumine en doré)

---

### Page 5 — Contact

- Formulaire minimaliste : Nom · Email · Type de projet · Message
- Fond : photo floue en arrière-plan (effet blur CSS)
- CTA alternatif : *"Vous préférez écrire directement ?"* → lien mailto
- Liens réseaux : Instagram · Behance · LinkedIn (icônes seulement, pas de texte)
- Localisation : *Montréal, Canada — Disponible à l'international*

---

## ✨ Interactions & Animations (Détail Technique)

Ces animations doivent être **subtiles et purposeful**, jamais décoratives pour rien :

- **Cursor personnalisé** : remplacer le curseur par un petit cercle blanc qui grossit légèrement sur les éléments cliquables
- **Parallax léger** sur le hero : la photo bouge légèrement au mouvement de la souris
- **Scroll reveal** : les sections apparaissent en glissant depuis le bas avec un fade, décalé par élément (stagger)
- **Transition de page** : si multi-pages, utiliser un fondu noir entre les pages (comme au cinéma)
- **Image lazy-loading** avec placeholder flou (effet blur-up)
- **Navbar** : transparente au top, devient sombre + légèrement opaque au scroll

---

## 📱 Responsive Design

- **Mobile first** dans la logique, mais l'expérience desktop est prioritaire visuellement
- Sur mobile : la galerie masonry devient une colonne unique avec scroll vertical
- La navbar mobile : menu hamburger qui ouvre un plein écran avec les liens centrés (comme un overlay)
- Les cartes de services passent en stack vertical sur mobile

---

## 🗂️ Stack Technique Suggérée

> *Ce n'est qu'une suggestion — le développeur est libre d'utiliser ce qu'il maîtrise le mieux.*

- **HTML5 / CSS3 / Vanilla JS** suffit pour ce projet
- Ou **React + Framer Motion** pour des animations plus fluides
- CSS Variables pour la palette de couleurs (facilite les ajustements)
- **GSAP** (GreenSock) si tu veux des animations vraiment soignées
- Pas besoin de backend — formulaire de contact via **Formspree** ou **EmailJS**

---

## 📌 Contenu Fictif à Intégrer

### Texte Bio (prêt à coller)
> Léa Voss est une photographe indépendante basée à Montréal, active depuis 2017. Son travail explore la vulnérabilité, l'identité et la beauté des instants ordinaires. Collaboratrice de plusieurs magazines et agences, elle développe un style reconnaissable : contrasté, intime, sans filtre superflu.

### Citations à placer stratégiquement sur le site :
- *"La lumière ne ment jamais."*
- *"Chaque portrait est une confession."*
- *"Je cherche ce que l'objectif voit, que l'œil ne sait pas nommer."*

---

## ✅ Checklist de Livraison

- [ ] Design cohérent sur toutes les sections
- [ ] Responsive testé sur mobile, tablette, desktop
- [ ] Animations fluides (60fps, pas de lag)
- [ ] Curseur personnalisé fonctionnel sur desktop
- [ ] Galerie avec filtre et lightbox
- [ ] Formulaire de contact fonctionnel (ou simulé)
- [ ] Aucune image cassée (utiliser des placeholders si besoin)
- [ ] Police Google Fonts chargée correctement
- [ ] Temps de chargement raisonnable (images optimisées)

---

## 💡 Liberté Créative — Message au Développeur

> Tu as une marge de liberté totale sur la mise en page et la créativité visuelle. Ce brief est un cadre, pas une cage. Si tu as une idée qui rend le site encore plus fort — fais-le. L'objectif final est simple : quand quelqu'un ouvre ce site, il doit avoir envie de ne pas le fermer.

---

*Document créé pour usage fictif — Démo portfolio Fiverr*