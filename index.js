const express=require('express')
const app=express()

const port=3000
const bookroutes=require("./routes/bookroutes")
app.use(express.json())
app.get('/',(req,res)=>{res.send("this is a Library Management System")})
app.use("/",bookroutes)





app.listen(port,()=>{
console.log(`running at localhost:// ${port}`)    
})