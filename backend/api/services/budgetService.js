import Budget from "../Models/Budget.js";


const createBudget = async (budgetData, userId) => {
  const budget = new Budget({ ...budgetData, userId });
  return await budget.save();
};


const getAllBudgets = async (userId) => {
  return await Budget.find({ userId });
};


const getBudgetById = async (id, userId) => {
  return await Budget.findOne({ _id: id, userId });
};

// Update a budget by ID
const updateBudget = async (id, updateData, userId) => {
  return await Budget.findOneAndUpdate(
    { _id: id, userId },
    updateData,
    { new: true, runValidators: true }
  );
};

// Delete a budget by ID
const deleteBudget = async (id, userId) => {
  return await Budget.findOneAndDelete({ _id: id, userId });
};

// Export as an object (Default Export)
const budgetService = {
  createBudget,
  getAllBudgets,
  getBudgetById,
  updateBudget,
  deleteBudget,
};

export default budgetService;
