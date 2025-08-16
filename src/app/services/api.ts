const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface SummaryRequest {
  text: string;
  instructions: string;
}

export interface SummaryResponse {
  summary: string;
  success: boolean;
  message: string;
}

export interface ShareRequest {
  summary: string;
  recipients: string[];
  subject: string;
}

export interface ShareResponse {
  success: boolean;
  message: string;
}

export const api = {
  async generateSummary(request: SummaryRequest): Promise<SummaryResponse> {
    const response = await fetch(`${API_BASE_URL}/api/summarize`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  },

  async shareSummary(request: ShareRequest): Promise<ShareResponse> {
    const response = await fetch(`${API_BASE_URL}/api/share`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  },

  async healthCheck() {
    const response = await fetch(`${API_BASE_URL}/api/health`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },
};
