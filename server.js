const express = require("express");
const app = express();

app.use(express.json());  //middleware

//notes => title & description 

let notes =[];
app.get("/",(req, res)=>{
    res.send("Hellow World!");
})

app.post("/notes", (req, res)=>{
    console.log(req.body);
    notes.push(req.body);
    res.json({
        message: "note added successfully"
    })
})

app.get("/notes", (req, res)=>{
    res.json(notes);
})

app.delete("/notes/:index", (req, res)=>{
    const index = req.params.index;
    delete notes[index];
    res.json({
        message: "note deleted successfully"
    })
})

app.patch("/notes/:index", (req, res)=>{
    const index = req.params.index;
    const {title} = req.body;

    notes[index].title = title

    res.json({
        message: "note updated successfully"
    })
})

app.listen(3000, () =>{
    console.log(`server is listening on port ${3000}`)
})