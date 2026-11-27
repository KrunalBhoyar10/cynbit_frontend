const rawApiUrl = process.env.REACT_APP_API_URL;

const API_URL = rawApiUrl ? rawApiUrl.trim().replace(/\/+$/, "") : "";

export default API_URL;
