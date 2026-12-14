// routes/catalogueRoutes.js
// The catalogue's NFT section: digital collectibles recorded on MetaTrader X (not blockchain
// tokens). Members browse and see their collection; buying goes through the shop cart
// (/api/shop/invoices with "nft:<id>" items). Admins create collectibles, set prices and edition
// sizes, upload artwork, gift copies and revoke them.
import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { singleArtwork } from "../middleware/uploadMiddleware.js";
import * as nft from "../services/collectibles.js";

const router = express.Router();

const handle = (fn) => async (req, res) => {
  try {
    res.json(await fn(req));
  } catch (err) {
    if (!err.status) console.error("Catalogue error:", err);
    res.status(err.status || 500).json({ message: err.status ? err.message : "Something went wrong" });
  }
};

// Artwork is public, like profile pictures, so <img> tags can load it.
router.get("/collectibles/:id/image", async (req, res) => {
  try {
    const img = await nft.image(req.params.id);
    res.set("Content-Type", img.contentType);
    res.set("Cache-Control", "public, max-age=31536000, immutable");
    res.send(img.data);
  } catch {
    res.status(404).end();
  }
});

router.use(protect);
router.get("/collectibles", handle((req) => nft.listForMember(req.user)));
router.get("/collectibles/:id", handle((req) => nft.getForMember(req.user, req.params.id)));
router.get("/collection", handle((req) => nft.myCollection(req.user)));

const admin = express.Router();
admin.use(adminOnly);
admin.get("/collectibles", handle(() => nft.adminList()));
admin.post("/collectibles", singleArtwork("image"), handle((req) => nft.adminCreate(req.user, req.body, req.file)));
admin.put("/collectibles/:id", singleArtwork("image"), handle((req) => nft.adminUpdate(req.user, req.params.id, req.body, req.file)));
admin.post("/collectibles/:id/status", handle((req) => nft.adminSetStatus(req.user, req.params.id, req.body?.status)));
admin.post("/collectibles/:id/gift", handle((req) => nft.adminGift(req.user, req.params.id, req.body)));
admin.get("/collectibles/:id/copies", handle((req) => nft.adminCopies(req.params.id)));
admin.post("/copies/:id/revoke", handle((req) => nft.adminRevoke(req.user, req.params.id, req.body)));
admin.post("/issues/:invoice/resolve", handle((req) => nft.adminResolveIssue(req.user, req.params.invoice, req.body?.item)));
router.use("/admin", admin);

export default router;
