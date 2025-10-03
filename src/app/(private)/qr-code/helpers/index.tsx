// Parse TLV 1 cấp
function parseTlv(str: string): Record<string, string> {
  const out: Record<string, string> = {};
  let i = 0;
  while (i + 4 <= str.length) {
    const tag = str.substring(i, i + 2);
    const len = parseInt(str.substring(i + 2, i + 4), 10);
    if (isNaN(len) || len < 0) break;
    const value = str.substring(i + 4, i + 4 + len);
    out[tag] = value;
    i += 4 + len;
  }
  return out;
}

// Map BIN → tên ngân hàng (mở rộng thêm nếu cần)
const BANK_BIN_MAP: Record<string, string> = {
  "970436": "Vietcombank",
  "970407": "Techcombank",
  "970422": "MB Bank",
  "970415": "ACB",
  "970418": "Sacombank",
  "970405": "BIDV",
  "970423": "VPBank", // cái mã pin này đang map sai
};

export function normalizeVietQRFromEmv(emv: Record<string, string>) {
  // Cấp 1: parse top-level (bạn đã có rồi)
  const top = emv;

  // Cấp 2: parse tag 38
  const level1 = top["38"] ? parseTlv(top["38"]) : {};

  // Cấp 3: parse tiếp TLV lồng trong tag 01 của 38
  const nested = level1["01"] ? parseTlv(level1["01"]) : {};

  // Lấy BIN & số TK theo thứ tự ưu tiên (bao trùm nhiều biến thể)
  const bankBin =
    nested["00"] || // biến thể phổ biến (như QR của bạn)
    level1["27"] || // một số QR cũ để BIN ở 27/28 ngay level1
    level1["28"] ||
    null;

  const accountNumber =
    nested["01"] || // số TK nằm trong 01 của TLV lồng
    (/^\d+$/.test(level1["01"] || "") ? level1["01"] : null); // fallback

  // Tiền tệ + số tiền + ghi chú
  const currency = top["53"] === "704" ? "VND" : top["53"] || null;
  const amount = top["54"] ? Number(top["54"].replace(/[^\d.]/g, "")) : null;
  const note = top["62"] ?? null;

  // Tên ngân hàng & tên chủ TK (nếu QR có encode 59)
  const bankName =
    bankBin && BANK_BIN_MAP[bankBin] ? BANK_BIN_MAP[bankBin] : null;
  const accountName = top["59"] || null;

  return {
    bankBin,
    bankName,
    accountNumber,
    accountName,
    amount,
    currency,
    note,
  };
}
