export const MAX_SIZE_IMAGE = 5 * 1024 * 1000;

const allowedExtensions = ["png", "jpg", "jpeg", "gif", "webp", "svg"];

export const validateImageFiles = (fileTarget: FileList) => {
  const files = Array.from(fileTarget ?? []);

  return files.filter((file) => {
    const extension = file.name.split(".").pop()?.toLowerCase();
    const isValidExtension = extension && allowedExtensions.includes(extension);
    const isValidSize = file.size <= MAX_SIZE_IMAGE;

    if (!isValidExtension) {
      return false;
    }

    if (!isValidSize) {
      return false;
    }

    return true;
  });
};
