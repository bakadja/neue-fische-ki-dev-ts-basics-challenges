# 🚀 TypeScript Basics Challenges - Bootcamp Neue Fische

![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge)

Welcome to the **TypeScript Basics Challenges** repository! This project contains a collection of fundamental exercises developed during the [Neue Fische](https://www.neuefische.de/) coding bootcamp. The goal of these challenges is to master TypeScript's core concepts, including typing, interfaces, functions, and modern JavaScript features.

## 📁 Projects Overview

This repository is divided into four distinct mini-projects, each focusing on different aspects of TypeScript validation, basic data structures, and typed functions:

### 1. 🛒 Online Shop (`/online-shop`)
Models a basic e-commerce system.
- **Key Concepts:** Type aliases, `readonly` properties, Union types.
- **Features:** Managing products, calculating shopping cart totals, formatting order details, and checking stock availability.

### 2. 🎵 Music Library (`/music-library`)
A simple application to manage music albums and tracks.
- **Key Concepts:** Interfaces, Arrays, Object typing, TS configuration (`tsconfig.json`).
- **Features:** Storing albums, listing tracks, and managing artist information.

### 3. 🎬 Film Watchlist (`/film-watchlist`)
An application meant to help you keep track of movies you want to see.
- **Key Concepts:** Enums vs Union Types, Optional properties, basic CRUD modeling.
- **Features:** Adding movies, updating watch status, and filtering.

### 4. 📖 Recipe Book (`/recipe-book`)
A structured collection of cooking recipes and their ingredients.
- **Key Concepts:** Deep object typing, Arrays of objects, Iteration.
- **Features:** Categorizing recipes, ingredient lists, and formatting outputs for display.

---

## 🛠️ Getting Started

To explore or run the code on your local machine, follow these steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/bakadja/neue-fische-ki-dev-ts-basics-challenges.git  
   cd neue-fische-ki-dev-ts-basics-challenges
   ```

2. **Navigate to a specific challenge** (e.g., Online Shop):
   ```bash
   cd online-shop
   ```

3. **Install dependencies (if a package.json is present):**
   ```bash
   npm install
   ```

4. **Compile the TypeScript code:**
   Using the TypeScript compiler (`tsc`):
   ```bash
   npx tsc
   ```
   *(Make sure to adjust your `tsconfig.json` so that the output files go into the correct directory, usually a `/dist` folder).*

5. **Run the compiled code:**
   ```bash
   node dist/app.js
   ```
   *(Alternatively, you can use `ts-node` or `tsx` to run the `.ts` files directly without pre-compiling).*

---

## 🏗️ Core TypeScript Concepts Applied

Throughout these challenges, the following TypeScript principles are heavily utilized:
- **Type Annotations & Type Inference:** Ensuring variables are strictly typed.
- **Interfaces & Type Aliases:** Defining custom shapes for complex data (`Product`, `Customer`, `Order`, etc.).
- **Functions:** Typed parameters and typed return values for high predictability.
- **Immutability:** Using `readonly` properties to prevent accidental state mutation.
- **Modules:** Splitting code across files (`types.ts`, `functions.ts`, `app.ts`) and using ES Modules syntax (`import` / `export`).

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Happy Coding! 💻 If you have any questions or suggestions, feel free to open an issue or submit a pull request.*
