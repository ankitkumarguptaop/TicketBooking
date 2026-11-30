/** A theatre as GET /theatres and GET /theatres/:id return it. */
export type TheatreDto = {
  id: string;
  name: string;
  city: string;
  address: string;
  screens: { id: string; name: string; seatCount: number }[];
};
