const { Usermodel, Bookmodel } = require("../models/index");


// get all user

exports.getAlluser = async (req, res) => {
  const users = await Usermodel.find();
  if (!users || users.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No users found",
    });
  }

   res.status(200).json({
        success: true,
        data: users
    });
};

// get user by id

exports.getUserbyId = async(req,res)=>{
    const {id} = req.params;
    const user = await Usermodel.findById(id);
    if(!user) {
        return res.status(404).json({
            success: false,
            message: `User Not Found for id: ${id}`
        });
    }

    res.status(200).json({
        success: true,
        data: user
    });
}

// cretae user

exports.createUser = async(req,res)=>{
    const {data} = req.body;
    if(!data || Object.keys(data).length === 0){
         return res.status(400).json({
            success: false,
            message: "Please provide the data to create a new user"
        })
    }
    await Usermodel.create(data);
    const getalluser = await Usermodel.find()
     res.status(201).json({
        success: true,
        message: "User Created Successfully",
        data: getalluser
    })
}

// update by id 

exports.updateUserbyid = async(req,res)=>{
    const {id} = req.params;
    const {data} = req.body;
    if(!data||Object.keys(data).length=== 0){
        return res.status(400).json({
            success: false,
            message: "Please provide the data to update the user"
        })
    }
    const updateuser = await Usermodel.findByIdAndUpdate({_id:id},data,{new:true})
    if(!updateuser){
        return res.status(404).json({
            success: false,
            message: `User Not Found for id: ${id}`
        });
    }
     res.status(200).json({
        success: true,
        data: updateuser,
        message: "User Updated Successfully"
    });
}

// deleteuserbyid

exports.deleteuserbyid = async(req,res)=>{
    const {id} = req.params;
    const user = await Usermodel.findById(id);
    if(!user){
        return res.status(404).json({
            success: false,
            message: `User Not Found for id: ${id}`
        });
    }

    // Delete the user
    await Usermodel.findByIdAndDelete(id);

    res.status(200).json({
        success: true,
        message: "User Deleted Successfully"
    });
}


// getSubscriptionDetailsById

exports.getSubscriptionDetailsById = async (req, res) => {
    const { id } = req.params;

    // Find the user by ID
    const user = await Usermodel.findById(id);
    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User Not Found for id: ${id}`
        });
    }

    // Extract the subscription details
    const getDateInDays = (data = '') => {
        let date;
        if (data) {
            date = new Date(data);
        } else {
            date = new Date();
        }
        let days = Math.floor(date / (1000 * 60 * 60 * 24));
        return days;
    }

    const subscriptionType = (date) => {
        if (user.subscriptionType === "Basic") {
            date = date + 90
        } else if (user.subscriptionType === "Standard") {
            date = date + 180
        } else if (user.subscriptionType === "Premium") {
            date = date + 365
        }
        return date;
    }

    let returnDate = getDateInDays(user.returnDate);
    let currentDate = getDateInDays();
    let subscriptionDate = getDateInDays(user.subscriptionDate);
    let subscriptionExpiration = subscriptionType(subscriptionDate);

    const data = {
        ...user,
        subscriptionExpired: subscriptionExpiration < currentDate,
        subscriptionDaysLeft: subscriptionExpiration - currentDate,
        daysLeftForExpiration: returnDate - currentDate,
        returnDate: returnDate < currentDate ? "Book is overdue" : returnDate,
        fine: returnDate < currentDate ? subscriptionExpiration <= currentDate ? 200 : 100 : 0
    }

    res.status(200).json({
        success: true,
        data
    });
}