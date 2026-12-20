function makePrinterSvg(brand, code) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360">
    <rect width="600" height="360" fill="#ffffff"/>
    <rect x="24" y="24" width="552" height="312" fill="none" stroke="#000000" stroke-width="2"/>
    <rect x="170" y="64" width="260" height="44" fill="#ffffff" stroke="#000000" stroke-width="3"/>
    <line x1="196" y1="80" x2="404" y2="80" stroke="#000000" stroke-width="2"/>
    <line x1="196" y1="94" x2="340" y2="94" stroke="#000000" stroke-width="2"/>
    <rect x="118" y="108" width="364" height="126" rx="14" fill="#000000"/>
    <rect x="142" y="130" width="316" height="10" fill="#ffffff"/>
    <circle cx="446" cy="162" r="7" fill="#ffffff"/>
    <rect x="180" y="218" width="240" height="78" fill="#ffffff" stroke="#000000" stroke-width="3"/>
    <line x1="208" y1="246" x2="392" y2="246" stroke="#000000" stroke-width="2"/>
    <line x1="208" y1="268" x2="350" y2="268" stroke="#000000" stroke-width="2"/>
    <text x="48" y="322" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#000000">${brand}</text>
    <text x="552" y="322" text-anchor="end" font-family="system-ui, -apple-system, sans-serif" font-size="16" fill="#000000">${code}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const printers = [
  {
    id: 1,
    model: "HP LaserJet Pro M404dn",
    brand: "HP",
    price: 28900,
    year: 1949,
    image: makePrinterSvg("HP", "M404DN")
  },
  {
    id: 2,
    model: "Canon i-SENSYS LBP223dw",
    brand: "Canon",
    price: 31500,
    year: 2024,
    image: makePrinterSvg("CANON", "LBP223DW")
  },
  {
    id: 3,
    model: "Epson EcoTank L3250",
    brand: "Epson",
    price: 21900,
    year: 2023,
    image: makePrinterSvg("EPSON", "L3250")
  },
  {
    id: 4,
    model: "Kyocera ECOSYS P2235dn",
    brand: "Kyocera",
    price: 34200,
    year: 2022,
    image: makePrinterSvg("KYOCERA", "P2235DN")
  },
  {
    id: 5,
    model: "Brother HL-L2350DW",
    brand: "Brother",
    price: 23400,
    year: 2022,
    image: makePrinterSvg("BROTHER", "HL-L2350DW")
  },
  {
    id: 6,
    model: "Ricoh SP 230DNw",
    brand: "Ricoh",
    price: 19800,
    year: 2021,
    image: makePrinterSvg("RICOH", "SP 230DNW")
  },
  {
    id: 7,
    model: "Pantum P2502W",
    brand: "Pantum",
    price: 13900,
    year: 2023,
    image: makePrinterSvg("PANTUM", "P2502W")
  },
  {
    id: 8,
    model: "Xerox VersaLink B400",
    brand: "Xerox",
    price: 46500,
    year: 2024,
    image: makePrinterSvg("XEROX", "B400")
  },
  {
    id: 9,
    model: "Epson WorkForce Pro WF-C5790",
    brand: "Epson",
    price: 52800,
    year: 2024,
    image: makePrinterSvg("EPSON", "WF-C5790")
  },
  {
    id: 10,
    model: "HP Color LaserJet Pro M255dw",
    brand: "HP",
    price: 41200,
    year: 2023,
    image: makePrinterSvg("HP", "M255DW")
  }
];

if (typeof module !== "undefined") {
  module.exports = { printers };
}
