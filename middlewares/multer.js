// import multer from "multer";
// import {v4 as uuid} from 'uuid'

// const storage = multer.diskStorage({
//     destination(req,file,cd){
//         cd(null,"uploads")
//     },
//     filename(req,file,cd){
//    const id = uuid();

//    const extName = file.originalname.split(".").pop();

//    const fileName = `${id}.${extName}`;
//    cb(null,fileName);

//     },
// });

// export const uploadFiles = multer({storage}).single("file")
import multer from "multer";
import { v4 as uuid } from "uuid";

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads");  // ✅ fixed "cd" → "cb"
  },
  filename(req, file, cb) {
    const id = uuid();
    const extName = file.originalname.split(".").pop();
    const fileName = `${id}.${extName}`;
    cb(null, fileName);  // ✅ now works
  },
});

export const uploadFiles = multer({ storage }).single("file");
