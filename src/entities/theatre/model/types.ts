export type TheatreScreen = {
  id: string;
  /** e.g. "Screen 2" or "Audi 1". */
  name: string;
  seatCount: number;
};

export type Theatre = {
  id: string;
  name: string;
  city: string;
  address: string;
  screens: TheatreScreen[];
};
