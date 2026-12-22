
import mongoose from "mongoose";

const passwordResetRequestSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: ["pending", "processing", "completed", "rejected"],
      default: "pending",
      required: true,
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    reviewedAt: {
      type: Date,
      default: null,
    },

    rejectionReason: {
      type: String,
      trim: true,
      maxlength: 300,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Only one pending request per user.
passwordResetRequestSchema.index(
  { user: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: "pending",
    },
  }
);

passwordResetRequestSchema.index({
  status: 1,
  createdAt: -1,
});

const PasswordResetRequest =
  mongoose.models.PasswordResetRequest ||
  mongoose.model(
    "PasswordResetRequest",
    passwordResetRequestSchema
  );

export default PasswordResetRequest;
