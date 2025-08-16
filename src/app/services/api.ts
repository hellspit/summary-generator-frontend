const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://summary-generator-backend-e0f3.onrender.com';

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

  async generateSummaryFromFile(file: File, instructions: string): Promise<SummaryResponse> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('instructions', instructions);

    const response = await fetch(`${API_BASE_URL}/api/summarize-upload`, {
      method: 'POST',
      body: formData,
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
