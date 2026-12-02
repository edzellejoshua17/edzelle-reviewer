// Reviewer: Sand Casting (Group 5 presentation)
// Idagdag sa index.html:  <script src="decks/sand-casting.js"></script>
window.DECKS = window.DECKS || [];
window.DECKS.push({
  id: "sand-casting",
  title: "Sand Casting",
  subject: "Materials Science & Engineering · Group 5",
  source: { file: "files/sand-casting.pdf", label: "Original slides (PDF)" },
  cards: [
    // ["Tanong", "Tamang sagot", "Explanation", [3 maling choices], [ibang tanggap na sagot para sa Identification]]

    /* ===== DEFINITION & IMPORTANCE ===== */
    ["What is sand casting?", "A manufacturing process in which molten metal is poured into a sand mold to produce a desired shape",
      "Molten metal + sand mold = desired shape.",
      ["A process of shaping metal using rollers", "A process of joining metals using heat", "A process of cutting metal into a desired shape"]],

    ["Why is sand casting important?", "It allows manufacturers to produce different shapes and sizes of metals",
      "It is versatile in the shapes and sizes it can produce.",
      ["It always gives exact dimensions", "It requires no finishing operations", "It works only for aluminum"]],

    /* ===== MATERIALS USED ===== */
    ["What is the main material used to create the mold in sand casting?", "Sand",
      "Sand is the main material used to create the mold.",
      ["Steel", "Aluminum", "Clay pottery"], ["sand", "molding sand"]],

    ["What is the purpose of a binder in sand casting?", "To help sand particles stick together",
      "A binder holds the sand particles together.",
      ["To remove the pattern", "To cool the finished casting", "To melt the metal"]],

    ["What is a pattern in sand casting?", "A model or replica of the object to be produced",
      "It is placed in molding sand to create the cavity.",
      ["A tool used to measure temperature", "A machine used to clean the casting", "A container used to melt metal"]],

    ["What is molten metal?", "Metal that has been heated until it becomes liquid",
      "It is poured into the prepared mold.",
      ["Metal that has been cooled until solid", "Metal mixed with binder", "Metal made into a pattern"]],

    ["What is a core in sand casting?", "A shaped material placed inside the mold to create holes or hollow spaces",
      "Used only if needed.",
      ["The upper half of the mold", "A frame that supports the sand", "A model of the final product"]],

    ["Which material is placed inside the mold to create holes or hollow spaces in the final casting?", "Core",
      "Listed as 'core (if needed)'.",
      ["Binder", "Pattern", "Flask"], ["core", "cores"]],

    /* ===== STEPS OVERVIEW ===== */
    ["What are the seven steps of the sand casting process in order?", "Pattern making, mold making, mold making process, melting and pouring, cooling and solidification, shakeout, cleaning and finishing",
      "Steps 1 to 7 as presented.",
      ["Melting, pouring, pattern making, shakeout, mold making, cooling, finishing", "Mold making, pattern making, shakeout, pouring, melting, finishing, cooling", "Pattern making, melting and pouring, mold making, cleaning, cooling, shakeout, finishing"]],

    ["What is Step 1 of sand casting?", "Pattern making",
      "A replica of the part is made first.",
      ["Mold making", "Melting and pouring", "Shakeout"], ["pattern making", "making the pattern"]],

    ["Which step comes after melting and pouring?", "Cooling and solidification",
      "Step 4 is melting and pouring; Step 5 is cooling and solidification.",
      ["Shakeout", "Pattern making", "Cleaning and finishing"], ["cooling and solidification", "cooling", "solidification"]],

    ["What is Step 6 of sand casting?", "Shakeout",
      "Breaking open the sand mold to retrieve the casting.",
      ["Cleaning and finishing", "Cooling and solidification", "Mold making"], ["shakeout", "shake out"]],

    ["What is the last step of sand casting?", "Cleaning and finishing",
      "Step 7 removes excess metal and perfects the surface.",
      ["Shakeout", "Pouring", "Cooling and solidification"], ["cleaning and finishing", "cleaning finishing", "finishing"]],

    /* ===== STEP 1: PATTERN MAKING ===== */
    ["What are the functions of a pattern?", "Creates the shape and dimensions of the mold cavity, provides the basic form of the casting, and helps produce the same shape repeatedly",
      "A pattern is a replica of the part to be produced.",
      ["Melts the metal and removes slag", "Cools the metal and prevents cracks", "Breaks the mold and retrieves the casting"]],

    ["Which pattern material is cheap, lightweight, and easy to shape, and suitable for small production?", "Wood",
      "Wood is a common pattern material.",
      ["Metal", "Plastic", "Ceramic"], ["wood"]],

    ["Which pattern material is strong, accurate, and durable, and suitable for repeated production?", "Metal",
      "Metal patterns last for many repeated uses.",
      ["Wood", "Plastic", "Sand"], ["metal"]],

    ["Which pattern material is lightweight, smooth, moisture-resistant, and dimensionally stable?", "Plastic",
      "Plastic is the third common pattern material.",
      ["Wood", "Metal", "Clay"], ["plastic"]],

    ["Why are allowances added to patterns?", "To compensate for changes during casting",
      "Patterns are not always the exact size of the final product.",
      ["To make patterns cheaper", "To make patterns lighter", "To remove the need for sand"]],

    ["Which pattern allowance compensates for metal contraction during cooling?", "Shrinkage allowance",
      "Metal contracts as it cools.",
      ["Machining allowance", "Draft allowance", "Distortion allowance"], ["shrinkage allowance", "shrinkage"]],

    ["Which pattern allowance provides extra material for machining and finishing?", "Machining allowance",
      "Extra material is removed during finishing.",
      ["Shrinkage allowance", "Draft allowance", "Distortion allowance"], ["machining allowance", "machining"]],

    ["Which pattern allowance is a slight taper that makes the pattern easier to remove from the sand?", "Draft allowance",
      "Taper helps the pattern release from the sand.",
      ["Shrinkage allowance", "Machining allowance", "Distortion allowance"], ["draft allowance", "draft"]],

    ["Which pattern allowance compensates for possible warping of certain shapes?", "Distortion allowance",
      "Some shapes tend to warp during casting.",
      ["Shrinkage allowance", "Machining allowance", "Draft allowance"], ["distortion allowance", "distortion"]],

    /* ===== STEP 2: MOLD MAKING ===== */
    ["What is a flask?", "The frame that contains and supports the molding sand",
      "The pattern is placed in a flask and packed with molding sand.",
      ["The upper half of the mold", "The lower half of the mold", "A model of the final part"]],

    ["What is the upper half of a sand mold called?", "Cope",
      "The lower half is the drag.",
      ["Drag", "Flask", "Core"], ["cope"]],

    ["What is the lower half of a sand mold called?", "Drag",
      "The upper half is the cope.",
      ["Cope", "Pattern", "Binder"], ["drag"]],

    ["What is molding sand?", "The material packed around the pattern",
      "It forms the mold around the pattern.",
      ["The frame that holds the mold", "The upper half of the mold", "The liquid metal poured in"]],

    ["During mold making, what remains after the pattern is carefully removed from the compacted sand?", "A mold cavity",
      "The cavity has the shape of the part to be cast.",
      ["A finished casting", "A molten core", "A metal pattern"], ["mold cavity", "cavity", "a mold cavity"]],

    /* ===== STEP 3: MOLD MAKING PROCESS ===== */
    ["What are the six steps of the sand mold making process in order?", "Place the pattern, add molding sand, compact the sand, separate the mold, remove the pattern, mold cavity is formed",
      "Pattern in the flask first; cavity formed last.",
      ["Add sand, place pattern, remove pattern, compact sand, separate mold, form cavity", "Compact sand, place pattern, add sand, form cavity, remove pattern, separate mold", "Place pattern, remove pattern, add sand, compact sand, separate mold, form cavity"]],

    ["In the mold making process, which step firmly packs or rams the sand around the pattern?", "Compact the sand",
      "It maintains the shape of the mold.",
      ["Place the pattern", "Separate the mold", "Remove the pattern"], ["compact the sand", "compact", "compacting", "ramming"]],

    ["Which mold making step carefully separates the cope and drag sections?", "Separate the mold",
      "This is Step 4 of the mold making process.",
      ["Place the pattern", "Add molding sand", "Compact the sand"], ["separate the mold", "separate", "separating the mold"]],

    ["How should the pattern be removed from the sand?", "Without damaging the surrounding sand",
      "Step 5 of the mold making process.",
      ["While the metal is still molten", "After the metal has cooled", "By melting the pattern in the mold"]],

    /* ===== MATERIALS & MELTING TEMPERATURES ===== */
    ["What are the four most common materials used in sand casting?", "Aluminum alloys, brass alloys, cast irons, and cast steel",
      "Each has a different melting temperature.",
      ["Copper, gold, silver, and zinc", "Lead, tin, zinc, and bronze", "Aluminum alloys, titanium, nickel, and cast steel"]],

    ["What is the melting temperature of aluminum alloys?", "1220 °F (660 °C)",
      "The lowest among the four common materials.",
      ["1980 °F (1082 °C)", "2300 °F (1260 °C)", "2500 °F (1370 °C)"], ["1220 f", "1220", "660 c", "660"]],

    ["What is the melting temperature of brass alloys?", "1980 °F (1082 °C)",
      "Second lowest among the four common materials.",
      ["1220 °F (660 °C)", "2300 °F (1260 °C)", "2500 °F (1370 °C)"], ["1980 f", "1980", "1082 c", "1082"]],

    ["What is the melting temperature of cast irons?", "1990 to 2300 °F (1088 to 1260 °C)",
      "A range, because cast irons vary.",
      ["1220 °F (660 °C)", "1980 °F (1082 °C)", "2500 °F (1370 °C)"]],

    ["What is the melting temperature of cast steel?", "2500 °F (1370 °C)",
      "The highest among the four common materials.",
      ["1220 °F (660 °C)", "1980 °F (1082 °C)", "2300 °F (1260 °C)"], ["2500 f", "2500", "1370 c", "1370"]],

    ["Which of the four common sand casting materials has the highest melting temperature?", "Cast steel",
      "2500 °F (1370 °C).",
      ["Aluminum alloys", "Brass alloys", "Cast irons"], ["cast steel", "steel"]],

    ["Which of the four common sand casting materials has the lowest melting temperature?", "Aluminum alloys",
      "1220 °F (660 °C).",
      ["Brass alloys", "Cast irons", "Cast steel"], ["aluminum alloys", "aluminum", "aluminium", "aluminum alloy"]],

    /* ===== STEP 4: MELTING AND POURING ===== */
    ["What happens during melting in the furnace?", "The metal is loaded, heated to a molten state, and brought to the required melting temperature",
      "Melting is the first part of Step 4.",
      ["The mold is broken to retrieve the casting", "The sand is compacted around the pattern", "The casting is polished and coated"]],

    ["Why are slag and impurities removed from molten metal before pouring?", "To ensure the melt is clean",
      "Impurities and slag are skimmed off the surface; degassing removes trapped gases.",
      ["To make the mold larger", "To make the sand harder", "To create the mold cavity"]],

    ["What is the process of removing trapped gases from molten metal?", "Degassing",
      "Part of making sure the melt is clean.",
      ["Skimming", "Shakeout", "Deburring"], ["degassing", "degas"]],

    ["What tool is used to verify the temperature of the molten metal?", "Thermocouple",
      "It confirms the metal is at pouring temperature.",
      ["Barometer", "Hygrometer", "Caliper"], ["thermocouple"]],

    ["Why must the temperature of molten metal be checked before pouring?", "To confirm it is at pouring temperature and avoid overheating or underheating",
      "Checked with a thermocouple.",
      ["To make the sand harder", "To remove the pattern", "To change the metal's color"]],

    ["How should molten metal be poured into the mold?", "Steadily to avoid turbulence, filling the cavity completely",
      "A steady pour avoids turbulence and fills the cavity.",
      ["Quickly with a lot of splashing", "In small stops and starts", "Only halfway, then topped off later"]],

    /* ===== STEP 5: COOLING AND SOLIDIFICATION ===== */
    ["What is cooling and solidification?", "The process where molten metal cools and changes from liquid to solid inside the sand mold",
      "The casting is left to cool before removal.",
      ["The process where solid metal changes to liquid", "The process of breaking open the mold", "The process of polishing the casting"]],

    ["What happens during cooling and solidification?", "Molten metal changes from liquid to solid inside the mold",
      "The metal gradually loses heat.",
      ["Solid metal changes into liquid", "Sand changes into molten metal", "The pattern melts inside the mold"]],

    ["Why are cooling and solidification important?", "They form the solid casting, affect its strength and quality, and help prevent cracks and shrinkage defects",
      "Improper cooling can cause distortion and porosity.",
      ["They remove the sand from the casting", "They polish the casting surface", "They pour the metal into the mold"]],

    ["What defects can be caused by improper cooling and solidification?", "Distortion and porosity",
      "Shown on the importance of cooling slide.",
      ["Misrun and cold shut only", "Draft and machining allowance", "Flash and burrs only"], ["distortion and porosity", "porosity and distortion"]],

    /* ===== STEP 6: SHAKEOUT ===== */
    ["What is shakeout?", "Breaking open the sand mold to retrieve the solidified casting once it has cooled",
      "Step 6 of sand casting.",
      ["Pouring molten metal into the mold", "Making the pattern", "Polishing the casting"]],

    ["What is done during mold breaking in shakeout?", "The sand flask is broken or vibrated to detach the sand mold",
      "This frees the casting from the sand.",
      ["Metal is melted in the furnace", "The pattern is compacted", "The casting is coated"]],

    ["What is sand reclamation?", "Collecting and filtering used sand for future reuse",
      "Part of shakeout; sand is reusable.",
      ["Throwing away used sand", "Melting used sand", "Adding a binder to the metal"]],

    ["How should the raw casting be handled after shakeout?", "Safely transported using heat-resistant safety gear",
      "The casting can still be hot.",
      ["Handled barehanded", "Left to rest on the sand", "Placed immediately in water without gear"]],

    /* ===== STEP 7: CLEANING AND FINISHING ===== */
    ["What is the core concept of cleaning and finishing?", "Removing unwanted excess metal and perfecting the casting surface",
      "Step 7 of sand casting.",
      ["Breaking open the sand mold", "Melting the metal", "Making the pattern"]],

    ["Which activity is part of the cleaning and finishing stage?", "Deburring and grinding",
      "Others: media blasting and brushing, gate and riser cut-off, surface polishing and coating.",
      ["Melting the metal", "Pattern making", "Packing molding sand"], ["deburring and grinding", "deburring", "grinding"]],

    ["What is media blasting and brushing?", "Scrubbing off lingering sand and oxide scale using wire brushes or shot blasting",
      "It cleans the casting surface.",
      ["Cutting off excess metal feeds", "Grinding flash lines and burrs", "Polishing and coating the surface"]],

    ["What is gate and riser cut-off?", "Severing excess metal feeds using saws, cut-off wheels, or shears",
      "Removes the leftover metal from the feed system.",
      ["Scrubbing off sand and oxide scale", "Polishing the surface", "Packing the sand firmly"]],

    ["What is deburring and grinding?", "Grinding down flash lines, burrs, and rough mold seams",
      "Smooths the casting.",
      ["Cutting off gates and risers", "Vibrating the flask", "Pouring the metal"]],

    ["What is surface polishing and coating?", "Polishing, buffing, or applying a protective coating to hit final target specs",
      "The final finishing touch.",
      ["Scrubbing off oxide scale", "Cutting off excess metal feeds", "Removing slag from the melt"]],

    /* ===== DEFECTS ===== */
    ["Which defect forms small holes or air pockets inside the casting because gases become trapped in the molten metal during solidification?", "Porosity / blowholes",
      "Gas gets trapped as the metal solidifies.",
      ["Misrun", "Cold shut", "Sand inclusion"], ["porosity", "blowholes", "blowhole", "porosity blowholes", "porosity or blowholes"]],

    ["Which defect forms cavities or cracks when the metal contracts as it cools and there isn't enough molten metal to compensate for the volume loss?", "Shrinkage",
      "Metal contracts as it cools.",
      ["Porosity", "Misrun", "Cold shut"], ["shrinkage", "shrinkage defect"]],

    ["Which defect occurs when molten metal solidifies before completely filling the mold cavity?", "Misrun",
      "Results in an incomplete casting.",
      ["Cold shut", "Shrinkage", "Sand inclusion"], ["misrun", "mis run"]],

    ["Which defect occurs when two streams of molten metal meet but do not fuse properly, leaving a visible line or weak area?", "Cold shut",
      "A weak area where the streams meet.",
      ["Misrun", "Porosity", "Sand inclusion"], ["cold shut", "coldshut"]],

    ["Which defect occurs when loose sand particles from the mold become trapped in the molten metal, causing rough surfaces or internal defects?", "Sand inclusion",
      "Loose sand gets trapped in the metal.",
      ["Cold shut", "Porosity", "Misrun"], ["sand inclusion", "sand inclusions"]],

    ["Which defect results in an incomplete casting?", "Misrun",
      "The metal cools before the cavity is filled.",
      ["Cold shut", "Porosity", "Shrinkage"], ["misrun"]],

    /* ===== EXAMPLES / APPLICATIONS ===== */
    ["What are pipe fittings used for?", "Connecting or redirecting the flow of liquids in plumbing, water supply, and industrial pipelines",
      "Examples: metal elbows, tees, and connectors.",
      ["Storing rotational energy in engines", "Housing engine cylinders", "Transmitting motion and power in machinery"]],

    ["Which sand cast product is the main housing containing the engine cylinders in cars or motorcycles?", "Engine blocks",
      "Used in the automotive industry.",
      ["Pipe fittings", "Flywheels", "Gears"], ["engine blocks", "engine block"]],

    ["Which sand cast components transmit motion and power in machinery and may require machining after casting?", "Gears and mechanical components",
      "Machining achieves accurate dimensions.",
      ["Pipe fittings", "Flywheels", "Engine blocks"], ["gears", "gears and mechanical components", "gear"]],

    ["Which sand cast product stores rotational energy and helps maintain steady rotation in engines and machinery?", "Flywheels",
      "Used in engines and machinery.",
      ["Pipe fittings", "Engine blocks", "Gears"], ["flywheels", "flywheel"]],

    /* ===== ADVANTAGES & DISADVANTAGES ===== */
    ["What are the advantages of sand casting?", "Low cost, versatile shapes, suitable for large parts, works with various metals",
      "Sand is relatively inexpensive and reusable.",
      ["High dimensional accuracy and fast production", "Low labor needs and ideal for mass production of precision parts", "Works only with aluminum and needs no finishing"]],

    ["Why is sand casting low cost?", "Sand is relatively inexpensive and reusable",
      "An advantage of sand casting.",
      ["It needs no molds", "It needs no skilled workers", "It uses no metal"]],

    ["Which metals can sand casting work with?", "Aluminum, iron, steel, and bronze",
      "Depending on the mold and process.",
      ["Only aluminum", "Only steel", "Only gold and silver"]],

    ["What are the disadvantages of sand casting?", "Low dimensional accuracy, slow production, high labor requirements, poor suitability for mass production of precision parts",
      "Compared with permanent-mold or die-casting processes.",
      ["High cost, small parts only, and few metals", "Needs no skilled workers and has exact dimensions", "Fast production and perfect surface finish"]],

    ["Why does sand casting have low dimensional accuracy?", "The sand mold can change shape or the metal can shrink as it cools",
      "It may not produce exact dimensions.",
      ["The metal never cools", "The pattern is made of plastic", "The sand is too expensive"]],

    ["Why does sand casting have high labor requirements?", "Manual molding needs skilled workers to prepare molds, pour the metal, and clean the products",
      "A disadvantage of sand casting.",
      ["It is fully automated", "It needs no mold preparation", "It needs no cleaning"]],

    ["Why is conventional sand casting poorly suited to mass production of precision parts?", "It may be slower and less consistent than permanent-mold or die-casting processes",
      "Especially for large quantities of small, highly precise components.",
      ["It is too fast", "It is too accurate", "It cannot use metals"]]
  ]
});
