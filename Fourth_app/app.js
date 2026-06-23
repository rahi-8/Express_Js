var express=require('express')
var app=express();

app.post('/', function (req, res) {
    const userName = req.headers['username'];
    const password = req.headers['password'];

    res.send('User Name: ' + userName + ' Password: ' + password);
});


app.listen(8000, function () {
    console.log('Server Run Successful');
})