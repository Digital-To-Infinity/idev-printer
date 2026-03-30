import canon4225 from "@/assets/canon-4225.png";
import canon4235 from "@/assets/canon-4235.jpg";
import canon4245 from "@/assets/canon-4245.jpg";
import canon4251 from "@/assets/canon-4251.jpg";
import canon4525 from "@/assets/canon-4525.jpg";
import canon4535 from "@/assets/canon-4535.jpg";
import canon4545 from "@/assets/canon-4545.jpg";
import canon4551 from "@/assets/canon-4551.jpg";
import canon4725 from "@/assets/canon-4725.jpg";
import canon4735 from "@/assets/canon-4735.jpg";
import canon4745 from "@/assets/canon-4745.jpg";
import canon6555 from "@/assets/canon-6555.jpg";
import canon6565 from "@/assets/canon-6565.jpg";
import canon6575 from "@/assets/canon-6575.png";
import canon6255 from "@/assets/canon-6255.jpg";
import canon6275 from "@/assets/canon-6275.jpg";

import hp4125 from "@/assets/hp-4125.png";
import hp126 from "@/assets/hp-126.jpg";
import hp1105 from "@/assets/hp-1105.jpg";

import lfA0 from "@/assets/lf-a0.jpg";
import lfA1 from "@/assets/lf-a1.jpg";
import lfA2 from "@/assets/lf-a2.jpg";
import lfPoster from "@/assets/lf-poster.jpg";

export interface PrinterModel {
    id: string;
    name: string;
    category: string;
    features: string[];
    image: string;
}

export const canonPrinters: PrinterModel[] = [
    { id: "canon-4225", name: "Canon Advance 4225", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon4225 },
    { id: "canon-4235", name: "Canon Advance 4235", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon4235 },
    { id: "canon-4245", name: "Canon Advance 4245", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon4245 },
    { id: "canon-4251", name: "Canon Advance 4251", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon4251 },
    { id: "canon-4525", name: "Canon Advance 4525", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon4525 },
    { id: "canon-4535", name: "Canon Advance 4535", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon4535 },
    { id: "canon-4545", name: "Canon Advance 4545", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon4545 },
    { id: "canon-4551", name: "Canon Advance 4551", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon4551 },
    { id: "canon-4725", name: "Canon Advance 4725", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon4725 },
    { id: "canon-4735", name: "Canon Advance 4735", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon4735 },
    { id: "canon-4745", name: "Canon Advance 4745", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon4745 },
    { id: "canon-6555", name: "Canon Advance 6555", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon6555 },
    { id: "canon-6565", name: "Canon Advance 6565", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon6565 },
    { id: "canon-6575", name: "Canon Advance 6575", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon6575 },
    { id: "canon-6255", name: "Canon Advance 6255", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon6255 },
    { id: "canon-6275", name: "Canon Advance 6275", category: "canon", features: ["Black & White Machine", "Paper: A4 / A3 / LGL / A5", "Xerox / Print / Scan", "Scan & Print: Colour & Black", "Network Printer"], image: canon6275 },
];

export const hpPrinters: PrinterModel[] = [
    { id: "hp-4125", name: "HP LaserJet 4125", category: "hp", features: ["Printing: Black & White"], image: hp4125 },
    { id: "hp-126", name: "HP LaserJet 126", category: "hp", features: ["Printing: Black & White"], image: hp126 },
    { id: "hp-1105", name: "HP LaserJet 1105", category: "hp", features: ["Printing: Black & White"], image: hp1105 },
];

export const largeFormatPrinters: PrinterModel[] = [
    { id: "lf-a0", name: "A0 Plotting Solutions", category: "large-format", features: ["A0 Size Plotting", "CAD Drawings", "Engineering Blueprints", "High Resolution"], image: lfA0 },
    { id: "lf-a1", name: "A1 Plotting Solutions", category: "large-format", features: ["A1 Size Plotting", "Architectural Plans", "CAD Drawings", "Precision Output"], image: lfA1 },
    { id: "lf-a2", name: "A2 Plotting Solutions", category: "large-format", features: ["A2 Size Plotting", "Technical Drawings", "Posters", "Presentations"], image: lfA2 },
    { id: "lf-poster", name: "Poster & Banner Printing", category: "large-format", features: ["High-Resolution Posters", "Banners", "Marketing Materials", "Vibrant Colors"], image: lfPoster },
];
