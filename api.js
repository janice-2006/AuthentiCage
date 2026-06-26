// ==========================================
// API CONFIGURATION
// ==========================================
const API_BASE_URL = 'http://localhost:3000/api';

// ==========================================
// API HELPER FUNCTIONS
// ==========================================
async function apiCall(endpoint, options = {}) {
    try {
        const token = localStorage.getItem('authenticage_token');
        
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...(token && { 'Authorization': `Bearer ${token}` })
            },
            ...options
        };

        if (options.body && typeof options.body === 'object' && !(options.body instanceof FormData)) {
            config.body = JSON.stringify(options.body);
        }

        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        
        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Request failed' }));
            throw new Error(error.message || `HTTP ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error(`API Error [${endpoint}]:`, error);
        throw error;
    }
}

const API = {
    // Auth
    login: (credentials) => apiCall('/auth/login', { method: 'POST', body: credentials }),
    signup: (userData) => apiCall('/auth/signup', { method: 'POST', body: userData }),
    logout: () => apiCall('/auth/logout', { method: 'POST' }),
    
    // Dashboard
    getDashboard: () => apiCall('/dashboard'),
    getProjects: () => apiCall('/projects'),
    getProjectById: (id) => apiCall(`/projects/${id}`),
    createProject: (data) => apiCall('/projects', { method: 'POST', body: data }),
    
    // Activity
    getActivity: () => apiCall('/activity'),
    
    // Contributors
    getTopContributors: () => apiCall('/contributors/top'),
    getContributionStats: () => apiCall('/contributors/stats'),
    
    // Profile
    getProfile: () => apiCall('/profile'),
    updateProfile: (data) => apiCall('/profile', { method: 'PUT', body: data }),
    uploadPhoto: (formData) => apiCall('/profile/photo', { 
        method: 'POST', 
        body: formData,
        headers: {}
    }),
    removePhoto: () => apiCall('/profile/photo', { method: 'DELETE' }),
    
    // Tools
    getConnectedTools: () => apiCall('/tools'),
    connectTool: (toolId) => apiCall(`/tools/${toolId}/connect`, { method: 'POST' }),
    
    // Certificates
    generateCertificate: (data) => apiCall('/certificates', { method: 'POST', body: data })
};

// ==========================================
// UI HELPERS
// ==========================================
function showLoading(elementId) {
    const el = document.getElementById(elementId);
    if (el) {
        el.innerHTML = `
            <div class="flex items-center justify-center p-8">
                <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
            </div>
        `;
    }
}

function showError(elementId, message = 'Failed to load data') {
    const el = document.getElementById(elementId);
    if (el) {
        el.innerHTML = `
            <div class="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
                <svg class="w-8 h-8 text-red-500 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <p class="text-red-600 text-sm">${message}</p>
                <button onclick="location.reload()" class="mt-2 text-xs text-brand-600 hover:text-brand-900 font-medium">Retry</button>
            </div>
        `;
    }
}