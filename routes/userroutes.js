const express = require('express');
const { getAlluser, getUserbyId, createUser, updateUserbyid, deleteuserbyid, getSubscriptionDetailsById } = require('../controllers/User-controller');
const route = express.Router();


/** /users
 * Method : Get
 * description : Get all the list of the users in the system
 * access : public
 * parameter : none
 */

// route.get('/users',(req,res)=>{
//     res.status(200).json({
//         success : true,
//         data : users
//     })
// })
 route.get('/users',getAlluser);

/** /users/id
 * Method : Get
 * description : Get all the list of the users by their id
 * access : public
 * parameter : id
 */

// route.get('/users/:id',(req,res)=>{
//     const {id} = req.params;
//     const user = users.find((each)=> each.id === id )
//     if(!user){
//         res.status(404).json({
//             success : false,
//             message :`User not found${id}`    
//         })
//     }
//     res.status(200).json({
//         success:true,
//         data : user
//     })

// })

route.get('/users/:id',getUserbyId)
/** /users
 * Method : Post
 * description :Create or register new user
 * access : public
 * parameter : none
 */

// route.post('/user',(req,res)=>{
//     const {id,name,surname,email,subscriptionType,subscriptionDate} = req.body;
//     if(!id || !name || !surname || !email || !subscriptionType || !subscriptionDate){
//         res.status(400).json({
//             success : false,
//             message : "Please give the all details"
//         })
//     }

//     const user = users.find((each) => each.id === id);
//      if(user){
//         res.status(409).json({
//             success : false,
//             message : `User is Already exist ${id}` 
//         })
//      }
//  users.push({id,name,surname,email,subscriptionType,subscriptionDate})
//  res.status(200).json({
//     success : true,
//     message :'User Created Successfully'
//  })

// })

route.post('/user',createUser)

/** /users/id
 * Method : Put
 * description :Update user by its id
 * access : public
 * parameter : id
 */

// route.put('/user/:id',(req,res)=>{
//     const {id} = req.params;
//     const {data} = req.body;

//     const user = users.find((each)=>each.id === id)

//     if(!user){
//         res.status(400).json({
//             success : false,
//             message : `User id is not match ${id}`
//         })
//     }

//     const updateuser = users.map((each)=>{
//         if(each.id === id){
//             return {
//                 ...each,
//                 ...data,
//             }
//         }
//         return each
//     })

//     res.status(200).json({
//         success : true,
//         data : updateuser,
//         message : "Successfully Updated "
//     })
// })

route.put('/user/:id',updateUserbyid)

/** /users/id
 * Method : Delete
 * description : Delete user by its id
 * access : public
 * parameter : id
 */

// route.delete('/user/:id',(req,res)=>{
//     const {id} = req.params;
//     const user = users.find((each)=> each.id === id);

//     if(!user){
//         res.status(400).json({
//             success:false,
//             message:`USer not found ${id}`
//         })
//     }

//     const deleteuser = users.filter((each)=>each.id !== id)

//     res.status(200).json({
//         success:true,
//         data : deleteuser,
//         message:"Deleted Successfully"
//     })
// })

route.delete('/user/:id',deleteuserbyid)

/**
 * Route: /users/subscription-details/:id
 * Method: GET
 * Decsription:  Get all the subscription details of a user by their ID
 * Access: Public
 * Paramters: ID
 */

// route.get('/users/subscription-details/:id',(req,res)=>{
//     const {id} = req.params;

//     const user = users.find((each)=>each.id === id);

//     if(!user){
//         res.status(400).json({
//             success: false,
//             message : `User not found by given id ${id} `
//         })
//     }

//     // Extract the subscription details

//     const getdateIndays  = (data = '')=>{
//       let date ;
//       if(data){
//         date = new Date(data)
//       }
//       else{
//         date = new Date()
//       }
//       let days = Math.floor(date/(1000*60*60*24));
//       return days;
//     }

//     const subscriptiontype = (date)=>{
//         if(user.subscriptionType === "Basic"){
//             date = date + 90
//         }
//         else if(user.subscriptionType === "Standard"){
//             date = date + 180
//         }
//         else if (user.subscriptionType === "Premium"){
//             date = date + 365 
//         }
//         return date;
//     }

//     let returnDate = getdateIndays(user.subscriptionDate);
//     let currentDate = getdateIndays();
//     let subscriptionDate = getdateIndays(user.subscriptionDate);
//     let subscriptionExpiration = subscriptiontype(subscriptionDate);

//      const data = {
//       ...user,
//          subscriptionExpired: subscriptionExpiration < currentDate,
//         subscriptionDaysLeft: subscriptionExpiration - currentDate,
//          daysLeftForExpiration: returnDate - currentDate,
//          returnDate: returnDate < currentDate ? "Book is overdue" : returnDate,
//        fine: returnDate < currentDate ? subscriptionExpiration <= currentDate ? 200 : 100 : 0
//    }

//    res.status(200).json({
//     success : true,
//     data : data
//    })
// })

route.get('/users/subscription-details/:id',getSubscriptionDetailsById)
module.exports = route