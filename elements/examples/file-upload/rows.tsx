import { FileRow } from "@/components/tailkits/ui/file-upload";

export function FileUploadRows() {
  return (
    <ul className="m-0 grid w-full max-w-sm list-none gap-3 p-0">
      <FileRow name="lumen-logo.svg" meta="84 KB" />
      <FileRow name="lumen-cover.png" progress={62} />
      <FileRow name="brand-film.mov" error="Larger than 1 MB" />
    </ul>
  );
}
