/**
 * Mock data for ecoPilot prototype
 * All data is simulated for UX/UI demonstration
 */

export interface Device {
  id: string;
  name: string;
  room: string;
  icon: string; // MaterialIcons name
  watts: number;
  isOn: boolean;
  dailyKwh: number;
  sparkline: number[]; // 24 data points for sparkline
}

export interface Insight {
  id: string;
  type: 'time-shift' | 'temperature' | 'standby' | 'anomaly';
  icon: string;
  title: string;
  description: string;
  savings: string;
  actionLabel: string;
  accentColor: string;
}

export interface Automation {
  id: string;
  name: string;
  description: string;
  icon: string;
  accentColor: string;
  isActive: boolean;
  nextRun: string;
  monthlySavings: string;
}

export const DEVICES: Device[] = [
  {
    id: '1',
    name: 'Smart Fridge',
    room: 'Kitchen',
    icon: 'kitchen',
    watts: 120,
    isOn: true,
    dailyKwh: 2.9,
    sparkline: [80, 90, 85, 120, 110, 95, 85, 80, 90, 100, 115, 130, 120, 110, 105, 95, 85, 90, 100, 110, 120, 115, 105, 95],
  },
  {
    id: '2',
    name: 'Washing Machine',
    room: 'Bathroom',
    icon: 'local-laundry-service',
    watts: 0,
    isOn: false,
    dailyKwh: 1.2,
    sparkline: [0, 0, 0, 0, 0, 0, 0, 0, 800, 1200, 1500, 1200, 800, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  {
    id: '3',
    name: 'Air Conditioner',
    room: 'Bedroom',
    icon: 'ac-unit',
    watts: 850,
    isOn: true,
    dailyKwh: 6.8,
    sparkline: [0, 0, 0, 0, 0, 0, 200, 400, 600, 800, 850, 850, 850, 850, 850, 850, 800, 600, 400, 200, 0, 0, 0, 0],
  },
  {
    id: '4',
    name: 'Television',
    room: 'Living Room',
    icon: 'tv',
    watts: 95,
    isOn: true,
    dailyKwh: 1.1,
    sparkline: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 50, 80, 95, 95, 95, 95, 95, 0],
  },
  {
    id: '5',
    name: 'Desktop PC',
    room: 'Office',
    icon: 'computer',
    watts: 280,
    isOn: true,
    dailyKwh: 3.4,
    sparkline: [0, 0, 0, 0, 0, 0, 0, 0, 100, 200, 280, 280, 280, 280, 280, 280, 280, 280, 200, 100, 0, 0, 0, 0],
  },
  {
    id: '6',
    name: 'Water Heater',
    room: 'Bathroom',
    icon: 'hot-tub',
    watts: 0,
    isOn: false,
    dailyKwh: 4.5,
    sparkline: [0, 0, 0, 0, 0, 0, 2000, 2000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2000, 2000, 0, 0, 0, 0],
  },
];

export const INSIGHTS: Insight[] = [
  {
    id: '1',
    type: 'time-shift',
    icon: 'flash-on',
    title: 'Shift to Off-Peak',
    description: 'Run your washing machine between 11 PM – 6 AM to take advantage of cheaper electricity rates.',
    savings: '€2.40/mo',
    actionLabel: 'Apply',
    accentColor: '#A8E06C',
  },
  {
    id: '2',
    type: 'temperature',
    icon: 'thermostat',
    title: 'Optimize AC Temperature',
    description: 'Your AC runs 2°C colder than needed. Raising it slightly could save 12% energy without comfort loss.',
    savings: '€4.80/mo',
    actionLabel: 'Adjust',
    accentColor: '#4A90D9',
  },
  {
    id: '3',
    type: 'standby',
    icon: 'schedule',
    title: 'Reduce Standby Power',
    description: 'Your TV stays on standby for 18 hrs/day. Smart scheduling could cut this phantom load significantly.',
    savings: '€1.20/mo',
    actionLabel: 'Schedule',
    accentColor: '#F7E94A',
  },
  {
    id: '4',
    type: 'anomaly',
    icon: 'warning',
    title: 'Fridge Anomaly Detected',
    description: 'Your fridge used 15% more energy than usual today. Consider checking the door seal or thermostat.',
    savings: '—',
    actionLabel: 'Details',
    accentColor: '#FF6B6B',
  },
];

export const AUTOMATIONS: Automation[] = [
  {
    id: '1',
    name: 'Night Mode',
    description: 'Turns off AC, TV, and standby devices at bedtime',
    icon: 'nightlight-round',
    accentColor: '#4A90D9',
    isActive: true,
    nextRun: '11:30 PM',
    monthlySavings: '€8.50',
  },
  {
    id: '2',
    name: 'Off-Peak Charging',
    description: 'Runs washing machine & dishwasher during cheap hours',
    icon: 'flash-on',
    accentColor: '#F7E94A',
    isActive: true,
    nextRun: '11:00 PM',
    monthlySavings: '€5.20',
  },
  {
    id: '3',
    name: 'Smart Heating',
    description: 'Learns your schedule and pre-heats 30 min before arrival',
    icon: 'home',
    accentColor: '#A8E06C',
    isActive: false,
    nextRun: '5:30 PM',
    monthlySavings: '€12.00',
  },
];

export const WEEKLY_USAGE = [
  { day: 'Mon', kwh: 9.2, lastWeek: 10.5 },
  { day: 'Tue', kwh: 8.7, lastWeek: 9.8 },
  { day: 'Wed', kwh: 11.3, lastWeek: 10.2 },
  { day: 'Thu', kwh: 7.8, lastWeek: 9.1 },
  { day: 'Fri', kwh: 10.1, lastWeek: 11.0 },
  { day: 'Sat', kwh: 12.5, lastWeek: 13.2 },
  { day: 'Sun', kwh: 8.2, lastWeek: 9.4 },
];

export const ELECTRICITY_PRICES = [
  { hour: '12 AM', price: 0.08, isCheap: true },
  { hour: '2 AM', price: 0.06, isCheap: true },
  { hour: '4 AM', price: 0.07, isCheap: true },
  { hour: '6 AM', price: 0.12, isCheap: false },
  { hour: '8 AM', price: 0.22, isCheap: false },
  { hour: '10 AM', price: 0.28, isCheap: false },
  { hour: '12 PM', price: 0.30, isCheap: false },
  { hour: '2 PM', price: 0.32, isCheap: false },
  { hour: '4 PM', price: 0.29, isCheap: false },
  { hour: '6 PM', price: 0.35, isCheap: false },
  { hour: '8 PM', price: 0.25, isCheap: false },
  { hour: '10 PM', price: 0.15, isCheap: true },
];

// Summary stats
export const TODAY_STATS = {
  currentKw: 1.24,
  todayKwh: 8.2,
  todayCost: 1.84,
  monthKwh: 186.4,
  monthCost: 41.23,
  savingsThisMonth: 12.40,
  savingsGoal: 15.00,
  learningProgress: 78,
};
