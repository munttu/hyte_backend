// The Data stays with the logic
let items = [
  { id: 1, name: "Omena" },
  { id: 2, name: "Appelsiini" },
  { id: 3, name: "Banaaneja" },
];

// Logic for GET all
const getItems = (req, res) => {
  res.json(items);
};

// Logic for GET by ID
const getItemById = (req, res) => {
  const id = Number(req.params.id);
  const itemFound = items.find((item) => item.id === id);
  if (itemFound) {
    res.json(itemFound);
  } else {
    res.status(404).json({ message: "item not found" });
  }
};

// Logic for PUT (Modify)
const putItemById = (req, res) => {
  const id = Number(req.params.id);
  const itemFound = items.find((item) => item.id === id);
  if (itemFound) {
    itemFound.name = req.body.name || "pomegranite";
    res.json({ message: "item modified", item: itemFound });
  } else {
    res.status(404).json({ message: "item not found, cannot modify" });
  }
};

// Logic for DELETE
const deleteItemById = (req, res) => {
  const id = Number(req.params.id);
  const originalLength = items.length;
  items = items.filter((item) => item.id !== id);

  if (items.length < originalLength) {
    res.json({ message: `Item ${id} deleted` });
  } else {
    res.status(404).json({ message: "item not found" });
  }
};

// Logic for POST (Add)
const postNewItem = (req, res) => {
  const maxId = items.length > 0 ? Math.max(...items.map((i) => i.id)) : 0;
  const newItem = {
    id: maxId + 1,
    name: req.body.name || "pomegranite",
  };
  items.push(newItem);
  res.status(201).json(newItem);
};

// Exporting the tools so the server can use them
export { getItems, getItemById, putItemById, deleteItemById, postNewItem };
