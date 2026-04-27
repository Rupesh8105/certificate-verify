import React, { useState } from "react";
import "../styles/verify.css";

export default function Verify() {
  const [certno, setCertno] = useState("");
  const [dob,    setDob]    = useState("");
  const [err,    setErr]    = useState("");
  const [result, setResult] = useState(null);

  // Format DOB: YYYY-MM-DD → DD/MM/YYYY
  const formatDob = (d) => {
    if (!d) return "—";
    const [y, m, day] = d.split("-");
    return `${day}/${m}/${y}`;
  };

  // Verify handler
  const handleVerify = () => {
    const cn = certno.trim().toUpperCase();
    setErr("");
    setResult(null);

    // Validation only
    if (!cn && !dob) return setErr("⚠️ Please fill in both Certificate Number and Date of Birth.");
    if (!cn)         return setErr("⚠️ Please enter your Certificate Number.");
    if (!dob)        return setErr("⚠️ Please enter your Date of Birth.");

    // Directly show user input as result
    setResult({ certno: cn, dob });
  };

  // Reset
  const handleReset = () => {
    setCertno("");
    setDob("");
    setErr("");
    setResult(null);
  };

  return (
    <div className="verify-app">
      <div className="verify-card">

        {/* Header */}
        <div className="verify-icon">🎓</div>
        <h1 className="verify-title">Certificate Verification</h1>
        <p className="verify-sub">
          Enter your Certificate Number and Date of Birth to verify your certificate.
        </p>

        {/* Certificate Number */}
        <div className="field">
          <label htmlFor="certno">Certificate Number *</label>
          <input
            id="certno"
            type="text"
            placeholder="e.g. CERT-2026-001"
            value={certno}
            onChange={(e) => setCertno(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleVerify()}
            autoComplete="off"
          />
        </div>

        {/* Date of Birth */}
        <div className="field">
          <label htmlFor="dob">Date of Birth *</label>
          <input
            id="dob"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleVerify()}
          />
        </div>

        {/* Error */}
        {err && <div className="error-box">{err}</div>}

        {/* Submit Button */}
        <button className="btn-verify" onClick={handleVerify}>
          Submit
        </button>

        {/* Result */}
        {result && (
          <div className="result-card">
            <div className="result-header">
              <div className="result-course">Certificate Details</div>
              <span className="badge-valid">✓ Submitted</span>
            </div>

            <hr className="result-divider" />

            <div className="result-grid">
              <div className="result-item">
                <label>Certificate Number</label>
                <span>{result.certno}</span>
              </div>
              <div className="result-item">
                <label>Date of Birth</label>
                <span>{formatDob(result.dob)}</span>
              </div>
              <div className="result-item">
                <label>Status</label>
                <span style={{ color: "#16a34a" }}>Submitted ✓</span>
              </div>
              <div className="result-item">
                <label>Verified On</label>
                <span>{new Date().toLocaleDateString("en-IN", {
                  day: "2-digit", month: "short", year: "numeric"
                })}</span>
              </div>
            </div>

            <button className="btn-reset" onClick={handleReset}>
              ↺ Verify Another Certificate
            </button>
          </div>
        )}

        {/* Explore More Program Link */}
        <a href="#" className="link-explore">
          Explore more program →
        </a>

      </div>
    </div>
  );
}