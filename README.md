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

## Rules
- Har banda apni branch par kaam kare: `madiha`, `hani`, `hussain`
- Sirf apni files edit karo; doosre ki file badalni ho to pehle pooch lo
- Code style class labs jaisa: `export function Name()`, Tailwind classes, double quotes, semicolons
- **Hussain sab se pehle CartContext mukammal kare**, kyunke DishCard aur Navbar isi par chalte hain
