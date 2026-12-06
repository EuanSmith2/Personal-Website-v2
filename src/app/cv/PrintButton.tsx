"use client"

const buttonStyle = {
  display: "inline-block",
  padding: "8px 20px",
  background: "#111",
  color: "white",
  fontFamily: "sans-serif",
  fontSize: "13px",
  border: "none",
  cursor: "pointer",
  textDecoration: "none",
  marginLeft: "8px",
} as const

export function PrintButton() {
  return (
    <>
      <a
        href="/euan-smith-cv.pdf"
        download="Euan-Smith-CV.pdf"
        style={buttonStyle}
      >
        Download CV (PDF)
      </a>
      <button type="button" onClick={() => window.print()} style={buttonStyle}>
        Print
      </button>
    </>
  )
}
