import { CONSTANTS } from "./constants_ref.js";

export async function getSharedSecret() {
  const result = await chrome.storage.local.get([CONSTANTS.STORAGE_KEYS.SHARED_SECRET]);
  return result[CONSTANTS.STORAGE_KEYS.SHARED_SECRET] || "";
}
export async function saveSharedSecret(secret) {
  await chrome.storage.local.set({ [CONSTANTS.STORAGE_KEYS.SHARED_SECRET]: secret });
}
export async function getQueue() {
  const result = await chrome.storage.local.get([CONSTANTS.STORAGE_KEYS.OFFLINE_QUEUE]);
  return result[CONSTANTS.STORAGE_KEYS.OFFLINE_QUEUE] || [];
}
export async function saveQueue(queue) {
  await chrome.storage.local.set({ [CONSTANTS.STORAGE_KEYS.OFFLINE_QUEUE]: queue });
}
export async function clearQueue() {
  await chrome.storage.local.set({ [CONSTANTS.STORAGE_KEYS.OFFLINE_QUEUE]: [] });
}
export async function setLastSync(data) {
  await chrome.storage.local.set({ [CONSTANTS.STORAGE_KEYS.LAST_SYNC]: { data, time: Date.now() } });
}
export async function getLastSync() {
  const result = await chrome.storage.local.get([CONSTANTS.STORAGE_KEYS.LAST_SYNC]);
  return result[CONSTANTS.STORAGE_KEYS.LAST_SYNC] || null;
}
export async function setLastError(error) {
  await chrome.storage.local.set({ [CONSTANTS.STORAGE_KEYS.LAST_ERROR]: { error, time: Date.now() } });
}
export async function getLastError() {
  const result = await chrome.storage.local.get([CONSTANTS.STORAGE_KEYS.LAST_ERROR]);
  return result[CONSTANTS.STORAGE_KEYS.LAST_ERROR] || null;
}
export async function setBackendStatus(status) {
  await chrome.storage.local.set({ [CONSTANTS.STORAGE_KEYS.BACKEND_STATUS]: status });
}
export async function getBackendStatus() {
  const result = await chrome.storage.local.get([CONSTANTS.STORAGE_KEYS.BACKEND_STATUS]);
  return result[CONSTANTS.STORAGE_KEYS.BACKEND_STATUS] || "unknown";
}
