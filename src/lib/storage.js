/**
 * Utilitas Export / Import JSON untuk backup konfigurasi AuraLane ke repo RexZone01.
 */
export function exportConfigJson(config, filename = 'auralane-config.json') {
  const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function importConfigJson(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file konfigurasi.'));
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object') {
          reject(new Error('Format JSON tidak valid.'));
          return;
        }
        resolve(parsed);
      } catch {
        reject(new Error('File bukan JSON yang valid.'));
      }
    };
    reader.readAsText(file);
  });
}
