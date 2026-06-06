use Aptech
switched to db Aptech
use academic_db
switched to db academic_db
db.createCollection("results");
{ ok: 1 }
db.results.insertMany([
  {
    student_name: "Chidi Okonkwo",
    matric_no: "CSC/2020/001",
    department: "Computer Science",
    level: 400,
    gender: "Male",
    courses: [
      { code: "CSC401", title: "Artificial Intelligence", score: 85, grade: "A" },
      { code: "CSC403", title: "Computer Networks", score: 78, grade: "B" },
      { code: "CSC405", title: "Software Engineering", score: 90, grade: "A" }
    ],
    session: "2023/2024",
    cgpa: 4.7,
    active: true,
    state_of_origin: "Anambra",
    enrolled_date: new Date("2020-09-01")
  },
  {
    student_name: "Fatima Bello",
    matric_no: "EEE/2020/002",
    department: "Electrical Engineering",
    level: 400,
    gender: "Female",
    courses: [
      { code: "EEE401", title: "Power Systems", score: 72, grade: "B" },
      { code: "EEE403", title: "Control Systems", score: 68, grade: "C" },
      { code: "EEE405", title: "Electronics", score: 75, grade: "B" }
    ],
    session: "2023/2024",
    cgpa: 3.6,
    active: true,
    state_of_origin: "Kano",
    enrolled_date: new Date("2020-09-01")
  },
  {
    student_name: "Tunde Adeyemi",
    matric_no: "CSC/2021/003",
    department: "Computer Science",
    level: 300,
    gender: "Male",
    courses: [
      { code: "CSC301", title: "Database Systems", score: 88, grade: "A" },
      { code: "CSC303", title: "Operating Systems", score: 82, grade: "A" },
      { code: "CSC305", title: "Algorithms", score: 79, grade: "B" }
    ],
    session: "2023/2024",
    cgpa: 4.2,
    active: true,
    state_of_origin: "Lagos",
    enrolled_date: new Date("2021-09-01")
  },
  {
    student_name: "Ngozi Eze",
    matric_no: "MED/2019/004",
    department: "Medicine",
    level: 500,
    gender: "Female",
    courses: [
      { code: "MED501", title: "Surgery", score: 91, grade: "A" },
      { code: "MED503", title: "Pathology", score: 87, grade: "A" },
      { code: "MED505", title: "Pharmacology", score: 83, grade: "A" }
    ],
    session: "2023/2024",
    cgpa: 4.8,
    active: true,
    state_of_origin: "Enugu",
    enrolled_date: new Date("2019-09-01")
  },
  {
    student_name: "Emeka Nwosu",
    matric_no: "ACC/2022/005",
    department: "Accounting",
    level: 200,
    gender: "Male",
    courses: [
      { code: "ACC201", title: "Financial Accounting", score: 60, grade: "C" },
      { code: "ACC203", title: "Cost Accounting", score: 55, grade: "D" },
      { code: "ACC205", title: "Business Law", score: 65, grade: "C" }
    ],
    session: "2023/2024",
    cgpa: 2.5,
    active: true,
    state_of_origin: "Imo",
    enrolled_date: new Date("2022-09-01")
  },
  {
    student_name: "Aisha Usman",
    matric_no: "LAW/2020/006",
    department: "Law",
    level: 400,
    gender: "Female",
    courses: [
      { code: "LAW401", title: "Constitutional Law", score: 80, grade: "A" },
      { code: "LAW403", title: "Criminal Law", score: 76, grade: "B" },
      { code: "LAW405", title: "Commercial Law", score: 82, grade: "A" }
    ],
    session: "2023/2024",
    cgpa: 4.0,
    active: true,
    state_of_origin: "Kaduna",
    enrolled_date: new Date("2020-09-01")
  },
  {
    student_name: "Segun Fashola",
    matric_no: "CSC/2020/007",
    department: "Computer Science",
    level: 400,
    gender: "Male",
    courses: [
      { code: "CSC401", title: "Artificial Intelligence", score: 70, grade: "B" },
      { code: "CSC403", title: "Computer Networks", score: 65, grade: "C" },
      { code: "CSC405", title: "Software Engineering", score: 72, grade: "B" }
    ],
    session: "2023/2024",
    cgpa: 3.4,
    active: true,
    state_of_origin: "Ogun",
    enrolled_date: new Date("2020-09-01")
  },
  {
    student_name: "Halima Sule",
    matric_no: "MED/2019/008",
    department: "Medicine",
    level: 500,
    gender: "Female",
    courses: [
      { code: "MED501", title: "Surgery", score: 75, grade: "B" },
      { code: "MED503", title: "Pathology", score: 70, grade: "B" },
      { code: "MED505", title: "Pharmacology", score: 68, grade: "C" }
    ],
    session: "2023/2024",
    cgpa: 3.5,
    active: true,
    state_of_origin: "Sokoto",
    enrolled_date: new Date("2019-09-01")
  },
  {
    student_name: "Bola Tinubu",
    matric_no: "ACC/2021/009",
    department: "Accounting",
    level: 300,
    gender: "Male",
    courses: [
      { code: "ACC301", title: "Auditing", score: 77, grade: "B" },
      { code: "ACC303", title: "Taxation", score: 80, grade: "A" },
      { code: "ACC305", title: "Management Accounting", score: 74, grade: "B" }
    ],
    session: "2023/2024",
    cgpa: 3.8,
    active: true,
    state_of_origin: "Lagos",
    enrolled_date: new Date("2021-09-01")
  },
  {
    student_name: "Chioma Obi",
    matric_no: "EEE/2022/010",
    department: "Electrical Engineering",
    level: 200,
    gender: "Female",
    courses: [
      { code: "EEE201", title: "Circuit Theory", score: 88, grade: "A" },
      { code: "EEE203", title: "Electromagnetics", score: 85, grade: "A" },
      { code: "EEE205", title: "Digital Electronics", score: 90, grade: "A" }
    ],
    session: "2023/2024",
    cgpa: 4.6,
    active: true,
    state_of_origin: "Delta",
    enrolled_date: new Date("2022-09-01")
  },
  {
    student_name: "Yusuf Garba",
    matric_no: "LAW/2021/011",
    department: "Law",
    level: 300,
    gender: "Male",
    courses: [
      { code: "LAW301", title: "Law of Contract", score: 58, grade: "D" },
      { code: "LAW303", title: "Tort Law", score: 62, grade: "C" },
      { code: "LAW305", title: "Land Law", score: 60, grade: "C" }
    ],
    session: "2023/2024",
    cgpa: 2.1,
    active: false,
    state_of_origin: "Borno",
    enrolled_date: new Date("2021-09-01")
  },
  {
    student_name: "Amaka Igwe",
    matric_no: "CSC/2022/012",
    department: "Computer Science",
    level: 200,
    gender: "Female",
    courses: [
      { code: "CSC201", title: "Data Structures", score: 92, grade: "A" },
      { code: "CSC203", title: "Web Development", score: 89, grade: "A" },
      { code: "CSC205", title: "Discrete Mathematics", score: 85, grade: "A" }
    ],
    session: "2023/2024",
    cgpa: 4.9,
    active: true,
    state_of_origin: "Rivers",
    enrolled_date: new Date("2022-09-01")
  },
  {
    student_name: "Danladi Musa",
    matric_no: "MED/2020/013",
    department: "Medicine",
    level: 400,
    gender: "Male",
    courses: [
      { code: "MED401", title: "Internal Medicine", score: 74, grade: "B" },
      { code: "MED403", title: "Anatomy", score: 70, grade: "B" },
      { code: "MED405", title: "Physiology", score: 67, grade: "C" }
    ],
    session: "2023/2024",
    cgpa: 3.3,
    active: true,
    state_of_origin: "Plateau",
    enrolled_date: new Date("2020-09-01")
  },
  {
    student_name: "Kemi Adeola",
    matric_no: "ACC/2020/014",
    department: "Accounting",
    level: 400,
    gender: "Female",
    courses: [
      { code: "ACC401", title: "Advanced Auditing", score: 83, grade: "A" },
      { code: "ACC403", title: "Financial Management", score: 79, grade: "B" },
      { code: "ACC405", title: "Corporate Reporting", score: 81, grade: "A" }
    ],
    session: "2023/2024",
    cgpa: 4.1,
    active: true,
    state_of_origin: "Osun",
    enrolled_date: new Date("2020-09-01")
  },
  {
    student_name: "Peter Okafor",
    matric_no: "EEE/2021/015",
    department: "Electrical Engineering",
    level: 300,
    gender: "Male",
    courses: [
      { code: "EEE301", title: "Signal Processing", score: 66, grade: "C" },
      { code: "EEE303", title: "Microprocessors", score: 70, grade: "B" },
      { code: "EEE305", title: "Instrumentation", score: 64, grade: "C" }
    ],
    session: "2023/2024",
    cgpa: 2.8,
    active: true,
    state_of_origin: "Anambra",
    enrolled_date: new Date("2021-09-01")
  },
  {
    student_name: "Zainab Abdullahi",
    matric_no: "CSC/2019/016",
    department: "Computer Science",
    level: 500,
    gender: "Female",
    courses: [
      { code: "CSC501", title: "Machine Learning", score: 94, grade: "A" },
      { code: "CSC503", title: "Cloud Computing", score: 91, grade: "A" },
      { code: "CSC505", title: "Cybersecurity", score: 88, grade: "A" }
    ],
    session: "2023/2024",
    cgpa: 4.85,
    active: true,
    state_of_origin: "Zamfara",
    enrolled_date: new Date("2019-09-01")
  },
  {
    student_name: "Rotimi Adesanya",
    matric_no: "LAW/2022/017",
    department: "Law",
    level: 200,
    gender: "Male",
    courses: [
      { code: "LAW201", title: "Legal Methods", score: 71, grade: "B" },
      { code: "LAW203", title: "Nigerian Legal System", score: 74, grade: "B" },
      { code: "LAW205", title: "Law of Evidence", score: 69, grade: "C" }
    ],
    session: "2023/2024",
    cgpa: 3.2,
    active: true,
    state_of_origin: "Ekiti",
    enrolled_date: new Date("2022-09-01")
  },
  {
    student_name: "Nkechi Onyeka",
    matric_no: "MED/2022/018",
    department: "Medicine",
    level: 200,
    gender: "Female",
    courses: [
      { code: "MED201", title: "Biochemistry", score: 80, grade: "A" },
      { code: "MED203", title: "Histology", score: 76, grade: "B" },
      { code: "MED205", title: "Embryology", score: 78, grade: "B" }
    ],
    session: "2023/2024",
    cgpa: 3.9,
    active: true,
    state_of_origin: "Cross River",
    enrolled_date: new Date("2022-09-01")
  },
  {
    student_name: "Ahmed Lawal",
    matric_no: "ACC/2019/019",
    department: "Accounting",
    level: 500,
    gender: "Male",
    courses: [
      { code: "ACC501", title: "Strategic Management", score: 50, grade: "D" },
      { code: "ACC503", title: "Public Sector Accounting", score: 55, grade: "D" },
      { code: "ACC505", title: "Research Methods", score: 52, grade: "D" }
    ],
    session: "2023/2024",
    cgpa: 1.8,
    active: false,
    state_of_origin: "Niger",
    enrolled_date: new Date("2019-09-01")
  },
  {
    student_name: "Stella Okoro",
    matric_no: "EEE/2019/020",
    department: "Electrical Engineering",
    level: 500,
    gender: "Female",
    courses: [
      { code: "EEE501", title: "Renewable Energy", score: 86, grade: "A" },
      { code: "EEE503", title: "Power Electronics", score: 82, grade: "A" },
      { code: "EEE505", title: "Industrial Automation", score: 84, grade: "A" }
    ],
    session: "2023/2024",
    cgpa: 4.4,
    active: true,
    state_of_origin: "Edo",
    enrolled_date: new Date("2019-09-01")
  }
]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a2404901e50694594d866b5'),
    '1': ObjectId('6a2404901e50694594d866b6'),
    '2': ObjectId('6a2404901e50694594d866b7'),
    '3': ObjectId('6a2404901e50694594d866b8'),
    '4': ObjectId('6a2404901e50694594d866b9'),
    '5': ObjectId('6a2404901e50694594d866ba'),
    '6': ObjectId('6a2404901e50694594d866bb'),
    '7': ObjectId('6a2404901e50694594d866bc'),
    '8': ObjectId('6a2404901e50694594d866bd'),
    '9': ObjectId('6a2404901e50694594d866be'),
    '10': ObjectId('6a2404901e50694594d866bf'),
    '11': ObjectId('6a2404901e50694594d866c0'),
    '12': ObjectId('6a2404901e50694594d866c1'),
    '13': ObjectId('6a2404901e50694594d866c2'),
    '14': ObjectId('6a2404901e50694594d866c3'),
    '15': ObjectId('6a2404901e50694594d866c4'),
    '16': ObjectId('6a2404901e50694594d866c5'),
    '17': ObjectId('6a2404901e50694594d866c6'),
    '18': ObjectId('6a2404901e50694594d866c7'),
    '19': ObjectId('6a2404901e50694594d866c8')
  }
}
db.results.aggregate([
  { $match: { level: 400, active: true, department: "Computer Science" } }
]);
{
  _id: ObjectId('6a2404901e50694594d866b5'),
  student_name: 'Chidi Okonkwo',
  matric_no: 'CSC/2020/001',
  department: 'Computer Science',
  level: 400,
  gender: 'Male',
  courses: [
    {
      code: 'CSC401',
      title: 'Artificial Intelligence',
      score: 85,
      grade: 'A'
    },
    {
      code: 'CSC403',
      title: 'Computer Networks',
      score: 78,
      grade: 'B'
    },
    {
      code: 'CSC405',
      title: 'Software Engineering',
      score: 90,
      grade: 'A'
    }
  ],
  session: '2023/2024',
  cgpa: 4.7,
  active: true,
  state_of_origin: 'Anambra',
  enrolled_date: 2020-09-01T00:00:00.000Z
}
{
  _id: ObjectId('6a2404901e50694594d866bb'),
  student_name: 'Segun Fashola',
  matric_no: 'CSC/2020/007',
  department: 'Computer Science',
  level: 400,
  gender: 'Male',
  courses: [
    {
      code: 'CSC401',
      title: 'Artificial Intelligence',
      score: 70,
      grade: 'B'
    },
    {
      code: 'CSC403',
      title: 'Computer Networks',
      score: 65,
      grade: 'C'
    },
    {
      code: 'CSC405',
      title: 'Software Engineering',
      score: 72,
      grade: 'B'
    }
  ],
  session: '2023/2024',
  cgpa: 3.4,
  active: true,
  state_of_origin: 'Ogun',
  enrolled_date: 2020-09-01T00:00:00.000Z
}
db.results.aggregate([
  { $sort: { cgpa: -1 } },
  { $limit: 5 }
]);
{
  _id: ObjectId('6a2404901e50694594d866c0'),
  student_name: 'Amaka Igwe',
  matric_no: 'CSC/2022/012',
  department: 'Computer Science',
  level: 200,
  gender: 'Female',
  courses: [
    {
      code: 'CSC201',
      title: 'Data Structures',
      score: 92,
      grade: 'A'
    },
    {
      code: 'CSC203',
      title: 'Web Development',
      score: 89,
      grade: 'A'
    },
    {
      code: 'CSC205',
      title: 'Discrete Mathematics',
      score: 85,
      grade: 'A'
    }
  ],
  session: '2023/2024',
  cgpa: 4.9,
  active: true,
  state_of_origin: 'Rivers',
  enrolled_date: 2022-09-01T00:00:00.000Z
}
{
  _id: ObjectId('6a2404901e50694594d866c4'),
  student_name: 'Zainab Abdullahi',
  matric_no: 'CSC/2019/016',
  department: 'Computer Science',
  level: 500,
  gender: 'Female',
  courses: [
    {
      code: 'CSC501',
      title: 'Machine Learning',
      score: 94,
      grade: 'A'
    },
    {
      code: 'CSC503',
      title: 'Cloud Computing',
      score: 91,
      grade: 'A'
    },
    {
      code: 'CSC505',
      title: 'Cybersecurity',
      score: 88,
      grade: 'A'
    }
  ],
  session: '2023/2024',
  cgpa: 4.85,
  active: true,
  state_of_origin: 'Zamfara',
  enrolled_date: 2019-09-01T00:00:00.000Z
}
{
  _id: ObjectId('6a2404901e50694594d866b8'),
  student_name: 'Ngozi Eze',
  matric_no: 'MED/2019/004',
  department: 'Medicine',
  level: 500,
  gender: 'Female',
  courses: [
    {
      code: 'MED501',
      title: 'Surgery',
      score: 91,
      grade: 'A'
    },
    {
      code: 'MED503',
      title: 'Pathology',
      score: 87,
      grade: 'A'
    },
    {
      code: 'MED505',
      title: 'Pharmacology',
      score: 83,
      grade: 'A'
    }
  ],
  session: '2023/2024',
  cgpa: 4.8,
  active: true,
  state_of_origin: 'Enugu',
  enrolled_date: 2019-09-01T00:00:00.000Z
}
{
  _id: ObjectId('6a2404901e50694594d866b5'),
  student_name: 'Chidi Okonkwo',
  matric_no: 'CSC/2020/001',
  department: 'Computer Science',
  level: 400,
  gender: 'Male',
  courses: [
    {
      code: 'CSC401',
      title: 'Artificial Intelligence',
      score: 85,
      grade: 'A'
    },
    {
      code: 'CSC403',
      title: 'Computer Networks',
      score: 78,
      grade: 'B'
    },
    {
      code: 'CSC405',
      title: 'Software Engineering',
      score: 90,
      grade: 'A'
    }
  ],
  session: '2023/2024',
  cgpa: 4.7,
  active: true,
  state_of_origin: 'Anambra',
  enrolled_date: 2020-09-01T00:00:00.000Z
}
{
  _id: ObjectId('6a2404901e50694594d866be'),
  student_name: 'Chioma Obi',
  matric_no: 'EEE/2022/010',
  department: 'Electrical Engineering',
  level: 200,
  gender: 'Female',
  courses: [
    {
      code: 'EEE201',
      title: 'Circuit Theory',
      score: 88,
      grade: 'A'
    },
    {
      code: 'EEE203',
      title: 'Electromagnetics',
      score: 85,
      grade: 'A'
    },
    {
      code: 'EEE205',
      title: 'Digital Electronics',
      score: 90,
      grade: 'A'
    }
  ],
  session: '2023/2024',
  cgpa: 4.6,
  active: true,
  state_of_origin: 'Delta',
  enrolled_date: 2022-09-01T00:00:00.000Z
}
db.results.aggregate([
  { $group: { _id: "$department", studentCount: { $sum: 1 } } },
  { $sort: { studentCount: -1 } }
]);
{
  _id: 'Computer Science',
  studentCount: 5
}
{
  _id: 'Electrical Engineering',
  studentCount: 4
}
{
  _id: 'Medicine',
  studentCount: 4
}
{
  _id: 'Accounting',
  studentCount: 4
}
{
  _id: 'Law',
  studentCount: 3
}
db.results.aggregate([
  { $group: { _id: "$department", averageCGPA: { $avg: "$cgpa" } } },
  { $sort: { averageCGPA: -1 } }
]);
{
  _id: 'Computer Science',
  averageCGPA: 4.41
}
{
  _id: 'Medicine',
  averageCGPA: 3.875
}
{
  _id: 'Electrical Engineering',
  averageCGPA: 3.85
}
{
  _id: 'Law',
  averageCGPA: 3.1
}
{
  _id: 'Accounting',
  averageCGPA: 3.05
}
db.results.aggregate([
  { $sort: { student_name: 1 } },
  { $skip: 5 },
  { $limit: 5 }
]);
{
  _id: ObjectId('6a2404901e50694594d866be'),
  student_name: 'Chioma Obi',
  matric_no: 'EEE/2022/010',
  department: 'Electrical Engineering',
  level: 200,
  gender: 'Female',
  courses: [
    {
      code: 'EEE201',
      title: 'Circuit Theory',
      score: 88,
      grade: 'A'
    },
    {
      code: 'EEE203',
      title: 'Electromagnetics',
      score: 85,
      grade: 'A'
    },
    {
      code: 'EEE205',
      title: 'Digital Electronics',
      score: 90,
      grade: 'A'
    }
  ],
  session: '2023/2024',
  cgpa: 4.6,
  active: true,
  state_of_origin: 'Delta',
  enrolled_date: 2022-09-01T00:00:00.000Z
}
{
  _id: ObjectId('6a2404901e50694594d866c1'),
  student_name: 'Danladi Musa',
  matric_no: 'MED/2020/013',
  department: 'Medicine',
  level: 400,
  gender: 'Male',
  courses: [
    {
      code: 'MED401',
      title: 'Internal Medicine',
      score: 74,
      grade: 'B'
    },
    {
      code: 'MED403',
      title: 'Anatomy',
      score: 70,
      grade: 'B'
    },
    {
      code: 'MED405',
      title: 'Physiology',
      score: 67,
      grade: 'C'
    }
  ],
  session: '2023/2024',
  cgpa: 3.3,
  active: true,
  state_of_origin: 'Plateau',
  enrolled_date: 2020-09-01T00:00:00.000Z
}
{
  _id: ObjectId('6a2404901e50694594d866b9'),
  student_name: 'Emeka Nwosu',
  matric_no: 'ACC/2022/005',
  department: 'Accounting',
  level: 200,
  gender: 'Male',
  courses: [
    {
      code: 'ACC201',
      title: 'Financial Accounting',
      score: 60,
      grade: 'C'
    },
    {
      code: 'ACC203',
      title: 'Cost Accounting',
      score: 55,
      grade: 'D'
    },
    {
      code: 'ACC205',
      title: 'Business Law',
      score: 65,
      grade: 'C'
    }
  ],
  session: '2023/2024',
  cgpa: 2.5,
  active: true,
  state_of_origin: 'Imo',
  enrolled_date: 2022-09-01T00:00:00.000Z
}
{
  _id: ObjectId('6a2404901e50694594d866b6'),
  student_name: 'Fatima Bello',
  matric_no: 'EEE/2020/002',
  department: 'Electrical Engineering',
  level: 400,
  gender: 'Female',
  courses: [
    {
      code: 'EEE401',
      title: 'Power Systems',
      score: 72,
      grade: 'B'
    },
    {
      code: 'EEE403',
      title: 'Control Systems',
      score: 68,
      grade: 'C'
    },
    {
      code: 'EEE405',
      title: 'Electronics',
      score: 75,
      grade: 'B'
    }
  ],
  session: '2023/2024',
  cgpa: 3.6,
  active: true,
  state_of_origin: 'Kano',
  enrolled_date: 2020-09-01T00:00:00.000Z
}
{
  _id: ObjectId('6a2404901e50694594d866bc'),
  student_name: 'Halima Sule',
  matric_no: 'MED/2019/008',
  department: 'Medicine',
  level: 500,
  gender: 'Female',
  courses: [
    {
      code: 'MED501',
      title: 'Surgery',
      score: 75,
      grade: 'B'
    },
    {
      code: 'MED503',
      title: 'Pathology',
      score: 70,
      grade: 'B'
    },
    {
      code: 'MED505',
      title: 'Pharmacology',
      score: 68,
      grade: 'C'
    }
  ],
  session: '2023/2024',
  cgpa: 3.5,
  active: true,
  state_of_origin: 'Sokoto',
  enrolled_date: 2019-09-01T00:00:00.000Z
}
db.results.aggregate([
  { $unwind: "$courses" },
  { $group: { _id: "$courses.code", timesAppeared: { $sum: 1 } } },
  { $sort: { timesAppeared: -1 } }
]);
{
  _id: 'CSC403',
  timesAppeared: 2
}
{
  _id: 'MED505',
  timesAppeared: 2
}
{
  _id: 'MED501',
  timesAppeared: 2
}
{
  _id: 'CSC401',
  timesAppeared: 2
}
{
  _id: 'CSC405',
  timesAppeared: 2
}
{
  _id: 'MED503',
  timesAppeared: 2
}
{
  _id: 'ACC501',
  timesAppeared: 1
}
{
  _id: 'LAW301',
  timesAppeared: 1
}
{
  _id: 'EEE405',
  timesAppeared: 1
}
{
  _id: 'MED401',
  timesAppeared: 1
}
{
  _id: 'CSC505',
  timesAppeared: 1
}
{
  _id: 'CSC303',
  timesAppeared: 1
}
{
  _id: 'EEE401',
  timesAppeared: 1
}
{
  _id: 'ACC303',
  timesAppeared: 1
}
{
  _id: 'ACC305',
  timesAppeared: 1
}
{
  _id: 'ACC201',
  timesAppeared: 1
}
{
  _id: 'ACC301',
  timesAppeared: 1
}
{
  _id: 'EEE203',
  timesAppeared: 1
}
{
  _id: 'LAW303',
  timesAppeared: 1
}
{
  _id: 'CSC201',
  timesAppeared: 1
}
Type "it" for more
db.results.aggregate([
  { $unwind: "$courses" },
  { $group: { _id: "$courses.code", courseTitle: { $first: "$courses.title" }, averageScore: { $avg: "$courses.score" } } },
  { $sort: { averageScore: -1 } }
]);
{
  _id: 'CSC501',
  courseTitle: 'Machine Learning',
  averageScore: 94
}
{
  _id: 'CSC201',
  courseTitle: 'Data Structures',
  averageScore: 92
}
{
  _id: 'CSC503',
  courseTitle: 'Cloud Computing',
  averageScore: 91
}
{
  _id: 'EEE205',
  courseTitle: 'Digital Electronics',
  averageScore: 90
}
{
  _id: 'CSC203',
  courseTitle: 'Web Development',
  averageScore: 89
}
{
  _id: 'CSC301',
  courseTitle: 'Database Systems',
  averageScore: 88
}
{
  _id: 'CSC505',
  courseTitle: 'Cybersecurity',
  averageScore: 88
}
{
  _id: 'EEE201',
  courseTitle: 'Circuit Theory',
  averageScore: 88
}
{
  _id: 'EEE501',
  courseTitle: 'Renewable Energy',
  averageScore: 86
}
{
  _id: 'CSC205',
  courseTitle: 'Discrete Mathematics',
  averageScore: 85
}
{
  _id: 'EEE203',
  courseTitle: 'Electromagnetics',
  averageScore: 85
}
{
  _id: 'EEE505',
  courseTitle: 'Industrial Automation',
  averageScore: 84
}
{
  _id: 'ACC401',
  courseTitle: 'Advanced Auditing',
  averageScore: 83
}
{
  _id: 'MED501',
  courseTitle: 'Surgery',
  averageScore: 83
}
{
  _id: 'EEE503',
  courseTitle: 'Power Electronics',
  averageScore: 82
}
{
  _id: 'CSC303',
  courseTitle: 'Operating Systems',
  averageScore: 82
}
{
  _id: 'LAW405',
  courseTitle: 'Commercial Law',
  averageScore: 82
}
{
  _id: 'ACC405',
  courseTitle: 'Corporate Reporting',
  averageScore: 81
}
{
  _id: 'CSC405',
  courseTitle: 'Software Engineering',
  averageScore: 81
}
{
  _id: 'MED201',
  courseTitle: 'Biochemistry',
  averageScore: 80
}
Type "it" for more
db.results.aggregate([
  { $addFields: { courseCount: { $size: "$courses" } } },
  { $project: { student_name: 1, department: 1, courseCount: 1 } }
]);
{
  _id: ObjectId('6a2404901e50694594d866b5'),
  student_name: 'Chidi Okonkwo',
  department: 'Computer Science',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866b6'),
  student_name: 'Fatima Bello',
  department: 'Electrical Engineering',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866b7'),
  student_name: 'Tunde Adeyemi',
  department: 'Computer Science',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866b8'),
  student_name: 'Ngozi Eze',
  department: 'Medicine',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866b9'),
  student_name: 'Emeka Nwosu',
  department: 'Accounting',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866ba'),
  student_name: 'Aisha Usman',
  department: 'Law',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866bb'),
  student_name: 'Segun Fashola',
  department: 'Computer Science',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866bc'),
  student_name: 'Halima Sule',
  department: 'Medicine',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866bd'),
  student_name: 'Bola Tinubu',
  department: 'Accounting',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866be'),
  student_name: 'Chioma Obi',
  department: 'Electrical Engineering',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866bf'),
  student_name: 'Yusuf Garba',
  department: 'Law',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866c0'),
  student_name: 'Amaka Igwe',
  department: 'Computer Science',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866c1'),
  student_name: 'Danladi Musa',
  department: 'Medicine',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866c2'),
  student_name: 'Kemi Adeola',
  department: 'Accounting',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866c3'),
  student_name: 'Peter Okafor',
  department: 'Electrical Engineering',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866c4'),
  student_name: 'Zainab Abdullahi',
  department: 'Computer Science',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866c5'),
  student_name: 'Rotimi Adesanya',
  department: 'Law',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866c6'),
  student_name: 'Nkechi Onyeka',
  department: 'Medicine',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866c7'),
  student_name: 'Ahmed Lawal',
  department: 'Accounting',
  courseCount: 3
}
{
  _id: ObjectId('6a2404901e50694594d866c8'),
  student_name: 'Stella Okoro',
  department: 'Electrical Engineering',
  courseCount: 3
}
db.results.aggregate([
  {
    $addFields: {
      scholarship_amount: {
        $switch: {
          branches: [
            { case: { $gte: ["$cgpa", 4.5] }, then: 50000 },
            { case: { $gte: ["$cgpa", 3.5] }, then: 25000 }
          ],
          default: 0
        }
      }
    }
  },
  { $project: { student_name: 1, cgpa: 1, scholarship_amount: 1 } }
]);
{
  _id: ObjectId('6a2404901e50694594d866b5'),
  student_name: 'Chidi Okonkwo',
  cgpa: 4.7,
  scholarship_amount: 50000
}
{
  _id: ObjectId('6a2404901e50694594d866b6'),
  student_name: 'Fatima Bello',
  cgpa: 3.6,
  scholarship_amount: 25000
}
{
  _id: ObjectId('6a2404901e50694594d866b7'),
  student_name: 'Tunde Adeyemi',
  cgpa: 4.2,
  scholarship_amount: 25000
}
{
  _id: ObjectId('6a2404901e50694594d866b8'),
  student_name: 'Ngozi Eze',
  cgpa: 4.8,
  scholarship_amount: 50000
}
{
  _id: ObjectId('6a2404901e50694594d866b9'),
  student_name: 'Emeka Nwosu',
  cgpa: 2.5,
  scholarship_amount: 0
}
{
  _id: ObjectId('6a2404901e50694594d866ba'),
  student_name: 'Aisha Usman',
  cgpa: 4,
  scholarship_amount: 25000
}
{
  _id: ObjectId('6a2404901e50694594d866bb'),
  student_name: 'Segun Fashola',
  cgpa: 3.4,
  scholarship_amount: 0
}
{
  _id: ObjectId('6a2404901e50694594d866bc'),
  student_name: 'Halima Sule',
  cgpa: 3.5,
  scholarship_amount: 25000
}
{
  _id: ObjectId('6a2404901e50694594d866bd'),
  student_name: 'Bola Tinubu',
  cgpa: 3.8,
  scholarship_amount: 25000
}
{
  _id: ObjectId('6a2404901e50694594d866be'),
  student_name: 'Chioma Obi',
  cgpa: 4.6,
  scholarship_amount: 50000
}
{
  _id: ObjectId('6a2404901e50694594d866bf'),
  student_name: 'Yusuf Garba',
  cgpa: 2.1,
  scholarship_amount: 0
}
{
  _id: ObjectId('6a2404901e50694594d866c0'),
  student_name: 'Amaka Igwe',
  cgpa: 4.9,
  scholarship_amount: 50000
}
{
  _id: ObjectId('6a2404901e50694594d866c1'),
  student_name: 'Danladi Musa',
  cgpa: 3.3,
  scholarship_amount: 0
}
{
  _id: ObjectId('6a2404901e50694594d866c2'),
  student_name: 'Kemi Adeola',
  cgpa: 4.1,
  scholarship_amount: 25000
}
{
  _id: ObjectId('6a2404901e50694594d866c3'),
  student_name: 'Peter Okafor',
  cgpa: 2.8,
  scholarship_amount: 0
}
{
  _id: ObjectId('6a2404901e50694594d866c4'),
  student_name: 'Zainab Abdullahi',
  cgpa: 4.85,
  scholarship_amount: 50000
}
{
  _id: ObjectId('6a2404901e50694594d866c5'),
  student_name: 'Rotimi Adesanya',
  cgpa: 3.2,
  scholarship_amount: 0
}
{
  _id: ObjectId('6a2404901e50694594d866c6'),
  student_name: 'Nkechi Onyeka',
  cgpa: 3.9,
  scholarship_amount: 25000
}
{
  _id: ObjectId('6a2404901e50694594d866c7'),
  student_name: 'Ahmed Lawal',
  cgpa: 1.8,
  scholarship_amount: 0
}
{
  _id: ObjectId('6a2404901e50694594d866c8'),
  student_name: 'Stella Okoro',
  cgpa: 4.4,
  scholarship_amount: 25000
}
db.results.aggregate([
  {
    $addFields: {
      ID_label: {
        $concat: [
          { $toUpper: { $substr: ["$department", 0, 3] } },
          "-",
          "$matric_no"
        ]
      }
    }
  },
  { $project: { student_name: 1, department: 1, matric_no: 1, ID_label: 1 } }
]);
{
  _id: ObjectId('6a2404901e50694594d866b5'),
  student_name: 'Chidi Okonkwo',
  matric_no: 'CSC/2020/001',
  department: 'Computer Science',
  ID_label: 'COM-CSC/2020/001'
}
{
  _id: ObjectId('6a2404901e50694594d866b6'),
  student_name: 'Fatima Bello',
  matric_no: 'EEE/2020/002',
  department: 'Electrical Engineering',
  ID_label: 'ELE-EEE/2020/002'
}
{
  _id: ObjectId('6a2404901e50694594d866b7'),
  student_name: 'Tunde Adeyemi',
  matric_no: 'CSC/2021/003',
  department: 'Computer Science',
  ID_label: 'COM-CSC/2021/003'
}
{
  _id: ObjectId('6a2404901e50694594d866b8'),
  student_name: 'Ngozi Eze',
  matric_no: 'MED/2019/004',
  department: 'Medicine',
  ID_label: 'MED-MED/2019/004'
}
{
  _id: ObjectId('6a2404901e50694594d866b9'),
  student_name: 'Emeka Nwosu',
  matric_no: 'ACC/2022/005',
  department: 'Accounting',
  ID_label: 'ACC-ACC/2022/005'
}
{
  _id: ObjectId('6a2404901e50694594d866ba'),
  student_name: 'Aisha Usman',
  matric_no: 'LAW/2020/006',
  department: 'Law',
  ID_label: 'LAW-LAW/2020/006'
}
{
  _id: ObjectId('6a2404901e50694594d866bb'),
  student_name: 'Segun Fashola',
  matric_no: 'CSC/2020/007',
  department: 'Computer Science',
  ID_label: 'COM-CSC/2020/007'
}
{
  _id: ObjectId('6a2404901e50694594d866bc'),
  student_name: 'Halima Sule',
  matric_no: 'MED/2019/008',
  department: 'Medicine',
  ID_label: 'MED-MED/2019/008'
}
{
  _id: ObjectId('6a2404901e50694594d866bd'),
  student_name: 'Bola Tinubu',
  matric_no: 'ACC/2021/009',
  department: 'Accounting',
  ID_label: 'ACC-ACC/2021/009'
}
{
  _id: ObjectId('6a2404901e50694594d866be'),
  student_name: 'Chioma Obi',
  matric_no: 'EEE/2022/010',
  department: 'Electrical Engineering',
  ID_label: 'ELE-EEE/2022/010'
}
{
  _id: ObjectId('6a2404901e50694594d866bf'),
  student_name: 'Yusuf Garba',
  matric_no: 'LAW/2021/011',
  department: 'Law',
  ID_label: 'LAW-LAW/2021/011'
}
{
  _id: ObjectId('6a2404901e50694594d866c0'),
  student_name: 'Amaka Igwe',
  matric_no: 'CSC/2022/012',
  department: 'Computer Science',
  ID_label: 'COM-CSC/2022/012'
}
{
  _id: ObjectId('6a2404901e50694594d866c1'),
  student_name: 'Danladi Musa',
  matric_no: 'MED/2020/013',
  department: 'Medicine',
  ID_label: 'MED-MED/2020/013'
}
{
  _id: ObjectId('6a2404901e50694594d866c2'),
  student_name: 'Kemi Adeola',
  matric_no: 'ACC/2020/014',
  department: 'Accounting',
  ID_label: 'ACC-ACC/2020/014'
}
{
  _id: ObjectId('6a2404901e50694594d866c3'),
  student_name: 'Peter Okafor',
  matric_no: 'EEE/2021/015',
  department: 'Electrical Engineering',
  ID_label: 'ELE-EEE/2021/015'
}
{
  _id: ObjectId('6a2404901e50694594d866c4'),
  student_name: 'Zainab Abdullahi',
  matric_no: 'CSC/2019/016',
  department: 'Computer Science',
  ID_label: 'COM-CSC/2019/016'
}
{
  _id: ObjectId('6a2404901e50694594d866c5'),
  student_name: 'Rotimi Adesanya',
  matric_no: 'LAW/2022/017',
  department: 'Law',
  ID_label: 'LAW-LAW/2022/017'
}
{
  _id: ObjectId('6a2404901e50694594d866c6'),
  student_name: 'Nkechi Onyeka',
  matric_no: 'MED/2022/018',
  department: 'Medicine',
  ID_label: 'MED-MED/2022/018'
}
{
  _id: ObjectId('6a2404901e50694594d866c7'),
  student_name: 'Ahmed Lawal',
  matric_no: 'ACC/2019/019',
  department: 'Accounting',
  ID_label: 'ACC-ACC/2019/019'
}
{
  _id: ObjectId('6a2404901e50694594d866c8'),
  student_name: 'Stella Okoro',
  matric_no: 'EEE/2019/020',
  department: 'Electrical Engineering',
  ID_label: 'ELE-EEE/2019/020'
}
db.results.aggregate([
  { $addFields: { joinYear: { $year: "$enrolled_date" }, joinMonth: { $month: "$enrolled_date" } } },
  { $group: { _id: "$joinYear", studentsEnrolled: { $sum: 1 } } },
  { $sort: { _id: 1 } }
]);
{
  _id: 2019,
  studentsEnrolled: 5
}
{
  _id: 2020,
  studentsEnrolled: 6
}
{
  _id: 2021,
  studentsEnrolled: 4
}
{
  _id: 2022,
  studentsEnrolled: 5
}
db.results.aggregate([
  {
    $addFields: {
      standing: {
        $switch: {
          branches: [
            { case: { $gte: ["$cgpa", 4.5] }, then: "First Class" },
            { case: { $gte: ["$cgpa", 3.5] }, then: "Second Class Upper" },
            { case: { $gte: ["$cgpa", 2.4] }, then: "Second Class Lower" },
            { case: { $gte: ["$cgpa", 1.5] }, then: "Third Class" }
          ],
          default: "Pass"
        }
      }
    }
  },
  { $project: { student_name: 1, cgpa: 1, standing: 1 } }
]);
{
  _id: ObjectId('6a2404901e50694594d866b5'),
  student_name: 'Chidi Okonkwo',
  cgpa: 4.7,
  standing: 'First Class'
}
{
  _id: ObjectId('6a2404901e50694594d866b6'),
  student_name: 'Fatima Bello',
  cgpa: 3.6,
  standing: 'Second Class Upper'
}
{
  _id: ObjectId('6a2404901e50694594d866b7'),
  student_name: 'Tunde Adeyemi',
  cgpa: 4.2,
  standing: 'Second Class Upper'
}
{
  _id: ObjectId('6a2404901e50694594d866b8'),
  student_name: 'Ngozi Eze',
  cgpa: 4.8,
  standing: 'First Class'
}
{
  _id: ObjectId('6a2404901e50694594d866b9'),
  student_name: 'Emeka Nwosu',
  cgpa: 2.5,
  standing: 'Second Class Lower'
}
{
  _id: ObjectId('6a2404901e50694594d866ba'),
  student_name: 'Aisha Usman',
  cgpa: 4,
  standing: 'Second Class Upper'
}
{
  _id: ObjectId('6a2404901e50694594d866bb'),
  student_name: 'Segun Fashola',
  cgpa: 3.4,
  standing: 'Second Class Lower'
}
{
  _id: ObjectId('6a2404901e50694594d866bc'),
  student_name: 'Halima Sule',
  cgpa: 3.5,
  standing: 'Second Class Upper'
}
{
  _id: ObjectId('6a2404901e50694594d866bd'),
  student_name: 'Bola Tinubu',
  cgpa: 3.8,
  standing: 'Second Class Upper'
}
{
  _id: ObjectId('6a2404901e50694594d866be'),
  student_name: 'Chioma Obi',
  cgpa: 4.6,
  standing: 'First Class'
}
{
  _id: ObjectId('6a2404901e50694594d866bf'),
  student_name: 'Yusuf Garba',
  cgpa: 2.1,
  standing: 'Third Class'
}
{
  _id: ObjectId('6a2404901e50694594d866c0'),
  student_name: 'Amaka Igwe',
  cgpa: 4.9,
  standing: 'First Class'
}
{
  _id: ObjectId('6a2404901e50694594d866c1'),
  student_name: 'Danladi Musa',
  cgpa: 3.3,
  standing: 'Second Class Lower'
}
{
  _id: ObjectId('6a2404901e50694594d866c2'),
  student_name: 'Kemi Adeola',
  cgpa: 4.1,
  standing: 'Second Class Upper'
}
{
  _id: ObjectId('6a2404901e50694594d866c3'),
  student_name: 'Peter Okafor',
  cgpa: 2.8,
  standing: 'Second Class Lower'
}
{
  _id: ObjectId('6a2404901e50694594d866c4'),
  student_name: 'Zainab Abdullahi',
  cgpa: 4.85,
  standing: 'First Class'
}
{
  _id: ObjectId('6a2404901e50694594d866c5'),
  student_name: 'Rotimi Adesanya',
  cgpa: 3.2,
  standing: 'Second Class Lower'
}
{
  _id: ObjectId('6a2404901e50694594d866c6'),
  student_name: 'Nkechi Onyeka',
  cgpa: 3.9,
  standing: 'Second Class Upper'
}
{
  _id: ObjectId('6a2404901e50694594d866c7'),
  student_name: 'Ahmed Lawal',
  cgpa: 1.8,
  standing: 'Third Class'
}
{
  _id: ObjectId('6a2404901e50694594d866c8'),
  student_name: 'Stella Okoro',
  cgpa: 4.4,
  standing: 'Second Class Upper'
}
db.createCollection("lecturers");
{ ok: 1 }
db.lecturers.insertMany([
  { name: "Dr. Adekunle Adebayo", dept: "Computer Science", courses_taught: ["CSC401", "CSC501", "CSC301"], rank: "Senior Lecturer" },
  { name: "Prof. Ngozi Chukwu", dept: "Medicine", courses_taught: ["MED501", "MED401", "MED201"], rank: "Professor" },
  { name: "Dr. Musa Ibrahim", dept: "Electrical Engineering", courses_taught: ["EEE401", "EEE301", "EEE201"], rank: "Lecturer I" },
  { name: "Dr. Funke Abiodun", dept: "Accounting", courses_taught: ["ACC401", "ACC301", "ACC201"], rank: "Senior Lecturer" },
  { name: "Prof. Taiwo Oladele", dept: "Law", courses_taught: ["LAW401", "LAW301", "LAW201"], rank: "Professor" }
]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a2405e21e50694594d866c9'),
    '1': ObjectId('6a2405e21e50694594d866ca'),
    '2': ObjectId('6a2405e21e50694594d866cb'),
    '3': ObjectId('6a2405e21e50694594d866cc'),
    '4': ObjectId('6a2405e21e50694594d866cd')
  }
}
db.results.aggregate([
  {
    $lookup: {
      from: "lecturers",
      localField: "department",
      foreignField: "dept",
      as: "departmentLecturer"
    }
  },
  { $project: { student_name: 1, department: 1, cgpa: 1, departmentLecturer: 1 } }
]);
{
  _id: ObjectId('6a2404901e50694594d866b5'),
  student_name: 'Chidi Okonkwo',
  department: 'Computer Science',
  cgpa: 4.7,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866c9'),
      name: 'Dr. Adekunle Adebayo',
      dept: 'Computer Science',
      courses_taught: [
        'CSC401',
        'CSC501',
        'CSC301'
      ],
      rank: 'Senior Lecturer'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866b6'),
  student_name: 'Fatima Bello',
  department: 'Electrical Engineering',
  cgpa: 3.6,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866cb'),
      name: 'Dr. Musa Ibrahim',
      dept: 'Electrical Engineering',
      courses_taught: [
        'EEE401',
        'EEE301',
        'EEE201'
      ],
      rank: 'Lecturer I'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866b7'),
  student_name: 'Tunde Adeyemi',
  department: 'Computer Science',
  cgpa: 4.2,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866c9'),
      name: 'Dr. Adekunle Adebayo',
      dept: 'Computer Science',
      courses_taught: [
        'CSC401',
        'CSC501',
        'CSC301'
      ],
      rank: 'Senior Lecturer'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866b8'),
  student_name: 'Ngozi Eze',
  department: 'Medicine',
  cgpa: 4.8,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866ca'),
      name: 'Prof. Ngozi Chukwu',
      dept: 'Medicine',
      courses_taught: [
        'MED501',
        'MED401',
        'MED201'
      ],
      rank: 'Professor'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866b9'),
  student_name: 'Emeka Nwosu',
  department: 'Accounting',
  cgpa: 2.5,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866cc'),
      name: 'Dr. Funke Abiodun',
      dept: 'Accounting',
      courses_taught: [
        'ACC401',
        'ACC301',
        'ACC201'
      ],
      rank: 'Senior Lecturer'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866ba'),
  student_name: 'Aisha Usman',
  department: 'Law',
  cgpa: 4,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866cd'),
      name: 'Prof. Taiwo Oladele',
      dept: 'Law',
      courses_taught: [
        'LAW401',
        'LAW301',
        'LAW201'
      ],
      rank: 'Professor'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866bb'),
  student_name: 'Segun Fashola',
  department: 'Computer Science',
  cgpa: 3.4,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866c9'),
      name: 'Dr. Adekunle Adebayo',
      dept: 'Computer Science',
      courses_taught: [
        'CSC401',
        'CSC501',
        'CSC301'
      ],
      rank: 'Senior Lecturer'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866bc'),
  student_name: 'Halima Sule',
  department: 'Medicine',
  cgpa: 3.5,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866ca'),
      name: 'Prof. Ngozi Chukwu',
      dept: 'Medicine',
      courses_taught: [
        'MED501',
        'MED401',
        'MED201'
      ],
      rank: 'Professor'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866bd'),
  student_name: 'Bola Tinubu',
  department: 'Accounting',
  cgpa: 3.8,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866cc'),
      name: 'Dr. Funke Abiodun',
      dept: 'Accounting',
      courses_taught: [
        'ACC401',
        'ACC301',
        'ACC201'
      ],
      rank: 'Senior Lecturer'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866be'),
  student_name: 'Chioma Obi',
  department: 'Electrical Engineering',
  cgpa: 4.6,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866cb'),
      name: 'Dr. Musa Ibrahim',
      dept: 'Electrical Engineering',
      courses_taught: [
        'EEE401',
        'EEE301',
        'EEE201'
      ],
      rank: 'Lecturer I'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866bf'),
  student_name: 'Yusuf Garba',
  department: 'Law',
  cgpa: 2.1,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866cd'),
      name: 'Prof. Taiwo Oladele',
      dept: 'Law',
      courses_taught: [
        'LAW401',
        'LAW301',
        'LAW201'
      ],
      rank: 'Professor'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866c0'),
  student_name: 'Amaka Igwe',
  department: 'Computer Science',
  cgpa: 4.9,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866c9'),
      name: 'Dr. Adekunle Adebayo',
      dept: 'Computer Science',
      courses_taught: [
        'CSC401',
        'CSC501',
        'CSC301'
      ],
      rank: 'Senior Lecturer'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866c1'),
  student_name: 'Danladi Musa',
  department: 'Medicine',
  cgpa: 3.3,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866ca'),
      name: 'Prof. Ngozi Chukwu',
      dept: 'Medicine',
      courses_taught: [
        'MED501',
        'MED401',
        'MED201'
      ],
      rank: 'Professor'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866c2'),
  student_name: 'Kemi Adeola',
  department: 'Accounting',
  cgpa: 4.1,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866cc'),
      name: 'Dr. Funke Abiodun',
      dept: 'Accounting',
      courses_taught: [
        'ACC401',
        'ACC301',
        'ACC201'
      ],
      rank: 'Senior Lecturer'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866c3'),
  student_name: 'Peter Okafor',
  department: 'Electrical Engineering',
  cgpa: 2.8,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866cb'),
      name: 'Dr. Musa Ibrahim',
      dept: 'Electrical Engineering',
      courses_taught: [
        'EEE401',
        'EEE301',
        'EEE201'
      ],
      rank: 'Lecturer I'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866c4'),
  student_name: 'Zainab Abdullahi',
  department: 'Computer Science',
  cgpa: 4.85,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866c9'),
      name: 'Dr. Adekunle Adebayo',
      dept: 'Computer Science',
      courses_taught: [
        'CSC401',
        'CSC501',
        'CSC301'
      ],
      rank: 'Senior Lecturer'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866c5'),
  student_name: 'Rotimi Adesanya',
  department: 'Law',
  cgpa: 3.2,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866cd'),
      name: 'Prof. Taiwo Oladele',
      dept: 'Law',
      courses_taught: [
        'LAW401',
        'LAW301',
        'LAW201'
      ],
      rank: 'Professor'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866c6'),
  student_name: 'Nkechi Onyeka',
  department: 'Medicine',
  cgpa: 3.9,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866ca'),
      name: 'Prof. Ngozi Chukwu',
      dept: 'Medicine',
      courses_taught: [
        'MED501',
        'MED401',
        'MED201'
      ],
      rank: 'Professor'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866c7'),
  student_name: 'Ahmed Lawal',
  department: 'Accounting',
  cgpa: 1.8,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866cc'),
      name: 'Dr. Funke Abiodun',
      dept: 'Accounting',
      courses_taught: [
        'ACC401',
        'ACC301',
        'ACC201'
      ],
      rank: 'Senior Lecturer'
    }
  ]
}
{
  _id: ObjectId('6a2404901e50694594d866c8'),
  student_name: 'Stella Okoro',
  department: 'Electrical Engineering',
  cgpa: 4.4,
  departmentLecturer: [
    {
      _id: ObjectId('6a2405e21e50694594d866cb'),
      name: 'Dr. Musa Ibrahim',
      dept: 'Electrical Engineering',
      courses_taught: [
        'EEE401',
        'EEE301',
        'EEE201'
      ],
      rank: 'Lecturer I'
    }
  ]
}
db.results.aggregate([
  {
    $addFields: {
      standing: {
        $switch: {
          branches: [
            { case: { $gte: ["$cgpa", 4.5] }, then: "First Class" },
            { case: { $gte: ["$cgpa", 3.5] }, then: "Second Class Upper" },
            { case: { $gte: ["$cgpa", 2.4] }, then: "Second Class Lower" },
            { case: { $gte: ["$cgpa", 1.5] }, then: "Third Class" }
          ],
          default: "Pass"
        }
      }
    }
  },
  {
    $facet: {
      byDepartment: [
        { $group: { _id: "$department", count: { $sum: 1 }, avgCGPA: { $avg: "$cgpa" } } },
        { $sort: { count: -1 } }
      ],
      byStanding: [
        { $group: { _id: "$standing", count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ],
      top3Students: [
        { $sort: { cgpa: -1 } },
        { $limit: 3 },
        { $project: { student_name: 1, department: 1, cgpa: 1 } }
      ],
      genderDistribution: [
        { $group: { _id: "$gender", count: { $sum: 1 } } }
      ]
    }
  }
]);
{
      _id: 'Law',
      count: 3,
      avgCGPA: 3.1
    }
  ],
  byStanding: [
    {
      _id: 'Second Class Upper',
      count: 8
    },
    {
      _id: 'Second Class Lower',
      count: 5
    },
    {
      _id: 'First Class',
      count: 5
    },
    {
      _id: 'Third Class',
      count: 2
    }
  ],
  top3Students: [
    {
      _id: ObjectId('6a2404901e50694594d866c0'),
      student_name: 'Amaka Igwe',
      department: 'Computer Science',
      cgpa: 4.9
    },
    {
      _id: ObjectId('6a2404901e50694594d866c4'),
      student_name: 'Zainab Abdullahi',
      department: 'Computer Science',
      cgpa: 4.85
    },
    {
      _id: ObjectId('6a2404901e50694594d866b8'),
      student_name: 'Ngozi Eze',
      department: 'Medicine',
      cgpa: 4.8
    }
  ],
  genderDistribution: [
    {
      _id: 'Male',
      count: 10
    },
    {
      _id: 'Female',
      count: 10
    }
  ]
}
db.results.aggregate([
  {
    $addFields: {
      standing: {
        $switch: {
          branches: [
            { case: { $gte: ["$cgpa", 4.5] }, then: "First Class" },
            { case: { $gte: ["$cgpa", 3.5] }, then: "Second Class Upper" },
            { case: { $gte: ["$cgpa", 2.4] }, then: "Second Class Lower" },
            { case: { $gte: ["$cgpa", 1.5] }, then: "Third Class" }
          ],
          default: "Pass"
        }
      }
    }
  },
  { $group: { _id: "$department", totalStudents: { $sum: 1 }, averageCGPA: { $avg: "$cgpa" }, highestCGPA: { $max: "$cgpa" }, lowestCGPA: { $min: "$cgpa" }, activeStudents: { $sum: { $cond: [ { $eq: ["$active", true] }, 1, 0 ] } } } },
  { $sort: { averageCGPA: -1 } },
  { $out: "dept_academic_summary" }
]);
db.results.aggregate([
  {
    $addFields: {
      standing: {
        $switch: {
          branches: [
            { case: { $gte: ["$cgpa", 4.5] }, then: "First Class" },
            { case: { $gte: ["$cgpa", 3.5] }, then: "Second Class Upper" },
            { case: { $gte: ["$cgpa", 2.4] }, then: "Second Class Lower" },
            { case: { $gte: ["$cgpa", 1.5] }, then: "Third Class" }
          ],
          default: "Pass"
        }
      }
    }
  },
  { $group: { _id: "$department", totalStudents: { $sum: 1 }, averageCGPA: { $avg: "$cgpa" }, highestCGPA: { $max: "$cgpa" }, lowestCGPA: { $min: "$cgpa" }, activeStudents: { $sum: { $cond: [ { $eq: ["$active", true] }, 1, 0 ] } } } },
  { $sort: { averageCGPA: -1 } },
  { $out: "dept_academic_summary" }
]);
db.dept_academic_summary.find();
{
  _id: 'Computer Science',
  totalStudents: 5,
  averageCGPA: 4.41,
  highestCGPA: 4.9,
  lowestCGPA: 3.4,
  activeStudents: 5
}
{
  _id: 'Medicine',
  totalStudents: 4,
  averageCGPA: 3.875,
  highestCGPA: 4.8,
  lowestCGPA: 3.3,
  activeStudents: 4
}
{
  _id: 'Electrical Engineering',
  totalStudents: 4,
  averageCGPA: 3.85,
  highestCGPA: 4.6,
  lowestCGPA: 2.8,
  activeStudents: 4
}
{
  _id: 'Law',
  totalStudents: 3,
  averageCGPA: 3.1,
  highestCGPA: 4,
  lowestCGPA: 2.1,
  activeStudents: 2
}
{
  _id: 'Accounting',
  totalStudents: 4,
  averageCGPA: 3.05,
  highestCGPA: 4.1,
  lowestCGPA: 1.8,
  activeStudents: 3
}
academic_db


