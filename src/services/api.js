const API_URL = 'http://localhost:5000/api';

// Members API
export const memberAPI = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/members`);
    return res.json();
  },
  
  create: async (data) => {
    const res = await fetch(`${API_URL}/members`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  
  delete: async (id) => {
    const res = await fetch(`${API_URL}/members/${id}`, {
      method: 'DELETE'
    });
    return res.json();
  }
};

// Transactions API
export const transactionAPI = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/transactions`);
    return res.json();
  },
  
  create: async (data) => {
    const res = await fetch(`${API_URL}/transactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  
  delete: async (id) => {
    const res = await fetch(`${API_URL}/transactions/${id}`, {
      method: 'DELETE'
    });
    return res.json();
  }
};

// Goals API
export const goalAPI = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/goals`);
    return res.json();
  },
  
  create: async (data) => {
    const res = await fetch(`${API_URL}/goals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  
  delete: async (id) => {
    const res = await fetch(`${API_URL}/goals/${id}`, {
      method: 'DELETE'
    });
    return res.json();
  },
  
  updateProgress: async (id, amount) => {
    const res = await fetch(`${API_URL}/goals/${id}/progress`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount })
    });
    return res.json();
  }
};
