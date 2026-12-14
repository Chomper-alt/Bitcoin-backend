// models/Collectible.js
// A digital collectible in the catalogue's NFT section. These are recorded on MetaTrader X only:
// they are not blockchain tokens, have no cash value and can't be resold. The owners set an
// edition size (or none for unlimited); each copy a member owns is a CollectibleCopy.
import mongoose from "mongoose";

export const RARITIES = ["common", "uncommon", "rare", "epic", "legendary"];

const collectibleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, maxlength: 80 },
    slug: { type: String, required: true, unique: true, maxlength: 90 },
    description: { type: String, maxlength: 1500, default: "" },
    rarity: { type: String, enum: RARITIES, default: "common" },
    priceUsd: { type: Number, min: 0, default: 0 },
    forSale: { type: Boolean, default: true }, // false: only given as gifts
    editionSize: { type: Number, default: null }, // null = unlimited
    remaining: { type: Number, default: null }, // copies left; null = unlimited
    minted: { type: Number, default: 0 }, // copies handed out so far (also the last serial)
    status: { type: String, enum: ["draft", "live", "retired"], default: "draft" },
    image: { data: Buffer, contentType: String, size: Number },
    imageVersion: { type: Number, default: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.models.Collectible || mongoose.model("Collectible", collectibleSchema);
