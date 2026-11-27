import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Owner is required"],
            index: true,
        },

        name: {
            type: String,
            required: [true, "Name is required"],
        trim: true,
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            trim: true,
            lowercase: true,
            default: "",
        },

        phone: {
            type: String,
            trim: true,
            default: "",
        },

        company: {
            type: String,
            trim: true,
            default: "",
        },

        title: {
            type: String,
            trim: true,
            default: "",
        },

        tags: {
            type: [String],
            trim: true,
        },

        notes: {
            type: String,
            default: "",
        },

        favorite: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

contactSchema.index({owner:"text", email:"text",company:"text"}); // Unique index on owner and email

export const Contact = mongoose.model("Contact", contactSchema);