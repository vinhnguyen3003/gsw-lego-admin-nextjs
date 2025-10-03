// File: components/BankQrScanner.tsx
"use client";

import { Html5Qrcode } from "html5-qrcode";
import React, { useEffect, useRef, useState } from "react";

type ParsedResult = {
  raw: string;
  json?: any;
  emv?: Record<string, string>;
  note?: string;
};

export default function BankQrScanner({
  onSubmit,
  backendUrl,
}: {
  onSubmit?: (parsed: ParsedResult) => void; // optional callback
  backendUrl?: string; // optional endpoint to POST
}) {
  const qrRegionId = "html5qr-region";
  const html5QrcodeRef = useRef<Html5Qrcode | null>(null);
  const [cameras, setCameras] = useState<{ id: string; label: string }[]>([]);
  const [selectedCamera, setSelectedCamera] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [lastResult, setLastResult] = useState<ParsedResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const lastScanTimeRef = useRef<number>(0);

  // Debounce window in ms to avoid duplicate triggers
  const SCAN_DEBOUNCE_MS = 1500;

  useEffect(() => {
    // detect cameras
    Html5Qrcode.getCameras()
      .then((devices) => {
        const list = devices.map((d) => ({ id: d.id, label: d.label || d.id }));
        setCameras(list);
        if (list.length > 0) setSelectedCamera(list[0].id);
      })
      .catch((e) => {
        console.warn("Camera list error", e);
        setError(
          "Không thể truy cập danh sách camera. Hãy kiểm tra quyền camera.",
        );
      });

    return () => {
      stopScanner();
    };
  }, []);

  const startScanner = async () => {
    setError(null);
    if (!selectedCamera) {
      setError("Chưa chọn camera.");
      return;
    }

    try {
      if (!html5QrcodeRef.current) {
        html5QrcodeRef.current = new Html5Qrcode(
          qrRegionId,
          /* verbose= */ false,
        );
      }

      const config = {
        fps: 10,
        qrbox: { width: 300, height: 300 },
        disableFlip: false,
      };

      await html5QrcodeRef.current.start(
        { deviceId: { exact: selectedCamera } },
        config,
        (decodedText: string, decodedResult: any) => {
          const now = Date.now();
          if (now - lastScanTimeRef.current < SCAN_DEBOUNCE_MS) {
            return; // ignore duplicates
          }
          lastScanTimeRef.current = now;
          handleDecoded(decodedText);
        },
        (errorMessage) => {
          // optional scan failure callback
          // console.log("QR decode error", errorMessage)
        },
      );
      setScanning(true);
    } catch (e: any) {
      console.error("startScanner error", e);
      setError("Không thể bật camera: " + (e?.message || e));
    }
  };

  const stopScanner = async () => {
    try {
      if (html5QrcodeRef.current && html5QrcodeRef.current.getState() !== 3) {
        await html5QrcodeRef.current.stop();
      }
    } catch (e) {
      console.warn("stopScanner warning", e);
    } finally {
      setScanning(false);
    }
  };

  const handleDecoded = async (text: string) => {
    // parse result
    const parsed: ParsedResult = { raw: text };

    // try JSON
    try {
      parsed.json = JSON.parse(text);
    } catch (_) {
      // not JSON
    }

    // try EMV TLV (EMVCo QR) parse (very basic TLV parser)
    try {
      const emv = parseEmvTlv(text);
      if (Object.keys(emv).length > 0) parsed.emv = emv;
    } catch (_) {
      // ignore parse errors
    }

    setLastResult(parsed);
    // stop scanner after a successful read
    await stopScanner();

    // optional callback
    if (onSubmit) onSubmit(parsed);

    // default: send to backend if provided
    if (backendUrl) {
      try {
        await fetch(backendUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ parsed }),
        });
      } catch (e) {
        console.error("Error sending to backend", e);
      }
    }
  };

  const handleSendManual = async () => {
    if (!lastResult) return;
    if (!backendUrl) {
      setError("backendUrl chưa được cấu hình.");
      return;
    }
    try {
      const res = await fetch(backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ parsed: lastResult }),
      });
      if (!res.ok) throw new Error(await res.text());
      alert("Gửi thành công");
    } catch (e: any) {
      setError("Gửi thất bại: " + (e?.message || e));
    }
  };

  return (
    <div className="max-w-xl rounded-md border p-4">
      <h3 className="mb-2 text-lg font-semibold">Quét QR ngân hàng</h3>

      <div className="mb-2">
        <label className="mb-1 block text-sm">Chọn camera</label>
        <select
          value={selectedCamera ?? ""}
          onChange={(e) => setSelectedCamera(e.target.value)}
          className="rounded border p-2"
        >
          {cameras.length === 0 && (
            <option value="">(Không tìm thấy camera)</option>
          )}
          {cameras.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <div
          id={qrRegionId}
          style={{ width: 360, height: 360, margin: "0 auto" }}
        />
      </div>

      <div className="mb-3 flex gap-2">
        {!scanning ? (
          <button
            className="rounded bg-green-600 px-4 py-2 text-white"
            onClick={startScanner}
          >
            Bắt đầu quét
          </button>
        ) : (
          <button
            className="rounded bg-red-500 px-4 py-2 text-white"
            onClick={stopScanner}
          >
            Dừng
          </button>
        )}

        {lastResult && (
          <button
            className="rounded bg-blue-600 px-4 py-2 text-white"
            onClick={handleSendManual}
          >
            Gửi kết quả xuống BE
          </button>
        )}
      </div>

      {error && <div className="mb-2 text-sm text-red-600">Lỗi: {error}</div>}

      {lastResult && (
        <div className="rounded border bg-gray-50 p-3">
          <div className="mb-2 text-sm">
            <strong>Raw:</strong> {lastResult.raw}
          </div>
          {lastResult.json && (
            <div className="mb-2 text-sm">
              <strong>JSON:</strong>
              <pre className="text-xs whitespace-pre-wrap">
                {JSON.stringify(lastResult.json, null, 2)}
              </pre>
            </div>
          )}
          {lastResult.emv && (
            <div className="mb-2 text-sm">
              <strong>EMV fields:</strong>
              <pre className="text-xs whitespace-pre-wrap">
                {JSON.stringify(lastResult.emv, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Basic EMVCo TLV parser for payment QR payloads.
 * EMV TLV: [Tag(2)][Len(2)][Value(len)]
 * This is a simplified parser to extract top-level tags.
 */
function parseEmvTlv(input: string): Record<string, string> {
  const out: Record<string, string> = {};
  if (!input || typeof input !== "string") return out;

  // EMV QR often is ASCII string; some payloads contain only digits/tags.
  let i = 0;
  while (i + 4 <= input.length) {
    const tag = input.substring(i, i + 2);
    const lenStr = input.substring(i + 2, i + 4);
    const len = parseInt(lenStr, 10);
    if (Number.isNaN(len) || len < 0) break;
    const valueStart = i + 4;
    const valueEnd = valueStart + len;
    if (valueEnd > input.length) break;
    const value = input.substring(valueStart, valueEnd);
    out[tag] = value;
    i = valueEnd;
  }
  return out;
}
