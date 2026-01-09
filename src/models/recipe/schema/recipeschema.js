import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,   
    required: [true, "Title is required"],
    trim: true,
  },
  ingredients: {
    type: [String],
    required: [true, "Ingredients are required"],
    validate: {
      validator: function (v) {
        return v && v.length > 0;
      },
      message: "At least one ingredient is required"
    }
  },
  instructions: {
    type: String,
    required: [true, "Instructions are required"],
    trim: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "Creator is required"],
  },
}, {
  timestamps: true,
});

// Check if model already exists before creating
const Recipe = mongoose.models.Recipe || mongoose.model("Recipe", recipeSchema);

export default Recipe;
