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

// Collectible artwork (admins): kept in the database like profile pictures.
export const MAX_ARTWORK_BYTES = 2 * 1024 * 1024;
const artworkUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_ARTWORK_BYTES, files: 1 },
  fileFilter: (req, file, cb) => {
    if (["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.mimetype)) cb(null, true);
    else cb(Object.assign(new Error("Artwork must be a JPG, PNG, WebP or GIF image"), { status: 400 }));
  },
});

/** Optional artwork upload in field `field`, answering upload problems with a plain 400. */
export const singleArtwork = (field) => (req, res, next) =>
  artworkUpload.single(field)(req, res, (err) => {
    if (!err) return next();
    const message = err.code === "LIMIT_FILE_SIZE" ? "That image is too large. Please choose one under 2 MB." : err.status === 400 ? err.message : "The image couldn't be uploaded";
    res.status(400).json({ msg: message, message });
  });
