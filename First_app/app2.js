var express=require('express');
app=express();


// JSON Response
app.put("/four",function (req,res) {
    let MyJSONArray=[
        {
            name:"Rahi",
            city:"Sylhet",
            occupation:"Engr."
        },
        {
            name:"Rafi",
            city:"comilla",
            occupation:"Doctor"
        },
        {
            name:"Raj",
            city:"Rangpur",
            occupation:"Student"
        }

    ]
    res.json(MyJSONArray);
})



app.listen(8000,function () {
    console.log("Server IS Running on Port 8000")
})