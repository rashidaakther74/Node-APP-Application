const express = require("express");
const noteRouter = require("./src/routes/note.router");
const app = express()
const PORT = 5000;
require("./src/config/db")

app.use(express.json());


app.get("/" , (req,res) =>{
    res.status(200).json({
        statusCode: 200,
        message: "Notepad server is running",
    });
});

app.use("/note", noteRouter)

app.listen(PORT, () =>{
    console.log(`Server is running at http:localhost:${PORT}`);
})