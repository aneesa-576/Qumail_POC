// API client for making authenticated requests to the backend

export class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl;
  }

  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('qumail_token');
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
    };
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        ...this.getAuthHeaders(),
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  // Auth endpoints
  async login(email: string, password: string) {
    return this.request<{ token: string; user: any }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(name: string, email: string, password: string) {
    return this.request<{ token: string; user: any }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  }

  // Email endpoints
  async getInboxEmails() {
    return this.request<any[]>('/api/emails/inbox');
  }

  async getSentEmails() {
    return this.request<any[]>('/api/emails/sent');
  }

  async getEmailById(id: string) {
    return this.request<any>(`/api/emails/${id}`);
  }

  async sendEmail(emailData: {
    toEmail: string;
    subject: string;
    encryptedBody: string;
    securityLevel: number;
    attachments?: { name: string; encryptedData: string }[];
  }) {
    return this.request<{ message: string; email: any }>('/api/emails/send', {
      method: 'POST',
      body: JSON.stringify(emailData),
    });
  }

  async deleteEmail(id: string) {
    return this.request<{ message: string }>(`/api/emails/${id}`, {
      method: 'DELETE',
    });
  }

  // Crypto keys endpoints
  async getCryptoKeys() {
    return this.request<any[]>('/api/keys');
  }

  async refreshKeys() {
    return this.request<{ message: string; keys: any[] }>('/api/keys/refresh', {
      method: 'POST',
    });
  }

  async revokeKey(id: string) {
    return this.request<{ message: string }>(`/api/keys/${id}/revoke`, {
      method: 'POST',
    });
  }

  // User profile endpoints
  async getUserProfile() {
    return this.request<any>('/api/user/profile');
  }

  async updateProfile(profileData: { name: string; email: string }) {
    return this.request<{ message: string }>('/api/user/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  async updatePassphrase(oldPassphrase: string, newPassphrase: string) {
    return this.request<{ message: string }>('/api/user/passphrase', {
      method: 'PUT',
      body: JSON.stringify({ oldPassphrase, newPassphrase }),
    });
  }
}

export const apiClient = new ApiClient();