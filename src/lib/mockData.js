/**
 * mockData.js
 * In-memory mock data used when NEXT_PUBLIC_USE_MOCK=true
 * (or when the real API is unavailable during development)
 */

export const MOCK_USERS = [
  {
    id: 'u1',
    name: 'Priya Sharma',
    email: 'teacher@school.edu',
    password: 'password123',
    role: 'teacher',
  },
  {
    id: 'u2',
    name: 'Dr. Ramesh Kumar',
    email: 'principal@school.edu',
    password: 'password123',
    role: 'principal',
  },
];

let _idCounter = 10;
const newId = () => `c${++_idCounter}`;

export const MOCK_CONTENT = [
  {
    id: 'c1', _id: 'c1',
    title: 'Introduction to Algebra',
    subject: 'mathematics',
    description: 'Basic algebraic concepts for Grade 8 students.',
    status: 'approved',
    teacherId: 'u1',
    teacherName: 'Priya Sharma',
    startTime: '2026-05-05T08:00:00.000Z',
    endTime:   '2026-05-05T18:00:00.000Z',
    rotationDuration: 30,
    fileUrl: 'https://picsum.photos/seed/algebra/1200/675',
    createdAt: '2026-05-04T10:00:00.000Z',
  },
  {
    id: 'c2', _id: 'c2',
    title: 'Photosynthesis Explained',
    subject: 'science',
    description: 'How plants convert sunlight to energy.',
    status: 'pending',
    teacherId: 'u1',
    teacherName: 'Priya Sharma',
    startTime: '2026-05-06T09:00:00.000Z',
    endTime:   '2026-05-06T17:00:00.000Z',
    rotationDuration: 20,
    fileUrl: 'https://picsum.photos/seed/science/1200/675',
    createdAt: '2026-05-04T11:00:00.000Z',
  },
  {
    id: 'c3', _id: 'c3',
    title: 'World War II Overview',
    subject: 'history',
    description: 'A concise overview of World War II events.',
    status: 'rejected',
    rejectionReason: 'Content is not aligned with the current curriculum. Please revise.',
    teacherId: 'u1',
    teacherName: 'Priya Sharma',
    startTime: '2026-05-07T08:00:00.000Z',
    endTime:   '2026-05-07T16:00:00.000Z',
    rotationDuration: 45,
    fileUrl: 'https://picsum.photos/seed/history/1200/675',
    createdAt: '2026-05-03T09:00:00.000Z',
  },
  {
    id: 'c4', _id: 'c4',
    title: 'Shakespeare Sonnets',
    subject: 'english',
    description: 'Analysis of selected sonnets.',
    status: 'pending',
    teacherId: 'u1',
    teacherName: 'Priya Sharma',
    startTime: '2026-05-08T09:00:00.000Z',
    endTime:   '2026-05-08T15:00:00.000Z',
    rotationDuration: 60,
    fileUrl: 'https://picsum.photos/seed/english/1200/675',
    createdAt: '2026-05-04T14:00:00.000Z',
  },
  {
    id: 'c5', _id: 'c5',
    title: 'Map Reading Skills',
    subject: 'geography',
    description: 'Understanding topographic maps and coordinates.',
    status: 'approved',
    teacherId: 'u1',
    teacherName: 'Priya Sharma',
    startTime: '2026-05-05T07:00:00.000Z',
    endTime:   '2026-05-05T19:00:00.000Z',
    rotationDuration: 25,
    fileUrl: 'https://picsum.photos/seed/geography/1200/675',
    createdAt: '2026-05-02T12:00:00.000Z',
  },
];

// In-memory store (mutable for mock mutations)
export let mockStore = { content: [...MOCK_CONTENT] };

export function addMockContent(item) {
  const newItem = {
    ...item,
    id: newId(),
    _id: newId(),
    status: 'pending',
    createdAt: new Date().toISOString(),
    teacherId: 'u1',
    teacherName: 'Priya Sharma',
    fileUrl: URL.createObjectURL(item._file || new Blob()),
  };
  mockStore.content.unshift(newItem);
  return newItem;
}

export function updateMockStatus(id, status, reason) {
  mockStore.content = mockStore.content.map((c) =>
    c.id === id || c._id === id
      ? { ...c, status, ...(reason ? { rejectionReason: reason } : {}) }
      : c
  );
}
