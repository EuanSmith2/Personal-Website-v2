export function DownloadButton() {
  return (
    <a
      href="/euan-smith-cv.pdf"
      download="Euan-Smith-CV.pdf"
      style={{
        display: "inline-block",
        padding: "8px 20px",
        background: "#111",
        color: "white",
        fontFamily: "sans-serif",
        fontSize: "13px",
        textDecoration: "none",
      }}
    >
      Download CV (PDF)
    </a>
  )
}
