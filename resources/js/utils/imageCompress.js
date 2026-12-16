/**
 * Compress an image file via HTML5 canvas before upload to stay lightweight on shared hosting.
 */
export const compressImageForUpload = (
    file,
    { maxDimension = 1600, quality = 0.84, maxBytes = 2.6 * 1024 * 1024 } = {}
) => {
    return new Promise((resolve) => {
        if (!file || !file.type?.startsWith('image/')) {
            resolve(file);
            return;
        }

        const objectUrl = URL.createObjectURL(file);
        const img = new Image();

        img.onload = () => {
            try {
                let { width, height } = img;
                const needsResize = width > maxDimension || height > maxDimension;

                if (!needsResize && file.size <= 900 * 1024) {
                    URL.revokeObjectURL(objectUrl);
                    resolve(file);
                    return;
                }

                if (needsResize) {
                    if (width >= height) {
                        height = Math.round((height * maxDimension) / width);
                        width = maxDimension;
                    } else {
                        width = Math.round((width * maxDimension) / height);
                        height = maxDimension;
                    }
                }

                const canvas = document.createElement('canvas');
                canvas.width = Math.max(1, width);
                canvas.height = Math.max(1, height);
                const ctx = canvas.getContext('2d');
                if (!ctx) {
                    URL.revokeObjectURL(objectUrl);
                    resolve(file);
                    return;
                }

                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                const outputMime = file.type === 'image/png' && file.size <= maxBytes ? 'image/webp' : 'image/jpeg';
                const ext = outputMime === 'image/webp' ? 'webp' : 'jpg';
                const baseName = file.name.replace(/\.[^.]+$/, '') || 'handout';

                canvas.toBlob(
                    (blob) => {
                        URL.revokeObjectURL(objectUrl);
                        if (!blob || blob.size >= file.size) {
                            resolve(file);
                            return;
                        }
                        resolve(new File([blob], `${baseName}.${ext}`, { type: outputMime }));
                    },
                    outputMime,
                    quality
                );
            } catch (_) {
                URL.revokeObjectURL(objectUrl);
                resolve(file);
            }
        };

        img.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            resolve(file);
        };

        img.src = objectUrl;
    });
};
