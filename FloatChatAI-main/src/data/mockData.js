// Mock database of ocean floats and telemetry measurements

export const basins = [
  'North Pacific',
  'South Pacific',
  'North Atlantic',
  'South Atlantic',
  'Indian Ocean',
  'Arctic Ocean',
  'Southern Ocean'
];

export const statuses = ['active', 'active', 'active', 'active', 'inactive', 'alert'];

// Helper to generate deterministic float records
export const generateFloats = () => {
  const floats = [];
  const seed = (n) => {
    let x = Math.sin(n) * 10000;
    return x - Math.floor(x);
  };
  
  for (let i = 0; i < 80; i++) {
    const wmo = 5900000 + Math.floor(seed(i * 8) * 99999);
    const lat = (seed(i) * 160 - 80).toFixed(4);
    const lon = (seed(i * 2 + 1) * 360 - 180).toFixed(4);
    const temp = (2 + seed(i * 3 + 2) * 28).toFixed(1);
    const salinity = (33.5 + seed(i * 4 + 1) * 3).toFixed(2);
    const oxygen = Math.floor(150 + seed(i * 5) * 120);
    const chlorophyll = (0.1 + seed(i * 11) * 1.8).toFixed(2);
    const ph = (7.8 + seed(i * 12) * 0.4).toFixed(2);
    const basin = basins[Math.floor(seed(i * 6) * basins.length)];
    const status = statuses[Math.floor(seed(i * 7 + 2) * statuses.length)];
    const hours = Math.floor(seed(i * 9 + 1) * 48);
    
    floats.push({
      id: `WMO ${wmo}`,
      wmo,
      lat: parseFloat(lat),
      lon: parseFloat(lon),
      temp: parseFloat(temp),
      salinity: parseFloat(salinity),
      oxygen,
      chlorophyll: parseFloat(chlorophyll),
      ph: parseFloat(ph),
      basin,
      status,
      lastPing: hours === 0 ? 'Just now' : `${hours}h ago`,
      trajectory: generateTrajectory(parseFloat(lat), parseFloat(lon), seed)
    });
  }
  return floats;
};

// Generate deterministic past trajectory points for maps
const generateTrajectory = (lat, lon, seed) => {
  const points = [];
  for (let step = 0; step < 6; step++) {
    const latOffset = (seed(step * 3) * 2 - 1) * 1.5;
    const lonOffset = (seed(step * 4 + 1) * 2 - 1) * 1.5;
    points.push({
      lat: lat + latOffset,
      lon: lon + lonOffset,
      cycle: 120 - step * 10
    });
  }
  return points;
};

export const mockFloats = generateFloats();

export const aiResponses = {
  temperature: {
    text: `I analyzed ARGO temperature data across the Pacific basin. Surface temperatures show a **+0.8°C anomaly** above the 1981–2010 baseline, consistent with ongoing El Niño conditions.

Key findings:
• **Equatorial Pacific**: 28.4°C mean SST (↑ 1.2°C from 2022)
• **North Pacific**: 16.2°C mean (near baseline)
• **Thermocline depth**: Shallowed by ~15m in eastern Pacific
• **126 floats** contributed to this analysis`,
    hasChart: true,
    chartType: 'temperature'
  },
  salinity: {
    text: `Salinity analysis across **2,847 ARGO profiles** from 2023:

• **Global mean**: 34.87 PSU (surface)
• **North Atlantic**: 35.7 PSU — higher than baseline due to increased evaporation
• **Baltic inflow regions**: 32.1 PSU — freshening trend detected
• **Halocline depth**: 150–200m in polar regions

A notable **salinity anomaly of −0.3 PSU** detected in the subpolar North Atlantic, suggesting increased freshwater input from Greenland melt.`,
    hasChart: true,
    chartType: 'salinity'
  },
  equatorial: {
    text: `I found **126 ARGO observations** near the equatorial band (10°N–10°S) during March 2023.

• **Mean surface temperature**: 28.4°C
• **Salinity range**: 34.8–35.7 PSU
• **Mean dissolved oxygen**: 198 µmol/kg
• **Active floats in region**: 31

The warm pool (>29°C) extends across the central and western Pacific, with cooler upwelling visible off the South American coast.`,
    hasChart: true,
    chartType: 'equatorial'
  },
  oxygen: {
    text: `Comparing dissolved oxygen across ocean basins:

| Basin | O₂ Level | Trend |
|---|---|---|
| North Atlantic | 245 µmol/kg | Stable |
| South Pacific | 198 µmol/kg | ↓ −2.1% |
| Indian Ocean | 175 µmol/kg | ↓ −3.8% |
| Southern Ocean | 290 µmol/kg | ↑ +1.2% |

The Indian Ocean shows the steepest deoxygenation trend, consistent with warming-induced stratification reducing oxygen supply to subsurface layers.`,
    hasChart: true,
    chartType: 'oxygen'
  },
  anomalies: {
    text: `Anomaly detection complete. Found **23 observations exceeding 2σ** from baseline:

🔴 **7 temperature anomalies** — hotspots in the central Pacific (+2.8°C above mean)
🔵 **11 salinity anomalies** — freshening events in the subpolar North Atlantic
🟡 **5 oxygen anomalies** — hypoxic zones detected in the eastern tropical Pacific

These anomalies are flagged for scientific review. Would you like me to export these flagged profiles?`,
    hasChart: false
  },
  chlorophyll: {
    text: `Chlorophyll-a analysis from BGC-ARGO floats (Biological + Chemical):

• **Spring bloom bloom peak**: 1.8 mg/m³ in North Atlantic (April 2023)
• **Current global mean**: 0.45 mg/m³
• **Oligotrophic gyres**: <0.1 mg/m³ (nutrient-poor subtropical regions)
• **High-latitude upwelling zones**: 2.1–4.2 mg/m³

Chlorophyll levels are trending **−4.2%** year-over-year in the subtropical Pacific, possibly linked to increased stratification reducing nutrient supply.`,
    hasChart: true,
    chartType: 'chlorophyll'
  },
  default: {
    text: `I've searched the ARGO database for your query. Based on the available ocean observation network with **3,842 active floats** and **2.47 million recorded profiles**, here's what I found:

The global ocean data network provides continuous monitoring of temperature, salinity, pressure, dissolved oxygen, chlorophyll-a, and pH at depths from 0 to 2000m. Each float completes a **10-day park-and-profile cycle**, ascending to the surface to transmit data via satellite.

Would you like me to narrow this analysis to a specific region, time period, or parameter? I can also generate detailed charts or export the relevant dataset.`,
    hasChart: false
  }
};
