const express=require("express")
const app=express()
const mongoose=require("mongoose")
const path=require("path")
const user=require("./models/schema")
app.set("view engine","ejs")    
app.set("views",path.join(__dirname,"../frontend/views"))
app.use(express.static(path.join(__dirname, "../frontend/public")));
async function main(){
    mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB")
}
main().then((res)=>console.log(" connection succcessfulll"))
.catch((err)=>console.log(err))

app.use(express.urlencoded({extended:true}))
app.get("/",(req,res)=>{
    res.render("index.ejs")
})

app.get("/contact",(req,res)=>{
    res.render("contact.ejs")

})
app.get("/resume",(req,res)=>{
    res.render("resume.ejs")
})
app.get("/projects",(req,res)=>{
    res.render("projects.ejs")
})
app.post("/contact",async(req,res)=>{
    try{
    const user1=new user({
        firstname:req.body.firstname,
        lastname:req.body.lastname,
        email:req.body.email,
        subject:req.body.subject,
        message:req.body.message
})
    await user1.save();
    res.redirect("/")

    }
    catch(err){
        console.log(err)
        res.redirect("/")
    }
})
port=3000;
app.listen(port,()=>{
    console.log(" hi welcome back to mernstack punith you are doing very well kepp it up")
})
