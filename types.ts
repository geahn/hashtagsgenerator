
export enum OutputMode {
  SINGLE = 'single',
  ARRAY = 'array',
}

export interface HashtagGenerationParams {
  text: string;
  count: number;
}

export interface GeminiHashtagResponse {
    hashtags: string[];
}
