import bcrypt from "bcryptjs";

export default async function HashPassword(UserSchema) {
   UserSchema.pre("save", async function (next) {
  const user = this;
  if(user.isModified("password")){
    user.password = await bcrypt.hash(user.password, 10);
  }
  next();
});
}