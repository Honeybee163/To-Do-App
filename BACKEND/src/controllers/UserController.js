import User from "../models/User.js";
import {UserValidation,LoginValidation} from "../vaidations/UserValidation.js";


//register user
export function createUser(req,res){
    let validation=UserValidation.validate(req.body);
    if(validation.error){
        res.status(400).json(validation.error.message);
        return;
    }
    let {username,email,password} = req.body;
    let user=new User({username,email,password});
    user.save().then(user=>{
        res.status(201).json(user);
    }).catch(err=>{
        res.status(500).json(err);
    })
}


//login user
export async  function loginUser(req,res){
    try{
        let validation=LoginValidation.validate(req.body);
        if(validation.error){
            res.status(400).json(validation.error.message);
            return;
        }
        let {email,password} = req.body;
        let user=await User.findByCredentials(email,password);
        let token=await user.generateToken();
        res.status(200).json(user);
    }catch(e){
        res.status(500).json(e);
    }
}