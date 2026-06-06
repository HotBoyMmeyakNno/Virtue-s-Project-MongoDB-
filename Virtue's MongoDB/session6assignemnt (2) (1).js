use Aptech
switched to db Aptech
use hospital_db
switched to db hospital_db
db.createCollection("patients");
db.createCollection("doctors");
db.createCollection("wards");
db.createCollection("prescriptions");
db.createCollection("appointments");
{ ok: 1 }
show collections
appointments
doctors
patients
prescriptions
wards
db.createCollection("event_log", {
  capped: true,
  size: 20971520,
  max: 2000
});
{ ok: 1 }
db.getCollectionNames();
[
  'prescriptions',
  'patients',
  'event_log',
  'doctors',
  'appointments',
  'wards'
]
db.patients.insertMany([
  { name: "Amara Osei", age: 45, gender: "Female", blood_type: "O+", diagnosis: "Malaria", ward: "Ward A", admitted: true, joined: new Date("2024-01-10") },
  { name: "Kwame Mensah", age: 32, gender: "Male", blood_type: "A+", diagnosis: "Typhoid", ward: "Ward B", admitted: true, joined: new Date("2024-02-05") },
  { name: "Esi Boateng", age: 60, gender: "Female", blood_type: "B-", diagnosis: "Hypertension", ward: "Ward C", admitted: false, joined: new Date("2024-01-20") },
  { name: "Kofi Asante", age: 28, gender: "Male", blood_type: "AB+", diagnosis: "Diabetes", ward: "Ward A", admitted: true, joined: new Date("2024-03-01") },
  { name: "Abena Darko", age: 52, gender: "Female", blood_type: "O-", diagnosis: "Malaria", ward: "Ward B", admitted: true, joined: new Date("2024-02-14") },
  { name: "Yaw Adjei", age: 19, gender: "Male", blood_type: "A-", diagnosis: "Appendicitis", ward: "Ward D", admitted: true, joined: new Date("2024-03-10") },
  { name: "Akosua Frimpong", age: 38, gender: "Female", blood_type: "B+", diagnosis: "Asthma", ward: "Ward C", admitted: false, joined: new Date("2024-01-30") },
  { name: "Nana Agyeman", age: 70, gender: "Male", blood_type: "O+", diagnosis: "Heart Disease", ward: "Ward A", admitted: true, joined: new Date("2024-02-20") }
]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a240afbd21dbf00061b2284'),
    '1': ObjectId('6a240afbd21dbf00061b2285'),
    '2': ObjectId('6a240afbd21dbf00061b2286'),
    '3': ObjectId('6a240afbd21dbf00061b2287'),
    '4': ObjectId('6a240afbd21dbf00061b2288'),
    '5': ObjectId('6a240afbd21dbf00061b2289'),
    '6': ObjectId('6a240afbd21dbf00061b228a'),
    '7': ObjectId('6a240afbd21dbf00061b228b')
  }
}
db.doctors.insertMany([
  { name: "Dr. Emmanuel Ofori", specialization: "Cardiology", years_exp: 15, available: true, rating: 4.8, patients_seen: 120 },
  { name: "Dr. Priscilla Quaye", specialization: "Neurology", years_exp: 10, available: true, rating: 4.5, patients_seen: 95 },
  { name: "Dr. Samuel Tetteh", specialization: "General Practice", years_exp: 8, available: false, rating: 4.2, patients_seen: 200 },
  { name: "Dr. Grace Amponsah", specialization: "Endocrinology", years_exp: 12, available: true, rating: 4.7, patients_seen: 140 },
  { name: "Dr. Kweku Mensah", specialization: "Surgery", years_exp: 20, available: false, rating: 4.9, patients_seen: 300 }
]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a240b08d21dbf00061b228c'),
    '1': ObjectId('6a240b08d21dbf00061b228d'),
    '2': ObjectId('6a240b08d21dbf00061b228e'),
    '3': ObjectId('6a240b08d21dbf00061b228f'),
    '4': ObjectId('6a240b08d21dbf00061b2290')
  }
}
db.wards.insertMany([
  { name: "Ward A", capacity: 30, current_occupancy: 22, floor: 1, type: "General" },
  { name: "Ward B", capacity: 20, current_occupancy: 15, floor: 2, type: "Pediatric" },
  { name: "Ward C", capacity: 15, current_occupancy: 8, floor: 3, type: "ICU" },
  { name: "Ward D", capacity: 25, current_occupancy: 18, floor: 1, type: "Surgical" }
]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a240b12d21dbf00061b2291'),
    '1': ObjectId('6a240b12d21dbf00061b2292'),
    '2': ObjectId('6a240b12d21dbf00061b2293'),
    '3': ObjectId('6a240b12d21dbf00061b2294')
  }
}
db.patients.find({ admitted: true }, { name: 1, diagnosis: 1, ward: 1, _id: 0 });
{
  name: 'Amara Osei',
  diagnosis: 'Malaria',
  ward: 'Ward A'
}
{
  name: 'Kwame Mensah',
  diagnosis: 'Typhoid',
  ward: 'Ward B'
}
{
  name: 'Kofi Asante',
  diagnosis: 'Diabetes',
  ward: 'Ward A'
}
{
  name: 'Abena Darko',
  diagnosis: 'Malaria',
  ward: 'Ward B'
}
{
  name: 'Yaw Adjei',
  diagnosis: 'Appendicitis',
  ward: 'Ward D'
}
{
  name: 'Nana Agyeman',
  diagnosis: 'Heart Disease',
  ward: 'Ward A'
}
db.doctors.findOne({ available: true }, { sort: { rating: -1 } });
{
  _id: ObjectId('6a240b08d21dbf00061b228c')
}
db.doctors.countDocuments({ available: true });
3
db.patients.distinct("blood_type");
[
  'A+',  'A-',
  'AB+', 'B+',
  'B-',  'O+',
  'O-'
]
db.patients.find({ admitted: true }).sort({ age: -1 }).limit(3);
{
  _id: ObjectId('6a240afbd21dbf00061b228b'),
  name: 'Nana Agyeman',
  age: 70,
  gender: 'Male',
  blood_type: 'O+',
  diagnosis: 'Heart Disease',
  ward: 'Ward A',
  admitted: true,
  joined: 2024-02-20T00:00:00.000Z
}
{
  _id: ObjectId('6a240afbd21dbf00061b2288'),
  name: 'Abena Darko',
  age: 52,
  gender: 'Female',
  blood_type: 'O-',
  diagnosis: 'Malaria',
  ward: 'Ward B',
  admitted: true,
  joined: 2024-02-14T00:00:00.000Z
}
{
  _id: ObjectId('6a240afbd21dbf00061b2284'),
  name: 'Amara Osei',
  age: 45,
  gender: 'Female',
  blood_type: 'O+',
  diagnosis: 'Malaria',
  ward: 'Ward A',
  admitted: true,
  joined: 2024-01-10T00:00:00.000Z
}
db.doctors.find().forEach(function(doc) {
  print("Doctor: " + doc.name + " — Specialization: " + doc.specialization);
});
Doctor: Dr. Emmanuel Ofori — Specialization: Cardiology
Doctor: Dr. Priscilla Quaye — Specialization: Neurology
Doctor: Dr. Samuel Tetteh — Specialization: General Practice
Doctor: Dr. Grace Amponsah — Specialization: Endocrinology
Doctor: Dr. Kweku Mensah — Specialization: Surgery
db.doctors.find().forEach(function(doc) {
  print("Doctor: " + doc.name + " — Specialization: " + doc.specialization);
});
Doctor: Dr. Emmanuel Ofori — Specialization: Cardiology
Doctor: Dr. Priscilla Quaye — Specialization: Neurology
Doctor: Dr. Samuel Tetteh — Specialization: General Practice
Doctor: Dr. Grace Amponsah — Specialization: Endocrinology
Doctor: Dr. Kweku Mensah — Specialization: Surgery
db.patients.updateOne(
  { name: "Esi Boateng" },
  { $set: { admitted: false, discharge_date: new Date() } }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.doctors.updateMany(
  { available: true },
  { $inc: { patients_seen: 1 } }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 3,
  modifiedCount: 3,
  upsertedCount: 0
}
db.wards.replaceOne(
  { name: "Ward D" },
  { name: "Ward D", capacity: 30, current_occupancy: 20, floor: 2, type: "Maternity" }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.patients.findOneAndUpdate(
  { diagnosis: "Malaria" },
  { $set: { priority: "high" } },
  { returnDocument: "after" }
);
{
  _id: ObjectId('6a240afbd21dbf00061b2284'),
  name: 'Amara Osei',
  age: 45,
  gender: 'Female',
  blood_type: 'O+',
  diagnosis: 'Malaria',
  ward: 'Ward A',
  admitted: true,
  joined: 2024-01-10T00:00:00.000Z,
  priority: 'high'
}
db.patients.deleteOne({ name: "Yaw Adjei" });
{
  acknowledged: true,
  deletedCount: 1
}
db.patients.bulkWrite([
  {
    insertOne: {
      document: { name: "Serwa Asante", age: 29, gender: "Female", blood_type: "A+", diagnosis: "Fever", ward: "Ward B", admitted: true, joined: new Date() }
    }
  },
  {
    updateOne: {
      filter: { name: "Kwame Mensah" },
      update: { $set: { diagnosis: "Typhoid Fever" } }
    }
  },
  {
    deleteOne: {
      filter: { name: "Akosua Frimpong" }
    }
  },
  {
    updateMany: {
      filter: { admitted: false },
      update: { $set: { status: "outpatient" } }
    }
  }
]);
{
  acknowledged: true,
  insertedCount: 1,
  insertedIds: {
    '0': ObjectId('6a240ba1d21dbf00061b2295')
  },
  matchedCount: 2,
  modifiedCount: 2,
  deletedCount: 1,
  upsertedCount: 0,
  upsertedIds: {}
}
db.patients.createIndex({ diagnosis: 1 });
diagnosis_1
db.doctors.createIndex({ specialization: 1, available: 1 });
specialization_1_available_1
db.patients.createIndex({ name: "text" });
name_text
db.patients.getIndexes();
[
  { v: 2, key: { _id: 1 }, name: '_id_' },
  { v: 2, key: { diagnosis: 1 }, name: 'diagnosis_1' },
  {
    v: 2,
    key: { _fts: 'text', _ftsx: 1 },
    name: 'name_text',
    weights: { name: 1 },
    default_language: 'english',
    language_override: 'language',
    textIndexVersion: 3
  }
]
db.doctors.getIndexes();
[
  { v: 2, key: { _id: 1 }, name: '_id_' },
  {
    v: 2,
    key: { specialization: 1, available: 1 },
    name: 'specialization_1_available_1'
  }
]
db.patients.find({ diagnosis: "Malaria" }).explain("executionStats");
{
        },
        indexName: 'diagnosis_1',
        isMultiKey: false,
        multiKeyPaths: {
          diagnosis: []
        },
        isUnique: false,
        isSparse: false,
        isPartial: false,
        indexVersion: 2,
        direction: 'forward',
        indexBounds: {
          diagnosis: [
            '["Malaria", "Malaria"]'
          ]
        },
        keysExamined: 2,
        seeks: 1,
        dupsTested: 0,
        dupsDropped: 0
      }
    }
  },
  queryShapeHash: '4C61FB3AC1FEA02A81491F00DC13019CCBFFC2AA38707D1C173699049E30410C',
  command: {
    find: 'patients',
    filter: {
      diagnosis: 'Malaria'
    },
    '$db': 'hospital_db'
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
db.patients.dropIndex({ diagnosis: 1 });
{ nIndexesWas: 3, ok: 1 }
db.patients.getIndexes();
[
  { v: 2, key: { _id: 1 }, name: '_id_' },
  {
    v: 2,
    key: { _fts: 'text', _ftsx: 1 },
    name: 'name_text',
    weights: { name: 1 },
    default_language: 'english',
    language_override: 'language',
    textIndexVersion: 3
  }
]
db.getName();
hospital_db
db.getCollectionNames();
[
  'prescriptions',
  'patients',
  'event_log',
  'doctors',
  'appointments',
  'wards'
]
db.stats(1024);
{
  db: 'hospital_db',
  collections: Long('6'),
  views: Long('0'),
  objects: Long('16'),
  avgObjSize: 145.5,
  dataSize: 2.2734375,
  storageSize: 120,
  indexes: Long('8'),
  indexSize: 128,
  totalSize: 248,
  scaleFactor: Long('1024'),
  fsUsedSize: 226385840,
  fsTotalSize: 248760316,
  ok: 1
}
db.createCollection("temp_data");
{ ok: 1 }
db.temp_data.drop();
true
db.serverStatus().connections;
{
  current: 39,
  available: 999961,
  totalCreated: 51,
  rejected: 0,
  active: 7,
  threaded: 39,
  exhaustIsMaster: Long('0'),
  exhaustHello: Long('6'),
  awaitingTopologyChanges: Long('6'),
  loadBalanced: Long('0')
}
db.printCollectionStats();
prescriptions
{
      'records written including a stop transaction ID': 0
    },
    session: {
      'object compaction': 0
    },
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
  },
  sharded: false,
  size: 0,
  count: 0,
  numOrphanDocs: 0,
  storageSize: 4096,
  totalIndexSize: 4096,
  totalSize: 8192,
  indexSizes: {
    _id_: 4096
  },
  avgObjSize: 0,
  ns: 'hospital_db.prescriptions',
  nindexes: 1,
  scaleFactor: 1
}
patients
{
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
    session: {
      'object compaction': 0
    },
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
  },
  sharded: false,
  size: 1185,
  count: 7,
  numOrphanDocs: 0,
  storageSize: 36864,
  totalIndexSize: 57344,
  totalSize: 94208,
  indexSizes: {
    _id_: 36864,
    name_text: 20480
  },
  avgObjSize: 169,
  ns: 'hospital_db.patients',
  nindexes: 2,
  scaleFactor: 1
}
event_log
{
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
    session: {
      'object compaction': 0
    },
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
  },
  sharded: false,
  size: 0,
  count: 0,
  numOrphanDocs: 0,
  storageSize: 4096,
  totalIndexSize: 4096,
  totalSize: 8192,
  indexSizes: {
    _id_: 4096
  },
  avgObjSize: 0,
  maxSize: 20971520,
  ns: 'hospital_db.event_log',
  nindexes: 1,
  scaleFactor: 1
}
doctors
{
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
    session: {
      'object compaction': 0
    },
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
  },
  sharded: false,
  size: 723,
  count: 5,
  numOrphanDocs: 0,
  storageSize: 36864,
  totalIndexSize: 40960,
  totalSize: 77824,
  indexSizes: {
    _id_: 20480,
    specialization_1_available_1: 20480
  },
  avgObjSize: 144,
  ns: 'hospital_db.doctors',
  nindexes: 2,
  scaleFactor: 1
}
appointments
{
      'records written including a prepare': 0,
      'records written including a start durable timestamp': 0,
      'records written including a start timestamp': 0,
      'records written including a start transaction ID': 0,
      'records written including a stop durable timestamp': 0,
      'records written including a stop timestamp': 0,
      'records written including a stop transaction ID': 0
    },
    session: {
      'object compaction': 0
    },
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
  },
  sharded: false,
  size: 0,
  count: 0,
  numOrphanDocs: 0,
  storageSize: 4096,
  totalIndexSize: 4096,
  totalSize: 8192,
  indexSizes: {
    _id_: 4096
  },
  avgObjSize: 0,
  ns: 'hospital_db.appointments',
  nindexes: 1,
  scaleFactor: 1
}
wards
{
      'records written including a stop durable timestamp': 0,
      'records written including a stop timestamp': 0,
      'records written including a stop transaction ID': 0
    },
    session: {
      'object compaction': 0
    },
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
  },
  sharded: false,
  size: 420,
  count: 4,
  numOrphanDocs: 0,
  storageSize: 36864,
  totalIndexSize: 20480,
  totalSize: 57344,
  indexSizes: {
    _id_: 20480
  },
  avgObjSize: 105,
  ns: 'hospital_db.wards',
  nindexes: 1,
  scaleFactor: 1
}
use Admin
switched to db Admin
db.createUser({ user: "patient_app", pwd: "patient123", roles: [ { role: "read", db: "hospital_db" } ] });

db.createUser({ user: "nurse_app", pwd: "nurse123", roles: [ { role: "readWrite", db: "hospital_db" } ] });

db.createUser({ user: "hospital_admin", pwd: "admin123", roles: [ { role: "dbOwner", db: "hospital_db" } ] });

{ ok: 1 }
db.getUsers();
{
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
    },
    {
      _id: 'Admin.hospital_admin',
      userId: UUID('41900244-d406-417c-a3be-49b6e78f6369'),
      user: 'hospital_admin',
      db: 'Admin',
      roles: [ { role: 'dbOwner', db: 'hospital_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    },
    {
      _id: 'Admin.nurse_app',
      userId: UUID('563fe82c-5b47-49b7-9260-21367aa826de'),
      user: 'nurse_app',
      db: 'Admin',
      roles: [ { role: 'readWrite', db: 'hospital_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    },
    {
      _id: 'Admin.patient_app',
      userId: UUID('c7491b66-7437-44da-8757-410128eb115a'),
      user: 'patient_app',
      db: 'Admin',
      roles: [ { role: 'read', db: 'hospital_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    }
  ],
  ok: 1
}
db.grantRolesToUser("hospital_admin", [ { role: "backup", db: "admin" } ]);
{ ok: 1 }
db.changeUserPassword("patient_app", "newpatient456");
{ ok: 1 }
db.revokeRolesFromUser("hospital_admin", [ { role: "backup", db: "admin" } ]);
{ ok: 1 }
db.dropUser("patient_app");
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
    },
    {
      _id: 'Admin.hospital_admin',
      userId: UUID('41900244-d406-417c-a3be-49b6e78f6369'),
      user: 'hospital_admin',
      db: 'Admin',
      roles: [ { role: 'dbOwner', db: 'hospital_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    },
    {
      _id: 'Admin.nurse_app',
      userId: UUID('563fe82c-5b47-49b7-9260-21367aa826de'),
      user: 'nurse_app',
      db: 'Admin',
      roles: [ { role: 'readWrite', db: 'hospital_db' } ],
      mechanisms: [ 'SCRAM-SHA-1', 'SCRAM-SHA-256' ]
    }
  ],
  ok: 1
}
Admin


