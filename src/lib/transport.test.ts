import { describe, expect, it } from 'vitest';
import { routes, stops, routeStops, departures, weekdays, routeRecords, route_stops, departureRecords, favouriteRecords, validateJourney, findJourneys, filterRoutes, parseFavourites, toggleFavourite, assistantAnswer } from './transport';
describe('Journey rules',()=>{
 it('rejects empty stops',()=>{expect(validateJourney('','vishram')).toBeTruthy();});
 it('rejects identical stops',()=>{expect(validateJourney('junction','junction')).toBeTruthy();});
 it('rejects invalid stops',()=>{expect(validateJourney('missing','junction')).toBeTruthy();});
 it('returns every matching direct route',()=>{expect(findJourneys('junction','bus-stand').map(j=>j.route.number)).toEqual(['MT-01','MT-02','MT-03']);});
 it('checks the order and never offers the outbound route in reverse',()=>{expect(findJourneys('vishram','junction')).toEqual([]);expect(findJourneys('prem-mandir','junction').map(j=>j.route.number)).toEqual(['MT-06']);});
 it('returns only the selected segment with proportional demo estimates',()=>{const journey=findJourneys('holi-gate','vishram')[0];expect(journey?.stops).toEqual(['holi-gate','dwarkadhish','vishram']);expect(journey?.fare).toBe(13);expect(journey?.duration).toBe(18);});
});
describe('Directory rules',()=>{
 it('searches route number',()=>{expect(filterRoutes('MT-03','All').map(r=>r.id)).toEqual(['mt-03']);});
 it('searches route name',()=>{expect(filterRoutes('campus','All').map(r=>r.id)).toEqual(['mt-03']);});
 it('searches stops',()=>{expect(filterRoutes('BSA College','All').map(r=>r.id)).toEqual(['mt-03']);});
 it('filters bus shuttle and express independently',()=>{for(const type of ['Bus','Shuttle','Express']){expect(filterRoutes('',type)).toHaveLength(2);expect(filterRoutes('',type).every(r=>r.type===type)).toBe(true);}});
 it('combines filters and returns zero for missing routes',()=>{expect(filterRoutes('campus','Bus')).toHaveLength(0);expect(filterRoutes('not a route','All')).toHaveLength(0);});
});
describe('Favourites rules',()=>{
 it('prevents duplicate favourites',()=>{expect(parseFavourites('["mt-01","mt-01"]')).toEqual(['mt-01']);});
 it('saves and removes a route',()=>{const saved=toggleFavourite([],'mt-01');expect(saved).toEqual(['mt-01']);expect(toggleFavourite(saved,'mt-01')).toEqual([]);});
 it('persists and restores IDs from browser storage',()=>{localStorage.setItem('test-favourites',JSON.stringify(['mt-02']));expect(parseFavourites(localStorage.getItem('test-favourites'))).toEqual(['mt-02']);localStorage.removeItem('test-favourites');});
 it('recovers from malformed or unknown stored data',()=>{expect(parseFavourites('{bad')).toEqual([]);expect(parseFavourites('["missing",null,3,"mt-01"]')).toEqual(['mt-01']);expect(toggleFavourite([],'missing')).toEqual([]);});
});
describe('Assistant and data',()=>{
 it('answers from the same route data',()=>{expect(assistantAnswer('Tell me about MT-01')).toContain('₹25');expect(assistantAnswer('Tell me about MT-01')).toContain('Mathura Junction');});
 it('suggests direct journeys in the correct direction',()=>{expect(assistantAnswer('Mathura Junction to Vishram Ghat')).toContain('MT-01');expect(assistantAnswer('Vishram Ghat to Mathura Junction')).toContain('No direct');});
 it('responds to student and fare questions',()=>{expect(assistantAnswer('Student routes')).toContain('MT-03');expect(assistantAnswer('What are the fares?')).toContain('₹40');});
 it('keeps seed references valid and stop sequences ordered',()=>{for(const route of routes){expect(route.stops.every(id=>stops.some(stop=>stop.id===id))).toBe(true);expect(routeStops.filter(rs=>rs.routeId===route.id).map(rs=>rs.sequence)).toEqual(route.stops.map((_,i)=>i));expect(departures.filter(d=>d.routeId===route.id && d.weekday==='Monday')).toHaveLength(6);}});
});
describe('PDF record requirements',()=>{
 it('stores a landmark for every stop',()=>{expect(stops).toHaveLength(10);expect(stops.every(stop=>stop.landmark.length>0)).toBe(true);});
 it('stores route labels and clearly fictional fare notes',()=>{expect(routeRecords[0]?.label).toBe('MT-01 · Mathura City Connect');expect(routeRecords[0]?.fare_note).toContain('₹25');expect(routeRecords.every(route=>route.fare_note.includes('fictional demo'))).toBe(true);});
 it('exports ordered route_id and stop_id records',()=>{expect(route_stops.filter(stop=>stop.route_id==='mt-01').map(stop=>stop.stop_id)).toEqual(['junction','bus-stand','holi-gate','dwarkadhish','vishram']);});
 it('stores static schedules for each weekday without duplicate times',()=>{expect(departureRecords).toHaveLength(252);for(const weekday of weekdays){expect(departureRecords.filter(d=>d.route_id==='mt-01' && d.weekday===weekday).map(d=>d.time)).toEqual(['07:00','09:00','11:00','13:00','15:00','17:00']);}});
 it('projects favourites as user_id and route_id without claiming real accounts',()=>{expect(favouriteRecords(['mt-01','mt-01','unknown'])).toEqual([{user_id:'browser-local-demo',route_id:'mt-01'}]);});
});
