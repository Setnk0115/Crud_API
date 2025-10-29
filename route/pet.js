import express from "express";

const route = express.Router();

route.get("/", (req,res) => {
    res.send({
        type:"get",
        status: 200,
        message:"get pet",
    })
})
route.put("/", (req,res) => {
    res.send({
        type:"put",
        status: 200,
        message:"update pets",
    })
})
route.delete("/", (req,res) => {
    res.send({
        type:"delete",
        status: 200,
        message:"delete a pet",
    })
})
route.patch("/", (req,res) => {
    res.send({
        type:"patch",
        status: 200,
        message:"update a pet",
    })
})
route.post("/", (req,res) => {
    res.send({
        type:"post",
        status: 200,
        message:"create a new pet",
    })
})

export default route;