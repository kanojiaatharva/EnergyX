
export interface User {
  id: string;
  username: string;
  role: 'admin' | 'user';
}

export enum BuildingType {
  CLASSROOM = 'Classroom',
  LABORATORY = 'Laboratory',
  DORMITORY = 'Dormitory',
  LIBRARY = 'Library',
  ADMIN = 'Administrative'
}

export interface EnergyRecord {
  id: string;
  date: string;
  consumption: number; // in kWh
  cost: number; // in USD or Local Currency
  building: BuildingType;
  deviceName: string;
  status: 'optimal' | 'warning' | 'critical';
}

export interface DashboardStats {
  totalConsumption: number;
  totalCost: number;
  efficiencyScore: number;
  activeAlerts: number;
}
