# foodhub-fullstack
A full-stack Food Ordering Web Application with User and Admin Portals, built using React, Context API, Node.js, Express.js, and MySQL for Web Engineering.

**Restaurant:** Angaar BBQ & Grill (theme: BBQ & Grill)

## Chalane ka tareeqa (frontend)

```
cd frontend
npm install
npm run dev
```
Browser mein `http://localhost:5173` kholo.

## Chalane ka tareeqa (backend: Node.js + Express + MySQL)

1. XAMPP Control Panel kholo aur **MySQL** ko Start karo
2. Database ek dafa banao (project folder se):
   `cmd /c "C:\xampp\mysql\bin\mysql.exe -u root < database\database.sql"`
   (ye file dobara chalane se saare orders mit jate hain)
3. Server chalao:
   ```
   cd server
   npm install
   npm start
   ```
4. Browser mein `http://localhost:4000/api/menu` kholo: dishes JSON mein dikhni chahiyen
5. Frontend alag terminal mein chalao (`cd frontend`, `npm run dev`). Server aur frontend dono saath chalne chahiyen.

Server files: `server/server.js` + `db.js` (Madiha), `routes/menu.js` (Madiha),
`routes/menuAdmin.js` (Hani), `routes/orders.js` (Hussain). Prompts: `prompts/*-backend-prompt.md`.

## Folder structure

```
frontend/
  public/
    menu.json        <- mock menu (backend aane tak)
    orders.json      <- mock orders (admin page ke liye)
  src/
    api.js           <- saare URLs (backend ready ho to yahan "/api/menu" karna)
    data/restaurant.js  <- naam, tagline, categories
    context/CartContext.jsx
    components/      <- har component ki alag file
    App.jsx          <- Admin/User toggle
    index.css        <- Tailwind + brand colors (@theme)
```

## Kaun kya banayega

| Member | User portal (A1) | Admin portal (A2) |
|--------|------------------|-------------------|
| **Madiha Shahid (65889)** | Navbar, Hero, Footer, Loader, ErrorBox, UserPortal layout | Admin toggle, AdminPortal layout, AdminDashboard |
| **Muhammad Hani (65879)** | MenuList, CategoryFilter, DishCard | MenuTable, EditDishForm |
| **Syed Hussain Askari Naqvi (65868)** | CartContext, MyOrder (Place Order) | AddDishForm, OrdersPage (+ bonus status) |

Har file ke upar `OWNER:` likha hai aur `TODO` mein bataya hai ke kya banana hai.
Jo component abhi bana nahi wo dashed box (`Placeholder`) dikhata hai.

## Theme / Style guide (teeno yahi classes use karein)

**Dark luxury theme:** warm black background, champagne gold (`primary`), off-white text.
Fonts: headings Playfair Display (`font-display`), chhote italic labels Great Vibes (`font-script`), baaki text Jost.
Colors `frontend/src/index.css` mein hain.

| Cheez | Tailwind classes |
|-------|------------------|
| Card / panel | `bg-surface border border-line rounded-xl overflow-hidden` |
| Main button (gold) | `bg-primary hover:bg-primary-hover text-page text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition` |
| Outline button | `border border-primary text-primary hover:bg-primary hover:text-page text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition` |
| Disabled (Added / Sold out) | `border border-line text-muted text-xs uppercase tracking-widest px-6 py-3 rounded-sm cursor-not-allowed` |
| Script label (heading ke upar) | `font-script text-2xl text-primary` (misaal: "Straight from the coals") |
| Section heading | `font-display text-4xl text-ink` |
| Description text | `text-sm text-muted leading-relaxed` |
| Price | `font-display text-xl text-primary` (likho: `Rs. {price}`) |
| Chhota badge | `bg-soft text-primary text-xs px-3 py-1 rounded-sm` |
| Available | `text-success` |

Dark theme mein **food ki photos** sab se zaroori hain. Dishes ki tasveeren `frontend/public/images/` mein rakho
aur `menu.json` mein `"image": "/images/seekh-kebab.jpg"` likho.

Apni marzi ke naye colors (jaise `bg-red-500`) mat lagao, warna har banda ka section alag lagega.

## Rules
- Teeno seedha `main` par push karte hain. **Har dafa kaam shuru karne se pehle aur push karne se pehle `git pull` karo**, warna push reject ho jayega.
- Sirf apni files edit karo; doosre ki file badalni ho to pehle pooch lo
- Code style class labs jaisa: `export function Name()`, Tailwind classes, double quotes, semicolons
- **Hussain sab se pehle CartContext mukammal kare**, kyunke DishCard aur Navbar isi par chalte hain
