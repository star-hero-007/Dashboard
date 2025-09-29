// apiService.ts
// API service for communicating with Flask backend

// ========================
// Environment-safe API URL
// ========================
const API_BASE_URL =
  (typeof process !== 'undefined' ? process.env.REACT_APP_API_URL : undefined) ||
  (typeof import.meta !== 'undefined' ? (import.meta.env.VITE_API_URL as string) : undefined) ||
  'http://localhost:5000/api';

// ========================
// API Response Types
// ========================
export interface ServiceRequest {
  id: string;
  title: string;
  category: string;
  status: 'pending' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: string;
  resolvedAt?: string;
  assignedTo?: string;
}

export interface DashboardStats {
  totalRequests: number;
  resolvedRequests: number;
  pendingRequests: number;
  urgentRequests: number;
}

export interface CategoryData {
  name: string;
  value: number;
  color: string;
}

export interface TrendData {
  date: string;
  newRequests: number;
  resolvedRequests: number;
}

export interface StatusData {
  month: string;
  resolved: number;
  pending: number;
  inProgress: number;
}

// ========================
// API Service Class
// ========================
class ApiService {
  private async fetchData<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`Failed to fetch ${endpoint}:`, error);
      throw error;
    }
  }

  // Dashboard Statistics
  async getDashboardStats(): Promise<DashboardStats> {
    return this.fetchData<DashboardStats>('/dashboard/stats');
  }

  // Service Category Distribution
  async getCategoryData(): Promise<CategoryData[]> {
    return this.fetchData<CategoryData[]>('/analytics/categories');
  }

  // Request Trends Over Time
  async getTrendData(): Promise<TrendData[]> {
    return this.fetchData<TrendData[]>('/analytics/trends');
  }

  // Status Distribution by Month
  async getStatusData(): Promise<StatusData[]> {
    return this.fetchData<StatusData[]>('/analytics/status');
  }

  // Get All Service Requests (with optional filters)
  async getServiceRequests(filters?: {
    category?: string;
    status?: string;
    dateRange?: string;
  }): Promise<ServiceRequest[]> {
    const queryParams = filters ? `?${new URLSearchParams(filters).toString()}` : '';
    return this.fetchData<ServiceRequest[]>(`/requests${queryParams}`);
  }
}

// ========================
// Export Singleton
// ========================
export const apiService = new ApiService();
