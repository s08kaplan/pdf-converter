const form = document.getElementById('uploadForm');
const imageInput = document.getElementById('imageInput');
const fileNameDisplay = document.getElementById('fileName');
const convertBtn = document.getElementById('convertBtn');
const loader = document.getElementById('loader');

imageInput.addEventListener('change', (e) => {
  if (e.target.files.length > 0) {
    const file = e.target.files[0];
    fileNameDisplay.textContent = `Selected: ${file.name}`;
    convertBtn.disabled = false;
  }
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const file = imageInput.files[0];
  if (!file) return;
  
  const formData = new FormData();
  formData.append('image', file);
  
  convertBtn.classList.add('hidden');
  loader.classList.remove('hidden');
  
  try {
    const response = await fetch('http://localhost:2345/convert', {
      method: 'POST',
      body: formData
    });
    
    if (!response.ok) throw new Error('Conversion failed');
    
  
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${file.name.substring(0, file.name.lastIndexOf('.')) || file.name}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
    
  } catch (err) {
    alert('An error occurred during conversion.');
    console.error(err);
  } finally {
    loader.classList.add('hidden');
    convertBtn.classList.remove('hidden');
  }
});