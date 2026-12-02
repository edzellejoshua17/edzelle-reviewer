// Isang reviewer = isang file.
// Format ng card:
//   ["Tanong", "Tamang sagot", "Explanation (pwedeng blangko)", ["maling 1", "maling 2", "maling 3"], ["ibang tanggap na sagot", ...]]
//   - 4th (maling choices): para sa Multiple Choice at True/False. Optional.
//   - 5th (tanggap na sagot): para sa Identification (type-in). Optional. Isulat ang maiikling version ng sagot.
window.DECKS = window.DECKS || [];
window.DECKS.push({
  id: "investment-casting",
  title: "Investment Casting",
  subject: "Material Science Engineering · Group 6",
  source: { file: "files/investment-casting.pdf", label: "Original presentation (PDF)" },
  cards: [
    ["What is another common name for investment casting?", "Lost-wax casting", "Also called precision casting, because the wax pattern is melted out of the ceramic mold.", ["Die casting", "Sand casting", "Centrifugal casting"], ["lost wax", "precision casting"]],
    ["Which material is primarily used to form the pattern in the first stage?", "Wax", "Typically injected into a metal die. Blends include hydrocarbon, ester and synthetic waxes with resins and fillers.", ["Plastic", "Wood", "Clay"]],
    ["Why are individual wax patterns assembled onto a central element (the tree)?", "To form the gate and runner metal delivery system", "The central runner connects the parts and gives molten metal a passage.", ["To melt them down simultaneously", "To weigh the components before coating", "To test the melting point of the wax"], ["gate and runner system", "gate and runner", "runner system"]],
    ["What is used to coat the wax assembly to create the mold shell?", "Wet ceramic slurry", "Dipped repeatedly, then covered with sand stucco. Each coat makes the shell thicker and stronger.", ["Liquid plaster of Paris", "Molten plastic resin", "Compressed damp sand"], ["ceramic slurry"]],
    ["Approximately what temperature is the ceramic mold heated to before pouring?", "About 1,000 °C", "The hot mold is then filled with molten metal.", ["About 500 °C", "About 1,500 °C", "About 2,200 °C"], ["1000", "1000 degrees"]],
    ["Which period saw industrial-scale adoption due to demand for precision parts in hard-to-machine alloys?", "World War II", "The technique itself is around 5,000 years old.", ["The Industrial Revolution", "The Bronze Age", "The Early 1990s"], ["world war 2", "wwii", "ww2", "ww ii"]],
    ["In shell building, why are finer layers applied first?", "To capture intricate detail", "Coarser layers follow for strength.", ["To reduce drying time", "To make the shell easier to break by hand", "To lower material cost"], ["intricate detail", "capture detail"]],
    ["What equipment is typically used in dewaxing to melt away most of the wax?", "A steam autoclave", "Leaves a hollow ceramic shell.", ["A microwave kiln", "A high-pressure water jet", "A chemical solvent bath"], ["autoclave"]],
    ["Which is a refractory material used for shell molds?", "Silica", "Also zircon, alumina, aluminosilicates. Binders: colloidal silica, hydrolyzed ethyl silicate, sodium silicate.", ["Graphite", "Cast iron", "Polystyrene"], ["zircon", "alumina", "aluminosilicates"]],
    ["What is a key advantage of investment casting regarding surface finish?", "About 1.3 to 4 µm RMS (50 to 125 µin)", "Reduces finishing work.", ["A rough finish that requires heavy grinding", "A porous texture ideal for oil retention", "The same rough finish as sand casting"], ["1.3 to 4", "1.3 to 4 um rms", "1.3 4 um"]],
    ["What is a general limitation on production volume and cost?", "More expensive per part than sand or die casting for simple shapes; typically used for volumes under 10,000 pieces", "Tighter tolerances add cost.", ["It is the cheapest option for volumes over 100,000 pieces", "It can only be performed on a single-piece batch scale", "Expensive machinery makes it free for large runs"]],
    ["Which alloy is preferred for corrosion resistance and strength in aerospace, medical and food processing?", "Stainless steel", "", ["Plain carbon steel", "Lead", "Gray cast iron"]],
    ["What is the typical dimensional tolerance on the first 25 mm?", "0.1 to 0.25 mm", "Depends on the foundry.", ["0.01 to 0.05 mm", "0.5 to 1.0 mm", "1.5 to 3.0 mm"], ["0.1 to 0.25", "0.1 0.25"]],
    ["Which industry uses investment casting for intricate surgical instruments and implants?", "Medical devices", "High precision and biocompatible materials.", ["Automotive industry", "Construction industry", "Textile industry"], ["medical", "medical device", "medical industry"]],
    ["How are the final metal parts separated from the runner?", "By cutting the individual parts from the runner", "After the shell is broken away (knockout) by vibration.", ["By melting the runner at a lower temperature", "By dissolving the runner in a chemical bath", "By magnetically repelling them"], ["cutting", "by cutting", "cutting from the runner", "cutting the parts from the runner"]],
    ["Define investment casting.", "A foundry process where a mold is made by layering ceramic on a wax pattern, then the wax is melted out", "Leaves a hollow ceramic shell for the molten metal.", ["Pouring metal into reusable steel molds", "Packing sand around a pattern", "Machining metal from a solid block"]],
    ["What is the master die for wax injection machined from?", "Aluminum or steel", "Wax is injected under pressure.", ["Wood or clay", "Ceramic or glass", "Lead or tin"], ["aluminum and steel", "steel or aluminum", "aluminium or steel", "aluminium and steel", "steel and aluminum"]],
    ["How many layers does shell building typically use?", "5 to 10 or more", "Dried between dips.", ["1 to 2", "3 to 4", "Over 100"], ["5 to 10", "5 10", "5 to 10 layers"]],
    ["Roughly how long do shell building and drying take (lead time)?", "3 to 7 days", "A stated limitation.", ["A few minutes", "About 1 month", "Over 1 year"], ["3 to 7", "3 7"]],
    ["What is the limit on small holes?", "Usually not under 1.6 mm or deeper than 1.5 times their diameter", "", ["Any size is possible", "Must be under 0.1 mm", "Must be deeper than 10 times their diameter"]],
    ["What part size is investment casting best for?", "Small to medium parts, from a few grams to several hundred kg", "", ["Only microscopic parts", "Only very large structures", "Only parts over 1 tonne"]],
    ["Which alloys suit high-temperature environments in aerospace and power generation?", "Nickel-based alloys", "", ["Bronze and brass", "Carbon steel", "Lead alloys"], ["nickel", "nickel based", "nickel alloys"]],
    ["Which alloys are known for wear and corrosion resistance, used in medical implants and cutting tools?", "Cobalt-based alloys", "", ["Bronze and brass", "Carbon steel", "Aluminum"], ["cobalt", "cobalt based", "cobalt alloys"]],
    ["What are bronze and brass used for in investment casting?", "Decorative or marine applications", "Corrosion resistance and aesthetics.", ["Gas turbine blades", "Engine blocks", "Surgical implants"], ["decorative or marine", "decorative and marine", "decorative marine"]],
    ["Why are superalloys ideal for gas turbines and chemical processing?", "They retain strength at extreme temperatures", "", ["They are very cheap", "They melt at low temperatures", "They are easy to machine"], ["retain strength at extreme temperatures", "retain strength at high temperatures", "strength at extreme temperatures"]],
    ["Which casting method uses a reusable metal mold and has high initial mold cost?", "Metal casting", "High accuracy, smooth finish, but expensive molds and limited design flexibility.", ["Sand casting", "Investment casting", "Centrifugal casting"], ["metal mold casting", "permanent mold casting"]],
    ["Which casting method has a rough finish, low initial cost, and suits large parts like engine blocks and pipes?", "Sand casting", "Economical but lower dimensional accuracy.", ["Metal casting", "Investment casting", "Lost-wax casting"]],
    ["Besides injection molding, how else can wax patterns be made?", "3D-printed, carved from wax blocks, or made in silicone tooling", "Carving is for one-off pieces.", ["Only by hand sculpting", "Only by sand molding", "They cannot be made another way"]]
  ]
});
