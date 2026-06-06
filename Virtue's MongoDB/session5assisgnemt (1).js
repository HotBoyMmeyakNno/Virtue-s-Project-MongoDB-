use Aptech
switched to db Aptech
use Admin
switched to db Admin
db.createUser({ user: "campus_student_app", pwd: "student123", roles: [ { role: "read", db: "campus_db" } ] });
{ ok: 1 }
db.createUser({ user: "campus_staff_app", pwd: "staff123", roles: [ { role: "readWrite", db: "campus_db" } ] });

db.createUser({ user: "campus_dba", pwd: "dba123", roles: [ { role: "dbOwner", db: "campus_db" } ] });

db.createUser({ user: "campus_backup", pwd: "backup123", roles: [ { role: "backup", db: "admin" } ] });
{ ok: 1 }
db.getUsers();
{
  users: [
    {
      _id: 'Admin.campus_backup',
      userId: UUID('a6e937f2-ad87-49da-81c6-3f8877113ee0'),
      user: 'campus_backup',
      db: 'Admin',
      roles: [ { role: 'backup', db: 'admin' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    },
    {
      _id: 'Admin.campus_dba',
      userId: UUID('bf14b341-631b-4f4f-a5f2-4980e9f5dfdc'),
      user: 'campus_dba',
      db: 'Admin',
      roles: [ { role: 'dbOwner', db: 'campus_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    },
    {
      _id: 'Admin.campus_staff_app',
      userId: UUID('9b83392b-5f0b-4395-84c0-6cdff35b3441'),
      user: 'campus_staff_app',
      db: 'Admin',
      roles: [ { role: 'readWrite', db: 'campus_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    },
    {
      _id: 'Admin.campus_student_app',
      userId: UUID('1500cad1-f76d-4d24-b7dc-9e1e2c03744b'),
      user: 'campus_student_app',
      db: 'Admin',
      roles: [ { role: 'read', db: 'campus_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    }
  ],
  ok: 1
}
db.grantRolesToUser("campus_student_app", [ { role: "readWrite", db: "reports_db" } ]);
{ ok: 1 }
db.changeUserPassword("campus_backup", "newbackup456");
{ ok: 1 }
db.revokeRolesFromUser("campus_student_app", [ { role: "readWrite", db: "reports_db" } ]);
{ ok: 1 }
db.getUsers();
{
  users: [
    {
      _id: 'Admin.campus_backup',
      userId: UUID('a6e937f2-ad87-49da-81c6-3f8877113ee0'),
      user: 'campus_backup',
      db: 'Admin',
      roles: [ { role: 'backup', db: 'admin' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    },
    {
      _id: 'Admin.campus_dba',
      userId: UUID('bf14b341-631b-4f4f-a5f2-4980e9f5dfdc'),
      user: 'campus_dba',
      db: 'Admin',
      roles: [ { role: 'dbOwner', db: 'campus_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    },
    {
      _id: 'Admin.campus_staff_app',
      userId: UUID('9b83392b-5f0b-4395-84c0-6cdff35b3441'),
      user: 'campus_staff_app',
      db: 'Admin',
      roles: [ { role: 'readWrite', db: 'campus_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    },
    {
      _id: 'Admin.campus_student_app',
      userId: UUID('1500cad1-f76d-4d24-b7dc-9e1e2c03744b'),
      user: 'campus_student_app',
      db: 'Admin',
      roles: [ { role: 'read', db: 'campus_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    }
  ],
  ok: 1
}
db.dropUser("campus_backup");
{ ok: 1 }
db.getUsers();
{
  users: [
    {
      _id: 'Admin.campus_dba',
      userId: UUID('bf14b341-631b-4f4f-a5f2-4980e9f5dfdc'),
      user: 'campus_dba',
      db: 'Admin',
      roles: [ { role: 'dbOwner', db: 'campus_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    },
    {
      _id: 'Admin.campus_staff_app',
      userId: UUID('9b83392b-5f0b-4395-84c0-6cdff35b3441'),
      user: 'campus_staff_app',
      db: 'Admin',
      roles: [ { role: 'readWrite', db: 'campus_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    },
    {
      _id: 'Admin.campus_student_app',
      userId: UUID('1500cad1-f76d-4d24-b7dc-9e1e2c03744b'),
      user: 'campus_student_app',
      db: 'Admin',
      roles: [ { role: 'read', db: 'campus_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    }
  ],
  ok: 1
}
use campus_db
switched to db campus_db
db.createCollection("facilities");
{ ok: 1 }
db.runCommand({
  insert: "facilities",
  documents: [
    { name: "Main Library", type: "Library", block: "Block A", capacity: 500, staff_count: 20, annual_budget: 5000000, open_24h: false, rating: 4.8 },
    { name: "Science Lab 1", type: "Lab", block: "Block B", capacity: 80, staff_count: 10, annual_budget: 3000000, open_24h: false, rating: 4.2 },
    { name: "Student Clinic", type: "Clinic", block: "Block C", capacity: 50, staff_count: 15, annual_budget: 2500000, open_24h: true, rating: 3.9 },
    { name: "Main Cafeteria", type: "Cafeteria", block: "Block D", capacity: 300, staff_count: 25, annual_budget: 4000000, open_24h: false, rating: 3.5 },
    { name: "Engineering Lab", type: "Lab", block: "Block E", capacity: 60, staff_count: 8, annual_budget: 2800000, open_24h: false, rating: 4.0 },
    { name: "Sports Hall", type: "Hall", block: "Block F", capacity: 1000, staff_count: 12, annual_budget: 3500000, open_24h: false, rating: 4.5 },
    { name: "Security Post A", type: "Security", block: "Main Gate", capacity: 10, staff_count: 30, annual_budget: 1500000, open_24h: true, rating: 3.8 },
    { name: "Computer Lab", type: "Lab", block: "Block G", capacity: 100, staff_count: 6, annual_budget: 2000000, open_24h: false, rating: 4.3 },
    { name: "Staff Cafeteria", type: "Cafeteria", block: "Block H", capacity: 150, staff_count: 18, annual_budget: 2200000, open_24h: false, rating: 2.8 },
    { name: "Medical Lab", type: "Lab", block: "Block I", capacity: 40, staff_count: 7, annual_budget: 1800000, open_24h: false, rating: 4.1 }
  ]
});
{ n: 10, ok: 1 }
db.runCommand({
  update: "facilities",
  updates: [
    { q: { type: "Lab" }, u: { $mul: { annual_budget: 1.20 } }, multi: true },
    { q: { name: "Student Clinic" }, u: { $set: { rating: 4.5 } }, multi: false }
  ]
});
{ n: 5, nModified: 5, ok: 1 }
db.runCommand({
  delete: "facilities",
  deletes: [
    { q: { rating: { $lt: 3.0 } }, limit: 0 }
  ]
});
{ n: 1, ok: 1 }
db.facilities.findAndModify({
  query: {},
  sort: { rating: 1 },
  update: { $inc: { rating: 0.5 } },
  new: true
});
{
  _id: ObjectId('6a24076305c2490d99c497f4'),
  name: 'Main Cafeteria',
  type: 'Cafeteria',
  block: 'Block D',
  capacity: 300,
  staff_count: 25,
  annual_budget: 4000000,
  open_24h: false,
  rating: 4
}
db.facilities.bulkWrite([
  {
    insertOne: {
      document: { name: "New Research Lab", type: "Lab", block: "Block J", capacity: 70, staff_count: 9, annual_budget: 2600000, open_24h: false, rating: 4.4 }
    }
  },
  {
    updateOne: {
      filter: { name: "Main Library" },
      update: { $set: { open_24h: true } }
    }
  },
  {
    updateMany: {
      filter: { type: "Cafeteria" },
      update: { $inc: { staff_count: 2 } }
    }
  },
  {
    replaceOne: {
      filter: { name: "Security Post A" },
      replacement: { name: "Security Post A", type: "Security", block: "Main Gate", capacity: 15, staff_count: 35, annual_budget: 1800000, open_24h: true, rating: 4.0 }
    }
  },
  {
    deleteOne: {
      filter: { name: "Staff Cafeteria" }
    }
  }
]);
{
  acknowledged: true,
  insertedCount: 1,
  insertedIds: {
    '0': ObjectId('6a2407b7479304dea1bf20d4')
  },
  matchedCount: 3,
  modifiedCount: 3,
  deletedCount: 0,
  upsertedCount: 0,
  upsertedIds: {}
}
db.facilities.updateOne({ name: "Main Library" }, { $set: { location: { type: "Point", coordinates: [3.3965, 6.5158] } } });
db.facilities.updateOne({ name: "Science Lab 1" }, { $set: { location: { type: "Point", coordinates: [3.3970, 6.5162] } } });
db.facilities.updateOne({ name: "Student Clinic" }, { $set: { location: { type: "Point", coordinates: [3.3975, 6.5155] } } });
db.facilities.updateOne({ name: "Main Cafeteria" }, { $set: { location: { type: "Point", coordinates: [3.3960, 6.5150] } } });
db.facilities.updateOne({ name: "Engineering Lab" }, { $set: { location: { type: "Point", coordinates: [3.3980, 6.5165] } } });
db.facilities.updateOne({ name: "Sports Hall" }, { $set: { location: { type: "Point", coordinates: [3.3955, 6.5145] } } });
db.facilities.updateOne({ name: "Security Post A" }, { $set: { location: { type: "Point", coordinates: [3.3950, 6.5140] } } });
db.facilities.updateOne({ name: "Computer Lab" }, { $set: { location: { type: "Point", coordinates: [3.3985, 6.5168] } } });
db.facilities.updateOne({ name: "Medical Lab" }, { $set: { location: { type: "Point", coordinates: [3.3990, 6.5170] } } });
db.facilities.updateOne({ name: "New Research Lab" }, { $set: { location: { type: "Point", coordinates: [3.3995, 6.5172] } } });
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.facilities.createIndex({ location: "2dsphere" });
location_2dsphere
db.facilities.find({
  location: {
    $near: {
      $geometry: { type: "Point", coordinates: [3.3950, 6.5140] },
      $maxDistance: 500
    }
  }
});
{
  _id: ObjectId('6a24076305c2490d99c497f7'),
  name: 'Security Post A',
  type: 'Security',
  block: 'Main Gate',
  capacity: 15,
  staff_count: 35,
  annual_budget: 1800000,
  open_24h: true,
  rating: 4,
  location: {
    type: 'Point',
    coordinates: [
      3.395,
      6.514
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f6'),
  name: 'Sports Hall',
  type: 'Hall',
  block: 'Block F',
  capacity: 1000,
  staff_count: 12,
  annual_budget: 3500000,
  open_24h: false,
  rating: 4.5,
  location: {
    type: 'Point',
    coordinates: [
      3.3955,
      6.5145
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f4'),
  name: 'Main Cafeteria',
  type: 'Cafeteria',
  block: 'Block D',
  capacity: 300,
  staff_count: 27,
  annual_budget: 4000000,
  open_24h: false,
  rating: 4,
  location: {
    type: 'Point',
    coordinates: [
      3.396,
      6.515
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f1'),
  name: 'Main Library',
  type: 'Library',
  block: 'Block A',
  capacity: 500,
  staff_count: 20,
  annual_budget: 5000000,
  open_24h: true,
  rating: 4.8,
  location: {
    type: 'Point',
    coordinates: [
      3.3965,
      6.5158
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f3'),
  name: 'Student Clinic',
  type: 'Clinic',
  block: 'Block C',
  capacity: 50,
  staff_count: 15,
  annual_budget: 2500000,
  open_24h: true,
  rating: 4.5,
  location: {
    type: 'Point',
    coordinates: [
      3.3975,
      6.5155
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f2'),
  name: 'Science Lab 1',
  type: 'Lab',
  block: 'Block B',
  capacity: 80,
  staff_count: 10,
  annual_budget: 3600000,
  open_24h: false,
  rating: 4.2,
  location: {
    type: 'Point',
    coordinates: [
      3.397,
      6.5162
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f5'),
  name: 'Engineering Lab',
  type: 'Lab',
  block: 'Block E',
  capacity: 60,
  staff_count: 8,
  annual_budget: 3360000,
  open_24h: false,
  rating: 4,
  location: {
    type: 'Point',
    coordinates: [
      3.398,
      6.5165
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f8'),
  name: 'Computer Lab',
  type: 'Lab',
  block: 'Block G',
  capacity: 100,
  staff_count: 6,
  annual_budget: 2400000,
  open_24h: false,
  rating: 4.3,
  location: {
    type: 'Point',
    coordinates: [
      3.3985,
      6.5168
    ]
  }
}
db.facilities.find({
  location: {
    $near: {
      $geometry: { type: "Point", coordinates: [3.3950, 6.5140] },
      $minDistance: 200,
      $maxDistance: 1000
    }
  }
});
{
  _id: ObjectId('6a24076305c2490d99c497f1'),
  name: 'Main Library',
  type: 'Library',
  block: 'Block A',
  capacity: 500,
  staff_count: 20,
  annual_budget: 5000000,
  open_24h: true,
  rating: 4.8,
  location: {
    type: 'Point',
    coordinates: [
      3.3965,
      6.5158
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f3'),
  name: 'Student Clinic',
  type: 'Clinic',
  block: 'Block C',
  capacity: 50,
  staff_count: 15,
  annual_budget: 2500000,
  open_24h: true,
  rating: 4.5,
  location: {
    type: 'Point',
    coordinates: [
      3.3975,
      6.5155
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f2'),
  name: 'Science Lab 1',
  type: 'Lab',
  block: 'Block B',
  capacity: 80,
  staff_count: 10,
  annual_budget: 3600000,
  open_24h: false,
  rating: 4.2,
  location: {
    type: 'Point',
    coordinates: [
      3.397,
      6.5162
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f5'),
  name: 'Engineering Lab',
  type: 'Lab',
  block: 'Block E',
  capacity: 60,
  staff_count: 8,
  annual_budget: 3360000,
  open_24h: false,
  rating: 4,
  location: {
    type: 'Point',
    coordinates: [
      3.398,
      6.5165
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f8'),
  name: 'Computer Lab',
  type: 'Lab',
  block: 'Block G',
  capacity: 100,
  staff_count: 6,
  annual_budget: 2400000,
  open_24h: false,
  rating: 4.3,
  location: {
    type: 'Point',
    coordinates: [
      3.3985,
      6.5168
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497fa'),
  name: 'Medical Lab',
  type: 'Lab',
  block: 'Block I',
  capacity: 40,
  staff_count: 7,
  annual_budget: 2160000,
  open_24h: false,
  rating: 4.1,
  location: {
    type: 'Point',
    coordinates: [
      3.399,
      6.517
    ]
  }
}
{
  _id: ObjectId('6a2407b7479304dea1bf20d4'),
  name: 'New Research Lab',
  type: 'Lab',
  block: 'Block J',
  capacity: 70,
  staff_count: 9,
  annual_budget: 2600000,
  open_24h: false,
  rating: 4.4,
  location: {
    type: 'Point',
    coordinates: [
      3.3995,
      6.5172
    ]
  }
}
db.facilities.find({
  location: {
    $geoWithin: {
      $box: [ [3.3945, 6.5135], [3.4000, 6.5180] ]
    }
  }
});
{
  _id: ObjectId('6a24076305c2490d99c497f1'),
  name: 'Main Library',
  type: 'Library',
  block: 'Block A',
  capacity: 500,
  staff_count: 20,
  annual_budget: 5000000,
  open_24h: true,
  rating: 4.8,
  location: {
    type: 'Point',
    coordinates: [
      3.3965,
      6.5158
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f2'),
  name: 'Science Lab 1',
  type: 'Lab',
  block: 'Block B',
  capacity: 80,
  staff_count: 10,
  annual_budget: 3600000,
  open_24h: false,
  rating: 4.2,
  location: {
    type: 'Point',
    coordinates: [
      3.397,
      6.5162
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f3'),
  name: 'Student Clinic',
  type: 'Clinic',
  block: 'Block C',
  capacity: 50,
  staff_count: 15,
  annual_budget: 2500000,
  open_24h: true,
  rating: 4.5,
  location: {
    type: 'Point',
    coordinates: [
      3.3975,
      6.5155
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f4'),
  name: 'Main Cafeteria',
  type: 'Cafeteria',
  block: 'Block D',
  capacity: 300,
  staff_count: 27,
  annual_budget: 4000000,
  open_24h: false,
  rating: 4,
  location: {
    type: 'Point',
    coordinates: [
      3.396,
      6.515
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f5'),
  name: 'Engineering Lab',
  type: 'Lab',
  block: 'Block E',
  capacity: 60,
  staff_count: 8,
  annual_budget: 3360000,
  open_24h: false,
  rating: 4,
  location: {
    type: 'Point',
    coordinates: [
      3.398,
      6.5165
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f6'),
  name: 'Sports Hall',
  type: 'Hall',
  block: 'Block F',
  capacity: 1000,
  staff_count: 12,
  annual_budget: 3500000,
  open_24h: false,
  rating: 4.5,
  location: {
    type: 'Point',
    coordinates: [
      3.3955,
      6.5145
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f7'),
  name: 'Security Post A',
  type: 'Security',
  block: 'Main Gate',
  capacity: 15,
  staff_count: 35,
  annual_budget: 1800000,
  open_24h: true,
  rating: 4,
  location: {
    type: 'Point',
    coordinates: [
      3.395,
      6.514
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497f8'),
  name: 'Computer Lab',
  type: 'Lab',
  block: 'Block G',
  capacity: 100,
  staff_count: 6,
  annual_budget: 2400000,
  open_24h: false,
  rating: 4.3,
  location: {
    type: 'Point',
    coordinates: [
      3.3985,
      6.5168
    ]
  }
}
{
  _id: ObjectId('6a24076305c2490d99c497fa'),
  name: 'Medical Lab',
  type: 'Lab',
  block: 'Block I',
  capacity: 40,
  staff_count: 7,
  annual_budget: 2160000,
  open_24h: false,
  rating: 4.1,
  location: {
    type: 'Point',
    coordinates: [
      3.399,
      6.517
    ]
  }
}
{
  _id: ObjectId('6a2407b7479304dea1bf20d4'),
  name: 'New Research Lab',
  type: 'Lab',
  block: 'Block J',
  capacity: 70,
  staff_count: 9,
  annual_budget: 2600000,
  open_24h: false,
  rating: 4.4,
  location: {
    type: 'Point',
    coordinates: [
      3.3995,
      6.5172
    ]
  }
}
db.facilities.aggregate([
  {
    $geoNear: {
      near: { type: "Point", coordinates: [3.3960, 6.5150] },
      distanceField: "distanceInMetres",
      spherical: true,
      limit: 5
    }
  },
  { $project: { name: 1, type: 1, distanceInMetres: 1, _id: 0 } }
]);
MongoServerError[Location50858]: $geoNear no longer supports the 'limit' parameter. Use a $limit stage instead.
db.facilities.aggregate([
  {
    $limit: {
      near: { type: "Point", coordinates: [3.3960, 6.5150] },
      distanceField: "distanceInMetres",
      spherical: true,
      limit: 5
    }
  },
  { $project: { name: 1, type: 1, distanceInMetres: 1, _id: 0 } }
]);
MongoServerError[Location5107201]: invalid argument to $limit stage: Expected a number in: $limit: { near: { type: "Point", coordinates: [ 3.396, 6.515 ] }, distanceField: "distanceInMetres", spherical: true, limit: 5 }
db.facilities.aggregate([
  {
    $limit: { near: { type: "Point", coordinates: [3.3960, 6.5150] },
      distanceField: "distanceInMetres",
      spherical: true,
      limit: 5
    }
  },
  { $project: { name: 1, type: 1, distanceInMetres: 1, _id: 0 } }
]);
MongoServerError[Location5107201]: invalid argument to $limit stage: Expected a number in: $limit: { near: { type: "Point", coordinates: [ 3.396, 6.515 ] }, distanceField: "distanceInMetres", spherical: true, limit: 5 }
db.runCommand({
  aggregate: "facilities",
  pipeline: [
    { $group: { _id: "$type", totalBudget: { $sum: "$annual_budget" }, averageRating: { $avg: "$rating" }, facilityCount: { $sum: 1 } } },
    { $sort: { totalBudget: -1 } }
  ],
  cursor: {},
  allowDiskUse: true,
  comment: "Budget analysis per facility type"
});
{
    firstBatch: [
      {
        _id: 'Lab',
        totalBudget: 14120000,
        averageRating: 4.2,
        facilityCount: 5
      },
      {
        _id: 'Library',
        totalBudget: 5000000,
        averageRating: 4.8,
        facilityCount: 1
      },
      {
        _id: 'Cafeteria',
        totalBudget: 4000000,
        averageRating: 4,
        facilityCount: 1
      },
      {
        _id: 'Hall',
        totalBudget: 3500000,
        averageRating: 4.5,
        facilityCount: 1
      },
      {
        _id: 'Clinic',
        totalBudget: 2500000,
        averageRating: 4.5,
        facilityCount: 1
      },
      {
        _id: 'Security',
        totalBudget: 1800000,
        averageRating: 4,
        facilityCount: 1
      }
    ],
    id: Long('0'),
    ns: 'campus_db.facilities'
  },
  ok: 1
}
db.facilities.find({ type: "Lab" }).explain("executionStats");
{
      },
      direction: 'forward'
    },
    rejectedPlans: []
  },
  executionStats: {
    executionSuccess: true,
    nReturned: 5,
    executionTimeMillis: 3,
    totalKeysExamined: 0,
    totalDocsExamined: 10,
    executionStages: {
      isCached: false,
      stage: 'COLLSCAN',
      filter: {
        type: {
          '$eq': 'Lab'
        }
      },
      nReturned: 5,
      executionTimeMillisEstimate: 0,
      works: 11,
      advanced: 5,
      needTime: 5,
      needYield: 0,
      saveState: 0,
      restoreState: 0,
      isEOF: 1,
      direction: 'forward',
      docsExamined: 10
    }
  },
  queryShapeHash: '71617703B192076BCBDD12BCCFA6955E06C7AE6E1D5D89ECEC20EF385768B0EA',
  command: {
    find: 'facilities',
    filter: {
      type: 'Lab'
    },
    '$db': 'campus_db'
  },
  serverInfo: {
    host: 'Requiem',
    port: 27017,
    version: '8.0.9',
    gitVersion: 'f882ef816d531ecfbb593843e4c554fda90ca416'
  },
  serverParameters: {
    internalQueryFacetBufferSizeBytes: 104857600,
    internalQueryFacetMaxOutputDocSizeBytes: 104857600,
    internalLookupStageIntermediateDocumentMaxSizeBytes: 104857600,
    internalDocumentSourceGroupMaxMemoryBytes: 104857600,
    internalQueryMaxBlockingSortMemoryUsageBytes: 104857600,
    internalQueryProhibitBlockingMergeOnMongoS: 0,
    internalQueryMaxAddToSetBytes: 104857600,
    internalDocumentSourceSetWindowFieldsMaxMemoryBytes: 104857600,
    internalQueryFrameworkControl: 'trySbeRestricted',
    internalQueryPlannerIgnoreIndexWithCollationForRegex: 1
  },
  ok: 1
}
db.facilities.createIndex({ type: 1 });
type_1
db.facilities.find({ type: "Lab" }).explain("executionStats");
{
        },
        indexName: 'type_1',
        isMultiKey: false,
        multiKeyPaths: {
          type: []
        },
        isUnique: false,
        isSparse: false,
        isPartial: false,
        indexVersion: 2,
        direction: 'forward',
        indexBounds: {
          type: [
            '["Lab", "Lab"]'
          ]
        },
        keysExamined: 5,
        seeks: 1,
        dupsTested: 0,
        dupsDropped: 0
      }
    }
  },
  queryShapeHash: '71617703B192076BCBDD12BCCFA6955E06C7AE6E1D5D89ECEC20EF385768B0EA',
  command: {
    find: 'facilities',
    filter: {
      type: 'Lab'
    },
    '$db': 'campus_db'
  },
  serverInfo: {
    host: 'Requiem',
    port: 27017,
    version: '8.0.9',
    gitVersion: 'f882ef816d531ecfbb593843e4c554fda90ca416'
  },
  serverParameters: {
    internalQueryFacetBufferSizeBytes: 104857600,
    internalQueryFacetMaxOutputDocSizeBytes: 104857600,
    internalLookupStageIntermediateDocumentMaxSizeBytes: 104857600,
    internalDocumentSourceGroupMaxMemoryBytes: 104857600,
    internalQueryMaxBlockingSortMemoryUsageBytes: 104857600,
    internalQueryProhibitBlockingMergeOnMongoS: 0,
    internalQueryMaxAddToSetBytes: 104857600,
    internalDocumentSourceSetWindowFieldsMaxMemoryBytes: 104857600,
    internalQueryFrameworkControl: 'trySbeRestricted',
    internalQueryPlannerIgnoreIndexWithCollationForRegex: 1
  },
  ok: 1
}
db.facilities.distinct("type");
[ 'Cafeteria', 'Clinic', 'Hall', 'Lab', 'Library', 'Security' ]
db.facilities.distinct("block");
[
  'Block A', 'Block B',
  'Block C', 'Block D',
  'Block E', 'Block F',
  'Block G', 'Block I',
  'Block J', 'Main Gate'
]
db.facilities.countDocuments({ type: "Lab" });
5
db.facilities.aggregate([
  { $group: { _id: "$type", count: { $sum: 1 } } },
  { $sort: { count: -1 } }
]);
{
  _id: 'Lab',
  count: 5
}
{
  _id: 'Security',
  count: 1
}
{
  _id: 'Clinic',
  count: 1
}
{
  _id: 'Hall',
  count: 1
}
{
  _id: 'Library',
  count: 1
}
{
  _id: 'Cafeteria',
  count: 1
}
db.runCommand({ collStats: "facilities", scale: 1024 });
{
        'pages written including an aggregated newest stop transaction ID': 0,
        'pages written including an aggregated newest transaction ID ': 0,
        'pages written including an aggregated oldest start timestamp ': 0,
        'pages written including an aggregated prepare': 0,
        'pages written including at least one prepare': 0,
        'pages written including at least one start durable timestamp': 0,
        'pages written including at least one start timestamp': 0,
        'pages written including at least one start transaction ID': 0,
        'pages written including at least one stop durable timestamp': 0,
        'pages written including at least one stop timestamp': 0,
        'pages written including at least one stop transaction ID': 0,
        'records written including a prepare': 0,
        'records written including a start durable timestamp': 0,
        'records written including a start timestamp': 0,
        'records written including a start transaction ID': 0,
        'records written including a stop durable timestamp': 0,
        'records written including a stop timestamp': 0,
        'records written including a stop transaction ID': 0
      },
      session: { 'object compaction': 0 },
      transaction: {
        'a reader raced with a prepared transaction commit and skipped an update or updates': 0,
        'number of times overflow removed value is read': 0,
        'race to read prepared update retry': 0,
        'rollback to stable history store keys that would have been swept in non-dryrun mode': 0,
        'rollback to stable history store records with stop timestamps older than newer records': 0,
        'rollback to stable inconsistent checkpoint': 0,
        'rollback to stable keys removed': 0,
        'rollback to stable keys restored': 0,
        'rollback to stable keys that would have been removed in non-dryrun mode': 0,
        'rollback to stable keys that would have been restored in non-dryrun mode': 0,
        'rollback to stable restored tombstones from history store': 0,
        'rollback to stable restored updates from history store': 0,
        'rollback to stable skipping delete rle': 0,
        'rollback to stable skipping stable rle': 0,
        'rollback to stable sweeping history store keys': 0,
        'rollback to stable tombstones from history store that would have been restored in non-dryrun mode': 0,
        'rollback to stable updates from history store that would have been restored in non-dryrun mode': 0,
        'rollback to stable updates removed from history store': 0,
        'rollback to stable updates that would have been removed from history store in non-dryrun mode': 0,
        'update conflicts': 0
      }
    }
  },
  indexBuilds: [],
  totalIndexSize: 76,
  indexSizes: { _id_: 36, location_2dsphere: 20, type_1: 20 },
  totalSize: 112,
  scaleFactor: 1024,
  ok: 1
}
campus_db
db.facilities.aggregate([
  {
    $limit: { near: { type: "Point", coordinates: [3.3960, 6.5150] },
      distanceField: "distanceInMetres",
      spherical: true,
      limit: 5
    }
  },
  { $project: { name: 1, type: 1, distanceInMetres: 1, _id: 0 } }
]);

