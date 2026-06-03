// ─────────────────────────────────────────────
// DeepTrace — script.js
// Features: file upload, drag & drop, URL scan,
//           example images, Sightengine API,
//           results + checklist, scan history,
//           stats dashboard, PDF report export
// ─────────────────────────────────────────────

// ── GRAB ELEMENTS ──
const fileInput       = document.getElementById('fileInput');
const dropzone        = document.getElementById('dropzone');
const previewWrap     = document.getElementById('previewWrap');
const previewImg      = document.getElementById('previewImg');
const clearBtn        = document.getElementById('clearBtn');
const analyseBtn      = document.getElementById('analyseBtn');
const loader          = document.getElementById('loader');
const apiUserInput    = document.getElementById('apiUser');
const apiSecretInput  = document.getElementById('apiSecret');

// Tab switcher
const tabUpload       = document.getElementById('tabUpload');
const tabURL          = document.getElementById('tabURL');
const panelUpload     = document.getElementById('panelUpload');
const panelURL        = document.getElementById('panelURL');

// URL panel elements
const urlInput        = document.getElementById('urlInput');
const loadURLBtn      = document.getElementById('loadURLBtn');
const previewWrapURL  = document.getElementById('previewWrapURL');
const previewImgURL   = document.getElementById('previewImgURL');
const clearURLBtn     = document.getElementById('clearURLBtn');

// Results
const resultsSection  = document.getElementById('resultsSection');
const verdictCard     = document.getElementById('verdictCard');
const verdictText     = document.getElementById('verdictText');
const aiBar           = document.getElementById('aiBar');
const realBar         = document.getElementById('realBar');
const aiScore         = document.getElementById('aiScore');
const realScore       = document.getElementById('realScore');
const explanation     = document.getElementById('explanation');
const resetBtn        = document.getElementById('resetBtn');
const exportBtn       = document.getElementById('exportBtn');

// Checklist
const checklistScore  = document.getElementById('checklistScore');
const checkboxes      = document.querySelectorAll('.check-item input[type="checkbox"]');

// History
const historySection  = document.getElementById('historySection');
const historyList     = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

// Stats dashboard
const statTotal       = document.getElementById('statTotal');
const statAI          = document.getElementById('statAI');
const statReal        = document.getElementById('statReal');
const statRate        = document.getElementById('statRate');

// Example buttons
const exampleBtns     = document.querySelectorAll('.example-btn');

// ── STATE ──
let selectedFile       = null;   // File object (upload mode)
let selectedURL        = null;   // URL string (URL mode)
let selectedPreviewURL = null;   // Used for history thumbnail & PDF
let currentMode        = 'upload'; // 'upload' or 'url'
let lastResult         = null;   // Store last API result for PDF export
let lastFileName       = '';     // Store last file/url name for PDF

// Session stats
let stats = { total: 0, ai: 0, real: 0 };

// ─────────────────────────────────────────────
// TAB SWITCHER
// ─────────────────────────────────────────────
tabUpload.addEventListener('click', () => {
  currentMode = 'upload';
  tabUpload.classList.add('active');
  tabURL.classList.remove('active');
  panelUpload.style.display = 'block';
  panelURL.style.display = 'none';
  // Reset URL mode state
  selectedURL = null;
  urlInput.value = '';
  previewWrapURL.style.display = 'none';
  checkAnalyseReady();
});

tabURL.addEventListener('click', () => {
  currentMode = 'url';
  tabURL.classList.add('active');
  tabUpload.classList.remove('active');
  panelURL.style.display = 'block';
  panelUpload.style.display = 'none';
  // Reset upload mode state
  selectedFile = null;
  previewImg.src = '';
  dropzone.style.display = 'block';
  previewWrap.style.display = 'none';
  checkAnalyseReady();
});

// ─────────────────────────────────────────────
// URL SCAN — load image from pasted URL
// ─────────────────────────────────────────────
loadURLBtn.addEventListener('click', async () => {
  const url = urlInput.value.trim();
  if (!url) { alert('Please enter an image URL.'); return; }

  // Basic URL validation
  try { new URL(url); } catch { alert('Please enter a valid URL.'); return; }

  loadURLBtn.textContent = 'Loading...';
  loadURLBtn.disabled = true;

  try {
    // Fetch the image and convert to a blob so we can preview it
    // and also send it to Sightengine
    const response = await fetch(url);
    if (!response.ok) throw new Error('Could not fetch image.');
    const blob = await response.blob();

    if (!blob.type.startsWith('image/')) {
      throw new Error('URL does not point to an image file.');
    }

    // Convert blob to File so it can be sent to the API
    const filename = url.split('/').pop().split('?')[0] || 'url-image.jpg';
    selectedFile = new File([blob], filename, { type: blob.type });
    selectedURL  = url;

    // Show preview
    selectedPreviewURL = URL.createObjectURL(blob);
    previewImgURL.src  = selectedPreviewURL;
    previewWrapURL.style.display = 'flex';

    checkAnalyseReady();

  } catch (err) {
    alert('Failed to load image: ' + err.message);
  } finally {
    loadURLBtn.textContent = 'Load';
    loadURLBtn.disabled = false;
  }
});

// Clear URL preview
clearURLBtn.addEventListener('click', () => {
  selectedFile = null;
  selectedURL  = null;
  selectedPreviewURL = null;
  urlInput.value = '';
  previewImgURL.src = '';
  previewWrapURL.style.display = 'none';
  checkAnalyseReady();
});

// ─────────────────────────────────────────────
// FILE UPLOAD
// ─────────────────────────────────────────────
fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) handleFile(file);
});

dropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropzone.classList.add('dragover');
});

dropzone.addEventListener('dragleave', () => {
  dropzone.classList.remove('dragover');
});

dropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropzone.classList.remove('dragover');
  const file = e.dataTransfer.files[0];
  if (file) handleFile(file);
});

function handleFile(file) {
  if (!file.type.startsWith('image/')) {
    alert('Please upload an image file (JPG, PNG, WEBP).');
    return;
  }
  selectedFile = file;
  selectedPreviewURL = URL.createObjectURL(file);
  previewImg.src = selectedPreviewURL;
  dropzone.style.display = 'none';
  previewWrap.style.display = 'flex';
  checkAnalyseReady();
}

clearBtn.addEventListener('click', () => {
  selectedFile = null;
  selectedPreviewURL = null;
  previewImg.src = '';
  fileInput.value = '';
  dropzone.style.display = 'block';
  previewWrap.style.display = 'none';
  checkAnalyseReady();
});

// ─────────────────────────────────────────────
// EXAMPLE BUTTONS
// ─────────────────────────────────────────────
exampleBtns.forEach(btn => {
  btn.addEventListener('click', async () => {
    const url   = btn.dataset.url;
    const label = btn.dataset.label;
    btn.classList.add('loading');
    btn.textContent = 'Loading...';
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const file = new File([blob], `${label.replace(' ', '-')}.jpg`, { type: blob.type });
      handleFile(file);
    } catch {
      alert('Could not load example image. Please upload one manually.');
    } finally {
      btn.classList.remove('loading');
      btn.innerHTML = label === 'AI Face' ? '🤖 AI Face' : '📷 Real Photo';
    }
  });
});

// ─────────────────────────────────────────────
// CHECK IF ANALYSE BUTTON SHOULD BE ENABLED
// ─────────────────────────────────────────────
function checkAnalyseReady() {
  // Enable only if a file is ready (either from upload or URL fetch)
  analyseBtn.disabled = !selectedFile;
}

// ─────────────────────────────────────────────
// ANALYSE BUTTON
// ─────────────────────────────────────────────
analyseBtn.addEventListener('click', async () => {
  const apiUser   = apiUserInput.value.trim();
  const apiSecret = apiSecretInput.value.trim();

  if (!apiUser || !apiSecret) {
    alert('Please enter your Sightengine API User and API Secret.');
    return;
  }

  if (!selectedFile) {
    alert('Please select or load an image first.');
    return;
  }

  analyseBtn.style.display = 'none';
  loader.style.display = 'flex';

  try {
    const formData = new FormData();
    formData.append('media', selectedFile);
    formData.append('models', 'genai');
    formData.append('api_user', apiUser);
    formData.append('api_secret', apiSecret);

    const response = await fetch('https://api.sightengine.com/1.0/check.json', {
      method: 'POST',
      body: formData
    });

    const data = await response.json();

    if (data.status === 'failure') {
      throw new Error(data.error?.message || 'API error. Check your credentials.');
    }

    // Store result for PDF export
    lastResult   = data;
    lastFileName = currentMode === 'url' ? (selectedURL || 'URL Image') : selectedFile.name;

    displayResults(data, lastFileName, selectedPreviewURL);

  } catch (err) {
    alert('Something went wrong: ' + err.message);
    analyseBtn.style.display = 'block';
  } finally {
    loader.style.display = 'none';
  }
});

// ─────────────────────────────────────────────
// DISPLAY RESULTS
// ─────────────────────────────────────────────
function displayResults(data, fileName, thumbURL) {
  const aiGenScore   = data.type?.ai_generated ?? 0;
  const realGenScore = 1 - aiGenScore;
  const aiPercent    = Math.round(aiGenScore * 100);
  const realPercent  = Math.round(realGenScore * 100);

  aiBar.style.width   = aiPercent + '%';
  realBar.style.width = realPercent + '%';
  aiScore.textContent   = aiPercent + '%';
  realScore.textContent = realPercent + '%';

  const isAI = aiPercent >= 60;
  verdictText.textContent = isAI ? '⚠ Likely AI Generated' : '✓ Likely Authentic';
  verdictCard.classList.toggle('danger', isAI);
  verdictCard.classList.toggle('safe', !isAI);

  explanation.innerHTML = generateExplanation(aiPercent);

  // Reset checklist
  checkboxes.forEach(cb => cb.checked = false);
  updateChecklistScore();

  // Update stats dashboard
  updateStats(isAI);

  // Add to history
  addToHistory(fileName, thumbURL, aiPercent, isAI);

  resultsSection.style.display = 'block';
  resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// ─────────────────────────────────────────────
// STATS DASHBOARD
// ─────────────────────────────────────────────
function updateStats(isAI) {
  stats.total++;
  if (isAI) stats.ai++; else stats.real++;

  statTotal.textContent = stats.total;
  statAI.textContent    = stats.ai;
  statReal.textContent  = stats.real;

  // Detection rate = % of scans that were flagged as AI
  const rate = Math.round((stats.ai / stats.total) * 100);
  statRate.textContent = rate + '%';

  // Colour the rate: high = red, low = green
  statRate.className = 'stat-value ' + (rate >= 50 ? 'danger' : 'safe');
}

// ─────────────────────────────────────────────
// GENERATE EXPLANATION
// ─────────────────────────────────────────────
function generateExplanation(aiPercent) {
  if (aiPercent >= 80) {
    return `<strong>High confidence — AI Generated (${aiPercent}%)</strong><br/>
    This image shows strong indicators of AI generation. Common signs include unnatural skin textures,
    inconsistent lighting, background distortions, or pixel-level artefacts typical of generative models
    such as GANs or diffusion models. Exercise extreme caution if this image was used to establish identity or trust.`;
  } else if (aiPercent >= 60) {
    return `<strong>Moderate confidence — Possibly AI Generated (${aiPercent}%)</strong><br/>
    This image has notable signs of AI manipulation or generation. It may be a deepfake, an AI-enhanced photo,
    or a composite image. We recommend verifying this image through an additional source before trusting it.`;
  } else if (aiPercent >= 30) {
    return `<strong>Low confidence — Uncertain (${aiPercent}%)</strong><br/>
    The analysis is inconclusive. The image shows some minor indicators that could be consistent with AI processing,
    but they are not strong enough to make a definitive call. Treat with mild caution.`;
  } else {
    return `<strong>Likely Authentic (${aiPercent}% AI score)</strong><br/>
    No strong indicators of AI generation were detected. This image appears to be a real photograph.
    However, no detection tool is 100% accurate — always apply critical thinking when assessing media online.`;
  }
}

// ─────────────────────────────────────────────
// CHECKLIST
// ─────────────────────────────────────────────
checkboxes.forEach(cb => cb.addEventListener('change', updateChecklistScore));

function updateChecklistScore() {
  const checked = document.querySelectorAll('.check-item input[type="checkbox"]:checked').length;
  const total   = checkboxes.length;
  checklistScore.textContent = `${checked} / ${total} checks passed`;
  checklistScore.style.color = checked === total ? 'var(--accent)' : checked >= total / 2 ? 'var(--text)' : 'var(--accent2)';
}

// ─────────────────────────────────────────────
// HISTORY LOG
// ─────────────────────────────────────────────
function addToHistory(fileName, thumbURL, aiPercent, isAI) {
  historySection.style.display = 'block';
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const item = document.createElement('div');
  item.className = 'history-item';
  item.innerHTML = `
    <img class="history-thumb" src="${thumbURL}" alt="thumb" />
    <div class="history-info">
      <p class="history-name">${fileName}</p>
      <p class="history-time">Scanned at ${time}</p>
    </div>
    <p class="history-score">AI: ${aiPercent}%</p>
    <span class="history-verdict ${isAI ? 'danger' : 'safe'}">
      ${isAI ? '⚠ AI Generated' : '✓ Authentic'}
    </span>
  `;
  historyList.prepend(item);
}

clearHistoryBtn.addEventListener('click', () => {
  historyList.innerHTML = '';
  historySection.style.display = 'none';
});

// ─────────────────────────────────────────────
// PDF REPORT EXPORT
// ─────────────────────────────────────────────
exportBtn.addEventListener('click', () => {
  if (!lastResult) return;

  // jsPDF is loaded via CDN in index.html
  // window.jspdf.jsPDF is how we access it from the CDN build
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const aiPercent   = Math.round((lastResult.type?.ai_generated ?? 0) * 100);
  const realPercent = 100 - aiPercent;
  const isAI        = aiPercent >= 60;
  const verdict     = isAI ? 'LIKELY AI GENERATED' : 'LIKELY AUTHENTIC';
  const now         = new Date().toLocaleString();

  // ── PAGE STYLING ──
  // Header bar
  doc.setFillColor(19, 19, 26);       // --surface colour
  doc.rect(0, 0, 210, 40, 'F');

  // Logo text
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(0, 245, 160);      // --accent green
  doc.text('DeepTrace', 15, 22);

  doc.setFontSize(10);
  doc.setTextColor(107, 107, 133);    // --muted
  doc.text('AI-Generated Image Detection Report', 15, 32);

  // Scan date top right
  doc.setFontSize(9);
  doc.text(`Generated: ${now}`, 195, 22, { align: 'right' });

  // ── SCANNED IMAGE ──
  // Embed the preview image if available
  if (selectedPreviewURL) {
    try {
      doc.addImage(selectedPreviewURL, 'JPEG', 15, 50, 60, 60);
    } catch (e) {
      // If image embed fails, just skip it silently
    }
  }

  // ── RESULT DETAILS ──
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(232, 232, 240);    // --text
  doc.text('Scan Details', 85, 58);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(107, 107, 133);
  doc.text('File / Source:', 85, 68);
  doc.setTextColor(232, 232, 240);
  // Truncate long filenames so they don't overflow
  const shortName = lastFileName.length > 50 ? lastFileName.substring(0, 47) + '...' : lastFileName;
  doc.text(shortName, 85, 75);

  doc.setTextColor(107, 107, 133);
  doc.text('Verdict:', 85, 85);
  // Colour verdict: red or green
  doc.setTextColor(isAI ? 255 : 0, isAI ? 77 : 245, isAI ? 109 : 160);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(verdict, 85, 93);

  // ── SCORE BARS (drawn as rectangles) ──
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(107, 107, 133);
  doc.text('AI Generated Score:', 85, 103);

  // Background bar
  doc.setFillColor(42, 42, 58);
  doc.roundedRect(85, 106, 110, 6, 3, 3, 'F');
  // Filled bar (red)
  doc.setFillColor(255, 77, 109);
  doc.roundedRect(85, 106, 110 * (aiPercent / 100), 6, 3, 3, 'F');
  doc.setTextColor(232, 232, 240);
  doc.text(`${aiPercent}%`, 200, 111, { align: 'right' });

  doc.setTextColor(107, 107, 133);
  doc.text('Authentic Score:', 85, 120);
  doc.setFillColor(42, 42, 58);
  doc.roundedRect(85, 123, 110, 6, 3, 3, 'F');
  doc.setFillColor(0, 245, 160);
  doc.roundedRect(85, 123, 110 * (realPercent / 100), 6, 3, 3, 'F');
  doc.setTextColor(232, 232, 240);
  doc.text(`${realPercent}%`, 200, 128, { align: 'right' });

  // ── EXPLANATION ──
  doc.setDrawColor(42, 42, 58);
  doc.line(15, 125, 195, 125);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(232, 232, 240);
  doc.text('Analysis Summary', 15, 135);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(107, 107, 133);

  // Strip HTML tags from explanation text
  const plainExplanation = explanation.innerText || explanation.textContent;
  // splitTextToSize wraps long text to fit the page width
  const lines = doc.splitTextToSize(plainExplanation, 180);
  doc.text(lines, 15, 143);

  // ── CHECKLIST ──
  const yStart = 143 + lines.length * 5 + 8;

  doc.setDrawColor(42, 42, 58);
  doc.line(15, yStart - 3, 195, yStart - 3);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(232, 232, 240);
  doc.text('Manual Checklist Results', 15, yStart + 5);

  doc.setFontSize(9);
  const checkItems = document.querySelectorAll('.check-item');
  let y = yStart + 13;

  checkItems.forEach(item => {
    const checked = item.querySelector('input').checked;
    const label   = item.querySelector('span').textContent;

    // Tick or cross symbol
    doc.setTextColor(checked ? 0 : 255, checked ? 245 : 77, checked ? 160 : 109);
    doc.text(checked ? '✓' : '✗', 15, y);

    doc.setTextColor(checked ? 232 : 107, checked ? 232 : 107, checked ? 240 : 133);
    doc.setFont('helvetica', 'normal');
    doc.text(label, 22, y);
    y += 7;
  });

  // ── FOOTER ──
  doc.setFillColor(19, 19, 26);
  doc.rect(0, 282, 210, 15, 'F');
  doc.setFontSize(8);
  doc.setTextColor(107, 107, 133);
  doc.text('DeepTrace — Built for awareness. Results are indicative only and should not be used as sole evidence.', 105, 290, { align: 'center' });

  // ── SAVE THE PDF ──
  const safeName = lastFileName.replace(/[^a-z0-9]/gi, '_').substring(0, 30);
  doc.save(`DeepTrace_Report_${safeName}.pdf`);
});

// ─────────────────────────────────────────────
// RESET BUTTON
// ─────────────────────────────────────────────
resetBtn.addEventListener('click', () => {
  resultsSection.style.display = 'none';
  verdictCard.classList.remove('danger', 'safe');
  aiBar.style.width   = '0%';
  realBar.style.width = '0%';
  aiScore.textContent   = '—';
  realScore.textContent = '—';
  verdictText.textContent = '—';
  explanation.innerHTML = '';
  checkboxes.forEach(cb => cb.checked = false);
  updateChecklistScore();

  // Reset upload
  selectedFile = null;
  selectedPreviewURL = null;
  previewImg.src = '';
  fileInput.value = '';
  dropzone.style.display = 'block';
  previewWrap.style.display = 'none';

  // Reset URL
  selectedURL = null;
  urlInput.value = '';
  previewImgURL.src = '';
  previewWrapURL.style.display = 'none';

  analyseBtn.disabled = true;
  analyseBtn.style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
