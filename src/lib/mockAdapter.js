/**
 * mockAdapter.js
 * Wraps all services with mock responses so the app works fully
 * without a real backend during development/demo.
 *
 * Activated automatically when the API is unreachable
 * (the services catch the error and fall through to this layer).
 */

import { MOCK_USERS, mockStore, addMockContent, updateMockStatus } from './mockData';

// Fake delay to simulate network
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

// ── Auth ─────────────────────────────────────────────────────────────────────
export async function mockLogin({ email, password }) {
  await delay();
  const user = MOCK_USERS.find((u) => u.email === email && u.password === password);
  if (!user) throw { response: { data: { message: 'Invalid email or password' } } };
  const safe = { ...user };
  delete safe.password;
  return { token: `mock-token-${safe.id}`, user: safe };
}

// ── Content ───────────────────────────────────────────────────────────────────
export async function mockGetMyContent() {
  await delay(300);
  return { data: mockStore.content };
}

export async function mockGetAllContent() {
  await delay(300);
  return { data: mockStore.content };
}

export async function mockGetPending() {
  await delay(300);
  return { data: mockStore.content.filter((c) => c.status === 'pending') };
}

export async function mockGetLiveContent() {
  await delay(200);
  return { data: mockStore.content.filter((c) => c.status === 'approved') };
}

export async function mockUploadContent(formData) {
  await delay(1200);
  const file = formData.get('file');
  const item = addMockContent({
    title:            formData.get('title'),
    subject:          formData.get('subject'),
    description:      formData.get('description'),
    startTime:        formData.get('startTime'),
    endTime:          formData.get('endTime'),
    rotationDuration: Number(formData.get('rotationDuration')),
    _file:            file,
    fileUrl:          file ? URL.createObjectURL(file) : 'https://picsum.photos/seed/new/1200/675',
  });
  return { data: item };
}

export async function mockApprove(id) {
  await delay(500);
  updateMockStatus(id, 'approved');
  return { success: true };
}

export async function mockReject(id, reason) {
  await delay(500);
  updateMockStatus(id, 'rejected', reason);
  return { success: true };
}
