"use client";

import type { ReactNode } from "react";
import { useId } from "react";

type FilePickButtonProps = {
  accept: string;
  children: ReactNode;
  className: string;
  capture?: "user" | "environment";
  onFileSelected?: (file: File) => void;
};

export default function FilePickButton({
  accept,
  children,
  className,
  capture,
  onFileSelected,
}: FilePickButtonProps) {
  const inputId = useId();

  return (
    <label htmlFor={inputId} className={`file-pick ${className}`}>
      {children}
      <input
        id={inputId}
        className="visually-hidden"
        type="file"
        accept={accept}
        capture={capture}
        onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          if (file) onFileSelected?.(file);
          event.currentTarget.value = "";
        }}
      />
    </label>
  );
}