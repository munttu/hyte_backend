import express from "express";

//syy miks koko paska ei toiminut bruhhh
import cors from 'cors';
// Import the logic from our new module
import {
  getItems,
  getItemById,
  putItemById,
  deleteItemById,
  postNewItem
} from "./items.js";

// users file importataan tämän avulla
import {getUsers, postLogin, postUser} from './users.js';

const hostname = "127.0.0.1";
const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());
app.use(express.static('public'));

// API root
app.get("/", (req, res) => {
  res.send("This is dummy items API!");
});

// items reitit
app.get("/api/items", getItems);
app.get("/api/items/:id", getItemById);
app.put("/api/items/:id", putItemById);
app.delete("/api/items/:id", deleteItemById);
app.post("/api/items", postNewItem);

// users reitit
app.get('/api/users', getUsers);
app.post('/api/users', postUser);
app.post('/api/users/login', postLogin);


app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
