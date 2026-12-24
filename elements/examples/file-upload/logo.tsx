import { FileUpload, FileUploadNote, FileUploadText } from "@/components/tailkits/ui/file-upload";

export function FileUploadLogo() {
  return (
    <FileUpload
      id="upload-logo"
      name="logo"
      accept=".svg,.png"
      maxSize={1048576}
      className="w-full max-w-sm"
    >
      <FileUploadText>
        Drop your logo here, or <u>browse</u>
      </FileUploadText>
      <FileUploadNote>SVG or PNG, up to 1 MB</FileUploadNote>
    </FileUpload>
  );
}
