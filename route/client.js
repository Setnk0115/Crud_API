import express from "express";

const route = express.Router();

route.get("/", (req,res) => {
    res.send({
        type:"get",
        status: 200,
        message:"get client",
    })
})
route.put("/", (req,res) => {
    res.send({
        type:"put",
        status: 200,
        message:"update clients",
    })
})
route.delete("/", (req,res) => {
    res.send({
        type:"delete",
        status: 200,
        message:"delete a client",
    })
})
route.patch("/", (req,res) => {
    res.send({
        type:"patch",
        status: 200,
        message:"update a client",
    })
})
route.post("/", (req,res) => {
    res.send({
        type:"post",
        status: 200,
        message:"create a new client",
    })
})

export default route;