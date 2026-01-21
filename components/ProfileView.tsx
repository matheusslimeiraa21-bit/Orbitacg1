
import React, { useState } from 'react';
import { Settings, CreditCard, Shield, HelpCircle, LogOut, ChevronRight, User, Package, Gem, Apple, Mail, Globe, Download, Smartphone } from 'lucide-react';

const ProfileView: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleDownloadAPK = () => {
    alert('Preparando arquivo APK... \n\nPara instalar agora sem baixar arquivos, use a opção "Adicionar à Tela de Início" do seu navegador (Ícone de Compartilhamento no iOS ou três pontos no Android).');
  };

  if (!isLoggedIn) {
    return (
      <div className="bg-stone-50 min-h-full px-6 flex flex-col justify-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="text-center space-y-8">
          <div className="inline-flex p-4 bg-white rounded-[2.5rem] shadow-sm border border-stone-100">
            <Gem size={48} className="text-stone-900" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-3xl font-display font-bold text-stone-900">ÓRBITABR1</h2>
            <p className="text-stone-500 text-sm max-w-[240px] mx-auto leading-relaxed">
              Entre para acessar suas coleções exclusivas de Prata 625 e benefícios Elite.
            </p>
          </div>

          <div className="space-y-3 pt-4">
            <button 
              onClick={() => setIsLoggedIn(true)}
              className="w-full bg-stone-900 text-white font-semibold py-4 rounded-2xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              Iniciar Sessão
            </button>
            <button className="w-full bg-white text-stone-900 border border-stone-200 font-semibold py-4 rounded-2xl active:scale-[0.98] transition-all">
              Criar Nova Conta
            </button>
          </div>

          <div className="pt-6 flex flex-col items-center gap-4">
            <div className="flex items-center gap-4 w-full">
              <div className="h-[1px] bg-stone-200 flex-1"></div>
              <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Ou continue com</span>
              <div className="h-[1px] bg-stone-200 flex-1"></div>
            </div>
            
            <div className="flex gap-4">
              <button className="w-14 h-14 bg-white border border-stone-200 rounded-2xl flex items-center justify-center hover:bg-stone-50 transition-colors">
                <Apple size={24} />
              </button>
              <button className="w-14 h-14 bg-white border border-stone-200 rounded-2xl flex items-center justify-center hover:bg-stone-50 transition-colors">
                <Mail size={24} className="text-stone-600" />
              </button>
            </div>
          </div>
        </div>
        
        <p className="text-[10px] text-stone-400 text-center mt-12 px-8 leading-relaxed">
          Ao continuar, você concorda com nossos <span className="underline">Termos de Serviço</span> e <span className="underline">Política de Privacidade</span>.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-full animate-in fade-in duration-500">
      {/* Profile Header - Apple Style */}
      <div className="px-6 pt-12 pb-8 bg-white border-b border-stone-100">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 bg-stone-100 rounded-[2rem] flex items-center justify-center text-stone-900 shadow-inner overflow-hidden border border-stone-100">
              <img src="https://picsum.photos/seed/user123/200" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-white p-1.5 rounded-full shadow-md border border-stone-50">
              <Gem size={12} className="text-stone-900" />
            </div>
          </div>
          <div className="space-y-0.5">
            <h2 className="text-2xl font-display font-bold text-stone-900">Mariana Costa</h2>
            <p className="text-xs text-stone-400 font-medium tracking-wide">Membro Diamond Elite</p>
            <div className="pt-1.5">
              <span className="bg-stone-900 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest">Premium</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grouped List - iOS Style */}
      <div className="px-6 py-8 space-y-8">
        {/* App Download Card */}
        <div className="bg-gradient-to-br from-stone-800 to-stone-950 rounded-[2rem] p-6 text-white shadow-xl relative overflow-hidden">
          <Smartphone className="absolute -bottom-4 -right-4 opacity-10" size={120} />
          <div className="relative z-10 space-y-4">
            <div>
              <h3 className="text-lg font-display font-bold">App ÓRBITABR1</h3>
              <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Experiência Nativa</p>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed">Baixe nosso app para Android ou instale a versão PWA para acesso rápido e notificações exclusivas.</p>
            <div className="flex gap-3 pt-2">
              <button 
                onClick={handleDownloadAPK}
                className="flex-1 bg-white text-stone-900 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-transform"
              >
                <Download size={14} /> Baixar APK
              </button>
              <button 
                onClick={() => alert('Para instalar: \n1. Toque no ícone de compartilhamento do navegador \n2. Escolha "Adicionar à Tela de Início"')}
                className="flex-1 bg-stone-700/50 backdrop-blur-md text-white border border-white/10 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-transform"
              >
                <Smartphone size={14} /> Instalar PWA
              </button>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-bold text-stone-400 uppercase tracking-widest mb-3 ml-2">Minha Coleção</h3>
          <div className="bg-white rounded-[2rem] shadow-sm border border-stone-100 overflow-hidden divide-y divide-stone-50">
            <ProfileLink icon={<Package size={18} className="text-stone-400" />} label="Pedidos & Encomendas" badge="2" />
            <ProfileLink icon={<Gem size={18} className="text-stone-400" />} label="Cofre de Joias" />
            <ProfileLink icon={<CreditCard size={18} className="text-stone-400" />} label="Métodos de Pagamento" />
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-bold text-stone-400 uppercase tracking-widest mb-3 ml-2">Digital</h3>
          <div className="bg-white rounded-[2rem] shadow-sm border border-stone-100 overflow-hidden divide-y divide-stone-50">
            <a href="https://orbitabr1.com.br" target="_blank" rel="noopener noreferrer" className="block">
              <ProfileLink icon={<Globe size={18} className="text-stone-400" />} label="Visitar Site Oficial" />
            </a>
            <ProfileLink icon={<Settings size={18} className="text-stone-400" />} label="Configurações" />
            <ProfileLink icon={<Shield size={18} className="text-stone-400" />} label="Privacidade" />
            <ProfileLink icon={<HelpCircle size={18} className="text-stone-400" />} label="Suporte Elite" />
          </div>
        </div>

        <button 
          onClick={() => setIsLoggedIn(false)}
          className="w-full flex items-center justify-center gap-2 text-stone-400 font-bold py-5 bg-white rounded-[2rem] border border-stone-100 hover:text-stone-900 hover:border-stone-200 transition-all active:scale-[0.98]"
        >
          <LogOut size={18} /> Encerrar Sessão
        </button>

        <div className="text-center space-y-1 pb-8">
          <p className="text-[10px] text-stone-300 font-bold uppercase tracking-[4px]">ÓRBITABR1</p>
          <p className="text-[9px] text-stone-300 font-medium uppercase tracking-[2px]">Pratas 625 Limited Edition</p>
          <a href="https://orbitabr1.com.br" className="text-[9px] text-stone-400 font-bold underline block pt-2">orbitabr1.com.br</a>
        </div>
      </div>
    </div>
  );
};

const ProfileLink = ({ icon, label, badge }: { icon: React.ReactNode, label: string, badge?: string }) => (
  <div className="w-full flex items-center gap-4 p-5 hover:bg-stone-50 transition-all group active:bg-stone-100/50 cursor-pointer">
    <div className="flex-shrink-0">
      {icon}
    </div>
    <span className="flex-1 text-left font-semibold text-stone-700 text-sm tracking-tight">{label}</span>
    <div className="flex items-center gap-2">
      {badge && (
        <span className="bg-stone-100 text-stone-600 text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full">
          {badge}
        </span>
      )}
      <ChevronRight className="text-stone-300" size={16} />
    </div>
  </div>
);

export default ProfileView;
