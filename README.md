# 🗄️ SQL Visual Guide — Interactive Command Reference

An interactive, visually rich web application that demonstrates **all major SQL commands** organized by the 5 core categories: **DDL, DML, DQL, TCL, and DCL**. Each command includes syntax, real-world examples, one-click copy-to-clipboard, and animated visual before/after table demonstrations.

![Built with React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)

---

## 📑 Table of Contents

- [Features](#-features)
- [SQL Categories Covered](#-sql-categories-covered)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [Available Scripts](#-available-scripts)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [How It Works](#-how-it-works)
- [Customization](#-customization)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **5 SQL Categories** | DDL, DML, DQL, TCL, DCL — color-coded with unique icons |
| **38+ SQL Commands** | Comprehensive coverage of essential SQL commands |
| **Visual Demonstrations** | Animated before/after table views showing exactly what each command does |
| **Copy to Clipboard** | One-click copy for both syntax templates and real-world examples |
| **Global Search** | Search across all categories by command name, description, or code |
| **Expandable Cards** | Click to expand/collapse each command for clean navigation |
| **Responsive Design** | Works on desktop, tablet, and mobile with a hamburger menu |
| **Dark Theme** | Elegant dark UI with gradient accents and glassmorphism effects |
| **Smooth Animations** | Powered by Framer Motion for delightful transitions |
| **Scroll-to-Top** | Floating button for easy navigation |
| **Row Highlighting** | Added rows (green), modified rows (highlighted), deleted rows (indicated) |

---

## 📂 SQL Categories Covered

### 🏗️ DDL — Data Definition Language (8 commands)
Commands that define and modify database structure:
- `CREATE TABLE` — Create a new table
- `ALTER TABLE - ADD COLUMN` — Add a column to a table
- `ALTER TABLE - MODIFY COLUMN` — Change a column's data type
- `ALTER TABLE - DROP COLUMN` — Remove a column
- `DROP TABLE` — Delete a table entirely
- `TRUNCATE TABLE` — Remove all rows, keep structure
- `CREATE INDEX` — Create an index for performance
- `RENAME TABLE` — Rename a table

### ✏️ DML — Data Manipulation Language (7 commands)
Commands that manipulate data in tables:
- `INSERT INTO` — Insert a single row
- `INSERT INTO (Multiple Rows)` — Insert multiple rows at once
- `UPDATE` — Update specific rows
- `UPDATE (Multiple Rows)` — Update rows matching a condition
- `DELETE` — Remove rows
- `INSERT INTO ... SELECT` — Copy data between tables
- `MERGE / UPSERT` — Insert or update based on existence

### 🔍 DQL — Data Query Language (12 commands)
Commands that retrieve and query data:
- `SELECT (All Columns)` — Select all columns with `*`
- `SELECT (Specific Columns)` — Select specific columns
- `SELECT ... WHERE` — Filter rows by condition
- `SELECT ... ORDER BY` — Sort results
- `SELECT ... GROUP BY` — Group and aggregate
- `SELECT ... HAVING` — Filter groups
- `SELECT ... JOIN` — Inner join tables
- `SELECT ... LEFT JOIN` — Left outer join
- `SELECT ... DISTINCT` — Unique values only
- `SELECT ... LIMIT` — Limit result count
- `Subquery` — Nested queries
- `UNION` — Combine result sets

### 🔄 TCL — Transaction Control Language (5 commands)
Commands that manage database transactions:
- `BEGIN TRANSACTION` — Start a transaction
- `COMMIT` — Save changes permanently
- `ROLLBACK` — Undo all changes
- `SAVEPOINT` — Create a restore point
- `SET TRANSACTION` — Set isolation level

### 🔐 DCL — Data Control Language (6 commands)
Commands that control access and permissions:
- `GRANT` — Give specific privileges
- `GRANT ALL PRIVILEGES` — Give full access
- `REVOKE` — Remove specific privileges
- `CREATE USER` — Create a database user
- `GRANT with GRANT OPTION` — Delegate privileges
- `REVOKE ALL` — Remove all privileges

---

## 📋 Prerequisites

Before you begin, make sure you have the following installed:

| Tool | Minimum Version | Check Command |
|------|----------------|---------------|
| **Node.js** | 18.x or higher | `node --version` |
| **npm** | 9.x or higher | `npm --version` |

> 💡 **Recommended:** Use [nvm](https://github.com/nvm-sh/nvm) (Node Version Manager) to manage Node.js versions.
>
> ```bash
> nvm install 20
> nvm use 20
> ```

---

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/sql-visual-guide.git
cd sql-visual-guide
```

Or if you downloaded a ZIP, extract it and navigate to the folder:

```bash
cd sql-visual-guide
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages including:
- **React 19** — UI framework
- **Vite 7** — Build tool & dev server
- **Tailwind CSS 4** — Utility-first CSS
- **Framer Motion** — Animation library
- **Lucide React** — Icon library
- **clsx & tailwind-merge** — Utility classname helpers

### Step 3: Start the Development Server

```bash
npm run dev
```

The app will start and you'll see output like:

```
  VITE v7.x.x  ready in 300 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

Open **http://localhost:5173** in your browser.

### Step 4: Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory. The output is a **single HTML file** (via `vite-plugin-singlefile`) with all assets inlined — perfect for easy sharing and deployment.

### Step 5: Preview the Production Build

```bash
npm run preview
```

This serves the production build locally so you can verify everything works.

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server with hot-reload at `http://localhost:5173` |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |

---

## 🗂️ Project Structure

```
sql-visual-guide/
├── index.html                    # Entry HTML file
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── vite.config.ts                # Vite build configuration
├── README.md                     # This file
│
├── src/
│   ├── main.tsx                  # React entry point
│   ├── App.tsx                   # Main application component
│   ├── index.css                 # Global styles + Tailwind imports
│   │
│   ├── components/
│   │   ├── CategorySection.tsx   # Renders a full category (header + command list)
│   │   ├── CommandCard.tsx       # Expandable card for each SQL command
│   │   ├── SqlCodeBlock.tsx      # Code block with syntax display + copy button
│   │   └── VisualTable.tsx       # Animated table with row highlighting
│   │
│   ├── data/
│   │   └── sqlCommands.ts        # All SQL commands, examples, and visual data
│   │
│   └── utils/
│       └── cn.ts                 # Tailwind class merge utility
│
└── dist/                         # Generated production build (after `npm run build`)
    └── index.html                # Single-file production output
```

### Key Files Explained

| File | Purpose |
|------|---------|
| `src/App.tsx` | Main layout with header, category tabs, search, and content area |
| `src/data/sqlCommands.ts` | Complete data store of all 38+ SQL commands with syntax, examples, explanations, and visual table data |
| `src/components/CommandCard.tsx` | Expandable card that shows syntax, example, explanation, and visual demo for each command |
| `src/components/SqlCodeBlock.tsx` | Styled code block with SQL syntax display and a one-click copy-to-clipboard button |
| `src/components/VisualTable.tsx` | Renders before/after database tables with row animations (added=green, modified=yellow, deleted=red) |
| `src/components/CategorySection.tsx` | Wraps a category header with its list of command cards |

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| [React](https://react.dev) | 19.x | Component-based UI framework |
| [TypeScript](https://typescriptlang.org) | 5.x | Static type checking |
| [Vite](https://vite.dev) | 7.x | Lightning-fast build tool |
| [Tailwind CSS](https://tailwindcss.com) | 4.x | Utility-first CSS framework |
| [Framer Motion](https://www.framer.com/motion) | 12.x | Declarative animations |
| [Lucide React](https://lucide.dev) | 0.577.x | Beautiful SVG icon library |
| [clsx](https://github.com/lukeed/clsx) | 2.x | Conditional classname utility |
| [tailwind-merge](https://github.com/dcastil/tailwind-merge) | 3.x | Intelligent Tailwind class merging |
| [vite-plugin-singlefile](https://github.com/nicbarker/vite-plugin-singlefile) | 2.x | Bundles everything into one HTML file |

---

## 🔍 How It Works

### Architecture Overview

```
┌──────────────────────────────────────────────┐
│                   App.tsx                     │
│  ┌─────────────┐  ┌──────────┐  ┌─────────┐ │
│  │ Header/Tabs │  │  Search  │  │  Hero    │ │
│  └─────────────┘  └──────────┘  └─────────┘ │
│                                              │
│  ┌──────────────────────────────────────────┐│
│  │         CategorySection.tsx              ││
│  │  ┌────────────────────────────────────┐  ││
│  │  │        CommandCard.tsx (×N)        │  ││
│  │  │  ┌──────────────┐ ┌─────────────┐ │  ││
│  │  │  │ SqlCodeBlock  │ │ SqlCodeBlock│ │  ││
│  │  │  │  (Syntax)     │ │  (Example)  │ │  ││
│  │  │  └──────────────┘ └─────────────┘ │  ││
│  │  │  ┌──────────────┐ ┌─────────────┐ │  ││
│  │  │  │ VisualTable  │ │ VisualTable │ │  ││
│  │  │  │  (Before)     │ │  (After)    │ │  ││
│  │  │  └──────────────┘ └─────────────┘ │  ││
│  │  └────────────────────────────────────┘  ││
│  └──────────────────────────────────────────┘│
└──────────────────────────────────────────────┘
```

### Data Flow

1. **Data Layer** (`sqlCommands.ts`): All SQL commands are defined as structured TypeScript objects with syntax templates, real examples, explanations, and visual table data (before/after states).

2. **Category Navigation**: Users click category tabs (DDL, DML, DQL, TCL, DCL) to filter commands. Each category is color-coded and has a unique icon.

3. **Command Cards**: Each command renders as an expandable card. Click to reveal:
   - **Syntax** block (generic template)
   - **Example** block (real-world usage)
   - **Explanation** (plain English description)
   - **Visual Demo** (before/after table states with highlighted changes)

4. **Copy to Clipboard**: Each code block has a copy button that copies the SQL to the clipboard with visual feedback.

5. **Search**: Global search filters commands across all categories by title, description, or example code.

---

## 🎨 Customization

### Adding a New SQL Command

Open `src/data/sqlCommands.ts` and add a new object to the appropriate category's `commands` array:

```typescript
{
  title: 'YOUR COMMAND NAME',
  description: 'Brief description of what it does.',
  syntax: 'COMMAND syntax template;',
  example: `-- Real-world example
YOUR COMMAND with actual values;`,
  explanation: 'Detailed explanation in plain English.',
  visualBefore: {
    tableName: 'table_name',
    columns: ['col1', 'col2', 'col3'],
    rows: [
      ['val1', 'val2', 'val3'],
    ],
  },
  visualAfter: {
    tableName: 'table_name',
    columns: ['col1', 'col2', 'col3'],
    rows: [
      ['val1', 'new_val2', 'val3'],
    ],
    highlight: [0],  // Row indices to highlight as modified
    added: [1],      // Row indices to highlight as newly added
  },
  note: 'Optional warning or tip message.',
}
```

### Adding a New Category

In `src/data/sqlCommands.ts`, add a new object to the `sqlCategories` array:

```typescript
{
  id: 'your_id',
  name: 'ABBR',
  fullName: 'Full Category Name',
  description: 'Description of this category.',
  color: '#hex_color',
  gradient: 'from-color-500 to-color-600',
  icon: '🎯',
  commands: [
    // ... command objects
  ],
}
```

### Changing the Theme

- **Colors**: Edit the `color` property in each category in `sqlCommands.ts`
- **Background**: Modify the gradient blobs in `App.tsx`
- **Global styles**: Edit `src/index.css`

---

## ❓ Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| `npm install` fails | Make sure you're using Node.js 18+ (`node --version`) |
| Port 5173 is in use | Kill the process or use `npm run dev -- --port 3000` |
| Styles not loading | Clear browser cache or restart the dev server |
| Build fails | Run `npm run build` and check the error output |
| TypeScript errors | Run `npx tsc --noEmit` to see type errors |

### Clearing Cache

```bash
# Remove node_modules and reinstall
rm -rf node_modules
npm install

# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- SQL documentation inspired by [MySQL](https://dev.mysql.com/doc/), [PostgreSQL](https://www.postgresql.org/docs/), and [SQLite](https://www.sqlite.org/docs.html) official docs
- Icons by [Lucide](https://lucide.dev)
- Animations by [Framer Motion](https://www.framer.com/motion)
- Styling by [Tailwind CSS](https://tailwindcss.com)

---

<p align="center">
  Made with ❤️ for SQL learners everywhere
</p>
