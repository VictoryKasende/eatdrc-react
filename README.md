# EatDRC - Restaurant Congolais

EatDRC est une application web moderne pour un restaurant authentique congolais, offrant une expérience culinaire immersive avec gestion complète des réservations, commandes et avis clients.

## 🍽️ Fonctionnalités

### Pour les Clients
- **Découverte du Menu** : Parcourez nos spécialités congolaises authentiques
- **Système de Favoris** : Sauvegardez vos plats préférés (connexion requise)
- **Réservations** : Réservez votre table en ligne (connexion requise)
- **Commandes** : Commandez directement depuis l'application (connexion requise)
- **Avis & Évaluations** : Partagez votre expérience (connexion requise)
- **Galerie Photos** : Découvrez l'ambiance et les plats du restaurant
- **Menu PDF** : Téléchargez le menu complet au format PDF

### Pour les Administrateurs
- **Dashboard Complet** : Vue d'ensemble des statistiques du restaurant
- **Gestion du Menu** : Ajout, modification et suppression des plats
- **Gestion des Réservations** : Suivi et validation des réservations
- **Gestion des Commandes** : Traitement des commandes clients
- **Gestion des Clients** : Base de données des clients inscrits
- **Système d'Authentification** : Connexion sécurisée admin/client

## 🏗️ Technologies Utilisées

- **Frontend** : React 18 + Vite
- **Styling** : Tailwind CSS + CSS personnalisé
- **Icons** : Font Awesome
- **State Management** : React Context API
- **Storage** : LocalStorage pour la persistance
- **Authentication** : Système personnalisé avec rôles (admin/client)

## 🚀 Installation et Lancement

```bash
# Cloner le projet
git clone [votre-repo]
cd eatdrc-react

# Installer les dépendances
npm install

# Lancer en mode développement
npm run dev

# Build pour la production
npm run build
```

## 👨‍💼 Comptes de Test

### Administrateur
- **Email** : admin@eatdrc.cd
- **Mot de passe** : admin123

### Client
Créez votre compte via l'interface d'inscription ou utilisez le formulaire de connexion.

## 📱 Sections de l'Application

1. **Accueil** - Présentation du restaurant avec hero section
2. **À Propos** - Histoire et valeurs du restaurant
3. **Spécialités** - Plats phares avec système de favoris
4. **Menu** - Menu complet par catégories (Entrées, Plats, Desserts)
5. **Galerie** - Photos du restaurant et des plats
6. **Réservations** - Formulaire de réservation de table
7. **Avis** - Témoignages clients et système d'évaluation
8. **Contact** - Informations de contact et localisation

## 🎨 Design

L'application utilise une palette de couleurs amber/doré qui reflète la chaleur et l'authenticité de la cuisine congolaise. Le design est responsive et optimisé pour tous les appareils.

## 🔐 Sécurité

- Authentification obligatoire pour les actions sensibles
- Séparation des rôles admin/client
- Validation des formulaires
- Gestion sécurisée des sessions

## 📄 Structure du Projet

```
src/
├── components/          # Composants React
│   ├── Auth/           # Système d'authentification
│   ├── Admin/          # Dashboard administrateur
│   ├── Header/         # En-tête avec navigation
│   ├── Hero/           # Section héroïque
│   ├── About/          # Section à propos
│   ├── Specialties/    # Spécialités du restaurant
│   ├── Menu/           # Menu complet
│   ├── Gallery/        # Galerie photos
│   ├── Reservation/    # Système de réservation
│   ├── Reviews/        # Avis clients
│   ├── Contact/        # Contact
│   └── Footer/         # Pied de page
├── context/            # Context API pour l'état global
├── data/              # Données statiques (plats, avis, etc.)
├── hooks/             # Hooks personnalisés
├── utils/             # Utilitaires et helpers
└── assets/            # Images et ressources
```

## 🌟 Points Forts

- **Expérience Utilisateur** : Interface intuitive et moderne
- **Performance** : Optimisé avec Vite pour un chargement rapide
- **Responsive** : Adaptation parfaite mobile/tablette/desktop
- **Authentification** : Système complet avec gestion des rôles
- **Dashboard Admin** : Outils complets de gestion du restaurant
- **Persistance** : Sauvegarde automatique des données
- **Design Authentique** : Couleurs et style reflétant l'identité congolaise

---

Développé avec ❤️ pour mettre en valeur l'authentique cuisine congolaise.
