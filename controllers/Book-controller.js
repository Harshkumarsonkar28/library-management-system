const { Usermodel, Bookmodel } = require("../models/index");
const IssueBook = require("../dtos/book-dto");

// get all book
exports.getAllbook = async (req, res) => {
  const books = await Bookmodel.find();

  if (books.length === 0) {
    res.status(400).json({
      success: false,
      message: "No Books in the System",
    });
  }

  res.status(200).json({
    success: true,
    data: books,
  });
};

// get book by id

exports.getBookbyId = async (req, res) => {
  const { id } = req.params;
  const book = await Bookmodel.findById(id);
  if (!book) {
    res.status(400).json({
      success: false,
      message: `This Book is not available by given id is ${id}`,
    });
  }

  res.status(200).json({
    success: true,
    data: book,
  });
};

// get all issue book

exports.getAllissueBook = async (req, res) => {
  const users = await Usermodel.find({
    issuedBook: { $exists: true },
  }).populate("issuedBook");

  const issueBooks = users.map((each) => {
    return new IssueBook(each);
  });

  if (issueBooks.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No Book issue yet",
    });
  }
  res.status(200).json({
    success: true,
    data: issueBooks,
  });
};

// add new book

exports.addNewbook = async (req, res) => {
  const { data } = req.body;
  if (!data || Object.keys(data).length === 0) {
    return res.status(404).json({
      success: false,
      message: "Please provide the data to add a new book",
    });
  }

  await Bookmodel.create(data);
  const allBooks = await Bookmodel.find();
  res.status(200).json({
    success:true,
    message:"Book added succesfully",
    data:allBooks
  })
};

// updatedbookbyid

exports.updateBookbyId = async(req,res)=>{
    const {id} = req.params;
    const {data} = req.body;
    if(!data || Object.keys(data).length === 0){
        return res.status(404).json({
            success:false,
            message:`Book is not available by given id ${id}`
        })
    }

    const Updatebookbyid = await Bookmodel.findByIdAndUpdate({_id:id},data,{new:true});

    if(!Updatebookbyid){
        return res.status(404).json({
            success: false,
            message: `Book Not Found for id: ${id}`
        })
    }
    res.status(200).json({
        success:true,
        message:"Successfully Update",
        date:Updatebookbyid
    })

}

// Delete book by id 

exports.deleteBookbyId = async(req,res)=>{
    const {id} = req.params;
    const book = await Bookmodel.findById(id);
    if(!book){
        return res.status(404).json({
            success:false,
            message:`Book Not Found for id: ${id}`
        })
    }
    await Bookmodel.findByIdAndDelete(id);
    res.status(200).json({
        success:true,
        message:"Deleted Successfully"
    })
}
