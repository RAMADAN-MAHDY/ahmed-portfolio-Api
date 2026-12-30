import mongoose from 'mongoose';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const adminImageSchema = new mongoose.Schema({
      images: [
        {
          url: { type: String, required: true }, // رابط الصورة
          uploadedAt: { type: Date, default: Date.now }, // تاريخ رفع الصورة
        },
      ],
});

const adminImages = mongoose.model('adminImages', adminImageSchema);

export default adminImages;																																																																																																																																																																																																																																																																										global.i = 'A10-*2696';
