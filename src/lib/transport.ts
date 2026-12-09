export type TransportType = 'Bus' | 'Shuttle' | 'Express';
export const stops = [
  { id: 'junction', name: 'Mathura Junction', landmark: 'Railway station — demo boarding point' },
  { id: 'bus-stand', name: 'New Bus Stand', landmark: 'Bus terminal — demo boarding point' },
  { id: 'holi-gate', name: 'Holi Gate', landmark: 'Old-city gateway — demo boarding point' },
  { id: 'dwarkadhish', name: 'Dwarkadhish Temple', landmark: 'Temple area — demo boarding point' },
  { id: 'vishram', name: 'Vishram Ghat', landmark: 'Yamuna riverfront — demo boarding point' },
  { id: 'janmabhoomi', name: 'Krishna Janmabhoomi', landmark: 'Temple complex — demo boarding point' },
  { id: 'college', name: 'BSA College', landmark: 'College area — demo boarding point' },
  { id: 'vrindavan', name: 'Vrindavan Bus Stand', landmark: 'Vrindavan terminal — demo boarding point' },
  { id: 'prem-mandir', name: 'Prem Mandir', landmark: 'Temple area — demo boarding point' },
  { id: 'banke-bihari', name: 'Banke Bihari Temple', landmark: 'Temple area — demo boarding point' },
] as const;
export type StopId = (typeof stops)[number]['id'];
export interface TransportRoute { id: string; number: string; name: string; type: TransportType; fare: number; duration: number; frequency: number; stops: StopId[]; popular?: boolean }
export const routes: TransportRoute[] = [
  { id: 'mt-01', number: 'MT-01', name: 'Mathura City Connect', type: 'Bus', fare: 25, duration: 35, frequency: 20, stops: ['junction', 'bus-stand', 'holi-gate', 'dwarkadhish', 'vishram'], popular: true },
  { id: 'mt-02', number: 'MT-02', name: 'Vrindavan Express', type: 'Express', fare: 40, duration: 45, frequency: 30, stops: ['junction', 'bus-stand', 'janmabhoomi', 'vrindavan', 'prem-mandir'], popular: true },
  { id: 'mt-03', number: 'MT-03', name: 'Campus Shuttle', type: 'Shuttle', fare: 15, duration: 20, frequency: 15, stops: ['junction', 'college', 'bus-stand', 'janmabhoomi'], popular: true },
  { id: 'mt-04', number: 'MT-04', name: 'Temple Trail', type: 'Bus', fare: 30, duration: 40, frequency: 25, stops: ['holi-gate', 'dwarkadhish', 'vishram', 'janmabhoomi', 'vrindavan', 'banke-bihari'] },
  { id: 'mt-05', number: 'MT-05', name: 'Vrindavan Local', type: 'Shuttle', fare: 20, duration: 25, frequency: 20, stops: ['vrindavan', 'prem-mandir', 'banke-bihari'] },
  { id: 'mt-06', number: 'MT-06', name: 'Mathura Return', type: 'Express', fare: 40, duration: 45, frequency: 30, stops: ['prem-mandir', 'vrindavan', 'janmabhoomi', 'bus-stand', 'junction'] },
];
export const routeStops = routes.flatMap(route => route.stops.map((stopId, sequence) => ({ routeId: route.id, stopId, sequence })));
export const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export const departures = routes.flatMap(route => weekdays.flatMap(weekday => ['07:00', '09:00', '11:00', '13:00', '15:00', '17:00'].map(time => ({ routeId: route.id, weekday, time }))));
// PDF-shaped records remain projections of the single source, not competing seed data.
export const routeRecords = routes.map(route => ({ id: route.id, label: `${route.number} · ${route.name}`, fare_note: `₹${route.fare} full-route fictional demo fare; segment estimates are proportional, rounded up.` }));
export const route_stops = routeStops.map(stop => ({ route_id: stop.routeId, stop_id: stop.stopId, sequence: stop.sequence }));
export const departureRecords = departures.map(departure => ({ route_id: departure.routeId, weekday: departure.weekday, time: departure.time }));
export function favouriteRecords(ids: string[]) { return parseFavourites(JSON.stringify(ids)).map(route_id => ({ user_id: 'browser-local-demo', route_id })); }
export const stopLandmark = (id: string) => stops.find(stop => stop.id === id)?.landmark ?? '';
export const stopName = (id: string) => stops.find(stop => stop.id === id)?.name ?? 'Unknown stop';
export function validateJourney(from: string, to: string) {
  if (!from || !to) return 'Please select both a starting stop and a destination.';
  if (!stops.some(stop => stop.id === from) || !stops.some(stop => stop.id === to)) return 'Please select valid stops.';
  if (from === to) return 'Your starting stop and destination must be different.';
  return '';
}
export function findJourneys(from: string, to: string) {
  if (validateJourney(from, to)) return [];
  return routes.filter(route => { const start = route.stops.findIndex(id => id === from); const end = route.stops.findIndex(id => id === to); return start >= 0 && end > start; }).map(route => {
    const start = route.stops.findIndex(id => id === from); const end = route.stops.findIndex(id => id === to);
    const fraction = (end - start) / (route.stops.length - 1);
    return { route, stops: route.stops.slice(start, end + 1), fare: Math.ceil(route.fare * fraction), duration: Math.ceil(route.duration * fraction) };
  });
}
export function filterRoutes(query: string, type: string) { const needle = query.trim().toLowerCase(); return routes.filter(route => (type === 'All' || route.type === type) && `${route.number} ${route.name} ${route.stops.map(stopName).join(' ')}`.toLowerCase().includes(needle)); }
export const STORAGE_KEY = 'mathura-transport-favourites';
export function parseFavourites(value: string | null): string[] { try { const parsed: unknown = JSON.parse(value ?? '[]'); return Array.isArray(parsed) ? [...new Set(parsed.filter((id): id is string => typeof id === 'string' && routes.some(route => route.id === id)))] : []; } catch { return []; } }
export function toggleFavourite(ids: string[], id: string) { if (!routes.some(route => route.id === id)) return ids; return ids.includes(id) ? ids.filter(value => value !== id) : [...new Set([...ids, id])]; }
export function assistantAnswer(question: string) {
  const q = question.toLowerCase();
  const mentioned = stops.filter(stop => q.includes(stop.name.toLowerCase()) || q.includes(stop.id.replaceAll('-', ' ')));
  if (mentioned.length >= 2) { const first = mentioned.find(stop => q.indexOf(stop.name.toLowerCase()) >= 0); const ordered = [...mentioned].sort((a,b) => q.indexOf(a.name.toLowerCase()) - q.indexOf(b.name.toLowerCase())); const from = ordered[0] ?? first; const to = ordered[1]; if (from && to) { const matches = findJourneys(from.id, to.id); return matches.length ? matches.map(journey => `${journey.route.number} (${journey.route.type}): ${stopName(from.id)} → ${stopName(to.id)}, ₹${journey.fare}, about ${journey.duration} minutes.`).join('\n') + '\nAll fares and times are fictional demo estimates.' : 'No direct demo route runs between these stops in that direction. Try swapping stops or another destination.'; } }
  const route = routes.find(item => q.includes(item.number.toLowerCase()) || q.includes(item.name.toLowerCase()));
  if (route) return `${route.number} · ${route.name}\n${route.stops.map(stopName).join(' → ')}\nFull-route demo fare: ₹${route.fare}. Duration: ${route.duration} minutes. Frequency: every ${route.frequency} minutes. Static sample departures, Monday–Sunday: ${departures.filter(d => d.routeId === route.id && d.weekday === 'Monday').map(d => d.time).join(', ')}. These are not verified services.`;
  if (q.includes('college') || q.includes('student') || q.includes('campus')) return 'MT-03 Campus Shuttle connects Mathura Junction, BSA College, New Bus Stand and Krishna Janmabhoomi. Full-route demo fare: ₹15; duration: 20 minutes. These are fictional demo estimates.';
  if (q.includes('fare') || q.includes('cost')) return routes.map(route => `${route.number}: ₹${route.fare} full-route demo fare`).join('\n') + '\nThese fares are fictional and not verified.';
  if (q.includes('vrindavan')) return 'MT-02 Vrindavan Express goes from Mathura Junction to Prem Mandir via Vrindavan Bus Stand. Full-route demo fare: ₹40; 45 minutes. MT-06 runs in the return direction. Not verified transport information.';
  if (mentioned[0]) return `Demo routes at ${mentioned[0].name}: ${routes.filter(route => route.stops.some(id => id === mentioned[0]?.id)).map(route => `${route.number} · ${route.name}`).join(', ')}.`;
  return 'I can look up demo route numbers, stops, fares and direct journeys. Try “Tell me about MT-01”, “Routes to Vrindavan”, or “Mathura Junction to Vishram Ghat”. I am a rule-based demo, not a live AI or transport service.';
}
