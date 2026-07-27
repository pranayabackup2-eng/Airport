import { FileText, ClipboardList } from "lucide-react";
import { DASHBOARD_DATA } from "./dashboardData";
import { ARRIVAL_ACCESS_DATA } from "./arrivalAccessData";
import { ENTRY_DATA } from "./entryData";
import { CHECKIN_DATA } from "./checkinData";
import { BAGGAGE_DROP_DATA } from "./baggageDropData";
import { IMMIGRATION_DATA } from "./immigrationData";
import { SECURITY_SCREENING_DATA } from "./securityScreeningData";
import { RETAIL_DATA } from "./retailData";
import { BOARDING_DATA } from "./boardingData";

// Builds a minimal, valid single-page PDF file client-side (no library needed).
function downloadTextPDF(filename, lines) {
  const escapePdfText = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  const contentLines = lines.map((line, i) => `BT /F1 11 Tf 50 ${770 - i * 20} Td (${escapePdfText(line)}) Tj ET`).join("\n");
  const streamLength = contentLines.length;

  const pdf = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /MediaBox [0 0 612 792] /Contents 5 0 R >>
endobj
4 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
5 0 obj
<< /Length ${streamLength} >>
stream
${contentLines}
endstream
endobj
xref
0 6
0000000000 65535 f 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
0
%%EOF`;

  const blob = new Blob([pdf], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function flattenMetrics(obj, excludeKeys = []) {
  return Object.entries(obj)
    .filter(([key, val]) => !excludeKeys.includes(key) && val && typeof val === "object" && "value" in val)
    .map(([key, val]) => ({
      label: key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()).trim(),
      value: val.of ? `${val.value}/${val.of}` : val.value,
    }));
}

const SECTION_REPORTS = [
  { key: "main-dashboard", label: "Main dashboard", metrics: flattenMetrics(DASHBOARD_DATA, ["passengerFlowTrend", "boardingGates", "baggageBelts"]) },
  { key: "arrival-access", label: "Arrival & access", metrics: flattenMetrics(ARRIVAL_ACCESS_DATA, ["flowByArea", "staff", "incidents"]) },
  { key: "airport-entry", label: "Airport entry", metrics: flattenMetrics(ENTRY_DATA, ["queueTrend", "lanes", "incidents"]) },
  { key: "checkin", label: "Check-in", metrics: flattenMetrics(CHECKIN_DATA, ["queueByAirline", "counters"]) },
  { key: "baggage-drop", label: "Baggage drop", metrics: flattenMetrics(BAGGAGE_DROP_DATA, ["dropVolumeTrend", "belts"]) },
  { key: "immigration", label: "Immigration", metrics: flattenMetrics(IMMIGRATION_DATA, ["queueTrend", "counters"]) },
  { key: "security-screening", label: "Security screening", metrics: flattenMetrics(SECURITY_SCREENING_DATA, ["queueByLane", "incidents"]) },
  { key: "retail", label: "Retail, duty free & lounge", metrics: flattenMetrics(RETAIL_DATA, ["footfallByArea", "areas"]) },
  { key: "boarding", label: "Boarding gates", metrics: flattenMetrics(BOARDING_DATA, ["gates"]) },
];

function downloadSectionReportPDF(section) {
  const lines = [
    `AirPulse - ${section.label} Report`,
    "Generated: " + new Date().toLocaleDateString(),
    "",
    ...section.metrics.map((m) => `${m.label}: ${m.value}`),
  ];
  downloadTextPDF(`${section.key}-report.pdf`, lines);
}

function downloadFullReportPDF() {
  const lines = [
    "AirPulse - Full Terminal Operations Report",
    "Generated: " + new Date().toLocaleDateString(),
    "",
  ];
  SECTION_REPORTS.forEach((section) => {
    lines.push(`-- ${section.label} --`);
    section.metrics.forEach((m) => lines.push(`${m.label}: ${m.value}`));
    lines.push("");
  });
  downloadTextPDF("airpulse-full-report.pdf", lines);
}

export default function Reports() {
  return (
    <>
      <div className="content__heading">
        <h1>Reports & analytics</h1>
        <p>Download a summary PDF for any section, or the full terminal report.</p>
      </div>

      <section className="panel" style={{ marginBottom: 16 }}>
        <div className="panel__head">
          <div>
            <h2>Full terminal report</h2>
            <p>All sections combined into a single PDF</p>
          </div>
          <button
            onClick={downloadFullReportPDF}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 16px",
              fontSize: 13, fontWeight: 600, fontFamily: "Inter, sans-serif", border: "1px solid #E2E8F0",
              borderRadius: 8, background: "#FFFFFF", color: "#0F172A", cursor: "pointer", whiteSpace: "nowrap",
            }}
          >
            <ClipboardList size={15} />
            Download full report
          </button>
        </div>
      </section>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Section reports</h2>
            <p>Download a PDF summary for any individual section</p>
          </div>
        </div>
        <div>
          {SECTION_REPORTS.map((section, i) => (
            <div
              key={section.key}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
                padding: "14px 0", borderBottom: i === SECTION_REPORTS.length - 1 ? "none" : "1px solid #E2E8F0",
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: "#0F172A" }}>{section.label}</div>
                <div style={{ fontSize: 12, color: "#94A3B8", marginTop: 2 }}>
                  {section.metrics.length} metrics
                </div>
              </div>
              <button
                onClick={() => downloadSectionReportPDF(section)}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 14px",
                  fontSize: 12.5, fontWeight: 600, fontFamily: "Inter, sans-serif", border: "1px solid #E2E8F0",
                  borderRadius: 8, background: "#FFFFFF", color: "#0F172A", cursor: "pointer",
                  whiteSpace: "nowrap", flexShrink: 0,
                }}
              >
                <FileText size={14} />
                Download PDF
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}