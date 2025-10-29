import express from "express";

const app = express();

const PORT = 3000;

import client from "./route/client.js";

import pet from "./route/pet.js";

import employee from "./route/employee.js";

app.use("/client", client);
app.use("/pet", pet);
app.use("/employee", employee);

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});