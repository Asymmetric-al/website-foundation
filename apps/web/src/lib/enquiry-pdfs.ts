import { isAbroadRegion } from "./canonical-ids.ts";
import type { ActivityId, RegionId } from "./canonical-ids.ts";

export const enquiryPdfs = {
  quick: "/Frontier_Treks_Quick_Enquiry.pdf",
  trip: "/Frontier_Treks_Trip_Enquiry.pdf",
};

export const fitsNepalEnquiry = (trip: {
  regionId: RegionId;
  activityId: ActivityId;
}) => !isAbroadRegion(trip.regionId) && trip.activityId !== "helicopter-tour";
