export type Product = {
  id: number
  name: string
  description: string
  ingredients: string[]
  price: number
  image: string
  allergens: string[]
}

export type SeasonalProduct = {
  id: number
  name: string
  description: string
  perks: string[]
  badge: string
  image: string
}

export type BreadBikeStop = {
  id: string;
  area: string;
  location: string;
  startTime: string;
  endTime: string;
};

export type BreadBikeRoute = {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  stops: BreadBikeStop[];
};

export type BreadBikeSchedule = {
  label: string;
  operatingDays: string;
  operatingWeeks: string;
  year: number;
  activeWeeks: {
    start: number;
    end: number;
  };
  closureWeeks: {
    start: number;
    end: number;
  };
  closureNotice?: string;
  routes: BreadBikeRoute[];
};
