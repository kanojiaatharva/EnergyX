
import { BuildingType, EnergyRecord } from './types';

export const APP_NAME = 'ENERGY-X';

export const INITIAL_RECORDS: EnergyRecord[] = [
  { id: '1', date: '2024-01-15', consumption: 450, cost: 67.5, building: BuildingType.CLASSROOM, deviceName: 'HVAC Unit A', status: 'optimal' },
  { id: '2', date: '2024-01-18', consumption: 1200, cost: 180, building: BuildingType.LABORATORY, deviceName: 'Main Server Rack', status: 'warning' },
  { id: '3', date: '2024-02-05', consumption: 800, cost: 120, building: BuildingType.DORMITORY, deviceName: 'Water Heater', status: 'critical' },
  { id: '4', date: '2024-02-12', consumption: 300, cost: 45, building: BuildingType.LIBRARY, deviceName: 'LED Lighting', status: 'optimal' },
  { id: '5', date: '2024-03-01', consumption: 550, cost: 82.5, building: BuildingType.ADMIN, deviceName: 'Printers Cluster', status: 'optimal' },
  { id: '6', date: '2024-03-20', consumption: 950, cost: 142.5, building: BuildingType.CLASSROOM, deviceName: 'Projectors', status: 'optimal' },
];

export const BUILDING_COLORS: Record<string, string> = {
  [BuildingType.CLASSROOM]: '#10b981', // Emerald 500
  [BuildingType.LABORATORY]: '#3b82f6', // Blue 500
  [BuildingType.DORMITORY]: '#f59e0b', // Amber 500
  [BuildingType.LIBRARY]: '#8b5cf6', // Violet 500
  [BuildingType.ADMIN]: '#64748b', // Slate 500
};
