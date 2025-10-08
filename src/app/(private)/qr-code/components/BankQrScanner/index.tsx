"use client";

import { Scanner } from "@yudiel/react-qr-scanner";
import React, { useEffect, useState } from "react";

import { normalizeVietQRFromEmv } from "../../helpers";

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
  onSubmit?: (parsed: ParsedResult) => void;
  backendUrl?: string;
}) {
  const [lastResult, setLastResult] = useState<ParsedResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState<boolean>(true);

  const [cameras, setCameras] = useState<MediaDeviceInfo[]>([]);
  const [selectedCameraId, setSelectedCameraId] = useState<string | null>(null);

  const [lastScanTime, setLastScanTime] = useState<number>(0);
  const SCAN_DEBOUNCE_MS = 1500;
  const [cameraReady, setCameraReady] = useState(false);

  // 📸 Lấy danh sách camera
  const loadCameras = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices.filter((d) => d.kind === "videoinput");
      setCameras(videoDevices);

      const backCam =
        videoDevices.find((d) => d.label.toLowerCase().includes("back")) ||
        videoDevices[0];
      if (backCam) setSelectedCameraId(backCam.deviceId);
    } catch (err) {
      console.error(err);
      setError("Không thể lấy danh sách camera.");
    }
  };

  const requestCameraAccess = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ video: true });
      await loadCameras();
      setCameraReady(true);
      setScanning(true);
      setError(null);
    } catch (err) {
      console.error("Không lấy được quyền camera:", err);
      setError(
        "Không thể truy cập camera. Hãy kiểm tra quyền trong trình duyệt.",
      );
    }
  };

  // 🧠 Xử lý khi quét được QR
  const handleDecoded = async (results: any[]) => {
    if (!results?.length) return;
    const text = results[0]?.rawValue;
    if (!text) return;

    const now = Date.now();
    if (now - lastScanTime < SCAN_DEBOUNCE_MS) return;
    setLastScanTime(now);

    const parsed: ParsedResult = { raw: text };

    try {
      parsed.json = JSON.parse(text);
    } catch (_) {}

    try {
      const emv = parseEmvTlv(text);
      if (Object.keys(emv).length > 0) parsed.emv = emv;
    } catch (_) {}

    setLastResult(parsed);
    setScanning(false);

    if (onSubmit) onSubmit(parsed);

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

  const handleError = (err: any) => {
    setError("Không thể truy cập camera hoặc đọc QR.");
    console.error(err);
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

      {/* chọn camera */}
      {!cameraReady ? (
        <button
          className="rounded bg-green-600 px-4 py-2 text-white"
          onClick={requestCameraAccess}
        >
          Bắt đầu quét
        </button>
      ) : (
        <>
          <div className="mb-2">
            <label className="mb-1 block text-sm">Chọn camera</label>
            <select
              className="w-full rounded border p-2"
              value={selectedCameraId ?? ""}
              onChange={(e) => setSelectedCameraId(e.target.value)}
            >
              {cameras.map((cam) => (
                <option key={cam.deviceId} value={cam.deviceId}>
                  {cam.label || "Camera không tên"}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            {scanning ? (
              <Scanner
                onScan={handleDecoded}
                onError={handleError}
                constraints={
                  selectedCameraId
                    ? { deviceId: { exact: selectedCameraId } }
                    : { facingMode: "environment" }
                }
                styles={{
                  container: {
                    width: "100%",
                    maxWidth: "360px",
                    height: "360px",
                    margin: "0 auto",
                    borderRadius: "8px",
                    overflow: "hidden",
                  },
                  video: {
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  },
                }}
              />
            ) : (
              <div className="rounded bg-gray-100 p-4 text-center">
                <p>Đã dừng quét.</p>
              </div>
            )}
          </div>

          <div className="mb-3 flex gap-2">
            <button
              className={`rounded px-4 py-2 text-white ${
                scanning ? "bg-red-500" : "bg-green-600"
              }`}
              onClick={() => setScanning(!scanning)}
            >
              {scanning ? "Dừng" : "Bắt đầu quét lại"}
            </button>

            {lastResult && (
              <button
                className="rounded bg-blue-600 px-4 py-2 text-white"
                onClick={handleSendManual}
              >
                Gửi kết quả xuống BE
              </button>
            )}
          </div>
        </>
      )}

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

          {lastResult.emv && (
            <div className="mb-2 text-sm">
              <strong>Information fields:</strong>
              <pre className="text-xs whitespace-pre-wrap">
                {JSON.stringify(normalizeVietQRFromEmv(lastResult.emv as any))}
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
 */
function parseEmvTlv(input: string): Record<string, string> {
  const out: Record<string, string> = {};
  if (!input || typeof input !== "string") return out;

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
