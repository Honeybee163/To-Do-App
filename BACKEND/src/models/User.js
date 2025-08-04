import { Schema, model } from "mongoose";
import HashPassword from "./HashPassword.js";
import findByCredentials from "./findByCredentials.js";
import { generateToken } from "./generateToken.js";


//create schema
const UserSchema = new Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  tokens: [
    {
      token: {
        type: String,
        required: true,
      },
    },
  ],
});

//hash password
HashPassword(UserSchema);

//find user by credentials
UserSchema.statics.findByCredentials = findByCredentials;

//generate token
UserSchema.methods.generateToken = generateToken;

//create model
const User = model("User", UserSchema);

export default User;
