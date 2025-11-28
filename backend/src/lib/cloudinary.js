import { v2 as cloudinary } from "cloudinary";
import { ENV } from "./env.js";

console.log("Cloudinary env test:", {
  cloud: ENV.CLOUDINARY_CLOUD_NAME,
  key: ENV.CLOUDINARY_API_KEY,
  secret: ENV.CLOUDINARY_API_SECRET ? "LOADED" : "MISSING"
});

cloudinary.config({
  cloud_name: ENV.CLOUDINARY_CLOUD_NAME,
  api_key: ENV.CLOUDINARY_API_KEY,
  api_secret: ENV.CLOUDINARY_API_SECRET,
});

export default cloudinary;
