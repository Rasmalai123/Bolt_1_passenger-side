export interface Bus {
  number: number;
  eta: string;
  crowd: 'Low' | 'Medium' | 'High';
  destination: string;
  route: string[];
}

export interface Station {
  name: string;
  arrivals: string[];
  currentBuses: string[];
}

export const mockData = {
  currentStop: "Main Bazaar (Stop 102)",
  destinations: ["Station Rd", "College", "Market"],
  buses: [
    { 
      number: 12, 
      eta: "3 min", 
      crowd: "Medium" as const, 
      destination: "College",
      route: ["Main Bazaar", "Station Rd", "College"]
    },
    { 
      number: 45, 
      eta: "9 min", 
      crowd: "Low" as const, 
      destination: "Market",
      route: ["Main Bazaar", "Station Rd", "Market"]
    },
    { 
      number: 22, 
      eta: "17 min", 
      crowd: "High" as const, 
      destination: "College",
      route: ["Main Bazaar", "Hospital", "College"]
    }
  ] as Bus[],
  stations: [
    { 
      name: "Main Bazaar", 
      arrivals: ["Bus 12 in 3m", "Bus 45 in 9m", "Bus 22 in 17m"],
      currentBuses: ["Bus 08", "Bus 31"]
    },
    { 
      name: "Station Rd", 
      arrivals: ["Bus 22 in 12m", "Bus 33 in 8m"],
      currentBuses: ["Bus 12"]
    },
    { 
      name: "College", 
      arrivals: ["Bus 12 in 18m", "Bus 44 in 25m"],
      currentBuses: []
    },
    { 
      name: "Market", 
      arrivals: ["Bus 45 in 15m"],
      currentBuses: ["Bus 07", "Bus 22"]
    }
  ] as Station[],
  allSchedule: [
    { number: 8, destination: "Hospital", eta: "2 min", crowd: "Low" as const },
    { number: 12, destination: "College", eta: "3 min", crowd: "Medium" as const },
    { number: 31, destination: "Railway Station", eta: "5 min", crowd: "High" as const },
    { number: 45, destination: "Market", eta: "9 min", crowd: "Low" as const },
    { number: 33, destination: "Airport", eta: "12 min", crowd: "Medium" as const },
    { number: 22, destination: "College", eta: "17 min", crowd: "High" as const },
    { number: 44, destination: "Industrial Area", eta: "20 min", crowd: "Low" as const },
    { number: 7, destination: "Market", eta: "25 min", crowd: "Medium" as const }
  ]
};