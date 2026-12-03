/** A show as GET /shows and GET /shows/:uuid return it. */
export type ShowDto = {
  uuid: string;
  movie_uuid: string;
  movie_title: string;
  theatre_uuid: string;
  theatre_name: string;
  screen_uuid: string;
  screen_name: string;
  city: string;
  starts_at: string;
  ends_at: string;
  status: "SCHEDULED" | "CANCELLED";
  prices: { category: "REGULAR" | "PREMIUM" | "RECLINER"; amount_minor: number; currency: string }[];
};
