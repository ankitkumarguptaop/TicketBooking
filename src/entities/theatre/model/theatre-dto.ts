/** A theatre as GET /theatres and GET /theatres/:uuid return it. */
export type TheatreDto = {
  uuid: string;
  name: string;
  city: string;
  address: string;
  screens: { uuid: string; name: string; seat_count: number }[];
};
