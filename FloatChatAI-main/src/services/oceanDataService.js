import { mockFloats } from '../data/mockData';

export const oceanDataService = {
  // Get all floats
  getAllFloats() {
    return mockFloats;
  },

  // Get specific float by ID
  getFloatById(id) {
    const cleanId = id.replace('Float ', '').trim();
    return mockFloats.find(f => f.id === cleanId || f.id.includes(cleanId) || f.wmo.toString() === cleanId);
  },

  // Filter floats
  filterFloats({ query, status, basin, minTemp, maxTemp }) {
    return mockFloats.filter(f => {
      // Search text matches ID, WMO, or basin
      if (query) {
        const q = query.toLowerCase();
        const matchSearch = f.id.toLowerCase().includes(q) || f.wmo.toString().includes(q) || f.basin.toLowerCase().includes(q);
        if (!matchSearch) return false;
      }
      
      // Status filter
      if (status && status !== 'all') {
        if (f.status !== status) return false;
      }
      
      // Basin filter
      if (basin && basin !== 'global') {
        if (!f.basin.toLowerCase().includes(basin.toLowerCase())) return false;
      }

      // Temperature bounds
      if (minTemp !== undefined && f.temp < minTemp) return false;
      if (maxTemp !== undefined && f.temp > maxTemp) return false;
      
      return true;
    });
  },

  // Get counts for filters
  getSummaryStats() {
    const stats = {
      total: mockFloats.length,
      active: 0,
      inactive: 0,
      alert: 0,
      basins: {}
    };

    mockFloats.forEach(f => {
      if (f.status === 'active') stats.active++;
      else if (f.status === 'inactive') stats.inactive++;
      else if (f.status === 'alert') stats.alert++;

      stats.basins[f.basin] = (stats.basins[f.basin] || 0) + 1;
    });

    return stats;
  }
};
