# Brief Technique : GameExplorer (Single Page Application - React)

## 📌 Contexte du Projet
**GameExplorer** est une application web permettant aux utilisateurs de découvrir des jeux vidéo à partir de l’API externe **RAWG**. Dans un contexte où les utilisateurs consomment de plus en plus de contenu interactif, il est essentiel de pouvoir explorer facilement un catalogue riche, filtrer les résultats et accéder à des informations détaillées.

L’objectif principal est de développer une **SPA (Single Page Application)** robuste avec React en se concentrant sur :
- La consommation d'une API externe REST (RAWG).
- La mise en place d'un système de routage dynamique (`react-router-dom`).
- La gestion fine des états asynchrones (Loading, Error, Empty states).
- La structuration des composants et le passage de données via les Props.

---

## 🗺️ Architecture des Routes & Organisation de l'Interface

L'application doit intégrer une **Navbar** globale présente sur toutes les pages avec les liens suivants :
- 🏠 **Home** → `/`
- 🎮 **Games** → `/games`
- 👥 **Creators** → `/creators`

### Liste des Pages à Implémenter :
1. **Landing Page** (`/`)
2. **Liste des Jeux** (`/games`)
3. **Détail d’un Jeu** (`/games/:game_id`)
4. **Équipe de Développement d'un Jeu** (`/games/:game_id/developers-team`)
5. **Liste des Créateurs** (`/creators`)
6. **Profil d’un Créateur** (`/creators/:creator_id`)

---

## ⚙️ Spécifications Fonctionnelles & User Stories

### 1. Landing Page (`/`)
*Afficher une page d’accueil attractive.*
- **Section Hero :** Un titre accrocheur, une description textuelle et un bouton d'action principal “*Browse Games*” redirigeant vers `/games`.
- **Section Trending Games :** Affichage de **6 jeux tendance** récupérés dynamiquement depuis l'API. Chaque carte de jeu doit afficher :
  - L'image de fond (`background_image`).
  - Le nom du jeu.
  - La note globale (`rating`).
- **Interaction :** Au clic sur une carte de jeu, l'utilisateur est redirigé vers la page de détail du jeu (`/games/{game_id}`).

### 2. Liste des Jeux (`/games`)
*Permettre l'exploration complète du catalogue de jeux.*
- **Affichage :** Grille de cartes contenant l'image, le nom, la note et la date de sortie (`released`).
- **Pagination :** Boutons de navigation (Suivant / Précédent ou pagination numérotée) utilisant les query parameters (ex: `page=2`).
- **Recherche :** Un champ de saisie textuelle pour filtrer les jeux par nom en temps réel ou via validation.
- **Filtres :** - Filtrage obligatoire par **Genre** (Action, RPG, Stratégie, etc.).
  - Filtrage par **Tags** (Optionnel).
- **Interaction :** Au clic sur une carte, redirection vers `/games/{game_id}`.

### 3. Détail d’un Jeu (`/games/:game_id`)
*Afficher la fiche technique et complète d'un jeu vidéo spécifique.*
- **Données à afficher :** - Nom du jeu, image principale et description textuelle (gérer le format HTML si renvoyé par l'API).
  - Note, date de sortie, genres associés et plateformes de jeu (PC, PlayStation, Xbox, Nintendo, etc.).
- **Interaction :** Présence d’un bouton visible “*View Developers*” redirigeant vers la page de l'équipe associée (`/games/{game_id}/developers-team`).

### 4. Équipe de Développement (`/games/:game_id/developers-team`)
*Mettre en avant les professionnels derrière la création du jeu.*
- **Données :** Récupération de la liste des créateurs/développeurs via l'endpoint dédié de l'API RAWG pour ce jeu spécifique.
- **Affichage :** Liste ou grille des membres de l'équipe indiquant :
  - Le nom complet.
  - Le rôle occupé (Developer, Designer, Writer, etc.).

### 5. Liste des Créateurs (`/creators`)
*Découvrir l'ensemble de l'industrie à travers ses créateurs.*
- **Affichage :** Grille des créateurs enregistrés sur la plateforme avec :
  - Nom de la personne.
  - Image de profil (si disponible, sinon prévoir un placeholder).
- **Interaction :** Au clic sur un créateur, redirection vers son profil complet (`/creators/{creator_id}`).

### 6. Profil d’un Créateur (`/creators/:creator_id`)
*Consulter les informations et l'historique d'un créateur.*
- **Données à afficher :** - Nom et description/biographie du créateur.
  - Liste ou carrousel des **jeux associés** à ce créateur (si disponibles dans la réponse API).

---

## 🛠️ Contraintes Techniques & Gestion des États

Pour garantir une expérience utilisateur fluide et professionnelle, une attention particulière doit être portée sur la gestion des flux asynchrones :

* **État de Chargement (Loading State) :** Afficher un indicateur visuel clair (Spinner, Skeleton Screens) pendant la récupération des données de chaque endpoint API.
* **Gestion des Erreurs (Error Handling) :** En cas d'échec de la requête (erreur 404, limite d'API atteinte, pas de connexion), l'application ne doit pas crash mais afficher un message d'erreur explicite avec une possibilité de réessayer.
* **Résultats Vides (Empty States) :** Si une recherche ou un filtre ne retourne aucun jeu, ou si l'équipe de développement n'est pas renseignée, afficher un message adapté (ex: *"Aucun jeu ne correspond à votre recherche"*).

---

## 🚀 Pistes de Technologies Recommandées
- **Framework UI :** React (Vite.js recommandé pour l'initialisation).
- **Routage :** `react-router-dom` (v6).
- **Style :** Tailwind CSS, CSS Modules, ou Styled Components.
- **Client HTTP :** `fetch` API ou `axios`.
- **Source des données :** [API RAWG](https://rawg.io/apidocs) (générer une clé d'API gratuite).