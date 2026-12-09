import { Link } from '@tanstack/react-router';
import { ArrowRight, Bookmark, BusFront, Clock3, MapPin, Zap, Van } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTransport } from './data';
import { type TransportRoute } from '@/lib/transport';
import { useFavourites } from './favourites';
export function RouteCard({ route, journey }: { route: TransportRoute; journey?: { stops: string[]; fare: number | null; duration: number | null } }) {
 const {stopName}=useTransport(); const { ids, toggle, ready } = useFavourites(); const saved = ids.includes(route.id); const points = journey?.stops ?? route.stops; const Icon = route.type === 'Express' ? Zap : route.type === 'Shuttle' ? Van : BusFront;
 return <article className="route-card"><div className="flex items-center justify-between"><span className="route-number">{route.number}</span><span className={`transport-badge ${route.type.toLowerCase()}`}><Icon size={13}/>{route.type}</span></div><h3>{route.name}</h3><div className="card-stops"><MapPin size={15}/><div><span>{stopName(points[0] ?? '')}</span><span className="stop-connector"/><span>{stopName(points.at(-1) ?? '')}</span></div></div><div className="route-metrics"><span><strong>{(journey ? journey.fare : route.fare)!=null ? `₹${journey ? journey.fare : route.fare}` : '—'}</strong> <small>demo fare</small></span><span><Clock3 size={14}/>{(journey ? journey.duration : route.duration)!=null ? `${journey ? journey.duration : route.duration} min` : '—'}</span><span>{points.length} stops</span></div><div className="card-actions"><Button variant="outline" asChild><Link to="/routes/$routeId" params={{ routeId: route.id }}>View details <ArrowRight/></Link></Button><Button variant="ghost" size="icon" disabled={!ready} aria-label={`${saved ? 'Remove' : 'Save'} ${route.number}`} title={saved ? 'Remove from saved routes' : 'Save route'} onClick={() => toggle(route.id)}><Bookmark className={saved ? 'saved-icon' : ''}/></Button></div></article>;
}
