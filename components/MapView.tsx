
import React, { useState, useEffect } from 'react';
import { Search, MapPin, Navigation, Phone, ChevronRight, Loader2 } from 'lucide-react';
import { findNearbyPharmacies } from '../services/geminiService';

const MapView: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [locations, setLocations] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLocations = async () => {
      setLoading(true);
      try {
        if ("geolocation" in navigator) {
          navigator.geolocation.getCurrentPosition(async (pos) => {
            const data = await findNearbyPharmacies(pos.coords.latitude, pos.coords.longitude);
            setLocations(data.locations || []);
            setLoading(false);
          }, () => {
            // Default mock if geolocation fails
            setLocations([
              { title: "ÓRBITABR1 Matriz", uri: "#" },
              { title: "ÓRBITABR1 Shopping", uri: "#" },
              { title: "ÓRBITABR1 Centro", uri: "#" }
            ]);
            setLoading(false);
          });
        }
      } catch (err) {
        setError("Não foi possível carregar as lojas.");
        setLoading(false);
      }
    };
    fetchLocations();
  }, []);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Search Header */}
      <div className="p-4 space-y-3 bg-white shadow-sm z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            placeholder="Buscar bairro ou cidade" 
            className="w-full bg-gray-100 border-none rounded-2xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all outline-none"
          />
        </div>
        <div className="flex gap-2">
          <button className="bg-blue-600 text-white text-xs font-bold py-2 px-4 rounded-full flex items-center gap-1">
            <Navigation size={14} /> Mais próximas
          </button>
          <button className="bg-gray-100 text-gray-600 text-xs font-bold py-2 px-4 rounded-full">
            Abertas 24h
          </button>
        </div>
      </div>

      {/* Map Visualization (Mock) */}
      <div className="relative h-64 bg-blue-50 overflow-hidden group">
        <img 
          src="https://picsum.photos/seed/map/800/600" 
          alt="Map Placeholder" 
          className="w-full h-full object-cover opacity-50 contrast-125"
        />
        {/* Mock Markers */}
        <div className="absolute top-1/4 left-1/3 text-blue-600 animate-bounce"><MapPin size={32} /></div>
        <div className="absolute top-1/2 left-2/3 text-blue-600 animate-pulse"><MapPin size={32} /></div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
        
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-sm">
            <Loader2 className="animate-spin text-blue-600" size={32} />
          </div>
        )}
      </div>

      {/* List of Stores */}
      <div className="flex-1 overflow-y-auto px-4 -mt-10 relative z-20 space-y-4 pb-4">
        {locations.length > 0 ? (
          locations.map((loc, i) => (
            <div key={i} className="bg-white rounded-3xl p-5 shadow-xl border border-gray-100 hover:border-blue-200 transition-all group">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h4 className="font-bold text-gray-800 text-lg group-hover:text-blue-600 transition-colors">
                    {loc.title || `ÓRBITABR1 Unidade ${i+1}`}
                  </h4>
                  <p className="text-xs text-gray-500">Av. Brasil, 1234 • Aberto até 22:00</p>
                  <p className="text-[10px] text-blue-600 font-bold uppercase mt-2">A 1.2km de distância</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-2xl text-blue-600">
                  <Navigation size={20} />
                </div>
              </div>
              <div className="flex gap-4 mt-6 pt-4 border-t border-gray-50">
                <button className="flex-1 flex items-center justify-center gap-2 text-xs font-bold text-gray-700 bg-gray-50 py-2.5 rounded-xl hover:bg-gray-100">
                  <Phone size={14} /> Ligar
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 text-xs font-bold text-white bg-blue-600 py-2.5 rounded-xl shadow-lg shadow-blue-200">
                  Ver Detalhes <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))
        ) : !loading && (
          <div className="text-center py-12 text-gray-500">
            Nenhuma loja encontrada nesta região.
          </div>
        )}
      </div>
    </div>
  );
};

export default MapView;
