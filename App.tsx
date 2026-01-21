
import React, { useState } from 'react';
import Layout from './components/Layout';
import HomeView from './components/HomeView';
import RemindersView from './components/RemindersView';
import MapView from './components/MapView';
import ChatAIView from './components/ChatAIView';
import ProfileView from './components/ProfileView';
import ProductDetailsView from './components/ProductDetailsView';
import { NavigationTab, Product } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavigationTab>(NavigationTab.HOME);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setActiveTab(NavigationTab.PRODUCT_DETAILS);
  };

  const handleBackFromDetails = () => {
    setSelectedProduct(null);
    setActiveTab(NavigationTab.HOME);
  };

  const renderContent = () => {
    if (activeTab === NavigationTab.PRODUCT_DETAILS && selectedProduct) {
      return <ProductDetailsView product={selectedProduct} onBack={handleBackFromDetails} />;
    }

    switch (activeTab) {
      case NavigationTab.HOME:
        return <HomeView onSelectProduct={handleProductSelect} />;
      case NavigationTab.REMINDERS:
        return <RemindersView />;
      case NavigationTab.MAP:
        return <MapView />;
      case NavigationTab.AI:
        return <ChatAIView />;
      case NavigationTab.PROFILE:
        return <ProfileView />;
      default:
        return <HomeView onSelectProduct={handleProductSelect} />;
    }
  };

  return (
    <Layout activeTab={activeTab === NavigationTab.PRODUCT_DETAILS ? NavigationTab.HOME : activeTab} setActiveTab={setActiveTab}>
      <div className="animate-in fade-in duration-500 h-full">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
