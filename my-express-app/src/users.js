const users = [
  { id: 1, username: 'johndoe', password: 'password1', email: 'johndoe@example.com' },
  { id: 2, username: 'janedoe', password: 'password2', email: 'janedoe@example.com' },
  { id: 3, username: 'bobsmith', password: 'password3', email: 'bobsmith@example.com' },
];

// Haetaan kaikki käyttäjät
const getUsers = (req, res) => {
  res.json(users);
};

// Uuden käyttäjän rekisteröinti (POST)
const postUser = (req, res) => {
  const { username, password, email } = req.body;
  if (!username || !password || !email) {
    return res.status(400).json({ message: 'User data missing' });
  }
  const newId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
  const newUser = { id: newId, username, password, email };
  users.push(newUser);
  res.status(201).json({ message: 'User created', user: newUser });
};

// Kirjautumisen tarkistus (POST login)
const postLogin = (req, res) => {
  const { username, password } = req.body;
  const userFound = users.find((u) => u.username === username && u.password === password);
  if (userFound) {
    res.json({ message: 'Login successful', user: userFound });
  } else {
    res.status(401).json({ message: 'Invalid username or password' });
  }
};

// Muista exportit, jotta index.js näkee nämä
export { getUsers, postUser, postLogin };
