// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phone: String,
  password: String,
  addresses: [{
    type: { type: String, enum: ['home', 'work', 'other'] },
    address: String,
    location: {
      type: { type: String, default: 'Point' },
      coordinates: [Number]
    }
  }],
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant' }],
  orders: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }]
});

// Restaurant Schema
const restaurantSchema = new mongoose.Schema({
  name: String,
  description: String,
  cuisines: [String],
  location: {
    type: { type: String, default: 'Point' },
    coordinates: [Number],
    address: String
  },
  contact: {
    phone: String,
    email: String
  },
  openingHours: {
    open: String,
    close: String,
    days: [String]
  },
  menu: [{
    category: String,
    items: [{
      name: String,
      description: String,
      price: Number,
      image: String,
      isVegetarian: Boolean
    }]
  }],
  rating: Number,
  deliveryRadius: Number,
  minOrder: Number,
  deliveryFee: Number
});

// Order Schema
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant' },
  items: [{
    menuItem: Object,
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  deliveryAddress: Object,
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'],
    default: 'pending'
  },
  payment: {
    method: String,
    status: { type: String, enum: ['pending', 'completed', 'failed'] },
    transactionId: String
  }
});