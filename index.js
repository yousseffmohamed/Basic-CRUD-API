const express = require('express');
const app = express();
const port = 3000;

const tasks = [
  {
    id: "1",
    name: "learn node.js",
    done: false
  },
  {
    id: "2",
    name: "build my first api",
    done: false
  },
  {
    id: "3",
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
  const id = req.params.id
  const task = tasks.find(task => task.id === id)

  if (!task) {
    return res.status(404).json({
      error: `Task ${id} does not exist`
    })
  }

  res.json(task)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});