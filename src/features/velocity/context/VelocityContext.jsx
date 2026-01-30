// src/features/velocity/context/VelocityContext.jsx
import { createContext, useContext, useState } from 'react';

const VelocityContext = createContext();

export const VelocityProvider = ({ children, data }) => {
  const [selectedApp, setSelectedApp] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [viewType, setViewType] = useState('application'); // 'application', 'service', 'build'

  const handleAppChange = (appName) => {
    if (!appName || appName === 'All') {
      setSelectedApp(null);
      setSelectedService(null);
      setViewType('application');
    } else {
      setSelectedApp(appName);
      setSelectedService(null);
      setViewType('service');
    }
  };

  const handleServiceChange = (serviceName) => {
     setSelectedService(serviceName);
     setViewType('build');
  }

  const resetToApps = () => {
    setSelectedApp(null);
    setSelectedService(null);
    setViewType('application');
  };

  const selectApp = (appName) => {
    setSelectedApp(appName);
    setSelectedService(null);
    setViewType('service');
  };

  const selectService = (serviceName) => {
    setSelectedService(serviceName);
    setViewType('build');
  };

  return (
    <VelocityContext.Provider value={{ 
      viewType, selectedApp, selectedService, data,
      selectApp, selectService, resetToApps, handleAppChange, handleServiceChange 
    }}>
      {children}
    </VelocityContext.Provider>
  );
};

export const useVelocity = () => useContext(VelocityContext);