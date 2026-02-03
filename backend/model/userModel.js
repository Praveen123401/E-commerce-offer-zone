import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
    {
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        profilePic: { type: String, default: "" },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user",
        },
        token: { type: String, default: null },
        isVerified: { type: Boolean, default: false },
        isLoggedIn: { type: Boolean, default: false },
        otp: { type: String, default: null },
        otpExpiry: { type: Date, default: null },
        address: { type: String },
        city: { type: String },
        zipCode: { type: String },
        phoneNo: { type: String },
    },
    {
        timestamps: true,
        toJSON: {
            transform(doc, ret) {
                delete ret.password;
                delete ret.otp;
                delete ret.__v;
                ret.id = ret._id;
                delete ret._id;
            },
        },
    }
);

// Hash password before save
userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    const saltRounds = 10;
    this.password = await bcrypt.hash(this.password, saltRounds);
});

// Helper to compare passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.models.User || mongoose.model("User", userSchema);
export default User;
