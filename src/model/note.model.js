const { Schema, model } = require("mongoose");


const noteSchema = new Schema({
    userName: {
        type: String,
        required: false,
    },
    email: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true
    },
    priority: {
        type: String,
        enum: ["high", "medium", "low"],
        default: "low",
    },
});

const noteModel = model("noteModel", noteSchema);

module.exports = noteModel;