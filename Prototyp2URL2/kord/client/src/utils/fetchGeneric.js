export function fetchGeneric(endpoint, opts) {
  return fetch(endpoint, { mode: "cors", ...opts })
    .then(res => {
      if (res.status < 200 || res.status >= 300) {
        return Promise.reject(res);
      }

      return res.text();
    })
    .then(text => {
      try {
        return JSON.parse(text);
      } catch {
        return text;
      }
    });
}

// client/src/utils/fetchApi.js
const API_BASE = "http://localhost:5000/api"; // твій .NET бекенд

export async function fetchApi(endpoint, options = {}) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("jwt")}`, // твій JWT з бекенду
            ...options.headers,
        },
    });

    if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
    }

    return response.json();
}

