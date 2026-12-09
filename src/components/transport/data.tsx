import { createContext,useContext,type ReactNode } from 'react';
import { useHydrated } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { LoaderCircle } from 'lucide-react';
import { getTransportData } from '@/lib/supabase';
import { type TransportData,stopName } from '@/lib/transport';
const empty:TransportData={stops:[],routes:[],routeStops:[],departures:[]};
const Context=createContext({ ...empty,loading:true,error:'',stopName:(id:string)=>id,stopLandmark:(id:string)=>id });
export function TransportDataProvider({children}:{children:ReactNode}){const hydrated=useHydrated();const query=useQuery({queryKey:['transport'],queryFn:getTransportData,enabled:hydrated,staleTime:60000,retry:false});const data=query.data??empty;return <Context.Provider value={{...data,loading:query.isPending,error:query.error?.message??'',stopName:id=>stopName(data.stops,id),stopLandmark:id=>data.stops.find(stop=>stop.id===id)?.landmark??''}}>{children}</Context.Provider>;}
export const useTransport=()=>useContext(Context);
export function DataStatus(){const {loading,error}=useTransport();return error?<p className="form-error whitespace-pre-wrap" role="alert">{error}</p>:loading?<p role="status" className="flex items-center gap-2 text-muted-foreground"><LoaderCircle size={17} className="animate-spin"/>Loading routes and stops…</p>:null;}
