export type TransportType = 'Bus' | 'Shuttle' | 'Express' | string;
export interface Stop { id: string; name: string; landmark: string | null }
export interface RouteStop { routeId: string; stopId: string; sequence: number; minutes: number | null; fare: number | null }
export interface Departure { routeId: string; weekday: string | number; time: string }
export interface TransportRoute { id: string; number: string; name: string; type: TransportType; zone: string | null; fareNote: string | null; fare: number | null; duration: number | null; frequency: number | null; stops: string[]; popular: boolean }
export interface TransportData { stops: Stop[]; routes: TransportRoute[]; routeStops: RouteStop[]; departures: Departure[] }
export interface Journey { route: TransportRoute; stops: string[]; fare: number | null; duration: number | null }
export function stopName(stops: Stop[], id: string) { return stops.find(stop => stop.id === id)?.name ?? 'Unknown stop'; }
export function validateJourney(from: string, to: string, stops?: Stop[]) {
 if (!from || !to) return 'Please select both a starting stop and a destination.';
 if (from === to) return 'Your starting stop and destination must be different.';
 if (stops && (!stops.some(stop => stop.id === from) || !stops.some(stop => stop.id === to))) return 'Please select valid stops.';
 return '';
}
export function filterRoutes(query: string, type: string, data: TransportData) { const needle=query.trim().toLowerCase();return data.routes.filter(route=>(type==='All'||route.type===type)&&`${route.number} ${route.name} ${route.stops.map(id=>stopName(data.stops,id)).join(' ')}`.toLowerCase().includes(needle)); }
export const formatTime=(time:string)=>time.slice(0,5);
export const weekdayNames=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
export function isToday(weekday:string|number,date:Date) { const value=String(weekday).trim().toLowerCase();if(['daily','everyday','every day','all'].includes(value))return true;const day=date.getDay();if(/^\d+$/.test(value)){const number=Number(value);return number===day || (number===7&&day===0);}return value===weekdayNames[day]?.toLowerCase()||value.slice(0,3)===weekdayNames[day]?.slice(0,3).toLowerCase(); }
export function weekdayLabel(value:string|number){const text=String(value);if(/^\d+$/.test(text))return weekdayNames[Number(text)%7]??text;return text;}
export function scheduledDepartures(departures:Departure[],routeId:string,date:Date){const all=departures.filter(d=>d.routeId===routeId);const today=all.filter(d=>isToday(d.weekday,date));return {items:today.length?today:all,fallback:today.length===0};}
export function mentionedStops(question:string,stops:Stop[]){const text=question.toLowerCase();return stops.map(stop=>({stop,index:text.indexOf(stop.name.toLowerCase())})).filter(item=>item.index>=0).sort((a,b)=>a.index-b.index).map(item=>item.stop);}
