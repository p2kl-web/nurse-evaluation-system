import mongoose from 'mongoose';



const userSchema = mongoose.Schema({
  _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  Name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  wardName: {type:String},
  ward: { type: Array }  // Added `ref` for reference
});

const wardSchema = mongoose.Schema({
  _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  Name: { type: String, required: true ,unique:true},
  color:{type:String,require:true},
  fontColor:{type:String,require:true},
  test: { type:Array },
  pass:{type:Number,required:true}
});

const nurseSchema = mongoose.Schema({
  _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  Name: { type: String, required: true },
  testing: { type: Array },
  Id:{ type: String ,required:true ,unique:true},
  Date: { type: Number, required: true },  // Fixed "require" to "required"
  personnel: { type: mongoose.Schema.Types.ObjectId, ref: 'personnels' }  // Added `ref` for reference
});

const observerSchema = mongoose.Schema({
  _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  Name: { type: String, required: true },
  Id:{ type: String ,required:true ,unique:true},
  password: {type: String ,require:true},
  personnel:{ type:Array },
});

// Hierarchy (readme.pdf): Nurse -> Ward Leader (Personnel) -> Branch Head (Observer)
//   -> Head Nurse -> Hospital administrators. Head Nurse, executives and the system
//   admin are Staff accounts with a role.
const STAFF_ROLES = ['admin', 'headnurse', 'executive'];
const staffSchema = mongoose.Schema({
  Name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: STAFF_ROLES, required: true },
});

const EmployeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  yearsOfExperience: { type: Number, required: true },
});


// Define models with consistent capitalization
const Personnel = mongoose.model('personnels', userSchema);
const Ward = mongoose.model('ward', wardSchema);
const Nurse = mongoose.model('Nurse', nurseSchema);
const JPos = mongoose.model('Employee', EmployeeSchema);
const Observer = mongoose.model('observers', observerSchema);
const Staff = mongoose.model('staff', staffSchema);

export { Personnel, Ward, Nurse ,Observer ,JPos, Staff, STAFF_ROLES };
