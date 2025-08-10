import express from 'express';

const app = express();

app.post('signin' , (req,res) => {
    res.send("hai")
})

app.listen(3001,() => {
    console.log("express server up")
})