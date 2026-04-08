export type FileValidationOptions = {
  maxSizeBytes?: number;
  allowedTypes?: string[];
};

export function validateFile(
  file: File,
  options: FileValidationOptions = {},
): string[] {
  const errors: string[] = [];

  if (options.maxSizeBytes && file.size > options.maxSizeBytes) {
    errors.push(
      `File is too large. Maximum size is ${Math.round(
        options.maxSizeBytes / 1024 / 1024,
      )}MB.`,
    );
  }

  if (
    options.allowedTypes?.length &&
    !options.allowedTypes.includes(file.type)
  ) {
    errors.push("File type is not allowed.");
  }

  return errors;
}
