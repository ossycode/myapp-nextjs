import { AxiosRequestConfig } from "axios";

export type FormDataValue =
  | File
  | Blob
  | string
  | number
  | boolean
  | null
  | undefined;

export function appendFormData(
  formData: FormData,
  key: string,
  value: FormDataValue | FormDataValue[],
) {
  if (Array.isArray(value)) {
    for (const item of value) {
      if (item === null || item === undefined) continue;
      formData.append(key, item instanceof Blob ? item : String(item));
    }
    return;
  }

  if (value === null || value === undefined) return;

  formData.append(key, value instanceof Blob ? value : String(value));
}

export type UploadValue =
  | File
  | Blob
  | string
  | number
  | boolean
  | null
  | undefined;

export type UploadBody = Record<string, UploadValue | UploadValue[]>;

export type ApiUploadOptions = {
  config?: AxiosRequestConfig;
  onProgress?: (progress: number) => void;
};
