import * as SecureStore from 'expo-secure-store';
import { DEFAULT_API_URL } from '../config/api';

const TOKEN_KEY = 'studentsync_auth_token';
const API_URL_KEY = 'studentsync_api_url';

export async function getToken() {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function saveToken(token) {
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function clearToken() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

export async function getApiBaseUrl() {
  const saved = await SecureStore.getItemAsync(API_URL_KEY);
  return (saved || DEFAULT_API_URL).replace(/\/+$/, '');
}

export async function saveApiBaseUrl(url) {
  const cleaned = url.trim().replace(/\/+$/, '');
  await SecureStore.setItemAsync(API_URL_KEY, cleaned);
  return cleaned;
}

export async function apiRequest(endpoint, options = {}) {
  const baseUrl = await getApiBaseUrl();
  const token = await getToken();

  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: options.method || 'GET',
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
    });

    const text = await response.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { message: 'Unexpected server response.' };
    }

    if (!response.ok) {
      const error = new Error(data.message || `Request failed (${response.status})`);
      error.status = response.status;
      error.errors = data.errors || {};
      throw error;
    }

    return data;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Request timed out. Check your laptop IP and make sure Laravel is running with --host=0.0.0.0.');
    }
    if (err.message === 'Network request failed') {
      throw new Error('Cannot connect to Laravel server. Check Wi-Fi, IPv4 address, and run: php artisan serve --host=0.0.0.0 --port=8000');
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}
