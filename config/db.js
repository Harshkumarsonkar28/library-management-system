const mongoose = require('mongoose');

function dbconnection(){
    const uri = process.env.MONGO_URI;

    mongoose.connect(uri,{
        useNewUrlParser: true,
        useUnifiedTopology: true
    })

    const db = mongoose.connection;

    db.on('error',console.error.bind(console,'Connection Error'));
    db.once('open',function(){
        console.log("Db Connected..");
    })
}

module.exports = dbconnection;