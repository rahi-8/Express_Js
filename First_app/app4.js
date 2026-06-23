var express=require('express');
app=express();


app.get("/Six",function (req,res) {
    res.append("name","Rahi ");
    res.append("city","Sylhet");
    res.append("age","20 Years Old");
    res.status(201).end("Hello Boss in the new world");
})



app.post("/Seven",function (req,res) {
    res.cookie('name','Rahi')
    res.cookie('city','Sylhet')
    res.cookie('age','20 years old')
    res.end("cookie set success")

})


app.post("/Eight",function (req,res) {

    res.clearCookie('name')
    res.clearCookie('age');
    res.clearCookie('city')

    res.end("cookie clear success")
})


app.listen(8000,function () {
    console.log("Server IS Running on Port 8000")
})