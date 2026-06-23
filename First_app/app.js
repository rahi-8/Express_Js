var express=require('express');
app=express();


//Simple String Response
app.get("/one",function (req,res) {
    res.end("This is first try ");
});

app.post("/two",function (req,res) {
    res.end("This is second try ");
});




// Response Status Code
app.get("/three",function (req,res) {
    res.status(205).end();
})




app.listen(8000,function () {
    console.log("Server IS Running on Port 8000")
})