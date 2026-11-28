// Bdimexport Endüstriyel Metal İşleme & Kesici Takımlar Katalog Teknik Veri Kaynağı.
// Yüklenen katalogların ölçülerine birebir dayalıdır; harici/kardeş marka ismi KESİNLİKLE içermez.
import type { MetalSpecTableKind } from "./types";

export type SpecRow = string[];

export const METAL_PROCESS_OVERVIEW_ROWS: SpecRow[] = [
  ["Fiber Sheet Laser Cutting", "S235 / S355 / AISI 304 / 316L / Aluminum / Brass", "DXF / STEP / DWG", "ISO 2768-mK · Prototypes to OEM Series"],
  ["3D Tube & Profile Laser Cutting", "Round, Square, Rectangular & Special Profiles", "STEP / IGES / DXF", "Holes, Slots, Tab-and-Slot & Miter Cuts"],
  ["Multi-Axis CNC Press Brake Bending", "Precision Sheet Forming & Enclosures", "DXF + Bending PDF", "Repeatable Angular Accuracy"],
  ["Laser, TIG (Argon) & MIG/MAG Welding", "Stainless, Carbon Steel & Aluminum Assemblies", "Welded Sub-Assemblies", "Clean Aesthetic Seam & Structural Strength"],
  ["Special Purpose Machinery & Jigs", "Turnkey Automation, Fixtures & Machine Frames", "3D CAD + Engineering", "In-House Design, Machining & Assembly"],
  ["OEM Circular Saw Blade Bodies", "High-Alloy Tool Steel Cores (75Cr1 / DIN 1.2235)", "Custom Ø & Pin Patterns", "Laser Cut, Surface Ground & Balanced"],
];

export const FIBER_LASER_ROWS: SpecRow[] = [
  ["Carbon & Structural Steel", "S235JR, S355J2, DKP, HRP, Galvanized", "Clean burr-free edge · Nitrogen / Oxygen assist", "24h DXF/STEP Nesting Quote"],
  ["Stainless Steel", "AISI 304, 304L, 316, 316L, 430", "Oxide-free bright nitrogen cut", "Scratch-protected film handling"],
  ["Aluminum Alloys", "AlMg3 (5754), 5083, 6061, 1050", "High-speed fiber laser reflection control", "Deburring & CNC bending ready"],
  ["Non-Ferrous Metals", "Copper & Brass industrial parts", "Custom precision parameter sets", "Electrical & decorative OEM runs"],
];

export const TUBE_LASER_ROWS: SpecRow[] = [
  ["Round Tubes & Pipes", "Structural, hydraulic & stainless steel pipes", "End bevels, saddle joints, radial holes", "Ready for direct welding assembly"],
  ["Square & Rectangular Hollow Sections", "Chassis, conveyor frames, racking, furniture", "Tab-and-slot self-locating joints", "Cuts welding fixture time up to 40%"],
  ["Open Profiles & Channels", "U, L, C profiles & custom architectural sections", "Multi-face 3D laser slotting", "Zero manual drilling or sawing steps"],
];

export const PRESS_BRAKE_ROWS: SpecRow[] = [
  ["CNC Multi-Axis Backgauge Bending", "Complex multi-bend enclosures & cabinets", "Repeatable batch-to-batch angle consistency", "Integrated with fiber laser blanking"],
  ["Stainless & Cosmetic Bending", "Food machinery, pharma & architectural panels", "Die-mark protection tooling", "Clean visible surface preservation"],
  ["Structural Brackets & Profiles", "Heavy machine covers, U/Z/C custom channels", "Small prototypes to container-load series", "A.TR 0% EU duty dispatch"],
];

export const WELDING_ROWS: SpecRow[] = [
  ["Fiber Laser Welding", "Thin stainless & carbon sheet metal enclosures", "Minimal heat distortion, smooth aesthetic seam", "Minimal post-weld grinding required"],
  ["Argon TIG Welding", "AISI 304/316L & Aluminum precision parts", "Sanitary, leak-tight & cosmetic weld beads", "Food, chemical & medical equipment"],
  ["MIG / MAG Structural Welding", "Heavy machine frames, skids & steel assemblies", "High penetration & structural load durability", "Full sub-assembly + surface finish"],
];

export const CUSTOM_MACHINERY_ROWS: SpecRow[] = [
  ["Turnkey Special Purpose Machines", "End-to-end engineering, fabrication & assembly", "3D CAD design to factory acceptance test", "Tailored to buyer production line"],
  ["Industrial Automation Units", "Transfer lines, sorting, feeding & handling units", "Integrated laser/tube/welded chassis", "NDA-protected OEM execution"],
  ["Custom Jigs, Fixtures & Tooling", "Welding, assembly & QC inspection fixtures", "High repeatability for serial production", "Fast lead time from İzmir plant"],
];

export const SAW_BODY_ROWS: SpecRow[] = [
  ["Laser-Cut Alloy Steel Blanks", "Alloy spring steel (e.g. DIN 1.2235 / 75Cr1)", "Custom OD, arbor bore, pin holes & expansion slots", "Noise-dampening laser slots available"],
  ["Precision Surface Grinding", "Tight thickness & flatness runout control", "Uniform plate gauge for carbide/PCD brazing", "Consistent tip seat stability"],
  ["Tensioning & Dynamic Balancing", "High-RPM vibration-free operation", "Tuned for wood, panel, aluminum & metal saws", "OEM volume & custom sample batches"],
];

export const TOOLS_OVERVIEW_ROWS: SpecRow[] = [
  ["DIA (PCD) Polycrystalline Diamond Cutters", "24+ Profile Models + Surfacing, 90°, Ball & Insert", "S: 12–20 mm · D: 16–56.8 mm", "MDF, Melamine, Plywood, Membrane Doors"],
  ["TCT Circular Saw Blades (11 Series)", "TF, Scoring, Wood, Multi-Rip, Alu/PVC, Beam Saw", "Ø 80 – 600 mm · Kerf 2.0 – 18.2 mm", "Gabbiani, Giben, Selco, Holzma, SCM, Turanlar"],
  ["Solid Carbide Router Bits & Drills", "Helical, Straight, Up/Down, Ball, Roughing, R3, Drills", "D: 2 – 20 mm · Z: 2–3", "CNC Routers & Point-to-Point Boring"],
  ["CNC Collets, Tool Holders & Wrenches", "ER16 / ER20 / ER25 / ER32 / ER40 · ISO & HSK63F", "Clamping 3 – 20 mm", "High-speed CNC woodworking & Alu spindles"],
];

export const PCD_DIA_ROWS: SpecRow[] = [
  ["DIA Profile Models 1–12", "S: 12 / 20 mm · D: 16 – 50 mm · H: 3.64 – 12.2 mm · L: 58.44 – 78 mm", "Edge profiling, decorative molding & panel routing"],
  ["DIA Profile Models 13–24 (incl. Model 17 Membrane)", "S: 12 / 14 / 20 mm · D: 19.83 – 56.8 mm · H: 5.5 – 14.3 mm · L: 58.35 – 75.2 mm", "Membrane cabinet door handles, chamfer & arch profiles"],
  ["DIA Surfacing, Angled & 90° Cutters", "90° Model: D 40 mm · S 20 mm · H 20 mm · L 80 mm (+ custom S/D/H/Z)", "CNC spoilboard surfacing, V-grooving & miter folding"],
  ["DIA Ball-Nose, Joint, Radius & Handle Cutters", "Joint: D 4–5 mm / S 12 mm / L 60 mm · Handle: D 33 mm / S 20 mm / L 79.61 mm", "3D carving, decorative joints & integrated J-pull handles"],
  ["Replaceable-Insert (Indexable) Cutters", "Replaceable Tip Surfacing, Angled & 90° V-Groove (S/D/H/Z custom)", "Fast carbide/PCD insert swap without spindle downtime"],
];

export const TCT_SAW_ROWS: SpecRow[] = [
  ["TF-Tooth Precision Panel Cut (TT)", "Ø 150 – 500 mm", "B: 3.2–4.0 · b: 2.2–3.0 · d: 30 · Z: 48–120", "Silent vibration slots · Laminated & MDF boards"],
  ["Scoring Saw Blades (TC)", "Ø 80 – 220 mm", "B: 2.8/3.8–3.3 · b: 2.0 · d: 20–30 · Z: 20–64 TRP", "Conical & 2-piece shim scoring"],
  ["Solid Wood & Joinery Saws (TA)", "Ø 80 – 500 mm", "B: 2.8–4.0 · b: 2.0–3.0 · d: 20–30 · Z: 20–144", "Silent slots · Softwood & hardwood"],
  ["Anti-Kickback Wood (TAA) & Multi-Rip (TÇ)", "Ø 180 – 550 mm", "B: 2.4–4.8 · d: 30–75 · Raker teeth options", "Heavy rip sawing & gang rip machines"],
  ["Aluminum & PVC Profiles (TA Alu)", "Ø 150 – 600 mm", "B: 2.0–4.4 · b: 1.4–3.5 · Hook -5° / +5° · Z: 48–160", "Silent slots · Window/facade Alu & PVC"],
  ["Edge Banding (TKB) & Portable (TP) & Thin-Kerf (TI)", "Ø 80 – 350 mm", "B: 2.4–3.6 · b: 1.6–2.5 · d: 16–35+4 · Z: 12–96", "Homag/Biesse/SCM edgebanders & hand saws"],
  ["Grooving / Dado Cutters (TKF)", "Ø 125 – 250 mm", "B: 4.0 – 18.2 mm · d: 30 · Z: 12–48", "Precision slotting & dado joints"],
  ["Beam Saw Main (TPE) & Scoring (TPÇ)", "Main Ø 300–540 · Scor. Ø 125–300", "Main B: 4.4–4.8 · b: 3.5 · Z: 60–84", "High-speed industrial panel sizing"],
];

export const BEAM_SAW_MACHINE_ROWS: SpecRow[] = [
  ["Gabbiani", "Main: 350–450 mm · Scoring: 160–200 mm", "B: 4.4 mm", "d: 80 / 55–80 mm", "2/14/110 · 2/7/110 · 4/9/100 · 3/7/66 · 3/6/84"],
  ["Giben", "Main: 350–430 mm · Scoring: 125–215 mm", "B: 4.4 mm", "d: 50–75 / 45–50 mm", "4/13/80 · 4/15/105 · 2/7/80"],
  ["Selco", "Main: 355–450 mm · Scoring: 200 mm", "B: 4.4–4.8 mm", "d: 65–80 / 65 mm", "2/9/110 · 4/19/120 · 4/11/130"],
  ["Holzma", "Main: 350–450 mm · Scoring: 180–200 mm", "B: 4.4–4.8 mm", "d: 60 / 45 mm", "2/14/100 · 2/14/125 · 0-2/10/60"],
  ["SCM, Mayer, Holzher, Casadei", "Main: 300–355 mm · Scoring: 125–200 mm", "B: 4.4 mm", "d: 30 mm", "2/10/60 · 2/7/42 · 2/14/110"],
  ["Turanlar & Törk", "Main: 300–400 mm · Scoring: 150–200 mm", "B: 4.4 mm", "d: 30–75 mm", "COMBI3 (Q30) · COMBI5 (Q80) · COMBI7 (Q60)"],
];

export const CARBIDE_HOLDER_ROWS: SpecRow[] = [
  ["Helical Spiral MDF/Wood · Straight Carbide Bits", "D: 3–20 mm (Helical) · D: 2–12 mm (Straight) · Z: 2", "Clean MDF & softwood nesting"],
  ["Compression (Negative-Positive) · Ball-Nose · Roughing", "D: 6–12 mm Z2 (Comp.) · D: 2–16 mm Z2 (Ball) · D: 8–20 mm Z3 (Rough)", "Chip-free double-sided MDFLAM, plywood & hardwood"],
  ["R3 Sizing · Turbo R3 · Coated R3 · Conical Carbide", "D: 6–12 mm · Z: 2–3", "High-feed edge sizing & 3D finishing"],
  ["Solid Diamond Router Bits · Carbide Boring Drills", "Solid Diamond D: 3–12 mm Z2–3 · Drills D: 3 / 4 / 5 mm", "High-volume particleboard & CNC boring"],
  ["CNC Collets, Tool Holders & Wrenches", "ER16, ER20, ER25, ER32, ER40 (3–20 mm) · ISO ER32 · HSK63F ER32/ER40", "Balanced high-RPM CNC spindle clamping"],
];

export function getSpecRows(kind: MetalSpecTableKind): SpecRow[] {
  switch (kind) {
    case "metal-overview":
      return METAL_PROCESS_OVERVIEW_ROWS;
    case "fiber-laser":
      return FIBER_LASER_ROWS;
    case "tube-laser":
      return TUBE_LASER_ROWS;
    case "press-brake":
      return PRESS_BRAKE_ROWS;
    case "welding":
      return WELDING_ROWS;
    case "custom-machinery":
      return CUSTOM_MACHINERY_ROWS;
    case "saw-blade-bodies":
      return SAW_BODY_ROWS;
    case "tools-overview":
      return TOOLS_OVERVIEW_ROWS;
    case "pcd-dia":
      return PCD_DIA_ROWS;
    case "tct-saws":
      return TCT_SAW_ROWS;
    case "beam-saws":
      return BEAM_SAW_MACHINE_ROWS;
    case "carbide-holders":
      return CARBIDE_HOLDER_ROWS;
  }
}
