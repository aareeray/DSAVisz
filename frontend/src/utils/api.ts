const API_BASE = '/api';

class ApiClient {
  private getToken(): string | null {
    return localStorage.getItem('token');
  }

  private async request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Auth
  async register(data: { username: string; email: string; password: string }) {
    return this.request<{ user: any; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async login(data: { email: string; password: string }) {
    return this.request<{ user: any; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getProfile() {
    return this.request<{ user: any }>('/auth/me');
  }

  async getStats() {
    return this.request<any>('/auth/stats');
  }

  // Algorithms
  async getAlgorithms(params?: { search?: string; category?: string }) {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.category) query.set('category', params.category);
    const qs = query.toString();
    return this.request<{ algorithms: any[] }>(`/algorithms${qs ? `?${qs}` : ''}`);
  }

  async getCategories() {
    return this.request<{ categories: any[] }>('/algorithms/categories');
  }

  async getAlgorithm(slug: string) {
    return this.request<{ algorithm: any }>(`/algorithms/${slug}`);
  }

  // Quiz
  async getQuizQuestions(params?: { algorithm?: string; category?: string; difficulty?: string; limit?: number }) {
    const query = new URLSearchParams();
    if (params?.algorithm) query.set('algorithm', params.algorithm);
    if (params?.category) query.set('category', params.category);
    if (params?.difficulty) query.set('difficulty', params.difficulty);
    if (params?.limit) query.set('limit', params.limit.toString());
    const qs = query.toString();
    return this.request<{ questions: any[]; total: number }>(`/quiz/questions${qs ? `?${qs}` : ''}`);
  }

  async submitQuiz(data: { answers: any[]; algorithmSlug?: string; categorySlug?: string; timeTaken?: number }) {
    return this.request<any>('/quiz/submit', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getQuizHistory() {
    return this.request<{ results: any[] }>('/quiz/history');
  }
}

export const api = new ApiClient();
