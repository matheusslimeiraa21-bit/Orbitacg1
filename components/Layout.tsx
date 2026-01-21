
import React, { useState } from 'react';
import { Home, Bell, Gem, MapPin, MessageSquare, User, Search, ShoppingCart } from 'lucide-react';
import { NavigationTab } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [cartCount] = useState(3); // Mock cart item count

  const handleCartClick = () => {
    alert('Carrinho em construção...');
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-2xl overflow-hidden relative">
      {/* Top Header */}
      <header className="bg-stone-900 text-stone-100 p-4 pt-6 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-2">
          <div className="bg-white p-1 rounded-lg">
            <div className="w-6 h-6 bg-stone-900 rounded-full flex items-center justify-center font-bold text-xs text-white">O</div>
          </div>
          <h1 className="text-xl font-bold tracking-widest font-display uppercase">ÓRBITABR1</h1>
        </div>
        <div className="flex gap-3">
          <button className="p-1.5 hover:bg-stone-800 rounded-full transition-colors">
            <Search size={20} />
          </button>
          
          <button 
            onClick={handleCartClick}
            className="p-1.5 hover:bg-stone-800 rounded-full transition-colors relative"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber-500 text-stone-900 text-[9px] font-black rounded-full border border-stone-900 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button className="p-1.5 hover:bg-stone-800 rounded-full transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-amber-500 rounded-full border border-stone-900"></span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20 bg-stone-50">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-md border-t border-stone-100 flex justify-around items-center py-2 px-4 shadow-[0_-2px_10px_rgba(0,0,0,0.03)] z-50">
        <NavButton 
          icon={<Home size={22} />} 
          label="Início" 
          active={activeTab === NavigationTab.HOME} 
          onClick={() => setActiveTab(NavigationTab.HOME)} 
        />
        <NavButton 
          icon={<Gem size={22} />} 
          label="Cuidados" 
          active={activeTab === NavigationTab.REMINDERS} 
          onClick={() => setActiveTab(NavigationTab.REMINDERS)} 
        />
        <NavButton 
          icon={<MapPin size={22} />} 
          label="Lojas" 
          active={activeTab === NavigationTab.MAP} 
          onClick={() => setActiveTab(NavigationTab.MAP)} 
        />
        <NavButton 
          icon={<MessageSquare size={22} />} 
          label="Consultor" 
          active={activeTab === NavigationTab.AI} 
          onClick={() => setActiveTab(NavigationTab.AI)} 
        />
        <NavButton 
          icon={<User size={22} />} 
          label="Perfil" 
          active={activeTab === NavigationTab.PROFILE} 
          onClick={() => setActiveTab(NavigationTab.PROFILE)} 
        />
      </nav>
    </div>
  );
};

const NavButton = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all duration-300 ${active ? 'text-stone-900 scale-105 font-bold' : 'text-stone-400 hover:text-stone-600'}`}
  >
    <div className={`p-1 rounded-xl transition-colors ${active ? 'bg-stone-100' : 'bg-transparent'}`}>
      {icon}
    </div>
    <span className="text-[9px] uppercase tracking-widest font-medium">{label}</span>
  </button>
);

export default Layout;
