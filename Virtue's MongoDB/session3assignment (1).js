use Aptech
switched to db Aptech
use ecommerceDB;
switched to db ecommerceDB
db.createCollection("products");
db.createCollection("orders");
{ ok: 1 }
show collections
orders
products
db.products.insertMany([
  {
    name: "Samsung 55inch Smart TV",
    category: "Electronics",
    price: 45000,
    stock: 12,
    ratings: [5, 4, 5, 3, 4],
    tags: ["wireless", "premium", "smart"],
    supplier: { name: "Samsung NG", country: "Nigeria" },
    createdAt: new Date("2024-01-10"),
    isAvailable: true
  },
  {
    name: "iPhone 14 Pro",
    category: "Electronics",
    price: 48000,
    stock: 8,
    ratings: [5, 5, 4, 5, 5],
    tags: ["premium", "wireless", "mobile"],
    supplier: { name: "Apple Distributors", country: "Nigeria" },
    createdAt: new Date("2024-02-05"),
    isAvailable: true
  },
  {
    name: "Mens Leather Jacket",
    category: "Clothing",
    price: 12000,
    stock: 25,
    ratings: [4, 3, 4, 5, 4],
    tags: ["fashion", "premium"],
    supplier: { name: "FashionHub", country: "Nigeria" },
    createdAt: new Date("2024-01-20"),
    isAvailable: true
  },
  {
    name: "Women Ankara Dress",
    category: "Clothing",
    price: 7500,
    stock: 40,
    ratings: [5, 5, 4, 5],
    tags: ["fashion", "african"],
    supplier: { name: "AfriStyle", country: "Nigeria" },
    createdAt: new Date("2024-03-01"),
    isAvailable: true
  },
  {
    name: "Bluetooth Headphones",
    category: "Electronics",
    price: 11000,
    stock: 5,
    ratings: [4, 3, 2, 4, 5],
    tags: ["wireless", "audio"],
    supplier: { name: "SoundTech", country: "China" },
    createdAt: new Date("2024-02-14"),
    isAvailable: true
  },
  {
    name: "Running Sneakers",
    category: "Footwear",
    price: 9500,
    stock: 30,
    ratings: [4, 4, 5, 3],
    tags: ["sport", "comfort"],
    supplier: { name: "StepUp", country: "Nigeria" },
    createdAt: new Date("2024-01-30"),
    isAvailable: true
  },
  {
    name: "Laptop Backpack",
    category: "Accessories",
    price: 4500,
    stock: 0,
    ratings: [3, 2, 3, 4],
    tags: ["travel", "utility"],
    supplier: { name: "BagWorld", country: "China" },
    createdAt: new Date("2024-02-20"),
    isAvailable: true
  },
  {
    name: "Non-Stick Frying Pan",
    category: "Kitchen",
    price: 3200,
    stock: 50,
    ratings: [5, 4, 5, 5, 4],
    tags: ["cooking", "premium"],
    supplier: { name: "KitchenPro", country: "Nigeria" },
    createdAt: new Date("2024-03-10"),
    isAvailable: true
  },
  {
    name: "Gaming Mouse",
    category: "Electronics",
    price: 8500,
    stock: 9,
    ratings: [5, 5, 5, 4],
    tags: ["gaming", "wireless", "premium"],
    supplier: { name: "GameGear", country: "USA" },
    createdAt: new Date("2024-01-18"),
    isAvailable: true
  },
  {
    name: "Children Joggers",
    category: "Clothing",
    price: 3500,
    stock: 60,
    ratings: [4, 4, 3],
    tags: ["kids", "fashion"],
    supplier: { name: "TinyWear", country: "Ghana" },
    createdAt: new Date("2024-02-28"),
    isAvailable: true
  },
  {
    name: "Rice Cooker 5L",
    category: "Kitchen",
    price: 6800,
    stock: 20,
    ratings: [4, 5, 4, 4, 5],
    tags: ["cooking", "electric"],
    supplier: { name: "HomeCook", country: "China" },
    createdAt: new Date("2024-03-05"),
    isAvailable: true
  },
  {
    name: "Office Chair",
    category: "Furniture",
    price: 22000,
    stock: 7,
    ratings: [3, 4, 3, 2, 4],
    tags: ["comfort", "office"],
    supplier: { name: "WorkSpace NG", country: "Nigeria" },
    createdAt: new Date("2024-01-25"),
    isAvailable: true
  },
  {
    name: "Wireless Keyboard",
    category: "Electronics",
    price: 5500,
    stock: 0,
    ratings: [4, 3, 4],
    tags: ["wireless", "office"],
    supplier: { name: "TechInput", country: "China" },
    createdAt: new Date("2024-02-10"),
    isAvailable: true
  },
  {
    name: "Mens Polo Shirt",
    category: "Clothing",
    price: 4200,
    stock: 80,
    ratings: [3, 3, 4, 5, 1],
    tags: ["fashion", "casual"],
    supplier: { name: "FashionHub", country: "Ghana" },
    createdAt: new Date("2024-03-15"),
    isAvailable: true
  },
  {
    name: "Portable Power Bank",
    category: "Electronics",
    price: 7000,
    stock: 15,
    ratings: [5, 4, 5, 4, 5],
    tags: ["wireless", "portable", "premium"],
    supplier: { name: "PowerTech", country: "Nigeria" },
    createdAt: new Date("2024-02-01"),
    isAvailable: true
  }
]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a2402988b9ce6c5ba9b0c02'),
    '1': ObjectId('6a2402988b9ce6c5ba9b0c03'),
    '2': ObjectId('6a2402988b9ce6c5ba9b0c04'),
    '3': ObjectId('6a2402988b9ce6c5ba9b0c05'),
    '4': ObjectId('6a2402988b9ce6c5ba9b0c06'),
    '5': ObjectId('6a2402988b9ce6c5ba9b0c07'),
    '6': ObjectId('6a2402988b9ce6c5ba9b0c08'),
    '7': ObjectId('6a2402988b9ce6c5ba9b0c09'),
    '8': ObjectId('6a2402988b9ce6c5ba9b0c0a'),
    '9': ObjectId('6a2402988b9ce6c5ba9b0c0b'),
    '10': ObjectId('6a2402988b9ce6c5ba9b0c0c'),
    '11': ObjectId('6a2402988b9ce6c5ba9b0c0d'),
    '12': ObjectId('6a2402988b9ce6c5ba9b0c0e'),
    '13': ObjectId('6a2402988b9ce6c5ba9b0c0f'),
    '14': ObjectId('6a2402988b9ce6c5ba9b0c10')
  }
}
db.orders.insertMany([
  {
    customerId: "CUST-001",
    items: [
      { productName: "Samsung 55inch Smart TV", quantity: 1, unitPrice: 45000 },
      { productName: "Bluetooth Headphones", quantity: 2, unitPrice: 11000 }
    ],
    totalAmount: 67000,
    status: "delivered",
    orderDate: new Date("2024-03-01"),
    deliveryDate: new Date("2024-03-05")
  },
  {
    customerId: "CUST-002",
    items: [
      { productName: "iPhone 14 Pro", quantity: 1, unitPrice: 48000 }
    ],
    totalAmount: 48000,
    status: "shipped",
    orderDate: new Date("2024-03-10"),
    deliveryDate: new Date("2024-03-14")
  },
  {
    customerId: "CUST-003",
    items: [
      { productName: "Mens Leather Jacket", quantity: 2, unitPrice: 12000 },
      { productName: "Running Sneakers", quantity: 1, unitPrice: 9500 }
    ],
    totalAmount: 33500,
    status: "delivered",
    orderDate: new Date("2024-02-20"),
    deliveryDate: new Date("2024-02-25")
  },
  {
    customerId: "CUST-004",
    items: [
      { productName: "Laptop Backpack", quantity: 3, unitPrice: 4500 },
      { productName: "Wireless Keyboard", quantity: 1, unitPrice: 5500 }
    ],
    totalAmount: 19000,
    status: "pending",
    orderDate: new Date("2024-03-18"),
    deliveryDate: null
  },
  {
    customerId: "CUST-005",
    items: [
      { productName: "Gaming Mouse", quantity: 4, unitPrice: 8500 }
    ],
    totalAmount: 34000,
    status: "delivered",
    orderDate: new Date("2024-02-15"),
    deliveryDate: new Date("2024-02-19")
  },
  {
    customerId: "CUST-006",
    items: [
      { productName: "Women Ankara Dress", quantity: 2, unitPrice: 7500 },
      { productName: "Portable Power Bank", quantity: 1, unitPrice: 7000 }
    ],
    totalAmount: 22000,
    status: "shipped",
    orderDate: new Date("2024-03-12"),
    deliveryDate: null
  },
  {
    customerId: "CUST-007",
    items: [
      { productName: "Office Chair", quantity: 1, unitPrice: 22000 }
    ],
    totalAmount: 22000,
    status: "cancelled",
    orderDate: new Date("2024-03-08"),
    deliveryDate: null
  },
  {
    customerId: "CUST-008",
    items: [
      { productName: "Non-Stick Frying Pan", quantity: 5, unitPrice: 3200 },
      { productName: "Bluetooth Headphones", quantity: 1, unitPrice: 11000 }
    ],
    totalAmount: 27000,
    status: "delivered",
    orderDate: new Date("2024-02-10"),
    deliveryDate: new Date("2024-02-14")
  },
  {
    customerId: "CUST-009",
    items: [
      { productName: "iPhone 14 Pro", quantity: 1, unitPrice: 48000 },
      { productName: "Gaming Mouse", quantity: 2, unitPrice: 8500 }
    ],
    totalAmount: 65000,
    status: "pending",
    orderDate: new Date("2024-03-20"),
    deliveryDate: null
  },
  {
    customerId: "CUST-010",
    items: [
      { productName: "Running Sneakers", quantity: 2, unitPrice: 9500 },
      { productName: "Laptop Backpack", quantity: 1, unitPrice: 4500 }
    ],
    totalAmount: 23500,
    status: "delivered",
    orderDate: new Date("2024-01-30"),
    deliveryDate: new Date("2024-02-03")
  },
  {
    customerId: "CUST-011",
    items: [
      { productName: "Samsung 55inch Smart TV", quantity: 1, unitPrice: 45000 }
    ],
    totalAmount: 45000,
    status: "shipped",
    orderDate: new Date("2024-03-17"),
    deliveryDate: null
  },
  {
    customerId: "CUST-012",
    items: [
      { productName: "Mens Leather Jacket", quantity: 1, unitPrice: 12000 },
      { productName: "Women Ankara Dress", quantity: 3, unitPrice: 7500 }
    ],
    totalAmount: 34500,
    status: "delivered",
    orderDate: new Date("2024-02-05"),
    deliveryDate: new Date("2024-02-09")
  },
  {
    customerId: "CUST-013",
    items: [
      { productName: "Wireless Keyboard", quantity: 2, unitPrice: 5500 },
      { productName: "Portable Power Bank", quantity: 2, unitPrice: 7000 }
    ],
    totalAmount: 25000,
    status: "cancelled",
    orderDate: new Date("2024-03-05"),
    deliveryDate: null
  },
  {
    customerId: "CUST-014",
    items: [
      { productName: "Non-Stick Frying Pan", quantity: 2, unitPrice: 3200 },
      { productName: "Office Chair", quantity: 1, unitPrice: 22000 }
    ],
    totalAmount: 28400,
    status: "delivered",
    orderDate: new Date("2024-01-22"),
    deliveryDate: new Date("2024-01-26")
  },
  {
    customerId: "CUST-015",
    items: [
      { productName: "Bluetooth Headphones", quantity: 1, unitPrice: 800 },
      { productName: "Gaming Mouse", quantity: 1, unitPrice: 750 }
    ],
    totalAmount: 1550,
    status: "delivered",
    orderDate: new Date("2024-02-28"),
    deliveryDate: new Date("2024-03-02")
  },
  {
    customerId: "CUST-016",
    items: [
      { productName: "Portable Power Bank", quantity: 4, unitPrice: 7000 }
    ],
    totalAmount: 28000,
    status: "pending",
    orderDate: new Date("2024-03-19"),
    deliveryDate: null
  },
  {
    customerId: "CUST-017",
    items: [
      { productName: "iPhone 14 Pro", quantity: 1, unitPrice: 48000 },
      { productName: "Bluetooth Headphones", quantity: 1, unitPrice: 11000 }
    ],
    totalAmount: 59000,
    status: "delivered",
    orderDate: new Date("2024-01-15"),
    deliveryDate: new Date("2024-01-20")
  },
  {
    customerId: "CUST-018",
    items: [
      { productName: "Running Sneakers", quantity: 3, unitPrice: 9500 }
    ],
    totalAmount: 28500,
    status: "shipped",
    orderDate: new Date("2024-03-14"),
    deliveryDate: null
  },
  {
    customerId: "CUST-019",
    items: [
      { productName: "Laptop Backpack", quantity: 2, unitPrice: 900 },
      { productName: "Wireless Keyboard", quantity: 1, unitPrice: 5500 }
    ],
    totalAmount: 7300,
    status: "delivered",
    orderDate: new Date("2024-02-18"),
    deliveryDate: new Date("2024-02-22")
  },
  {
    customerId: "CUST-020",
    items: [
      { productName: "Samsung 55inch Smart TV", quantity: 1, unitPrice: 45000 },
      { productName: "Gaming Mouse", quantity: 2, unitPrice: 8500 }
    ],
    totalAmount: 62000,
    status: "delivered",
    orderDate: new Date("2024-03-03"),
    deliveryDate: new Date("2024-03-07")
  }
]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6a2402f18b9ce6c5ba9b0c11'),
    '1': ObjectId('6a2402f18b9ce6c5ba9b0c12'),
    '2': ObjectId('6a2402f18b9ce6c5ba9b0c13'),
    '3': ObjectId('6a2402f18b9ce6c5ba9b0c14'),
    '4': ObjectId('6a2402f18b9ce6c5ba9b0c15'),
    '5': ObjectId('6a2402f18b9ce6c5ba9b0c16'),
    '6': ObjectId('6a2402f18b9ce6c5ba9b0c17'),
    '7': ObjectId('6a2402f18b9ce6c5ba9b0c18'),
    '8': ObjectId('6a2402f18b9ce6c5ba9b0c19'),
    '9': ObjectId('6a2402f18b9ce6c5ba9b0c1a'),
    '10': ObjectId('6a2402f18b9ce6c5ba9b0c1b'),
    '11': ObjectId('6a2402f18b9ce6c5ba9b0c1c'),
    '12': ObjectId('6a2402f18b9ce6c5ba9b0c1d'),
    '13': ObjectId('6a2402f18b9ce6c5ba9b0c1e'),
    '14': ObjectId('6a2402f18b9ce6c5ba9b0c1f'),
    '15': ObjectId('6a2402f18b9ce6c5ba9b0c20'),
    '16': ObjectId('6a2402f18b9ce6c5ba9b0c21'),
    '17': ObjectId('6a2402f18b9ce6c5ba9b0c22'),
    '18': ObjectId('6a2402f18b9ce6c5ba9b0c23'),
    '19': ObjectId('6a2402f18b9ce6c5ba9b0c24')
  }
}
db.products.find({ category: { $in: ["Electronics"] }, price: { $gte: 10000, $lte: 50000 }, isAvailable: true });
{
  _id: ObjectId('6a2402988b9ce6c5ba9b0c02'),
  name: 'Samsung 55inch Smart TV',
  category: 'Electronics',
  price: 45000,
  stock: 12,
  ratings: [
    5,
    4,
    5,
    3,
    4
  ],
  tags: [
    'wireless',
    'premium',
    'smart'
  ],
  supplier: {
    name: 'Samsung NG',
    country: 'Nigeria'
  },
  createdAt: 2024-01-10T00:00:00.000Z,
  isAvailable: true
}
{
  _id: ObjectId('6a2402988b9ce6c5ba9b0c03'),
  name: 'iPhone 14 Pro',
  category: 'Electronics',
  price: 48000,
  stock: 8,
  ratings: [
    5,
    5,
    4,
    5,
    5
  ],
  tags: [
    'premium',
    'wireless',
    'mobile'
  ],
  supplier: {
    name: 'Apple Distributors',
    country: 'Nigeria'
  },
  createdAt: 2024-02-05T00:00:00.000Z,
  isAvailable: true
}
{
  _id: ObjectId('6a2402988b9ce6c5ba9b0c06'),
  name: 'Bluetooth Headphones',
  category: 'Electronics',
  price: 11000,
  stock: 5,
  ratings: [
    4,
    3,
    2,
    4,
    5
  ],
  tags: [
    'wireless',
    'audio'
  ],
  supplier: {
    name: 'SoundTech',
    country: 'China'
  },
  createdAt: 2024-02-14T00:00:00.000Z,
  isAvailable: true
}
db.products.find({
  $and: [
    { stock: { $lt: 10 } },
    { $or: [ { category: "Electronics" }, { $expr: { $gt: [ { $avg: "$ratings" }, 4.0 ] } } ] }
  ]
});
{
  _id: ObjectId('6a2402988b9ce6c5ba9b0c03'),
  name: 'iPhone 14 Pro',
  category: 'Electronics',
  price: 48000,
  stock: 8,
  ratings: [
    5,
    5,
    4,
    5,
    5
  ],
  tags: [
    'premium',
    'wireless',
    'mobile'
  ],
  supplier: {
    name: 'Apple Distributors',
    country: 'Nigeria'
  },
  createdAt: 2024-02-05T00:00:00.000Z,
  isAvailable: true
}
{
  _id: ObjectId('6a2402988b9ce6c5ba9b0c06'),
  name: 'Bluetooth Headphones',
  category: 'Electronics',
  price: 11000,
  stock: 5,
  ratings: [
    4,
    3,
    2,
    4,
    5
  ],
  tags: [
    'wireless',
    'audio'
  ],
  supplier: {
    name: 'SoundTech',
    country: 'China'
  },
  createdAt: 2024-02-14T00:00:00.000Z,
  isAvailable: true
}
{
  _id: ObjectId('6a2402988b9ce6c5ba9b0c0a'),
  name: 'Gaming Mouse',
  category: 'Electronics',
  price: 8500,
  stock: 9,
  ratings: [
    5,
    5,
    5,
    4
  ],
  tags: [
    'gaming',
    'wireless',
    'premium'
  ],
  supplier: {
    name: 'GameGear',
    country: 'USA'
  },
  createdAt: 2024-01-18T00:00:00.000Z,
  isAvailable: true
}
{
  _id: ObjectId('6a2402988b9ce6c5ba9b0c0e'),
  name: 'Wireless Keyboard',
  category: 'Electronics',
  price: 5500,
  stock: 0,
  ratings: [
    4,
    3,
    4
  ],
  tags: [
    'wireless',
    'office'
  ],
  supplier: {
    name: 'TechInput',
    country: 'China'
  },
  createdAt: 2024-02-10T00:00:00.000Z,
  isAvailable: true
}
db.products.find({ tags: { $all: ["wireless", "premium"] } });
{
  _id: ObjectId('6a2402988b9ce6c5ba9b0c02'),
  name: 'Samsung 55inch Smart TV',
  category: 'Electronics',
  price: 45000,
  stock: 12,
  ratings: [
    5,
    4,
    5,
    3,
    4
  ],
  tags: [
    'wireless',
    'premium',
    'smart'
  ],
  supplier: {
    name: 'Samsung NG',
    country: 'Nigeria'
  },
  createdAt: 2024-01-10T00:00:00.000Z,
  isAvailable: true
}
{
  _id: ObjectId('6a2402988b9ce6c5ba9b0c03'),
  name: 'iPhone 14 Pro',
  category: 'Electronics',
  price: 48000,
  stock: 8,
  ratings: [
    5,
    5,
    4,
    5,
    5
  ],
  tags: [
    'premium',
    'wireless',
    'mobile'
  ],
  supplier: {
    name: 'Apple Distributors',
    country: 'Nigeria'
  },
  createdAt: 2024-02-05T00:00:00.000Z,
  isAvailable: true
}
{
  _id: ObjectId('6a2402988b9ce6c5ba9b0c0a'),
  name: 'Gaming Mouse',
  category: 'Electronics',
  price: 8500,
  stock: 9,
  ratings: [
    5,
    5,
    5,
    4
  ],
  tags: [
    'gaming',
    'wireless',
    'premium'
  ],
  supplier: {
    name: 'GameGear',
    country: 'USA'
  },
  createdAt: 2024-01-18T00:00:00.000Z,
  isAvailable: true
}
{
  _id: ObjectId('6a2402988b9ce6c5ba9b0c10'),
  name: 'Portable Power Bank',
  category: 'Electronics',
  price: 7000,
  stock: 15,
  ratings: [
    5,
    4,
    5,
    4,
    5
  ],
  tags: [
    'wireless',
    'portable',
    'premium'
  ],
  supplier: {
    name: 'PowerTech',
    country: 'Nigeria'
  },
  createdAt: 2024-02-01T00:00:00.000Z,
  isAvailable: true
}
db.orders.find({ items: { $elemMatch: { quantity: { $gt: 3 }, unitPrice: { $gt: 5000 } } } });
{
  _id: ObjectId('6a2402f18b9ce6c5ba9b0c15'),
  customerId: 'CUST-005',
  items: [
    {
      productName: 'Gaming Mouse',
      quantity: 4,
      unitPrice: 8500
    }
  ],
  totalAmount: 34000,
  status: 'delivered',
  orderDate: 2024-02-15T00:00:00.000Z,
  deliveryDate: 2024-02-19T00:00:00.000Z
}
{
  _id: ObjectId('6a2402f18b9ce6c5ba9b0c20'),
  customerId: 'CUST-016',
  items: [
    {
      productName: 'Portable Power Bank',
      quantity: 4,
      unitPrice: 7000
    }
  ],
  totalAmount: 28000,
  status: 'pending',
  orderDate: 2024-03-19T00:00:00.000Z,
  deliveryDate: null
}
db.products.find({ discount: { $exists: false } }, { name: 1, price: 1, category: 1, _id: 0 });
{
  name: 'Samsung 55inch Smart TV',
  category: 'Electronics',
  price: 45000
}
{
  name: 'iPhone 14 Pro',
  category: 'Electronics',
  price: 48000
}
{
  name: 'Mens Leather Jacket',
  category: 'Clothing',
  price: 12000
}
{
  name: 'Women Ankara Dress',
  category: 'Clothing',
  price: 7500
}
{
  name: 'Bluetooth Headphones',
  category: 'Electronics',
  price: 11000
}
{
  name: 'Running Sneakers',
  category: 'Footwear',
  price: 9500
}
{
  name: 'Laptop Backpack',
  category: 'Accessories',
  price: 4500
}
{
  name: 'Non-Stick Frying Pan',
  category: 'Kitchen',
  price: 3200
}
{
  name: 'Gaming Mouse',
  category: 'Electronics',
  price: 8500
}
{
  name: 'Children Joggers',
  category: 'Clothing',
  price: 3500
}
{
  name: 'Rice Cooker 5L',
  category: 'Kitchen',
  price: 6800
}
{
  name: 'Office Chair',
  category: 'Furniture',
  price: 22000
}
{
  name: 'Wireless Keyboard',
  category: 'Electronics',
  price: 5500
}
{
  name: 'Mens Polo Shirt',
  category: 'Clothing',
  price: 4200
}
{
  name: 'Portable Power Bank',
  category: 'Electronics',
  price: 7000
}
db.products.updateMany({ category: "Clothing" }, { $mul: { price: 0.85 } });

db.orders.updateMany({ status: "delivered" }, { $currentDate: { completedAt: true } });
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 11,
  modifiedCount: 11,
  upsertedCount: 0
}
db.products.updateMany({ category: "Clothing" }, { $mul: { price: 0.85 } });
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 4,
  modifiedCount: 4,
  upsertedCount: 0
}
db.orders.updateMany({ status: "delivered" }, { $currentDate: { completedAt: true } });
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 11,
  modifiedCount: 11,
  upsertedCount: 0
}
db.products.updateMany(
  { $expr: { $gte: [ { $avg: "$ratings" }, 4.5 ] } },
  { $addToSet: { tags: "loyalty_reward" } }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 5,
  modifiedCount: 5,
  upsertedCount: 0
}
db.products.updateMany({}, { $pull: { ratings: { $lt: 2 } } });
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 15,
  modifiedCount: 1,
  upsertedCount: 0
}
db.products.updateMany({ stock: 0 }, { $set: { isAvailable: false, restockNote: "Out of stock - please reorder" } });
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 2,
  modifiedCount: 2,
  upsertedCount: 0
}
db.orders.updateMany(
  {},
  { $mul: { "items.$[item].unitPrice": 1.05 } },
  { arrayFilters: [ { "item.unitPrice": { $lt: 1000 } } ] }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 20,
  modifiedCount: 2,
  upsertedCount: 0
}
ecommerceDB


