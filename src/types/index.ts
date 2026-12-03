export interface GenerateContentParams {
  contentType: "song" | "film";
  topic: string;
  genre?: string;
  mood?: string;
}

export interface GeneratedContent {
  titles: string[];
  description: string;
  hashtags: string[];
  keywords: string[];
}

export interface GenerateApiResponse {
  success: boolean;
  data?: GeneratedContent;
  error?: string;
}