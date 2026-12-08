<div align="center">

# ✦ JacobBananalDev ✦

**Backend & cloud engineering · Projects · The stories behind the code**

`BUILD` ⚔️ `LEARN` ⚔️ `SHIP`

[Explore the live site](https://jacobbananal-dev.vercel.app) ·
[GitHub](https://github.com/JacobBananalDev) ·
[LinkedIn](https://www.linkedin.com/in/jacob-bananal-76a418217/)

</div>

---

## ✨ The mission

Welcome to my developer portfolio: a place to share projects, explore system
design, and document the engineering decisions behind the work. Built for
desktop and mobile, with project detail pages and reusable UI components.

### 📸 The world

![Desktop preview of the portfolio](public/readme/hero-desktop.png)

<details>
<summary>View mobile preview</summary>

![Mobile preview of the portfolio](public/readme/hero-mobile.png)

</details>

## 🛠️ Tech stack // the loadout

### The portfolio

| Technology | Role |
| --- | --- |
| <img src="https://cdn.simpleicons.org/nextdotjs/000000" width="20" height="20" alt="Next.js"> **Next.js** | App Router, page rendering, and production builds |
| <img src="https://cdn.simpleicons.org/react/61DAFB" width="20" height="20" alt="React"> **React** | Composable interface components |
| <img src="https://cdn.simpleicons.org/typescript/3178C6" width="20" height="20" alt="TypeScript"> **TypeScript** | Type-safe application code |
| <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" width="20" height="20" alt="Tailwind CSS"> **Tailwind CSS** | Responsive styling and visual design |
| <img src="https://cdn.simpleicons.org/react/61DAFB" width="20" height="20" alt="React"> **React Icons** | Icons for navigation, contact, and skills |
| <img src="./public/readme/icons/code.svg" width="20" height="20" alt="Code"> **React Syntax Highlighter** | Syntax-highlighted code in the `CodeWindow` component |

### The developer toolkit

| Technology | Role |
| --- | --- |
| <img src="https://cdn.simpleicons.org/gnu/333333" width="20" height="20" alt="GNU"> **GNU Guix** | Pinned development environment and project tools |
| <img src="./public/readme/icons/terminal.svg" width="20" height="20" alt="Terminal"> **YSH** | Task runner for setup, checks, and development commands |
| <img src="https://cdn.simpleicons.org/nodedotjs/5FA04E" width="20" height="20" alt="Node.js"> **Node.js** | JavaScript runtime |
| <img src="https://cdn.simpleicons.org/npm/CB3837" width="20" height="20" alt="npm"> **npm** | JavaScript dependency management |
| <img src="https://cdn.simpleicons.org/git/F05032" width="20" height="20" alt="Git"> **Git** | Source control and Git-derived project version |
| <img src="https://cdn.simpleicons.org/githubactions/2088FF" width="20" height="20" alt="GitHub Actions"> **GitHub Actions** | Automated build, lint, type-check, and vulnerability checks |
| <img src="https://cdn.simpleicons.org/vercel/000000" width="20" height="20" alt="Vercel"> **Vercel** | Production hosting and deployment |

---

## 🚀 Begin the adventure // getting started

This project uses a pinned [GNU Guix](https://guix.gnu.org/) environment, so
Node.js, npm, and YSH do not need to be installed globally. Install Guix
and make sure its daemon is running. You will also need network access for
dependencies and, optionally, VS Code with its `code` command available.

After forking and cloning the repository, run these commands from its root:

```bash
# Enter the project environment
./scripts/shell.sh

# Inside the Guix shell: install dependencies and display the task menu
./run.ysh

# Open the project in VS Code with the project environment
./run.ysh penv code .
```

`penv` launches a command with the Guix environment. VS Code is not installed
by this project: its `code` command must be
available in the shell. If VS Code is already running, it may reuse an existing
process and its environment; close existing VS Code instances before launching
it if you need the new environment to be inherited. Verify the environment in
the editor's terminal with `command -v node`.

Initialization checks the npm installation and runs `npm ci --no-audit` only
when dependencies are missing, invalid, or out of date; `npm ci` replaces
`node_modules`. Linting and vulnerability scans are separate tasks, not part of
initialization.

To start the site, run `./run.ysh dev` inside the Guix shell and open
[localhost:3000](http://localhost:3000). Run `exit` to leave the shell.

### Optional: container shell

For an isolated Guix environment with network access, use
`./scripts/shell.sh --container` instead. The container can write to the
project directory. Unlike the regular shell, it may not have access to the
host's VS Code executable or graphical session.

## 📜 Quest log // task runner

Run `./run.ysh list-tasks` to list tasks without initializing dependencies, or
`./run.ysh TASK --help` for task-specific help. Set `NO_COLOR=1` to disable
terminal colors.

| Command | Purpose |
| --- | --- |
| `./run.ysh dev` | Start the development server |
| `./run.ysh build` | Create a production build |
| `./run.ysh lint` | Run ESLint |
| `./run.ysh typecheck` | Check TypeScript without emitting files |
| `./run.ysh version` | Show the Git-derived project version |
| `./run.ysh vuln` | Check npm dependencies for vulnerabilities |
| `./run.ysh install` | Reinstall npm dependencies with `npm ci` |

Use `--` to pass `--help` through to an underlying command, for example
`./run.ysh penv -- node --help` or `./run.ysh dev -- --help`.

The version task and site footer use `git describe --tags --long --always
--dirty`: the nearest tag, number of commits since it, and abbreviated commit
hash. Tracked, uncommitted changes add `-dirty`; if no tag is available, Git
uses the commit hash. The footer's version is captured when the site is built.
When Vercel builds without Git history, it uses `VERCEL_GIT_COMMIT_SHA` instead;
other builds without Git history cannot determine the version.

The vulnerability task runs `npm audit` against the project's npm dependencies.

## 🗺️ World map // project layout

```text
app/          Routes, layouts, and global styles
components/   Layout, section, and UI components
lib/          Project data
public/       Static assets and README previews
scripts/      Guix shell and task-runner helpers
run.ysh       Project tasks and initialization
```

## 🌌 Deployment

The production site is deployed with Vercel. On pull requests and pushes to
`main`, GitHub Actions builds in the pinned Guix environment, then runs lint,
type-checking, and vulnerability checks in parallel. There are no application
tests yet. CI bootstraps Guix using a commit-pinned third-party action; its
Guix installer downloads a current binary, while `channels.scm` pins the
environment used by the tasks.

## 📖 License

This is a personal portfolio and is not currently licensed for source-code
reuse. Contact the author for permission before copying its contents.
