const {Router} = require("express");
const { noteCreateHandler, noteFindHandler, singleNoteFindHandler, noteUpdateHandler, noteDeleteHandler } = require("../controller/note.controller");

const noteRouter = Router()

noteRouter.post("/create", noteCreateHandler);

noteRouter.get("/find", noteFindHandler);

noteRouter.get("/single-note-find/:id", singleNoteFindHandler)

noteRouter.put("/update-note/:id", noteUpdateHandler)

noteRouter.delete("/note-delete/:id", noteDeleteHandler)

module.exports = noteRouter