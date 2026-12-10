// 사진 파일에서 QR을 읽어 인형 번호(1~24)를 돌려준다. 못 읽으면 null.
// 인형 카드의 QR에는 "SOMWAR-01" ~ "SOMWAR-24" 텍스트가 들어 있다.
import jsQR from 'jsqr';

export async function readDollQr(file) {
  let text = null;
  try {
    const bitmap = await createImageBitmap(file);

    // 1) 브라우저 내장 QR 인식기 (안드로이드 크롬 등)
    if ('BarcodeDetector' in window) {
      try {
        const found = await new window.BarcodeDetector({ formats: ['qr_code'] }).detect(bitmap);
        if (found[0]) text = found[0].rawValue;
      } catch {
        /* 지원하지 않으면 아래 방법으로 */
      }
    }

    // 2) 없으면 jsQR 라이브러리로 직접 분석
    if (!text) {
      const scale = Math.min(1, 1200 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const result = jsQR(ctx.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height);
      if (result) text = result.data;
    }
  } catch {
    return null;
  }

  return dollIdFromText(text);
}

// QR 글자("SOMWAR-07")에서 인형 번호(7)를 꺼낸다. 형식이 다르거나 1~24 밖이면 null.
export function dollIdFromText(text) {
  const match = text && text.match(/SOMWAR-(\d{1,2})/);
  const id = match ? Number(match[1]) : 0;
  return id >= 1 && id <= 24 ? id : null;
}
