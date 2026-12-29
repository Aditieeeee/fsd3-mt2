const rawBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_BASE_URL = rawBaseUrl.trim().replace(/\/+$/, '').replace(/\/api$/i, '');
const ITEMS_URL = `${API_BASE_URL}/api/items`;

const handleResponse = async (response) => {
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`Unexpected server response (HTTP ${response.status})`);
  }
  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || `Request failed with status ${response.status}`);
  }
  return payload;
};

export const getItems = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.search && filters.search.trim()) params.set('search', filters.search.trim());
  if (filters.reportType && filters.reportType !== 'All') params.set('reportType', filters.reportType);
  if (filters.category && filters.category !== 'All') params.set('category', filters.category);
  if (filters.status && filters.status !== 'All') params.set('status', filters.status);

  const query = params.toString();
  const response = await fetch(query ? `${ITEMS_URL}?${query}` : ITEMS_URL);
  return handleResponse(response);
};

export const getItemById = async (id) => {
  const response = await fetch(`${ITEMS_URL}/${encodeURIComponent(id)}`);
  return handleResponse(response);
};

export const createItem = async (itemData) => {
  const response = await fetch(ITEMS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(itemData),
  });
  return handleResponse(response);
};

export const updateItem = async (id, itemData) => {
  const response = await fetch(`${ITEMS_URL}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(itemData),
  });
  return handleResponse(response);
};

export const deleteItem = async (id) => {
  const response = await fetch(`${ITEMS_URL}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};