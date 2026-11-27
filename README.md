# Espace ENNASBA — Angular 17 Template Project

> **This is a template project.** It currently sells **shoes (chaussures)**.  
> Before using it for your own shop, ask your AI agent to change the products to whatever you are actually selling (laptops, books, clothes, phones, etc.).

## ⚠️ Prerequisites

Make sure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js)
- **Angular CLI** 17: `npm install -g @angular/cli@17`
- **json-server** 0.17.4: `npm install -g json-server@0.17.4` (or it will be installed locally)

## 🚀 How to Run the Project

You need **two terminals** open at the same time.

### Terminal 1 — Start the fake backend (json-server)

```bash
cd path/to/this-project
npm install
npx json-server --watch db.json
```

This serves the API on `http://localhost:3000`.

### Terminal 2 — Start the Angular app

```bash
cd path/to/this-project
ng serve
```

Then open your browser to: **http://localhost:4200**

## 🛠️ How to Customize This Template (Ask Your AI Agent)

This template is set up to sell **shoes**. To change it to whatever you want to sell, ask your AI agent to:

1. Update `db.json` — replace the shoe products with your own products (name, description, price, category, images).
2. Update `src/app/shared/produit.modal.ts` if you need to add or remove fields.
3. Update `src/app/app.component.html` — change the logo text "Espace ENNASBA" and welcome message to your shop name.
4. Update `src/app/gestion-produits/gestion-produits.component.ts` — keep the reverse order and CRUD logic.
5. Update `src/app/ajout-produit/ajout-produit.component.ts` — adjust the form fields if your product model changed.

### Example AI Prompt to Use

> "I have an Angular 17 e-commerce template project at [path]. It currently sells shoes. I want to change it to sell **[your category, e.g. laptops / books / phones]**. Please:
> 1. Update `db.json` with 10 realistic **[your category]** products (with images as arrays, prices in Dt or your currency, stock, categories).
> 2. Update `src/app/shared/produit.modal.ts` if needed.
> 3. Update `src/app/app.component.html` to change the shop name and welcome text.
> 4. Update `src/app/ajout-produit/ajout-produit.component.ts` form labels and validation if needed.
> 5. Keep all existing features: product listing in reverse order, delete, update, add form with validation, search filter, category dropdown, pagination (6 per page), SweetAlert2 popups, Bootstrap 5 styling.
> 6. Make sure `api.service.ts` still points to `http://localhost:3000` with all 6 methods.
> 7. Test that `ng build` passes without errors."

### Example AI Agents You Can Use

- **Claude Code** (claude.ai/code or Claude desktop app)
- **Cursor** (cursor.sh)
- **GitHub Copilot** (copilot.github.com)
- **Windsurf** (windsurf.ai)
- **Continue** (continue.dev — VS Code extension)

## 📁 Project Structure

```
src/
  app/
    shared/
      produit.modal.ts      # Product model (Produit + Categorie classes)
      api.service.ts        # All server calls (getProduits, addProduit, updateProduit, deleteProduit, getCategories, etc.)
    gestion-produits/       # Listing, delete, update, search, pagination
    ajout-produit/          # Add product form with validation
    app.component.html      # Header, presentation, router outlet, footer
    app.component.ts
    app.routes.ts
    app.config.ts
db.json                     # Fake database (served by json-server)
```

## 🎯 Features

- Angular 17 standalone components
- Bootstrap 5 styling (CDN)
- HttpClient for all API calls
- Angular Router for navigation
- FormsModule for forms
- Product listing in reverse order (newest first)
- Add, edit, delete products
- Search filter by name
- Category dropdown (customizable)
- Pagination (6 products per page)
- SweetAlert2 confirmation and success popups

## 📝 License

This is a template for educational use (ISET Sousse student project).
