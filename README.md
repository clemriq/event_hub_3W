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

| Type       | Description             |
| ---------- | ----------------------- |
| `feat`     | Nouvelle fonctionnalité |
| `fix`      | Correction de bug       |
| `docs`     | Documentation           |
| `style`    | Formatage, style        |
| `refactor` | Refactorisation         |
| `test`     | Tests                   |
| `chore`    | Maintenance             |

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
