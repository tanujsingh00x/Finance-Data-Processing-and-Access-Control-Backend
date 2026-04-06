const app = require('./app');
const mongoose = require('mongoose');
require('dotenv').config();
const dns = require("dns")
dns.setServers(["1.1.1.1", "8.8.8.8"])

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('DB Connected');
    app.listen(3000, () => console.log('Server running on port 3000'));
  })
  .catch(err => console.log(err));