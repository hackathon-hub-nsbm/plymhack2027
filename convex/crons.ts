import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

crons.interval(
  "cleanup expired auth records",
  { hours: 6 },
  internal.registration.cleanupExpiredAuthRecords,
  {},
);

export default crons;
