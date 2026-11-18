// DeepTrace student prototype. Each function has one clear job.
import { classifyImage } from './model.js';

// 1. Find the HTML elements we need.
const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');
const fileMessage = document.getElementById('fileMessage');
const analyseButton = document.getElementById('analyseButton');
const clearButton = document.getElementById('clearButton');
const statusMessage = document.getElementById('statusMessage');
const resultSection = document.getElementById('resultSection');
const resultLabel = document.getElementById('resultLabel');
const resultScore = document.getElementById('resultScore');

let selectedImage = null;
let previewURL = null;

// 2. Check the file before trying to analyse it.
function validateImage(file) {
  if (!file) return 'Please choose an image.';
  if (file.type !== 'image/jpeg' && file.type !== 'image/png') {
    return 'Only JPG and PNG images are supported.';
  }
  if (file.size > 10 * 1024 * 1024) {
    return 'Please choose an image smaller than 10 MB.';
  }
  return ''; // Empty string means no error.
}

// 3. Show the selected image to the user.
function showPreview(file) {
  if (previewURL) URL.revokeObjectURL(previewURL);
  previewURL = URL.createObjectURL(file);
  imagePreview.src = previewURL;
  imagePreview.hidden = false;
  fileMessage.textContent = file.name;
}

// 4. Handle a new file selection.
imageInput.addEventListener('change', () => {
  clearSelection();
  const file = imageInput.files[0];
  const error = validateImage(file);
  if (error) {
    statusMessage.textContent = error;
    return;
  }
  selectedImage = file;
  showPreview(file);
  analyseButton.disabled = false;
});

// 5. Clear the preview and results.
function clearSelection() {
  selectedImage = null;
  if (previewURL) URL.revokeObjectURL(previewURL);
  previewURL = null;
  imagePreview.removeAttribute('src');
  imagePreview.hidden = true;
  fileMessage.textContent = 'No image selected.';
  statusMessage.textContent = '';
  resultSection.hidden = true;
  analyseButton.disabled = true;
}

clearButton.addEventListener('click', () => {
  imageInput.value = '';
  clearSelection();
});

// 6. Analyse only when a real model is available.
analyseButton.addEventListener('click', async () => {
  if (!selectedImage) return;
  analyseButton.disabled = true;
  resultSection.hidden = true;
  statusMessage.textContent = 'Preparing image analysis...';

  try {
    const result = await classifyImage(selectedImage);
    // Validate the output so an invalid response is not shown as a result.
    if (!result || !['AI-generated', 'Authentic'].includes(result.label) ||
        typeof result.score !== 'number' || result.score < 0 || result.score > 1) {
      throw new Error('The model returned an invalid result.');
    }
    resultLabel.textContent = 'Prediction: ' + result.label;
    resultScore.textContent = 'Model score: ' + (result.score * 100).toFixed(1) + '%';
    resultSection.hidden = false;
    statusMessage.textContent = 'Analysis completed.';
  } catch (error) {
    statusMessage.textContent = error.message;
  } finally {
    analyseButton.disabled = false;
  }
});
