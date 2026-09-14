# 3.1.0 (2026-09-14)

### Features
* **ZEvent 2026:** Ajout de l'édition 2026 (logo `ZPlace_2026_Final.png`) affichée par défaut
* **Onglets:** Navigation par onglets pour basculer entre l'édition ZEvent 2026 et l'archive 2025, sans recharger la page
* **Archive 2025:** L'édition précédente (logo, descriptions) reste consultable via l'onglet "ZEvent 2025"

### Technical
* **UI:** Logique de bascule d'onglets ajoutée dans `ui-manager.js`, gestion générique du clic sur le logo pour n'importe quel onglet actif
* **CSS:** Nouveaux styles `.tabs` / `.tab-button` dans `components.css`

# 3.0.0-latest (2025-09-07)

### Security & Performance
* **Dependencies:** Mise à jour vers les dernières versions sécurisées
  - Fastify 5.6.0 (dernière version stable)
  - @fastify/helmet 13.0.1 (sécurité renforcée)
  - @fastify/compress 8.1.0 (compression optimisée)
  - @fastify/static 8.2.0 (fichiers statiques améliorés)
  - @fastify/rate-limit 10.3.0 (protection DDoS)
  - @fastify/cors 11.1.0 (gestion CORS modernisée)
* **Security:** 0 vulnérabilité détectée (npm audit clean)
* **Performance:** Amélioration des performances avec Fastify 5.x

### Technical Improvements
* **Health Check:** Informations étendues (versions, architecture)
* **Docker:** Labels mis à jour avec versions des dépendances
* **Monitoring:** Meilleure visibilité sur les versions utilisées

# 3.0.0 (2025-09-07)

### Breaking Changes
* **Node.js:** Migration vers Node.js 24.x (dernière LTS)
* **ESM:** Conversion complète vers les modules ES (ESM) natifs
* **Architecture:** Refactorisation modulaire avec séparation CSS/JS

### Features
* **CSS Modulaire:** Séparation du CSS en fichiers dédiés
  - `variables.css` : Variables CSS globales et design tokens
  - `base.css` : Styles de base et reset avec optimisations PWA
  - `components.css` : Composants UI avec responsive design amélioré
  - `states.css` : États et indicateurs visuels
* **Responsive Design:** Optimisation pour tous les écrans
  - Media queries adaptatives (mobile → desktop)
  - Tailles de contenu dynamiques selon la résolution
  - Suppression de la zone bleue sur mobile
  - Support des safe-area-inset pour PWA
* **Logo Upgrade:** Utilisation du nouveau logo haute résolution
* **Contenu:** Amélioration des textes avec distinction Phoenix/Cendres Incandescentes

### Technical
* **ESM:** Modules ES natifs avec import.meta.dirname
* **Node.js 24:** Utilisation des dernières APIs natives
* **Dependencies:** Mise à jour vers Fastify 5.x et plugins compatibles
* **Docker:** Image optimisée Node.js 24-alpine
* **Performance:** Optimisations pour écrans haute résolution
* **Mobile:** Amélioration UX tactile et animations adaptatives

# 2.0.0 (2025-09-06)

### Features
* **Cendres-Incandescentes-ZPlace-Website:** Refonte complète du site
  - Rebranding : Phoenix → Cendres Incandescentes (nom officiel)
  - Design moderne avec approche mobile-first
  - Architecture PWA (Progressive Web App) complète
  - Service Worker pour mode hors ligne
  - Web App Manifest pour installation sur mobile
  - Interface responsive avec animations fluides
  - Système de cache intelligent (statique + dynamique)
  - Indicateur visuel de connexion (en ligne/hors ligne)
  - Background Sync pour synchronisation en arrière-plan
  - Monitoring des performances en temps réel
  - Support des notifications push (préparé)
  - Préchargement optimisé des ressources
  - Headers de sécurité renforcés

### Technical
* **PWA:** Service Worker avec stratégies de cache avancées
* **Performance:** Lazy loading, preload, intersection observer
* **Security:** CSP améliorée, rate limiting, CORS configuré
* **Mobile:** Design mobile-first, touch-friendly, app-like UX
* **Offline:** Cache intelligent, fallback, sync en arrière-plan
* **Modern Web:** ES6+, Web APIs modernes, progressive enhancement

### UI/UX
* **Design:** Interface moderne avec gradient dynamique
* **Animations:** Transitions fluides, hover effects, scroll animations
* **Typography:** Typographie responsive, hiérarchie claire
* **Colors:** Palette moderne (rouge, turquoise, jaune)
* **Icons:** Émojis pour l'accessibilité, instructions claires
* **Cards:** Design card-based avec glassmorphism

# 1.0.0 (2025-09-06)

### Features
* **Phoenix-ZPlace-Website:** Création du site web pour le ZEvent
  - Serveur Node.js/Express.js sécurisé
  - Interface responsive pour présenter le logo Phoenix en pixel art
  - Dockerisation complète avec Docker Compose
  - Headers de sécurité avec Helmet.js
  - Compression et optimisation des performances
  - Endpoint de santé pour le monitoring
  - Support du logo ZPlace en pixel art
  - Documentation complète du projet

### Technical
* **Dependencies:** Express.js, Helmet.js, Compression
* **Security:** CSP, utilisateur non-root Docker, gestion d'erreurs
* **Performance:** Compression gzip, cache des assets statiques
* **Deployment:** Docker multi-stage, health checks, resource limits

### Documentation
* **README:** Guide complet d'installation et déploiement
* **CHANGELOG:** Suivi des versions et fonctionnalités
