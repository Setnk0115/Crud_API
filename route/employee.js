import express from "express";

const route = express.Router();

route.get("/", (req,res) => {
    res.send({
        type:"get",
        status: 200,
        message:"get employee",
    })
})
route.put("/", (req,res) => {
    res.send({
        type:"put",
        status: 200,
        message:"update employee",
    })
})
route.delete("/", (req,res) => {
    res.send({
        type:"delete",
        status: 200,
        message:"delete a employee",
    })
})
route.patch("/", (req,res) => {
    res.send({
        type:"patch",
        status: 200,
        message:"update a employee",
    })
})
route.post("/", (req,res) => {
    res.send({
        type:"post",
        status: 200,
        message:"create a new employee",
    })
})

export default route;