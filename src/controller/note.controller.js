
// const reqBody = {
//     userName: "demoUsername",
//     email: "example@gmail.com",
//     title: "demo title",
//     description: "demo description",
//     priority: "high",
// }

const noteModel = require("../model/note.model");

const noteCreateHandler = async (req, res) => {

    if (!req.body) {
        return res.status(400).json({
            statusCode: 400,
            message: "req.body empty",
        });
    }

    const newNote = await noteModel.create(req.body);


    if (!newNote) {

        return res.status(400).json({
            statusCode: 400,
            message: "Failed to create note",
        });
    }
    res.status(201).json({
        statusCode: 201,
        message: "Note created successfully",
        data: newNote,
    });
};

const noteFindHandler = async(req, res) => {
    const notes = await noteModel.find();
    const total = await noteModel.countDocuments();
    if(!notes && notes.length === 0){
          return res.status(404).json({
            statusCode: 404,
            message: "note not found",
        }); 
    }
       res.status(200).json({
            statusCode: 200,
            message: "Note Returned successfully",
            data: {
                total,
                notes,
            }
        });
};

const singleNoteFindHandler = async (req, res) => {
    const {id} = req.params;
    const singleNote = await noteModel.findById(id);
    if(!singleNote){
        return res.status(404).json({
            statusCode : 404,
            message : "note not found with this id"
        })
    }
    res.status(200).json({
        statusCode : 200,
        message : "Single note returned successfully",
        data : singleNote,
    })
};

const noteUpdateHandler = async (req,res) => {
    const {title} = req.body;

    console.log(req.body);
 
    const {id} = req.params;


    if(!title){
        return res.status(400).json({
            statusCode: 400,
            message: "title is required",
        })
    }
     const singleNote = await noteModel.findById(id);
    if(!singleNote){
        return res.status(404).json({
            statusCode : 404,
            message : "note not found with this id"
        });
}

singleNote.title = title;

await singleNote.save();

res.status(200).json({
    statusCode: 200,
    message: "Note Update successfully",
});
};

const noteDeleteHandler = async (req, res) => {
    const {id} = req.params;
    const deletedNote = await noteModel.findByIdAndDelete(id)

        if(!deletedNote){
        return res.status(404).json({
            statusCode : 404,
            message : "note not found with this id"
        });
}

res.status(200).json({
    statusCode:200,
    message: "Note deleted successfully"
});
};


module.exports = {
    noteCreateHandler,
    noteFindHandler,
    singleNoteFindHandler,
    noteUpdateHandler,
    noteDeleteHandler,
}