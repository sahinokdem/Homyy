import { useRef, useState } from 'react';
import { ImagePlus, Loader2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { extractErrorMessage } from '../api/client.js';

const MAX_PHOTOS = 10;

/**
 * Shared photo upload component. Every listing category
 * (Ev/Oda, Ev Arkadaşı, Eşya) reuses this exact component and
 * the same /api/photos/upload endpoint.
 */
export default function PhotoUpload({ photoUrls, onChange }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList ?? []);
    if (!files.length) return;

    if (photoUrls.length + files.length > MAX_PHOTOS) {
      toast.error(`En fazla ${MAX_PHOTOS} fotoğraf yükleyebilirsiniz.`);
      return;
    }

    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));

    setUploading(true);
    try {
      const res = await api.post('/photos/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onChange([...photoUrls, ...res.data.urls]);
      toast.success(`${res.data.urls.length} fotoğraf yüklendi.`);
    } catch (error) {
      toast.error(extractErrorMessage(error, 'Fotoğraf yüklenemedi.'));
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const removePhoto = (url) => {
    onChange(photoUrls.filter((u) => u !== url));
  };

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {photoUrls.map((url, i) => (
          <div key={url} className="group relative aspect-square overflow-hidden rounded-lg border border-line">
            <img src={url} alt={`Fotoğraf ${i + 1}`} className="h-full w-full object-cover" />
            {i === 0 && (
              <span className="absolute left-1.5 top-1.5 rounded bg-ink/80 px-1.5 py-0.5 text-[10px] font-medium text-white">
                Kapak
              </span>
            )}
            <button
              type="button"
              onClick={() => removePhoto(url)}
              aria-label="Fotoğrafı kaldır"
              className="absolute right-1.5 top-1.5 rounded-full bg-white p-1 shadow-float transition hover:scale-110"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}

        {photoUrls.length < MAX_PHOTOS && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-line text-muted transition hover:border-ink hover:text-ink disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <ImagePlus className="h-6 w-6" />
            )}
            <span className="text-xs font-medium">
              {uploading ? 'Yükleniyor...' : 'Fotoğraf Ekle'}
            </span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <p className="mt-2 text-xs text-muted">
        JPEG, PNG veya WebP · fotoğraf başına en fazla 10MB · ilk fotoğraf kapak olur
      </p>
    </div>
  );
}
