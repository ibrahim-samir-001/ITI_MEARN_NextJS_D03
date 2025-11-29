import mongoose from "mongoose";

const todoSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      maxLength: 500,
      required: false, // Optional
    },
    status: {
      type: String,
      default: "todo",
      enum: ["todo", "in progress", "completed"],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export const todoModel =
  mongoose.models.Todo || mongoose.model("Todo", todoSchema);
