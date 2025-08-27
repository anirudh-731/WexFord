"use server"
import Razorpay from "razorpay"
import Payment from "../models/Payment"
import User from "../models/User"
import connectDB from "../db/connectDb" 


export const initiate = async (amount, to_username, paymentform) => {
    await connectDB();
        //fetch the secret of the user who is getting the payment
        let user = await User.findOne({username: to_username})
        const secret = user.razorpaysecret
        var instance = new Razorpay({key_id: user.razorpayid, key_secret: secret})

    let options = {
        amount: Number.parseInt(amount), 
        currency: "INR",
    }
    
    let x = await instance.orders.create(options)

    //create a payment object which shows a pending payment
    await Payment.create({oid: x.id, amount: amount/100, to_user: to_username, name: paymentform.name, message: paymentform.message })
    return x
}

export const fetchuser = async (username) => {
    await connectDB();
    let u = await User.findOne({username: username})
    if(!u){
        return null
    }
    
    let user = await User.findOne({ username }).lean() //  gives plain JS object
    return JSON.parse(JSON.stringify(user))

}

export const fetchpayments = async (username) => {
    await connectDB();
    //find all payments sorted by decreasing order of amount
   
    let payments = await Payment.find({ to_user: username, done: true }).sort({ amount: -1 }).lean()
    return JSON.parse(JSON.stringify(payments))

}

export const updateProfile = async(data, oldusername) => {
    await connectDB()
    let ndata = Object.fromEntries(data)

    // If the username is being updated, check if username is available
    if(oldusername !== ndata.username){
        let u = await User.findOne({username : ndata.username})
        if(u){
        return {error: "Username already exists"}
        }
    
    await User.updateOne({email: ndata.email}, ndata)
    //now update all the username in the payments table
    await Payment.updateMany({to_user: oldusername}, {to_user: ndata.username})
    }

    else{
        await User.updateOne({email : ndata.email}, ndata)
    }
}

