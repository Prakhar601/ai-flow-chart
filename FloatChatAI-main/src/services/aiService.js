import { aiResponses } from '../data/mockData';

export const aiService = {
  // Query FloatChat AI
  async getResponse(message) {
    const q = message.toLowerCase();
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 600));

    if (q.includes('temperature') || q.includes('temp') || q.includes('thermostat')) {
      return aiResponses.temperature;
    }
    if (q.includes('salinity') || q.includes('salt') || q.includes('psu')) {
      return aiResponses.salinity;
    }
    if (q.includes('equator') || q.includes('equatorial') || q.includes('near the equator')) {
      return aiResponses.equatorial;
    }
    if (q.includes('oxygen') || q.includes('o2') || (q.includes('compare') && q.includes('region'))) {
      return aiResponses.oxygen;
    }
    if (q.includes('anomal') || q.includes('2σ') || q.includes('sigma')) {
      return aiResponses.anomalies;
    }
    if (q.includes('chlorophyll') || q.includes('chl') || q.includes('bloom')) {
      return aiResponses.chlorophyll;
    }
    
    return aiResponses.default;
  }
};
