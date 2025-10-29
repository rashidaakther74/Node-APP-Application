const mongoose = require("mongoose")
const dbURL = "mongodb+srv://rashida:ra..shi..da..@cluster0.cg8s3vm.mongodb.net/notes"

mongoose.connect(dbURL).then(()=>{
    console.log("db is connected")
}).catch((error) => {
    console.log("db is not connected", error.message);
})