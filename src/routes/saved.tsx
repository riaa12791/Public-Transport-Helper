import { createFileRoute, Link } from '@tanstack/react-router';
import { Bookmark, ArrowRight, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/lib/metadata';
import { useTransport, DataStatus } from '@/components/transport/data';
import { useFavourites } from '@/components/transport/favourites';
import { RouteCard } from '@/components/transport/route-card';
export const Route=createFileRoute('/saved')({head:()=>pageHead('Saved Routes — Mathura','Keep your favourite fictional Mathura routes on this browser for your next visit.'),component:Saved});
function Saved(){const {routes,loading}=useTransport();const {ids,ready,error}=useFavourites();const saved=routes.filter(route=>ids.includes(route.id));return <div className="page-container content-page"><div className="page-heading"><span className="eyebrow"><Bookmark size={15}/> YOUR EVERYDAY CONNECTIONS</span><h1>Saved routes</h1><p>Your favourites, ready when you are. Saved on this browser.</p></div><DataStatus/>{error?<p role="alert" className="form-error whitespace-pre-wrap">{error}</p>:!ready||loading?<div className="empty-state" role="status"><LoaderCircle className="animate-spin"/><p>Loading saved routes…</p></div>:saved.length?<><p className="directory-count">{saved.length} saved {saved.length===1?'route':'routes'} · Fictional demo services</p><div className="route-grid">{saved.map(route=><RouteCard key={route.id} route={route}/>)}</div></>:<div className="empty-state"><Bookmark/><h2>A place for your favourite routes</h2><p>You haven’t saved any routes yet. Find a route and tap its bookmark to keep it here.</p><Button asChild><Link to="/routes">Explore routes <ArrowRight/></Link></Button></div>}</div>;}
