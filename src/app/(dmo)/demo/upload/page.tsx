"use client";

import * as React from "react";
import { Upload, FileText, AlertCircle } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ErrorState,
} from "@/components/ui";
import { validateFile } from "@/lib/api/uploads/file-validation";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoSection } from "@/components/demo/demo-section";
import { formatBytes } from "@/lib/utils/formatting";
import { Progress } from "@/components/ui/progress";

async function simulateUpload(onProgress: (value: number) => void) {
  return new Promise<void>((resolve) => {
    let progress = 0;

    const timer = setInterval(() => {
      progress += 10;
      onProgress(progress);

      if (progress >= 100) {
        clearInterval(timer);
        resolve();
      }
    }, 120);
  });
}

export default function DmoUploadPage() {
  const [singleFile, setSingleFile] = React.useState<File | null>(null);
  const [singleErrors, setSingleErrors] = React.useState<string[]>([]);
  const [singleProgress, setSingleProgress] = React.useState(0);
  const [singleUploading, setSingleUploading] = React.useState(false);
  const [singleSuccess, setSingleSuccess] = React.useState(false);

  const [multipleFiles, setMultipleFiles] = React.useState<File[]>([]);
  const [multipleErrors, setMultipleErrors] = React.useState<string[]>([]);
  const [multipleProgress, setMultipleProgress] = React.useState(0);
  const [multipleUploading, setMultipleUploading] = React.useState(false);
  const [multipleSuccess, setMultipleSuccess] = React.useState(false);

  function handleSingleFile(file: File | null) {
    setSingleSuccess(false);
    setSingleProgress(0);
    setSingleFile(file);

    if (!file) {
      setSingleErrors([]);
      return;
    }

    const errors = validateFile(file, {
      maxSizeBytes: 5 * 1024 * 1024,
      allowedTypes: ["image/png", "image/jpeg", "application/pdf"],
    });

    setSingleErrors(errors);
  }

  function handleMultipleFiles(files: File[]) {
    setMultipleSuccess(false);
    setMultipleProgress(0);
    setMultipleFiles(files);

    const errors = files.flatMap((file) =>
      validateFile(file, {
        maxSizeBytes: 5 * 1024 * 1024,
        allowedTypes: ["image/png", "image/jpeg", "application/pdf"],
      }).map((error) => `${file.name}: ${error}`),
    );

    setMultipleErrors(errors);
  }

  async function uploadSingle() {
    if (!singleFile || singleErrors.length > 0) return;

    setSingleUploading(true);
    setSingleProgress(0);
    setSingleSuccess(false);

    try {
      await simulateUpload(setSingleProgress);
      setSingleSuccess(true);
    } finally {
      setSingleUploading(false);
    }
  }

  async function uploadMultiple() {
    if (multipleFiles.length === 0 || multipleErrors.length > 0) return;

    setMultipleUploading(true);
    setMultipleProgress(0);
    setMultipleSuccess(false);

    try {
      await simulateUpload(setMultipleProgress);
      setMultipleSuccess(true);
    } finally {
      setMultipleUploading(false);
    }
  }

  return (
    <div className="space-y-10">
      <DemoPageHeader
        title="Upload"
        description="Single file and multi-file upload patterns, validation, and progress."
      />

      <DemoSection title="Single file upload">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Choose file</CardTitle>
              <CardDescription>
                Accepts PNG, JPG, and PDF up to 5MB.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <input
                type="file"
                onChange={(e) => handleSingleFile(e.target.files?.[0] ?? null)}
                className="block w-full text-sm"
              />

              {singleFile ? (
                <div className="rounded-md border p-3">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {singleFile.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {singleFile.type || "Unknown type"} ·{" "}
                        {formatBytes(singleFile.size)}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              {singleErrors.length > 0 ? (
                <ErrorState
                  title="Validation failed"
                  description={singleErrors.join(" ")}
                />
              ) : null}

              {singleUploading ? <Progress value={singleProgress} /> : null}

              <div className="flex items-center gap-2">
                <Button
                  onClick={uploadSingle}
                  disabled={
                    !singleFile || singleErrors.length > 0 || singleUploading
                  }
                  loading={singleUploading}
                  leftIcon={<Upload className="h-4 w-4" />}
                >
                  Upload file
                </Button>

                {singleSuccess ? (
                  <Badge variant="success">Uploaded</Badge>
                ) : null}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>What to wire later</CardTitle>
              <CardDescription>
                Replace simulated upload with your real upload helper.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>Use `apiUploadFile()` for single file endpoints.</p>
              <p>Use `validateFile()` before sending.</p>
              <p>Use upload progress to power the progress bar.</p>
            </CardContent>
          </Card>
        </div>
      </DemoSection>

      <DemoSection title="Multiple file upload">
        <div className="space-y-4">
          <input
            type="file"
            multiple
            onChange={(e) =>
              handleMultipleFiles(Array.from(e.target.files ?? []))
            }
            className="block w-full text-sm"
          />

          {multipleFiles.length > 0 ? (
            <div className="space-y-2">
              {multipleFiles.map((file) => (
                <div
                  key={`${file.name}-${file.size}`}
                  className="flex items-center justify-between rounded-md border p-3"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {file.type || "Unknown type"} · {formatBytes(file.size)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {multipleErrors.length > 0 ? (
            <ErrorState
              title="Validation failed"
              description={multipleErrors.join(" ")}
            />
          ) : null}

          {multipleUploading ? <Progress value={multipleProgress} /> : null}

          <div className="flex items-center gap-2">
            <Button
              onClick={uploadMultiple}
              disabled={
                multipleFiles.length === 0 ||
                multipleErrors.length > 0 ||
                multipleUploading
              }
              loading={multipleUploading}
              leftIcon={<Upload className="h-4 w-4" />}
            >
              Upload files
            </Button>

            {multipleSuccess ? <Badge variant="success">Uploaded</Badge> : null}
          </div>
        </div>
      </DemoSection>

      <DemoSection title="Validation examples">
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Allowed types</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              PNG, JPG, PDF
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Max file size</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              5MB per file
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Typical failures</CardTitle>
            </CardHeader>
            <CardContent className="flex items-start gap-2 text-sm text-muted-foreground">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              Unsupported type, oversized file, missing file
            </CardContent>
          </Card>
        </div>
      </DemoSection>
    </div>
  );
}
