export const mockTanks = [
  {
    id: 'TANK001',
    name: 'Tank 1 - Guppies',
    species: 'Guppy',
    count: 12,
    status: 'healthy',
    temperature: 76,
    pH: 7.2,
    alerts: [],
    lastMaintenance: '2024-02-14',
  },
  {
    id: 'TANK002',
    name: 'Tank 2 - Tetras',
    species: 'Neon Tetra',
    count: 15,
    status: 'alert',
    temperature: 74,
    pH: 6.8,
    alerts: ['Water change needed', 'Filter cleaning recommended'],
    lastMaintenance: '2024-02-12',
  },
  {
    id: 'TANK003',
    name: 'Tank 3 - Plecos',
    species: 'Pleco',
    count: 3,
    status: 'healthy',
    temperature: 78,
    pH: 7.0,
    alerts: [],
    lastMaintenance: '2024-02-13',
  },
  {
    id: 'TANK004',
    name: 'Tank 4 - Cichlids',
    species: 'Cichlid',
    count: 8,
    status: 'warning',
    temperature: 80,
    pH: 7.5,
    alerts: ['High temperature'],
    lastMaintenance: '2024-02-10',
  },
]

export const mockFishDetails = {
  TANK001: {
    species: 'Guppy',
    count: 12,
    age: '3 months',
    color: 'Mixed (Red, Blue, Yellow)',
    diet: 'Flakes and small pellets',
    socialBehavior: 'Peaceful community fish',
    notes: 'Healthy population, good coloration',
  },
  TANK002: {
    species: 'Neon Tetra',
    count: 15,
    age: '2 months',
    color: 'Blue and Red stripes',
    diet: 'Micro pellets',
    socialBehavior: 'Schools well in groups',
    notes: 'Need to monitor for ich disease',
  },
}

export const mockEmployees = [
  { id: 'EMP001', name: 'John Smith', email: 'john@aquatic.com', assignedTanks: ['TANK001', 'TANK002'] },
  { id: 'EMP002', name: 'Sarah Johnson', email: 'sarah@aquatic.com', assignedTanks: ['TANK003', 'TANK004'] },
  { id: 'EMP003', name: 'Mike Davis', email: 'mike@aquatic.com', assignedTanks: ['TANK001'] },
]

export const mockMaintenanceCategories = [
  {
    id: 'HEATER',
    name: 'Heater',
    icon: '🔥',
    tasks: [
      { id: 'CHECK_TEMP', label: 'Check temperature', frequency: 'Daily' },
      { id: 'CLEAN_HEATER', label: 'Clean heater element', frequency: 'Monthly' },
    ],
  },
  {
    id: 'FOOD',
    name: 'Food',
    icon: '🍽️',
    tasks: [
      { id: 'FEED_MORNING', label: 'Feed (Morning)', frequency: 'Daily' },
      { id: 'FEED_EVENING', label: 'Feed (Evening)', frequency: 'Daily' },
      { id: 'CHECK_STOCK', label: 'Check food stock', frequency: 'Weekly' },
    ],
  },
  {
    id: 'MEDICINE',
    name: 'Medicine',
    icon: '💊',
    tasks: [
      { id: 'ADMINISTER', label: 'Administer treatment', frequency: 'As needed' },
      { id: 'MONITOR_HEALTH', label: 'Monitor fish health', frequency: 'Daily' },
    ],
  },
  {
    id: 'WATER',
    name: 'Water',
    icon: '💧',
    tasks: [
      { id: 'TEST_PH', label: 'Test pH', frequency: 'Weekly' },
      { id: 'CHANGE_WATER', label: 'Change water (25%)', frequency: 'Weekly' },
      { id: 'TEST_AMMONIA', label: 'Test ammonia', frequency: 'Weekly' },
    ],
  },
  {
    id: 'CLEANING',
    name: 'Cleaning',
    icon: '🧹',
    tasks: [
      { id: 'CLEAN_FILTER', label: 'Clean filter', frequency: 'Bi-weekly' },
      { id: 'CLEAN_GLASS', label: 'Clean glass walls', frequency: 'Weekly' },
      { id: 'REMOVE_ALGAE', label: 'Remove algae', frequency: 'Weekly' },
    ],
  },
]

export const mockQRCodes = [
  { id: 'QR001', tankId: 'TANK001', code: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAA' },
  { id: 'QR002', tankId: 'TANK002', code: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAA' },
  { id: 'QR003', tankId: 'TANK003', code: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAA' },
  { id: 'QR004', tankId: 'TANK004', code: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAA' },
]

export const mockMaintenanceLogs = [
  { id: 1, tankId: 'TANK001', employeeId: 'EMP001', task: 'Feed (Morning)', date: '2024-02-14', time: '08:30' },
  { id: 2, tankId: 'TANK001', employeeId: 'EMP001', task: 'Check temperature', date: '2024-02-14', time: '12:00' },
  { id: 3, tankId: 'TANK002', employeeId: 'EMP002', task: 'Change water (25%)', date: '2024-02-14', time: '10:00' },
  { id: 4, tankId: 'TANK003', employeeId: 'EMP002', task: 'Clean filter', date: '2024-02-13', time: '14:30' },
]
