"use client";

export function Figure({
  svg,
  className,
}: {
  svg: string;
  className?: string;
}) {
  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: svg }}
      role="img"
      aria-label="Gambar soal"
    />
  );
}
