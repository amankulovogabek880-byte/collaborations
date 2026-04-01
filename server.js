import express from "express"

const app=express()

app.get("/",(req,res)=>{
    res.send({ok:true})
})

app.listen(5000,()=>{
    console.log("server run")
})