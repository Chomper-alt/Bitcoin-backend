// middleware/uploadMiddleware.js
// Profile picture uploads: kept in memory (then saved to the database), never written to the
// server's disk, which is wiped on every restart.
import multer from "multer";
import { MAX_PHOTO_BYTES } from "../utils/profilePhoto.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_PHOTO_BYTES, files: 1 },
  fileFilter: (req, file, cb) => {
    if (["image/jpeg", "image/png", "image/jpg"].includes(file.mimetype)) cb(null, true);
    else cb(Object.assign(new Error("Only JPG or PNG images are allowed"), { status: 400 }));
  },
});

/** upload.single(field), answering upload problems with a plain 400 instead of a crash page. */
export const singlePhoto = (field) => (req, res, next) =>
  upload.single(field)(req, res, (err) => {
    if (!err) return next();
    const message = err.code === "LIMIT_FILE_SIZE" ? "That picture is too large. Please choose one under 1 MB." : err.status === 400 ? err.message : "The picture couldn't be uploaded";
    res.status(400).json({ msg: message, message });
  });

export default upload;

