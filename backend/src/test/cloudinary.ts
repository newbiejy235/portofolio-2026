import { uploadImage } from "../lib/cloudinary.lib";

const hasil = uploadImage('https://res.cloudinary.com/demo/image/upload/getting-started/shoes.jpg')
console.log(hasil);
