const users = [
  { id: "1", name: "Demo User", email: "demo@example.com" }
];

function listUsers() {
  return users;
}

function getUser(id) {
  const user = users.find((item) => item.id === id);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
}

function createUser(payload) {
  const name = String(payload.name || "").trim();
  const email = String(payload.email || "").trim();

  if (!name || !email) {
    const error = new Error("Name and email are required");
    error.statusCode = 400;
    throw error;
  }

  const user = {
    id: String(users.length + 1),
    name,
    email
  };

  users.push(user);
  return user;
}

module.exports = { listUsers, getUser, createUser };
