import { axiosClient } from "../browser-client";
import { ApiUploadOptions, appendFormData, UploadBody } from "./form-data";

export async function apiUpload<TResponse>(
  url: string,
  body: UploadBody,
  options: ApiUploadOptions = {},
): Promise<TResponse> {
  const formData = new FormData();

  for (const [key, value] of Object.entries(body)) {
    appendFormData(formData, key, value);
  }

  const response = await axiosClient.post<TResponse>(url, formData, {
    ...options.config,
    headers: {
      ...(options.config?.headers ?? {}),
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress: (event) => {
      if (!options.onProgress || !event.total) return;
      const percent = Math.round((event.loaded / event.total) * 100);
      options.onProgress(percent);
    },
  });

  return response.data;
}
