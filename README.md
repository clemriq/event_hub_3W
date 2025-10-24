# EventHub

Plateforme de gestion d'événements et de billetterie développée dans le cadre des exercices DevOps 1 (3WA).

Repository : `https://github.com/clemriq/event_hub_3W.git`

## Objectifs DevOps S1

- Versionner le code avec Git et conventions
- Mettre en place des hooks de qualité
- Containeriser avec Docker pour l'environnement DEV
- Établir les bases d'une CI/CD

## Workflow Git

Stratégie de branches :

- `main` : production (protégée)
- `dev` : intégration (protégée)
- `feature/*` : développement (éphémère)

```mermaid
graph LR
  A[feature/*] -->|PR| B(dev)
  B -->|PR release| C(main)
```

## Conventions de commits

Le projet utilise **Conventional Commits** pour standardiser les messages de commit.

### Format

```
<type>(<scope>): <description>

[corps optionnel]

[footer optionnel]
```

### Types de commits

| Type       | Description             | Exemple                                     |
| ---------- | ----------------------- | ------------------------------------------- |
| `feat`     | Nouvelle fonctionnalité | `feat(auth): add user login system`         |
| `fix`      | Correction de bug       | `fix(api): resolve null pointer exception`  |
| `docs`     | Documentation           | `docs(readme): update installation guide`   |
| `style`    | Formatage, style        | `style(css): fix indentation`               |
| `refactor` | Refactorisation         | `refactor(utils): simplify date formatting` |
| `test`     | Tests                   | `test(auth): add unit tests for login`      |
| `chore`    | Maintenance             | `chore(deps): update dependencies`          |

### Exemples de commits

```bash
# Nouvelle fonctionnalité
git commit -m "feat(events): add event creation form"

# Correction de bug
git commit -m "fix(booking): handle payment timeout error"

# Documentation
git commit -m "docs(api): add endpoint documentation"

# Maintenance
git commit -m "chore(docker): update node version to 18"
```

## Mise en place des hooks Git

Le projet utilise **Husky** pour automatiser les vérifications avant commit et lors des messages de commit.

### Configuration automatique

```bash
npm install
npm run prepare
```

### Hooks configurés

#### Pre-commit

- Exécute `lint-staged` pour formater le code avec Prettier
- Vérifie la qualité du code avant chaque commit

#### Commit-msg

- Valide le format des messages de commit avec Commitlint
- Rejette les commits non conformes aux Conventional Commits

### Installation manuelle des hooks

```bash
npx husky add .husky/pre-commit "npx --no-install lint-staged"
npx husky add .husky/commit-msg "npx --no-install commitlint --edit $1"
chmod +x .husky/pre-commit .husky/commit-msg
```

## Installation & lancement DEV

```bash
npm install
npm run prepare
npx husky add .husky/pre-commit "npx --no-install lint-staged"
npx husky add .husky/commit-msg "npx --no-install commitlint --edit $1"

docker compose up --build -d
```

- Backend : http://localhost:3000
- Frontend : http://localhost:5173

## Livrables & preuves

- `git log` avec commits conformes aux Conventional Commits
- Protections branches `main/dev` (captures Settings>Branches)
- Project board (Backlog|Ready|In progress|Review|Done + labels + 1 issue liée)
- `docker ps` + navigation HTTP locale
- Hooks Git fonctionnels (pre-commit + commit-msg)

## Procédure protection branches

Configuration requise pour `main` et `dev` :

- Pull Request requise
- 1 approval minimum
- Résoudre toutes les conversations
- Historique linéaire (rebase)
- Vérifications de statut passantes

## Rappels utiles

Créer la branche dev :

```bash
git checkout -b dev
```

Visualiser l'arborescence :

```bash
tree -L 3 -I "node_modules|.git"
```

Tester les hooks :

```bash
# Test du hook pre-commit
git add .
git commit -m "test: verify hooks are working"

# Le commit sera rejeté si le format est incorrect
git commit -m "wrong format message"
```
