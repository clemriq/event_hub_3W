# EventHub - DevOps S1

---

## Slide 1 : Titre/Objectif

**EventHub - Semaine DevOps 1**

Objectif : Mise en place d'un environnement de développement professionnel avec Git, Docker et outils de qualité.

---

## Slide 2 : Objectifs DevOps

- Versionning avec Git et conventions
- Hooks de qualité (Husky + lint-staged)
- Containerisation Docker
- Base CI/CD
- Documentation technique

---

## Slide 3 : Environnement configuré

- Repository GitHub public
- Clés SSH configurées
- Branches main/dev protégées
- Hooks pre-commit et commit-msg
- Conventional Commits + Commitlint

---

## Slide 4 : Docker

- docker-compose avec 2 services
- Backend multi-stage (dev/runtime)
- Volumes pour hot-reload
- Variables d'environnement
- Isolation des dépendances

---

## Slide 5 : Réseau/Ports

- Backend API : port 3000
- Frontend Web : port 5173
- Communication inter-services
- Exposition locale pour tests

---

## Slide 6 : Documentation

- README complet avec Mermaid
- Schéma workflow Git
- Instructions d'installation
- Procédures de protection

---

## Slide 7 : Démo fin-à-fin

1. `git clone` du repository
2. `docker compose up --build -d`
3. Tests des endpoints
4. Commit + Push + PR
5. Validation des hooks
