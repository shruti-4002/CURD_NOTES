import studentModel from '../model/curdSchema.js';


// CREATE
const createNewRecord = async (req, res) => {
  try {
    const { name, age, city, fees } = req.body;
    const doc = new studentModel({
      name,
      age,
      city,
      fees
    });
    await doc.save();   // save instance
    res.send(doc);
  } catch (e) {
    res.status(500).send("Error creating record");
  }
};

// READ ALL
const getAllRecord = async (req, res) => {
  try {
    const data = await studentModel.find({});
    res.send(data);
  } catch (e) {
    res.status(500).send("Error fetching records");
  }
};

// READ BY ID
const getRecordById = async (req, res) => {
  try {
    const data = await studentModel.findById(req.params.id);
    res.send(data);
  } catch (e) {
    res.status(500).send("Error fetching record");
  }
};

// UPDATE BY ID
const updateRecordById = async (req, res) => {
  try {
  const updatedRecord = await studentModel.findByIdAndUpdate(req.params.id, req.body, { new: true });  // findByIdAndUpdate()
  res.send(updatedRecord);
  } catch (e) {
    res.status(500).send("Error updating record");
  }
};

// DELETE BY ID
const deleteRecordById = async (req, res) => {
  try {
    await studentModel.findByIdAndDelete(req.params.id);
    res.send("Record deleted");
  } catch (e) {
    res.status(500).send("Error deleting record");
  }
};

export {
  createNewRecord,
  getAllRecord,
  getRecordById,
  updateRecordById,
  deleteRecordById
};
