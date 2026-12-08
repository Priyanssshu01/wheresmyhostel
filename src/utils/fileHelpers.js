/**
 * Browser-side file validation & lightweight compression for Owner KYC Photos and PDF uploads.
 */

export function readAndCompressImageFile(file, maxDimension = 720) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No photo selected.'));
      return;
    }
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please upload a valid photo (JPG, PNG, or WEBP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read photo file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format.'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.82);
        resolve({ name: file.name, dataUrl: compressed });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function readPdfFile(file, maxKb = 800) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No PDF selected.'));
      return;
    }
    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      reject(new Error('Document must be uploaded strictly in PDF (.pdf) format.'));
      return;
    }
    if (file.size > maxKb * 1024) {
      reject(new Error(`PDF file size must be under ${maxKb} KB for fast verification sync.`));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read PDF file.'));
    reader.onload = () => {
      resolve({ name: file.name, dataUrl: String(reader.result || '') });
    };
    reader.readAsDataURL(file);
  });
}
