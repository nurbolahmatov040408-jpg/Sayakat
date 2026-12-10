// All prices are mock estimates for hackathon demo purposes.
export type Tariff = 'economy' | 'standard' | 'comfort';

export const pricing = {
  ratePerKm: { economy: 22, standard: 28, comfort: 40 } as Record<Tariff, number>,
  driverWaitPerDay: 1500,
  stayPerNight: { economy: 1500, standard: 2200, comfort: 3500 } as Record<Tariff, number>,
  mealForShortTour: 600,
  guideDayRate: { economy: 2500, standard: 3500, comfort: 5000 } as Record<Tariff, number>,
  shortGuideFactor: 0.5,
  shortTourMaxHours: 8,
  carCapacity: 4,
  secondVehicleFactor: 1.6,
  serviceFeeRate: 0.08,
  roadFactor: 1.4,
  roundTripFactor: 2,
};

export const themeGradient: Record<string, string> = {
  ethno: 'from-amber-500 via-orange-600 to-brand-red',
  photo: 'from-sky-500 via-teal-500 to-emerald-600',
  history: 'from-brand-navy via-slate-700 to-amber-700',
  trek: 'from-emerald-600 via-green-600 to-teal-700',
};
