import {config as conf} from 'dotenv';
conf({override:true});



const _config={
    port: process.env.PORT,
    databaseUrl: process.env.MONGO_CONNECTION_STRING,
    env:process.env.NODE_ENV ,
    jwtSecret:process.env.JWT_SECRET,
    cloudinarycloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    cloudinaryapi_key:process.env.CLOUDINARY_API_KEY,
    cloudinaryapi_secret:process.env.CLOUDINARY_API_SECRET,
    frontendDomain:process.env.FRONTEND_DOMAIN
}

export const config= Object.freeze(
    _config);