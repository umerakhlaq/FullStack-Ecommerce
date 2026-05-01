const cloudinary = require('./src/config/cloudinary');
const streamifier = require('streamifier');
const fs = require('fs');

async function testUpload() {
    try {
        console.log("Starting upload test...");
        // create a dummy 1x1 png image
        const buffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
        
        const uploadToCloudinary = (fileBuffer, folderName = 'ecommerce/products') => {
            return new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    { folder: folderName },
                    (error, result) => {
                        if (result) {
                            resolve(result);
                        } else {
                            reject(error);
                        }
                    }
                );
                streamifier.createReadStream(fileBuffer).pipe(stream);
            });
        };

        const result = await uploadToCloudinary(buffer);
        console.log("Upload Success! Result:", result);
    } catch (err) {
        console.error("Upload Error:", err);
    }
}

testUpload();
