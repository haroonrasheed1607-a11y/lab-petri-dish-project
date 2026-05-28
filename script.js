const fileInput = document.querySelector("#rar-upload");
const fileName = document.querySelector("#file-name");

fileInput.addEventListener("change", () => {
  const selectedFile = fileInput.files[0];
  fileName.textContent = selectedFile ? selectedFile.name : "No file selected";
});
