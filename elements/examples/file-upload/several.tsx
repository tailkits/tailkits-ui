import { FileUpload, FileUploadNote, FileUploadText } from "@/components/tailkits/ui/file-upload";

export function FileUploadSeveral() {
  return (
    <FileUpload
      id="upload-shots"
      name="shots"
      accept="image/*"
      multiple
      maxSize={5242880}
      className="w-full max-w-sm"
    >
      <FileUploadText>
        Drop screenshots here, or <u>browse</u>
      </FileUploadText>
      <FileUploadNote>As many as you like, up to 5 MB each</FileUploadNote>
    </FileUpload>
  );
}
