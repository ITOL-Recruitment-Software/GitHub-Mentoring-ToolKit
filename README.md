# GitHub Knowledge Hub

A central information hub for ITOL Git and GitHub mentoring. It brings together practical explanations, workflow guides, repository documentation advice, command references and safe learning activities in one searchable resource.

The hub is designed for students and developers who need to understand Git concepts, work confidently with GitHub and follow the practices used in collaborative software projects.

## Information available

### Git fundamentals
- Version control concepts and the relationship between Git and GitHub.
- Local Git installation and configuration.
- Repository setup, working trees, staging and commits.
- Branches, status, diffs and commit history.

### GitHub collaboration
- GitHub Flow and team collaboration.
- Remotes, pushing and pulling changes.
- Pull requests, code review and merging.
- Merge conflicts and protected branches.

### Project documentation
- Writing useful project README files.
- Organising repository folders and files.
- Managing ignored files with `.gitignore`.
- Using GitHub Issues and Projects to organise work.

### Advanced Git and team practices
- Recovering from common commit mistakes.
- Reset, revert, cherry-pick, merge and rebase.
- Tags, releases and GitHub Actions.
- Repository safeguards and development best practices.

### Guided practice
- Branch and commit exercises.
- Merge conflict activities.
- Pull-request and merge simulations.
- A simulated terminal for practising Git commands.

## Important behaviour

The terminal and practice activities are educational simulations. They do not execute commands on a visitor's computer or modify a real Git repository.

The Toolkit Helper uses locally defined educational responses. It is not connected to a live AI model or external chat service, and chat content is not sent to an AI provider.

## Technology

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- React Router
- Framer Motion
- Lucide React icons

## Requirements

- Node.js 24.x
- npm

## Run locally

```bash
git clone https://github.com/ITOL-Recruitment-Software/GitHub-Mentoring-ToolKit.git
cd GitHub-Mentoring-ToolKit
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Quality checks

```bash
npm run lint
npm run build
npm run preview
```

A GitHub Actions workflow runs lint and a production build for pull requests into `main` and pushes to `main`.

## Project structure

```text
src/
  components/    Shared layout, navigation, terminal, helper and practice components
  data/          Navigation sections and practice configuration
  pages/         Git and GitHub information pages and learning activities
  App.tsx        Application routes and persistent shell
public/          Static assets and public configuration examples
.github/         Repository workflows and contribution guidance
```

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md) before making changes. Work on a focused branch, preserve existing information routes, run lint and build, and submit a pull request with a concise summary.

## Security and ownership

This project is intended for authorised ITOL Recruitment Software mentoring activities. Do not commit credentials or confidential learner or company data. Review [LICENSE](./LICENSE) for the applicable proprietary terms. Access to this repository does not grant permission to redistribute or commercially reuse its contents.

Maintainer: Darren van der Velde  
Copyright © 2026 ITOL Recruitment Software.
