// Övning 1
const express = require("express");

const app = express();

app.use(express.json());

app.get("/hello-world", (req, res) => {
    res.send("Hello World!");
});

app.get("/exercise-2", (req, res) => {
    res.json({
        message: "Hello World!"
    });
});

app.get("/exercise-3", (req, res) => {
    res.send(`<!doctype html>
<html>
  <head></head>
  <body>
    <h1>Welcome!</h1>
    <script>
      alert("Hello World!");
    </script>
  </body>
</html>`);
});

app.get("/exercise-4/:name", (req, res) => {
    const name = req.params.name;
    res.send("Hello, " + name);
});

app.get("/exercise-5/:name", (req, res) => {
    const name = req.params.name;
    res.json({
        message: "Hello, " + name,
    });
});

app.get("/exercise-6", (req, res) => {
    const a = Number.parseInt(req.query.numberA);
    const b = Number.parseInt(req.query.numberB);

    if (Number.isNaN(a) || Number.isNaN(b)) {
        res.status(400).send("Query parameters must both be numbers");
        return;
    }

    res.send("Answer: " + (a + b));
});

app.get("/exercise-7", (req, res) => {
    const operation = req.body.operation;
    const firstNumber = req.body.values[0];
    const secondNumber = req.body.values[1];

    let result = 0;
    switch (operation.toLowerCase()) {
        case "addition": {
            result = firstNumber + secondNumber;
            break;
        }
        case "subtraction": {
            result = firstNumber - secondNumber;
            break;
        }
        case "multiplication": {
            result = firstNumber * secondNumber;
            break;
        }
        case "division": {
            result = firstNumber / secondNumber;
            break;
        }
        default: {
            res.status(400).send("Invalid operation");
            return;
        }
    }

    res.json({
        operation,
        firstNumber,
        secondNumber,
        result
    });
});

let counter = 0;
app.put("/exercise-8", (req, res) => {
    counter++;
    res.json({ value: counter });
});

const strings = [];
app.post("/exercise-9/:string", (req, res) => {
    const str = req.params.string;
    strings.push(str);
    res.json(strings);
});

app.listen(3000, () => {
    console.log("Servern är igång!");
});