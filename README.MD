# BookNest — Online Book Marketplace & Community

[![Live Demo](https://img.shields.io/badge/live-demo-brightgreen)](https://booknest-pixelcraft.netlify.app/)

BookNest is a homepage prototype for an online bookseller designed as both a marketplace and a community. It connects book collectors with independent bookstores, allowing users to discover, buy and sell rare, collectible and out-of-print books.

The project was developed as a UI/UX exercise. The goal was not to build a fully working e-commerce platform, connect a database or make every link functional. The main objective was to design a complete and functional homepage interface: every section and service block had to communicate what BookNest offers, who it connects and how its business model works.

---

## Project Objective

BookNest was designed starting from an analysis of online booksellers and marketplaces, using the AbeBooks homepage as the main structural reference.

The homepage had to include the essential blocks of an online bookseller while also expressing BookNest’s distinctive idea:

- connect collectors and independent bookstores;
- make buying and selling books simple and visible;
- build trust through verified sellers, declared book conditions and protected payments;
- create a community around collecting, requests, reviews and events;
- generate revenue through commissions on completed sales.

---

## Exercise Goals: UI Design & Soft Skills

Beyond the technical and visual execution, this project was developed as a **time-boxed teamwork exercise** building on research carried out over the previous weeks.

While the brief analysis, competitor research, and BookNest concept had already been defined in earlier sessions, the classroom activity gave our team **one hour** to build the homepage and prepare the presentation slides for the following week. With such a tight deadline, we had to split the work quickly and focus on getting the main layout and sections in place before worrying about visual details.

To meet the one-hour constraint, we used **AI assistance** to accelerate front-end implementation while keeping structural decisions and business model choices entirely in the hands of the team. 

---

## Key Features

- **Header:** brand logo (with text fallback), search bar, quick sell CTA, favourites counter, language/currency selector, account and cart
- **Navigation:** main navigation bar with exclusive `<details>`/`<summary>` dropdown menus
- **Advanced Search:** filter by title, author, ISBN, category, bookstore, city, condition, maximum price and verified sellers
- **Hero Section:** value proposition paired with direct entry paths to buy, sell or request a book, plus platform metrics
- **Quick Links & Trust Strip:** shortcuts to key sections and core guarantees (protected payments, verified sellers, declared conditions, transparent commissions)
- **Featured Books:** book cards displaying cover, badge, edition details, condition, verified seller, price and wishlist toggle
- **How It Works:** step-by-step overview for buyers and sellers with transparent commission notes
- **BookNest Pick & Collecting:** curated selection and dedicated entry points for first editions, rare books and signed copies
- **Community & Request Board:** collector and independent bookstore profiles alongside the *"Cerco questo libro"* request board
- **Editorial & Ecosystem:** blog articles, independent bookstores showcase, seller onboarding banner and newsletter signup
- **Footer:** structured marketplace sitemap and brand statement

---

## Tech Stack

- **HTML5** (semantic structure, accessible landmarks and ARIA attributes, native `<details>` navigation)
- **CSS3** (custom properties, CSS Grid, Flexbox, responsive breakpoints for tablet and mobile)
- **Vanilla JavaScript** (lightweight UI interactions: logo image fallback, exclusive dropdown handling, smooth scroll to advanced search, and favourites counter)
- **Google Fonts:** *DM Sans* and *Playfair Display*

No backend services, frameworks or databases were used, as the assignment focused on interface design, information architecture and front-end user experience rather than full e-commerce logic.

---

---

## Team Members

- **Willy Mariino**
- **Mattia Magistro**
- **Jacopo Villa**
- **Mohamed Badawi Ali**

---

## Live Demo

[BookNest](https://booknest-pixelcraft.netlify.app/)

The prototype was designed primarily for desktop, as required by the assignment, and includes responsive layouts (`1180px`, `820px` and `560px` breakpoints) so the homepage remains clean and usable on tablets and mobile devices.

---

## How to Run Locally

1. Clone or download the project folder.
2. Make sure the following files are in the same directory:
   - `index.html`
   - `style.css`
   - `image.png` *(optional: if missing, the header automatically displays a text-based logo fallback)*
3. Open `index.html` directly in any modern browser, or serve the folder with a local development server (such as VS Code Live Server).