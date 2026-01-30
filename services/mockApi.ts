
import { EnergyRecord, User } from '../types';
import { INITIAL_RECORDS } from '../constants';

const RECORDS_KEY = 'energy_x_records';
const USER_KEY = 'energy_x_user';

export const mockApi = {
  // Auth
  login: async (username: string): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user: User = { id: 'u1', username, role: 'admin' };
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        resolve(user);
      }, 800);
    });
  },

  logout: () => {
    localStorage.removeItem(USER_KEY);
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  },

  // Records CRUD
  getRecords: async (): Promise<EnergyRecord[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = localStorage.getItem(RECORDS_KEY);
        if (!data) {
          localStorage.setItem(RECORDS_KEY, JSON.stringify(INITIAL_RECORDS));
          resolve(INITIAL_RECORDS);
        } else {
          resolve(JSON.parse(data));
        }
      }, 500);
    });
  },

  addRecord: async (record: Omit<EnergyRecord, 'id'>): Promise<EnergyRecord> => {
    const records = await mockApi.getRecords();
    const newRecord = { ...record, id: Math.random().toString(36).substr(2, 9) };
    const updated = [newRecord, ...records];
    localStorage.setItem(RECORDS_KEY, JSON.stringify(updated));
    return newRecord;
  },

  updateRecord: async (record: EnergyRecord): Promise<EnergyRecord> => {
    const records = await mockApi.getRecords();
    const updated = records.map(r => r.id === record.id ? record : r);
    localStorage.setItem(RECORDS_KEY, JSON.stringify(updated));
    return record;
  },

  deleteRecord: async (id: string): Promise<void> => {
    const records = await mockApi.getRecords();
    const updated = records.filter(r => r.id !== id);
    localStorage.setItem(RECORDS_KEY, JSON.stringify(updated));
  }
};
