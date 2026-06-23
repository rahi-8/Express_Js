var express=require('express');
app=express();


// Response Download
app.get("/Pic",function (req,res) {
    res.download("./uploads/abc.jpg");
})




// Response Redirect
app.get("/iran",function (req,res) {
    res.redirect("http://localhost:8000/Afganistan");
})

app.get("/Afganistan",function (req,res) {
    res.send("This is My Friend Country");
})





app.listen(8000,function () {
    console.log("Server IS Running on Port 8000")
})