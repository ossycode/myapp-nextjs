import { apiUpload } from "./api-upload";
import { ApiUploadOptions, UploadValue } from "./form-data";

export function apiUploadFile<TResponse>(
  url: string,
  file: File,
  options: Omit<ApiUploadOptions, "body"> & {
    fieldName?: string;
    extraFields?: Record<string, UploadValue | UploadValue[]>;
  } = {},
) {
  return apiUpload<TResponse>(
    url,
    {
      [options.fieldName ?? "file"]: file,
      ...(options.extraFields ?? {}),
    },
    options,
  );
}

export function apiUploadFiles<TResponse>(
  url: string,
  files: File[],
  options: Omit<ApiUploadOptions, "body"> & {
    fieldName?: string;
    extraFields?: Record<string, UploadValue | UploadValue[]>;
  } = {},
) {
  return apiUpload<TResponse>(
    url,
    {
      [options.fieldName ?? "files"]: files,
      ...(options.extraFields ?? {}),
    },
    options,
  );
}
