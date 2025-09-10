const express = require('express')
const { getAllbook, getBookbyId, getAllissueBook, addNewbook, updateBookbyId, deleteBookbyId} = require('../controllers/Book-controller');
const route = express.Router();



/** /books
 * Method : Get
 * description : Get all the list of the books in the system
 * access : public
 * parameter : none
 */

// route.get('/books',(req,res)=>{
//     res.status(200).json({
//         success : true,
//         data : books
//     })
// })

route.get('/books',getAllbook)

/** /book/id
 * Method : Get
 * description : Get all the list of the book by their id
 * access : public
 * parameter : id
 */

// route.get('/book/:id',(req,res)=>{
//     const {id} = req.params;

//     const book = books.find((item)=> item.id === id);
//     if(!book){
//         res.status(400).json({
//             success:false,
//             message : `Book is not found id: ${id}`
//         })
//     }
//     res.status(200).json({
//         success:true,
//         data : book
//     })
// })

route.get('/book/:id',getBookbyId)

/** /users
 * Method : Post
 * description :Create or register new user
 * access : public
 * parameter : none
 */


// route.post('/book',(req,res)=>{
//     const {id,name,author, genre, price, publisher} = req.body;

//     if(!id || !name || !author || !genre ||  !price || !publisher){
//         res.status(400).json({
//             success : false,
//             message : 'Please fill all details'
//         })
//     }

//     const book = books.find((item)=> item.id === id);
//     if(book){
//         res.status(400).json({
//             success:false,
//             message : `Book is already have id: ${id}`
//         })
//     }
//     books.push({id,name,author,genre,price,publisher});
//     res.status(200).json({
//         success : true,
//         message:"Succefully added"
//     })
// })


route.post('/book',addNewbook)

/** /book/id
 * Method : Put
 * description :Update book by its id
 * access : public
 * parameter : id
 */

// route.put('/book/:id',(req,res)=>{
//     const {id} = req.params;
//     const {book} = req.body;

//     const bookid = books.find((item)=> item.id === id);
//     if(!bookid){
//         res.status(400).json({
//             success:true,
//             message : `Book is not found by given id : ${id}`
//         })
//     }
//     const updatebook = books.map((item)=>{
//         if(item.id === id){
//             return {
//                 ...item,
//                 ...book
//             }
//         }
//         return item
//     })

//     res.status(200).json({
//         success : true,
//         message : "Updated Successfully",
//         data : updatebook
//     })
// })

route.put('/book/:id',updateBookbyId)

/** /book/id
 * Method : Delete
 * description : Delete book by its id
 * access : public
 * parameter : id
 */


// route.delete('/book/:id',(req,res)=>{
//     const {id} = req.params;
//     const bookid = books.find((item)=> item.id === id);
  
//     if(!bookid){
//         res.status(400).json({
//             success:false,
//             message :`Book is not found by given id : ${id}`
//         })
//     }
//     const deletebbook = books.filter((item)=> item.id !== id);

//     res.status(200).json({
//         success : true,
//         message : "Delete successfully",
//         data : deletebbook

//     })

// })


// issuebook

// route.get('/book/issued/for-user',(req,res)=>{
//     const userwithissued = users.filter((each)=>{
//         if(each.issuedBook){
//             return each
//         }
//     })
//     const issuedbook = []

//     userwithissued.forEach((each)=>{
//         const book = books.filter((item)=> item.id === each.issuedBook)

//         book.issuedBy = each.name;
//         book.issuedDate = each.issuedDate;
//         book.returnDate = each.returnDate;

//         issuedbook.push(book);
//     })

//     res.status(200).json({
//         success:true,
//         data:issuedbook

//     })
// })

route.delete('/book/:id',deleteBookbyId)

route.get('/book/issued/for-user',getAllissueBook)


module.exports = route;
