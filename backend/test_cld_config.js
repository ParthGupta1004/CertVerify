const cloudinary = require('cloudinary').v2;
require('dotenv').config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function testConfig() {
  try {
    const result = await cloudinary.api.ping();
    console.log('Cloudinary Ping Success:', result);
    
    // Try to get details of one asset
    const resource = await cloudinary.api.resource('certificates/uqzx12oxpltoafxr1p3f');
    console.log('Resource Details:', JSON.stringify(resource, null, 2));
    
  } catch (error) {
    console.error('Cloudinary Config Test Failed:', error.message);
  }
}

testConfig();
