export const ORIGIN = { city: 'Lagos' };

export const DESTINATIONS = [
  { id: 'uzebba', name: 'Uzebba' },
  { id: 'sabogida-ora', name: 'Sabo Gida Ora' }
];

// Shown until real drivers exist in Firestore (admin creates them at /web/admin/drivers).
export const SEED_DRIVERS = [
  { id: 'seed-charles', name: 'Charles', destination: 'uzebba' },
  { id: 'seed-aihenakhue', name: 'Aihenakhue', destination: 'sabogida-ora' },
  { id: 'seed-kole', name: 'Kole', destination: 'uzebba' }
];

export const destName = (id) => DESTINATIONS.find((d) => d.id === id)?.name ?? id;
