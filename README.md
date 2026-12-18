# Lab 5 — React Product Dashboard (Taylan)

**Student:** Taylan Emre Timur (230408026@st.biruni.edu.tr)

## Setup and files

```bash
npm install
npm run dev
```

```
lab5/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles.css
│   └── components/
│       ├── Card.jsx
│       ├── Product.jsx
│       └── ProductList.jsx
└── README.md
```

## Components

- **App** owns `showProducts` and `name` with `useState`. The name field is a controlled input;
  the paragraph shows `Hello, {name}`; the button switches its label between `Show Products` and
  `Hide Products` and conditionally renders `<ProductList />` (with a short hint otherwise).
- **ProductList** holds a static array of three products and maps it to `<Product />`, using each
  product's `id` as a stable `key` and passing `title` and `price` as props.
- **Product** is stateless and wraps its title and price inside `<Card>`.
- **Card** is a generic layout wrapper that renders `children` inside a bordered, padded box.

## Styling and restrictions

The page uses a green/cream palette with serif headings and a highlighted greeting block. No
`useEffect`, no fetching, no Context/reducer, no external UI libraries and no manual DOM
manipulation were used.

## Challenges

1. **Splitting state from presentation.** Keeping `Product`, `ProductList` and `Card` free of
   state made the component tree easier to reason about.
2. **Controlled input and greeting.** Storing the name in state and deriving the greeting kept
   the input and paragraph synchronized.
3. **Conditional rendering.** The toggle controls both its own label and whether the list exists;
   showing a small hint when hidden avoided an empty-looking page.
4. **Composition.** `Card` accepts arbitrary children, so it could later hold other content
   without changing its implementation.
