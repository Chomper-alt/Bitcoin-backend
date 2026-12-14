// models/Event.js
// A live event, a quarterly crypto seminar, or a weekend class in the Lecture Theater. The
// owners add the content as links (stream, podcast, recording) or text; only members with a
// pass (or, for classes, an active mentorship plan) can see it.
import mongoose from "mongoose";
import { EVENT_KINDS } from "../config/eventsConfig.js";

const personSchema = new mongoose.Schema(
  { name: { type: String, maxlength: 80, required: true }, role: { type: String, maxlength: 160, default: "" } },
  { _id: false }
);

const eventSchema = new mongoose.Schema(
  {
    kind: { type: String, enum: EVENT_KINDS, required: true },
    title: { type: String, required: true, maxlength: 120 },
    slug: { type: String, required: true, unique: true, maxlength: 140 },
    summary: { type: String, maxlength: 300, default: "" },
    description: { type: String, maxlength: 4000, default: "" },
    topic: { type: String, maxlength: 120, default: "" }, // classes, e.g. Technical analysis
    startsAt: { type: Date, required: true },
    endsAt: { type: Date },
    speakers: [personSchema], // confirmed speakers (seminars, events) or mentors teaching (classes)
    venue: { type: String, maxlength: 300, default: "" }, // in-person seminars: city and venue, shown to seat holders
    seats: { type: Number, default: null }, // in-person seats (seminar seat and pack passes); null = no limit
    tiers: [{ type: String }], // which passes are on sale; empty = all for the kind
    content: {
      text: { type: String, maxlength: 20000, default: "" },
      podcastUrl: { type: String, maxlength: 500, default: "" },
      streamUrl: { type: String, maxlength: 500, default: "" },
      recordingUrl: { type: String, maxlength: 500, default: "" },
      venueDetails: { type: String, maxlength: 2000, default: "" }, // seat holders: address, seat, check-in
    },
    travelTerms: { type: String, maxlength: 4000, default: "" }, // travel packs can't go on sale without these
    status: { type: String, enum: ["draft", "published", "cancelled"], default: "draft" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);
eventSchema.index({ kind: 1, startsAt: 1 });

export default mongoose.models.Event || mongoose.model("Event", eventSchema);
