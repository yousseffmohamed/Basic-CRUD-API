const express = require('express');
const swaggerUi = require("swagger-ui-express");
const openapiDocument = require("./openapi.json");
const app = express();
const port = 3000;
app.use(express.json());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiDocument));


const tasks = [
  {
    id: 1,
    name: "learn node.js",
    done: false
  },
  {
    id: 2,
    name: "build my first api",
    done: false
  },
  {
    id: 3,
    name: "learn GIT",
    done: false
  }
]

app.get ('/', (req, res) => {
    res.json({
      name: "CRUD task API",
      version: "1.0",
      endpoints: ["/Tasks"]
    })
});

app.get ('/health', (req, res) => {
  res.json({
    status: "OK"
  })
})

app.get('/Tasks', (req, res) => {
  res.json(tasks)
})

app.get("/Tasks/:id", (req, res) => {
  const id = Number(req.params.id)
  const task = tasks.find(task => task.id === id)

  if (!task) {
    return res.status(404).json({
      error: `Task ${id} does not exist`
    })
  }

  res.json(task)
})

app.post("/Tasks", (req, res) => {
  const title = req.body.title

  if (!title || title.trim() === "") {
    return res.status(400).json({
      error: "invalid title data"
    })
  }
  
  const id = tasks.length + 1

  const newTask = {
    id: id,
    title: title,
    done: false
  }

  tasks.push(newTask)

  return res.status(201).json(newTask)
})

app.put("/Tasks/:id", (req, res) => {
  const id = Number(req.params.id)
  const index = tasks.findIndex(task => task.id === id)

  if (index === -1) {
    return res.status(404).json({
      error: `Task ${id} is not found`
    })
  }

  const {title, done} = req.body

  if (title === undefined && done === undefined) {
    return res.status(400).json({
      error: "you must at least enter title or done"
    })
  }

  if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
    res.status(400).json({
      error: "title must be a valid string"
    })
  }

  if (done !== undefined && typeof done !== "boolean") {
    res.status(400).json({
      error: "done must be boolean"
    })
  }

  const task = tasks[index]

  if (title !== undefined) {
    task.title = title
  }

  if (done !== undefined) {
    task.done = done
  }

  return res.json(task)
})

app.delete("/Tasks/:id", (req, res) => {
  const id = Number(req.params.id)
  const index = tasks.findIndex(task => task.id == id)

  if (index === -1) {
    res.status(404).json({
      error: `Task ${id} is not found`
    })
  }

  tasks.splice(index, 1)

  return res.status(204).send()
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});