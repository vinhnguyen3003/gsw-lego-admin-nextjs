export const handleExcelFile = (dataExcel: Blob, fileName: string) => {
  // handle BOLB
  const blob = dataExcel;
  const url = window.URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;

  // get file name
  link.setAttribute("download", fileName);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url); // cleanup
};
