import express from "express";
const hostname = "127.0.0.1";
const app = express();
const port = 3000;

// Dummy mock data (nollautuu aina, kun sovelluksen käynnistää uudelleen)
let items = [
  { id: 1, name: "Omena" },
  { id: 2, name: "Appelsiini" },
  { id: 3, name: "Banaaneja" },
];

// parsitaan json data pyynnöstä ja lisätään request-objektiin
app.use(express.json());

// API root
app.get("/", (req, res) => {
  res.send("This is dummy items API!");
});

// Get all items
app.get("/items", (req, res) => {
  res.json(items);
});

// Get item based on id
app.get("/items/:id", (req, res) => {
  const id = Number(req.params.id); //muunna string arvo param numeroksi
  const itemFound = items.find((item) => item.id === id);

  //getting items if not found error message
  if (itemFound) {
    res.json(itemFound);
  } else {
    res.status(404).json({ message: "item not found" });
  }
});
// to do put route for items
app.put("/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const itemFound = items.find((item) => item.id === id);

  if (itemFound) {
    itemFound.name = req.body.name || "pomegranite";
    res.json({ message: "item modified", item: itemFound });
  } else {
    // Fixed: Added closing quote below
    res.status(404).json({ message: "item not found, cannot modify" });
  }
});

// TODO: add DELETE route for items
app.delete("/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const originalLength = items.length;

  // Filter creates a new array without the matching ID
  items = items.filter((item) => item.id !== id);

  if (items.length < originalLength) {
    res.json({ message: `Item ${id} deleted` });
  } else {
    res.status(404).json({ message: "item not found" });
  }
});

// Add new item
app.post("/items", (req, res) => {
  // Use Math.max
  const maxId = items.length > 0 ? Math.max(...items.map((i) => i.id)) : 0;

  const newItem = {
    id: maxId + 1,
    name: req.body.name || "pomegranite",
  };

  items.push(newItem);
  res.status(201).json(newItem);
});
//console.log('add item request body', req.body);
// TODO: lisää id listaan lisättävälle objektille

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
