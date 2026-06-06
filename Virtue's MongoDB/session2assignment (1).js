use hospitalDB
switched to db hospitalDB
db.createCollection("patients");
db.createCollection("doctors");
db.createCollection("appointments");
db.createCollection("medications");
{ ok: 1 }
show collections
appointments
doctors
medications
patients
db.patients.insertMany([
  {
    firstName: "Amara",
    lastName: "gary",
    dateOfBirth: new Date("1978-03-15"),
    address: { street: "itam", city: "uyo", state: "Akwa Ibom"},
    contactNumber: "0244123456",
    medicalConditions: ["diabetes", "hypertension"]
  },
  {
    firstName: "Tim",
    lastName: "daniels",
    dateOfBirth: new Date("1990-07-22"),
    address: { street: "Marina", city: "calabar", state: "Cross River State"},
    contactNumber: "0201987654",
    medicalConditions: ["asthma"]
  },
  {
    firstName: "Esi",
    lastName: "amra",
    dateOfBirth: new Date("1965-11-08"),
    address: { street: "88 Riverside Road", city: "Port Hacourt", state: "Rivers"},
    contactNumber: "0271345678",
    medicalConditions: ["arthritis", "diabetes"]
  },
  {
    firstName: "broski",
    lastName: "bro",
    dateOfBirth: new Date("1983-05-30"),
    address: { street: "3 Hill Close", city: "Calabar", state: "Cross River"},
    contactNumber: "0551234567",
    medicalConditions: ["hypertension"]
  },
  {
    firstName: "Abe",
    lastName: "Draco",
    dateOfBirth: new Date("1972-09-14"),
    address: { street: "oron", city: "Uyo", state: "Akwa Ibom"},
    contactNumber: "0244987001",
    medicalConditions: ["diabetes", "obesity"]
  },
  {
    firstName: "abdel",
    lastName: "Adjei",
    dateOfBirth: new Date("1995-01-25"),
    address: { street: "7 Garden View", city: "uyo", state: "Akwa Ibom"},
    contactNumber: "0209765432",
    medicalConditions: ["Asthma"]
  },
  {
    firstName: "Emma",
    lastName: "Esua",
    dateOfBirth: new Date("1980-06-18"),
    address: { street: "itam", city: "uyo", state: "Akwa Ibom"},
    contactNumber: "0277654321",
    medicalConditions: ["migraine", "anxiety"]
  },
  {
    firstName: "Nana",
    lastName: "Abigal",
    dateOfBirth: new Date("1958-12-02"),
    address: { street: "99 Lake Street", city: "uyo", state: "Akwa Ibom"},
    contactNumber: "0244001122",
    medicalConditions: ["heart disease", "diabetes", "hypertension"]
  }
]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a23fd1de99b102032162ff6'),
    '1': ObjectId('6a23fd1de99b102032162ff7'),
    '2': ObjectId('6a23fd1de99b102032162ff8'),
    '3': ObjectId('6a23fd1de99b102032162ff9'),
    '4': ObjectId('6a23fd1de99b102032162ffa'),
    '5': ObjectId('6a23fd1de99b102032162ffb'),
    '6': ObjectId('6a23fd1de99b102032162ffc'),
    '7': ObjectId('6a23fd1de99b102032162ffd')
  }
}
db.doctors.insertMany([
  {
    firstName: "Emmanuel",
    lastName: "abigal",
    specialization: "Cardiology",
    yearsOfExperience: 15,
    availableDays: ["Monday", "Wednesday", "Friday"]
  },
  {
    firstName: "Priscilla",
    lastName: "Ayeye",
    specialization: "Neurology",
    yearsOfExperience: 10,
    availableDays: ["Tuesday", "Thursday"]
  },
  {
    firstName: "Samuel",
    lastName: "Ofem",
    specialization: "General Practice",
    yearsOfExperience: 8,
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
  },
  {
    firstName: "Grace",
    lastName: "Amaris",
    specialization: "Endocrinology",
    yearsOfExperience: 12,
    availableDays: ["Wednesday", "Friday"]
  }
]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a23fd7fe99b102032162ffe'),
    '1': ObjectId('6a23fd7fe99b102032162fff'),
    '2': ObjectId('6a23fd7fe99b102032163000'),
    '3': ObjectId('6a23fd7fe99b102032163001')
  }
}
db.appointments.insertMany([
  {
    patientName: "Amara gary",
    doctorName: "Emmanuel abigal",
    appointmentDate: new Date("2025-08-10T09:00:00"),
    status: "confirmed",
    notes: "Routine cardiac checkup"
  },
  {
    patientName: "Tim daniels",
    doctorName: "Samuel Ofem",
    appointmentDate: new Date("2025-08-12T10:30:00"),
    status: "confirmed",
    notes: "Asthma review"
  },
  {
    patientName: "Esi amra",
    doctorName: "Grace Amaris",
    appointmentDate: new Date("2025-08-15T08:00:00"),
    status: "confirmed",
    notes: "Diabetes management"
  },
  {
    patientName: "bro broski",
    doctorName: "Emmanuel abigal",
    appointmentDate: new Date("2025-07-20T11:00:00"),
    status: "completed",
    notes: "Blood pressure monitoring"
  },
  {
    patientName: "Abe Draco",
    doctorName: "Grace Amaris",
    appointmentDate: new Date("2025-06-01T09:30:00"),
    status: "confirmed",
    notes: "Weight and diabetes review"
  },
  {
    patientName: "abdel Adjei",
    doctorName: "Samuel Ofem",
    appointmentDate: new Date("2025-05-15T14:00:00"),
    status: "confirmed",
    notes: "General checkup"
  },
  {
    patientName: "Emma Esua",
    doctorName: "Priscilla Ayeye",
    appointmentDate: new Date("2025-08-20T13:00:00"),
    status: "confirmed",
    notes: "Migraine evaluation"
  },
  {
    patientName: "Nana Abigal",
    doctorName: "Emmanuel abigal",
    appointmentDate: new Date("2025-08-22T10:00:00"),
    status: "confirmed",
    notes: "Heart disease follow-up"
  },
  {
    patientName: "Esi amra",
    doctorName: "Priscilla Ayeye",
    appointmentDate: new Date("2025-04-10T11:30:00"),
    status: "cancelled",
    notes: "Cancelled by patient"
  },
  {
    patientName: "Amara gary",
    doctorName: "Samuel Ofem",
    appointmentDate: new Date("2025-03-05T09:00:00"),
    status: "cancelled",
    notes: "No show"
  }
SyntaxError: Unexpected token, expected "," (71:3)

  69 |     status: "cancelled",
  70 |     notes: "No show"
> 71 |   }
     |    ^
db.appointments.insertMany([
  {
    patientName: "Amara gary",
    doctorName: "Emmanuel abigal",
    appointmentDate: new Date("2025-08-10T09:00:00"),
    status: "confirmed",
    notes: "Routine cardiac checkup"
  },
  {
    patientName: "Tim daniels",
    doctorName: "Samuel Ofem",
    appointmentDate: new Date("2025-08-12T10:30:00"),
    status: "confirmed",
    notes: "Asthma review"
  },
  {
    patientName: "Esi amra",
    doctorName: "Grace Amaris",
    appointmentDate: new Date("2025-08-15T08:00:00"),
    status: "confirmed",
    notes: "Diabetes management"
  },
  {
    patientName: "bro broski",
    doctorName: "Emmanuel abigal",
    appointmentDate: new Date("2025-07-20T11:00:00"),
    status: "completed",
    notes: "Blood pressure monitoring"
  },
  {
    patientName: "Abe Draco",
    doctorName: "Grace Amaris",
    appointmentDate: new Date("2025-06-01T09:30:00"),
    status: "confirmed",
    notes: "Weight and diabetes review"
  },
  {
    patientName: "abdel Adjei",
    doctorName: "Samuel Ofem",
    appointmentDate: new Date("2025-05-15T14:00:00"),
    status: "confirmed",
    notes: "General checkup"
  },
  {
    patientName: "Emma Esua",
    doctorName: "Priscilla Ayeye",
    appointmentDate: new Date("2025-08-20T13:00:00"),
    status: "confirmed",
    notes: "Migraine evaluation"
  },
  {
    patientName: "Nana Abigal",
    doctorName: "Emmanuel abigal",
    appointmentDate: new Date("2025-08-22T10:00:00"),
    status: "confirmed",
    notes: "Heart disease follow-up"
  },
  {
    patientName: "Esi amra",
    doctorName: "Priscilla Ayeye",
    appointmentDate: new Date("2025-04-10T11:30:00"),
    status: "cancelled",
    notes: "Cancelled by patient"
  },
  {
    patientName: "Amara gary",
    doctorName: "Samuel Ofem",
    appointmentDate: new Date("2025-03-05T09:00:00"),
    status: "cancelled",
    notes: "No show"
  } ]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a23ff92e99b102032163002'),
    '1': ObjectId('6a23ff92e99b102032163003'),
    '2': ObjectId('6a23ff92e99b102032163004'),
    '3': ObjectId('6a23ff92e99b102032163005'),
    '4': ObjectId('6a23ff92e99b102032163006'),
    '5': ObjectId('6a23ff92e99b102032163007'),
    '6': ObjectId('6a23ff92e99b102032163008'),
    '7': ObjectId('6a23ff92e99b102032163009'),
    '8': ObjectId('6a23ff92e99b10203216300a'),
    '9': ObjectId('6a23ff92e99b10203216300b')
  }
}
db.medications.insertMany([
  {
    name: "Metformin",
    dosage: { amount: 500, unit: "mg" },
    sideEffects: ["nausea", "diarrhea", "stomach upset"],
    manufacturer: "GenericPharma"
  },
  {
    name: "Lisinopril",
    dosage: { amount: 10, unit: "mg" },
    sideEffects: ["dry cough", "dizziness", "headache"],
    manufacturer: "HeartCare Labs"
  },
  {
    name: "Salbutamol",
    dosage: { amount: 100, unit: "mcg" },
    sideEffects: ["tremors", "rapid heartbeat", "anxiety"],
    manufacturer: "RespiMed"
  },
  {
    name: "Atorvastatin",
    dosage: { amount: 20, unit: "mg" },
    sideEffects: ["muscle pain", "liver problems", "nausea"],
    manufacturer: "CardioPharm"
  },
  {
    name: "Ibuprofen",
    dosage: { amount: 400, unit: "mg" },
    sideEffects: ["stomach irritation", "nausea", "dizziness"],
    manufacturer: "PainRelief Co."
  },
  {
    name: "Amitriptyline",
    dosage: { amount: 25, unit: "mg" },
    sideEffects: ["drowsiness", "dry mouth", "weight gain"],
    manufacturer: "NeuroCare"
  }
]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a23ffc9e99b10203216300c'),
    '1': ObjectId('6a23ffc9e99b10203216300d'),
    '2': ObjectId('6a23ffc9e99b10203216300e'),
    '3': ObjectId('6a23ffc9e99b10203216300f'),
    '4': ObjectId('6a23ffc9e99b102032163010'),
    '5': ObjectId('6a23ffc9e99b102032163011')
  }
}
db.patients.find({ dateOfBirth: { $lt: new Date(new Date().setFullYear(new Date().getFullYear() - 40)) } });
{
  _id: ObjectId('6a23fd1de99b102032162ff6'),
  firstName: 'Amara',
  lastName: 'gary',
  dateOfBirth: 1978-03-15T00:00:00.000Z,
  address: {
    street: 'itam',
    city: 'uyo',
    state: 'Akwa Ibom'
  },
  contactNumber: '0244123456',
  medicalConditions: [
    'diabetes',
    'hypertension'
  ]
}
{
  _id: ObjectId('6a23fd1de99b102032162ff8'),
  firstName: 'Esi',
  lastName: 'amra',
  dateOfBirth: 1965-11-08T00:00:00.000Z,
  address: {
    street: '88 Riverside Road',
    city: 'Port Hacourt',
    state: 'Rivers'
  },
  contactNumber: '0271345678',
  medicalConditions: [
    'arthritis',
    'diabetes'
  ]
}
{
  _id: ObjectId('6a23fd1de99b102032162ff9'),
  firstName: 'broski',
  lastName: 'bro',
  dateOfBirth: 1983-05-30T00:00:00.000Z,
  address: {
    street: '3 Hill Close',
    city: 'Calabar',
    state: 'Cross River'
  },
  contactNumber: '0551234567',
  medicalConditions: [
    'hypertension'
  ]
}
{
  _id: ObjectId('6a23fd1de99b102032162ffa'),
  firstName: 'Abe',
  lastName: 'Draco',
  dateOfBirth: 1972-09-14T00:00:00.000Z,
  address: {
    street: 'oron',
    city: 'Uyo',
    state: 'Akwa Ibom'
  },
  contactNumber: '0244987001',
  medicalConditions: [
    'diabetes',
    'obesity'
  ]
}
{
  _id: ObjectId('6a23fd1de99b102032162ffc'),
  firstName: 'Emma',
  lastName: 'Esua',
  dateOfBirth: 1980-06-18T00:00:00.000Z,
  address: {
    street: 'itam',
    city: 'uyo',
    state: 'Akwa Ibom'
  },
  contactNumber: '0277654321',
  medicalConditions: [
    'migraine',
    'anxiety'
  ]
}
{
  _id: ObjectId('6a23fd1de99b102032162ffd'),
  firstName: 'Nana',
  lastName: 'Abigal',
  dateOfBirth: 1958-12-02T00:00:00.000Z,
  address: {
    street: '99 Lake Street',
    city: 'uyo',
    state: 'Akwa Ibom'
  },
  contactNumber: '0244001122',
  medicalConditions: [
    'heart disease',
    'diabetes',
    'hypertension'
  ]
}
db.appointments.find({ status: "confirmed", appointmentDate: { $gt: new Date() } });
db.appointments.find({ status: "confirmed", appointmentDate: { $gt: new Date() } });
db.doctors.find({ specialization: { $in: ["Cardiology", "Neurology"] } });
{
  _id: ObjectId('6a23fd7fe99b102032162ffe'),
  firstName: 'Emmanuel',
  lastName: 'abigal',
  specialization: 'Cardiology',
  yearsOfExperience: 15,
  availableDays: [
    'Monday',
    'Wednesday',
    'Friday'
  ]
}
{
  _id: ObjectId('6a23fd7fe99b102032162fff'),
  firstName: 'Priscilla',
  lastName: 'Ayeye',
  specialization: 'Neurology',
  yearsOfExperience: 10,
  availableDays: [
    'Tuesday',
    'Thursday'
  ]
}
db.patients.find({ medicalConditions: "diabetes" });
{
  _id: ObjectId('6a23fd1de99b102032162ff6'),
  firstName: 'Amara',
  lastName: 'gary',
  dateOfBirth: 1978-03-15T00:00:00.000Z,
  address: {
    street: 'itam',
    city: 'uyo',
    state: 'Akwa Ibom'
  },
  contactNumber: '0244123456',
  medicalConditions: [
    'diabetes',
    'hypertension'
  ]
}
{
  _id: ObjectId('6a23fd1de99b102032162ff8'),
  firstName: 'Esi',
  lastName: 'amra',
  dateOfBirth: 1965-11-08T00:00:00.000Z,
  address: {
    street: '88 Riverside Road',
    city: 'Port Hacourt',
    state: 'Rivers'
  },
  contactNumber: '0271345678',
  medicalConditions: [
    'arthritis',
    'diabetes'
  ]
}
{
  _id: ObjectId('6a23fd1de99b102032162ffa'),
  firstName: 'Abe',
  lastName: 'Draco',
  dateOfBirth: 1972-09-14T00:00:00.000Z,
  address: {
    street: 'oron',
    city: 'Uyo',
    state: 'Akwa Ibom'
  },
  contactNumber: '0244987001',
  medicalConditions: [
    'diabetes',
    'obesity'
  ]
}
{
  _id: ObjectId('6a23fd1de99b102032162ffd'),
  firstName: 'Nana',
  lastName: 'Abigal',
  dateOfBirth: 1958-12-02T00:00:00.000Z,
  address: {
    street: '99 Lake Street',
    city: 'uyo',
    state: 'Akwa Ibom'
  },
  contactNumber: '0244001122',
  medicalConditions: [
    'heart disease',
    'diabetes',
    'hypertension'
  ]
}
db.patients.find().sort({ lastName: 1 }).limit(5);
{
  _id: ObjectId('6a23fd1de99b102032162ffd'),
  firstName: 'Nana',
  lastName: 'Abigal',
  dateOfBirth: 1958-12-02T00:00:00.000Z,
  address: {
    street: '99 Lake Street',
    city: 'uyo',
    state: 'Akwa Ibom'
  },
  contactNumber: '0244001122',
  medicalConditions: [
    'heart disease',
    'diabetes',
    'hypertension'
  ]
}
{
  _id: ObjectId('6a23fd1de99b102032162ffb'),
  firstName: 'abdel',
  lastName: 'Adjei',
  dateOfBirth: 1995-01-25T00:00:00.000Z,
  address: {
    street: '7 Garden View',
    city: 'uyo',
    state: 'Akwa Ibom'
  },
  contactNumber: '0209765432',
  medicalConditions: [
    'Asthma'
  ]
}
{
  _id: ObjectId('6a23fd1de99b102032162ffa'),
  firstName: 'Abe',
  lastName: 'Draco',
  dateOfBirth: 1972-09-14T00:00:00.000Z,
  address: {
    street: 'oron',
    city: 'Uyo',
    state: 'Akwa Ibom'
  },
  contactNumber: '0244987001',
  medicalConditions: [
    'diabetes',
    'obesity'
  ]
}
{
  _id: ObjectId('6a23fd1de99b102032162ffc'),
  firstName: 'Emma',
  lastName: 'Esua',
  dateOfBirth: 1980-06-18T00:00:00.000Z,
  address: {
    street: 'itam',
    city: 'uyo',
    state: 'Akwa Ibom'
  },
  contactNumber: '0277654321',
  medicalConditions: [
    'migraine',
    'anxiety'
  ]
}
{
  _id: ObjectId('6a23fd1de99b102032162ff8'),
  firstName: 'Esi',
  lastName: 'amra',
  dateOfBirth: 1965-11-08T00:00:00.000Z,
  address: {
    street: '88 Riverside Road',
    city: 'Port Hacourt',
    state: 'Rivers'
  },
  contactNumber: '0271345678',
  medicalConditions: [
    'arthritis',
    'diabetes'
  ]
}
db.appointments.aggregate([
  { $group: { _id: "$doctorName", appointmentCount: { $sum: 1 } } },
  { $sort: { appointmentCount: -1 } }
]);
{
  _id: 'Samuel Ofem',
  appointmentCount: 3
}
{
  _id: 'Emmanuel abigal',
  appointmentCount: 3
}
{
  _id: 'Grace Amaris',
  appointmentCount: 2
}
{
  _id: 'Priscilla Ayeye',
  appointmentCount: 2
}
db.patients.updateOne(
  { firstName: "Amara", lastName: "Osei" },
  { $set: { contactNumber: "0244999888" } }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 0,
  modifiedCount: 0,
  upsertedCount: 0
}
db.patients.updateOne(
  { firstName: "Amara", lastName: "gary" },
  { $set: { contactNumber: "0244999888" } }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.patients.updateOne(
  { firstName: "broski", lastName: "bro" },
  { $push: { medicalConditions: "high cholesterol" } }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.appointments.updateMany(
  { appointmentDate: { $lt: new Date() }, status: { $ne: "cancelled" } },
  { $set: { status: "cancelled" } }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 8,
  modifiedCount: 8,
  upsertedCount: 0
}
db.appointments.deleteMany({
  status: "cancelled",
  appointmentDate: { $lt: new Date(new Date().setDate(new Date().getDate() - 30)) }
});
{
  acknowledged: true,
  deletedCount: 10
}
db.doctors.updateMany({}, { $inc: { yearsOfExperience: 1 } });
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 4,
  modifiedCount: 4,
  upsertedCount: 0
}
use ecommerceDB;
switched to db ecommerceDB
ecommerceDB


