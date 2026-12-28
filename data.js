/* Data for BSEB Class 12 PCB Study Hub (English Medium, 2027) */

window.BSEB_DATA = {
  phases: [
    { id: "all", label: "All (29 Days)" },
    { id: "p1", label: "Phase 1: Core (Jan 3–10)" },
    { id: "p2", label: "Phase 2: Practicals (Jan 11–21)" },
    { id: "p3", label: "Phase 3: Mocks (Jan 22–28)" },
    { id: "p4", label: "Phase 4: Final (Jan 29–31)" },
  ],

  subjects: ["Biology", "Physics", "Chemistry", "English", "Hindi", "Practice"],

  examDates: [
    { label: "Practicals", date: "Jan 11–21" },
    { label: "Biology", date: "Feb 1" },
    { label: "Physics", date: "Feb 3" },
    { label: "English", date: "Feb 4" },
    { label: "Chemistry", date: "Feb 5" },
    { label: "Hindi", date: "Feb 6" },
  ],

  days: [
    {
      date: "Jan 3, 2027", day: "Sun", phase: "p1", title: "Day 1 • Reproduction & Electrostatics",
      tasks: [
        { subject: "Biology", text: "Sexual Reproduction in Flowering Plants (pollination, double fertilization)" },
        { subject: "Physics", text: "Electric Charges & Fields + Gauss's Law derivation" },
        { subject: "Chemistry", text: "Solutions (Raoult's law, colligative properties, numericals)" },
        { subject: "English", text: "Prose Ch 1–3 summaries & author names" },
        { subject: "Practice", text: "Solve 30 BSEB Objective MCQs (PCB mix)" },
      ]
    },
    {
      date: "Jan 4, 2027", day: "Mon", phase: "p1", title: "Day 2 • Human Repro & Current Electricity",
      tasks: [
        { subject: "Biology", text: "Human Reproduction & Reproductive Health (gametogenesis, menstrual cycle, ART)" },
        { subject: "Physics", text: "Electrostatic Potential, Capacitance & Current Electricity (Kirchhoff, Wheatstone)" },
        { subject: "Chemistry", text: "Electrochemistry (Nernst eq., Kohlrausch law) & Chemical Kinetics (1st order)" },
        { subject: "English", text: "Grammar: Tense, Voice & Narration quick revision" },
        { subject: "Practice", text: "Solve 30 BSEB Objective MCQs (PCB mix)" },
      ]
    },
    {
      date: "Jan 5, 2027", day: "Tue", phase: "p1", title: "Day 3 • Genetics Part 1 & Magnetism",
      tasks: [
        { subject: "Biology", text: "Principles of Inheritance & Variation (Mendel's laws, crosses, disorders)" },
        { subject: "Physics", text: "Moving Charges & Magnetism (Biot-Savart, Ampere's law, Galvanometer)" },
        { subject: "Chemistry", text: "d- & f-Block Elements (electronic config, colour, KMnO4/K2Cr2O7)" },
        { subject: "Hindi", text: "Prose Ch 1–4 summaries & writers" },
        { subject: "Practice", text: "Solve 30 Genetics + Magnetism MCQs" },
      ]
    },
    {
      date: "Jan 6, 2027", day: "Wed", phase: "p1", title: "Day 4 • Molecular Genetics & EMI/AC",
      tasks: [
        { subject: "Biology", text: "Molecular Basis of Inheritance (DNA replication, transcription, translation) & Evolution" },
        { subject: "Physics", text: "Magnetism & Matter, EMI & AC (LCR circuit, Transformer)" },
        { subject: "Chemistry", text: "Coordination Compounds (IUPAC, VBT, CFT) & Haloalkanes/Haloarenes (SN1/SN2)" },
        { subject: "Hindi", text: "Poetry summaries & Vyākaran (Sandhi, Samas, Muhavare)" },
        { subject: "Practice", text: "Solve 35 BSEB Objective MCQs" },
      ]
    },
    {
      date: "Jan 7, 2027", day: "Thu", phase: "p1", title: "Day 5 • Health, Ray Optics & Organic",
      tasks: [
        { subject: "Biology", text: "Human Health & Disease (immunity, HIV, cancer) & Microbes in Human Welfare" },
        { subject: "Physics", text: "Ray Optics & Optical Instruments (Lens maker's formula, Microscope, Telescope)" },
        { subject: "Chemistry", text: "Alcohols, Phenols & Ethers (Reimer-Tiemann, Kolbe reaction)" },
        { subject: "English", text: "Poetry Ch 1–5 summaries & central ideas" },
        { subject: "Practice", text: "Solve 35 Optics + Organic MCQs" },
      ]
    },
    {
      date: "Jan 8, 2027", day: "Fri", phase: "p1", title: "Day 6 • Biotech, Wave Optics & Carbonyls",
      tasks: [
        { subject: "Biology", text: "Biotechnology: Principles & Applications (PCR, rDNA, Bt cotton)" },
        { subject: "Physics", text: "Wave Optics (YDSE, Huygens principle) & Dual Nature of Radiation" },
        { subject: "Chemistry", text: "Aldehydes, Ketones & Carboxylic Acids (Aldol, Cannizzaro, Tollen's)" },
        { subject: "English", text: "Practice 2 Formal Letters / Applications + 1 Essay outline" },
        { subject: "Practice", text: "Solve 35 Biotech + Carbonyl MCQs" },
      ]
    },
    {
      date: "Jan 9, 2027", day: "Sat", phase: "p1", title: "Day 7 • Ecology, Modern Physics & Amines",
      tasks: [
        { subject: "Biology", text: "Organisms & Populations + Ecosystem (pyramids, energy flow)" },
        { subject: "Physics", text: "Atoms & Nuclei (Bohr model, binding energy, radioactivity basics)" },
        { subject: "Chemistry", text: "Amines (Hoffmann bromamide, Carbylamine, Diazonium salts)" },
        { subject: "Hindi", text: "Practice 1 Essay + 1 Letter/Application format" },
        { subject: "Practice", text: "Finish completing practical record files" },
      ]
    },
    {
      date: "Jan 10, 2027", day: "Sun", phase: "p1", title: "Day 8 • Biodiversity, Semiconductors & Viva",
      tasks: [
        { subject: "Biology", text: "Biodiversity & Conservation + Bio Practical viva questions" },
        { subject: "Physics", text: "Semiconductor Electronics (p-n junction, rectifiers, logic gates) + Viva" },
        { subject: "Chemistry", text: "Biomolecules (glucose, proteins, nucleic acids) + Chem Practical viva" },
        { subject: "Practice", text: "Organize admit card, ID, lab files & stationery for practicals" },
      ]
    },
    {
      date: "Jan 11, 2027", day: "Mon", phase: "p2", title: "Day 9 • Practical Week Begins",
      tasks: [
        { subject: "Physics", text: "Memorize Ch 1–4 formulas + Gauss's Law derivation" },
        { subject: "Biology", text: "Labelled diagrams: Embryo sac & T.S. of anther" },
        { subject: "Practice", text: "50 Physics Objective MCQs (past BSEB papers)" },
      ]
    },
    {
      date: "Jan 12, 2027", day: "Tue", phase: "p2", title: "Day 10 • Practical Week",
      tasks: [
        { subject: "Chemistry", text: "Named reactions sheet Part 1 (Haloalkanes & Alcohols/Phenols)" },
        { subject: "Biology", text: "Labelled diagrams: Sperm & Human female reproductive system" },
        { subject: "Practice", text: "50 Chemistry Objective MCQs (Physical)" },
      ]
    },
    {
      date: "Jan 13, 2027", day: "Wed", phase: "p2", title: "Day 11 • Practical Week",
      tasks: [
        { subject: "Physics", text: "Revise Wheatstone bridge, Potentiometer & Meter bridge" },
        { subject: "English", text: "Remaining Prose summaries + Match-the-following authors" },
        { subject: "Practice", text: "50 Biology Objective MCQs (Reproduction unit)" },
      ]
    },
    {
      date: "Jan 14, 2027", day: "Thu", phase: "p2", title: "Day 12 • Practical Week",
      tasks: [
        { subject: "Chemistry", text: "Named reactions sheet Part 2 (Aldehydes, Ketones & Amines)" },
        { subject: "Biology", text: "Diagram & flow: DNA replication fork + Lac operon" },
        { subject: "Practice", text: "50 Chemistry Objective MCQs (Organic)" },
      ]
    },
    {
      date: "Jan 15, 2027", day: "Fri", phase: "p2", title: "Day 13 • Practical Week",
      tasks: [
        { subject: "Physics", text: "Revise Biot-Savart law, Galvanometer & AC Transformer" },
        { subject: "Hindi", text: "Remaining Poetry summaries + Match poets" },
        { subject: "Practice", text: "50 Physics Objective MCQs (Magnetism & AC)" },
      ]
    },
    {
      date: "Jan 16, 2027", day: "Sat", phase: "p2", title: "Day 14 • Practical Week",
      tasks: [
        { subject: "Biology", text: "Differences: DNA vs RNA, Mitosis vs Meiosis, Innate vs Acquired immunity" },
        { subject: "Chemistry", text: "Coordination Compounds IUPAC naming (15 examples)" },
        { subject: "Practice", text: "50 Biology Objective MCQs (Genetics & Evolution)" },
      ]
    },
    {
      date: "Jan 17, 2027", day: "Sun", phase: "p2", title: "Day 15 • Practical Week",
      tasks: [
        { subject: "Physics", text: "Revise Lens maker's formula, Prism formula & YDSE" },
        { subject: "English", text: "Practice 50 English grammar & book MCQs" },
        { subject: "Practice", text: "Check theory admit card status / school notice" },
      ]
    },
    {
      date: "Jan 18, 2027", day: "Mon", phase: "p2", title: "Day 16 • Practical Week",
      tasks: [
        { subject: "Chemistry", text: "Top 15 reasoning questions (d-block, Haloalkanes, Amines)" },
        { subject: "Biology", text: "Diagrams: Antibody structure, Biogas plant & PCR cycle" },
        { subject: "Practice", text: "50 Chemistry Objective MCQs (Inorganic & Biomolecules)" },
      ]
    },
    {
      date: "Jan 19, 2027", day: "Tue", phase: "p2", title: "Day 17 • Practical Week",
      tasks: [
        { subject: "Physics", text: "Photoelectric effect, Bohr's postulates & Logic gates truth tables" },
        { subject: "Hindi", text: "Practice 50 Hindi Vyākaran & book MCQs" },
        { subject: "Practice", text: "50 Physics Objective MCQs (Optics & Modern Physics)" },
      ]
    },
    {
      date: "Jan 20, 2027", day: "Wed", phase: "p2", title: "Day 18 • Practical Week",
      tasks: [
        { subject: "Biology", text: "Revise 10 most repeated 5-mark Biology long questions" },
        { subject: "Chemistry", text: "Physical Chemistry formulas & 10 quick numericals" },
        { subject: "Practice", text: "50 Biology Objective MCQs (Health, Biotech & Ecology)" },
      ]
    },
    {
      date: "Jan 21, 2027", day: "Thu", phase: "p2", title: "Day 19 • Practical Week Wrap-Up",
      tasks: [
        { subject: "Physics", text: "Final formula sheet review + 10 key 2-mark questions" },
        { subject: "Chemistry", text: "Quick skim of named reactions & conversion chains" },
        { subject: "English", text: "Quick skim of essay topics & letter format" },
      ]
    },
    {
      date: "Jan 22, 2027", day: "Fri", phase: "p3", title: "Day 20 • Full Mock 1: Physics",
      tasks: [
        { subject: "Practice", text: "Solve 1 full Physics PYQ / Model Paper (3 hr 15 min timed)" },
        { subject: "Physics", text: "Check answers & log mistakes in notebook" },
        { subject: "Biology", text: "30-min evening revision of weak Biology diagrams" },
      ]
    },
    {
      date: "Jan 23, 2027", day: "Sat", phase: "p3", title: "Day 21 • Full Mock 2: Chemistry",
      tasks: [
        { subject: "Practice", text: "Solve 1 full Chemistry PYQ / Model Paper (3 hr 15 min timed)" },
        { subject: "Chemistry", text: "Check answers & revise missed reactions/numericals" },
        { subject: "Physics", text: "30-min revision of Day 20 mistakes" },
      ]
    },
    {
      date: "Jan 24, 2027", day: "Sun", phase: "p3", title: "Day 22 • Full Mock 3: Biology",
      tasks: [
        { subject: "Practice", text: "Solve 1 full Biology PYQ / Model Paper (3 hr 15 min timed)" },
        { subject: "Biology", text: "Check answers, spellings & diagram labels" },
        { subject: "Chemistry", text: "30-min revision of Day 21 mistakes" },
      ]
    },
    {
      date: "Jan 25, 2027", day: "Mon", phase: "p3", title: "Day 23 • Languages Mock Day",
      tasks: [
        { subject: "English", text: "Solve 1 English Model Paper (timed) & check" },
        { subject: "Hindi", text: "Solve 1 Hindi Model Paper (timed) & check" },
        { subject: "Practice", text: "Log both scores & review mistake notebook" },
      ]
    },
    {
      date: "Jan 26, 2027", day: "Tue", phase: "p3", title: "Day 24 • Round 2 Mock: Physics + Chem",
      tasks: [
        { subject: "Practice", text: "Solve Physics Model Paper #2 (timed 3 hr 15 min)" },
        { subject: "Chemistry", text: "Solve 70 Chemistry MCQs + 5 long questions (timed)" },
        { subject: "Physics", text: "Fix weak derivations identified in mock" },
      ]
    },
    {
      date: "Jan 27, 2027", day: "Wed", phase: "p3", title: "Day 25 • Round 2 Mock: Bio + Chem",
      tasks: [
        { subject: "Practice", text: "Solve Biology Model Paper #2 (timed 3 hr 15 min)" },
        { subject: "Chemistry", text: "Quick timed practice of 5-mark Chemistry questions" },
        { subject: "Biology", text: "Fix weak MCQs & definitions" },
      ]
    },
    {
      date: "Jan 28, 2027", day: "Thu", phase: "p3", title: "Day 26 • Weak-Topic Patch-Up",
      tasks: [
        { subject: "Physics", text: "Re-read only starred formulas, derivations & mock mistakes" },
        { subject: "Chemistry", text: "Re-read starred named reactions, trends & reasoning Qs" },
        { subject: "English", text: "30-min skim of summaries & authors list" },
        { subject: "Hindi", text: "30-min skim of summaries & poets list" },
      ]
    },
    {
      date: "Jan 29, 2027", day: "Fri", phase: "p4", title: "Day 27 • Quick PCB Skim + Bio Units 1–3",
      tasks: [
        { subject: "Physics", text: "1-hour final skim of Physics formula sheet" },
        { subject: "Chemistry", text: "1-hour final skim of named reactions & Physical formulas" },
        { subject: "Biology", text: "Full revision of Reproduction + Genetics & Evolution units" },
      ]
    },
    {
      date: "Jan 30, 2027", day: "Sat", phase: "p4", title: "Day 28 • Biology Focus Day",
      tasks: [
        { subject: "Biology", text: "Revise Human Health, Microbes, Biotechnology & Ecology" },
        { subject: "Biology", text: "Quick sketch review of all 10+ important labelled diagrams" },
        { subject: "Practice", text: "Solve 100 rapid-fire Biology MCQs" },
      ]
    },
    {
      date: "Jan 31, 2027", day: "Sun", phase: "p4", title: "Day 29 • Final Day Before Biology Exam",
      tasks: [
        { subject: "Biology", text: "Light revision of starred short/long answers & definitions" },
        { subject: "Practice", text: "Pack Admit Card, pens, pencil, ruler, eraser & transparent pouch" },
        { subject: "Biology", text: "Stop studying early, relax & get 7–8 hours of sleep" },
      ]
    },
  ],

  mcqs: [
    // Biology (10)
    { subject: "Biology", q: "Double fertilization is a characteristic feature of:", options: ["Bryophytes", "Pteridophytes", "Gymnosperms", "Angiosperms"], ans: 3, exp: "In angiosperms, one male gamete fuses with the egg (syngamy) and the other with polar nuclei (triple fusion)." },
    { subject: "Biology", q: "Which hormone triggers ovulation (the LH surge) in human females?", options: ["FSH", "LH (Luteinizing Hormone)", "Progesterone", "Oxytocin"], ans: 1, exp: "A rapid rise in LH around day 14 of the menstrual cycle causes rupture of the Graafian follicle." },
    { subject: "Biology", q: "In DNA, adenine pairs with thymine by how many hydrogen bonds?", options: ["1", "2", "3", "4"], ans: 1, exp: "A = T has 2 hydrogen bonds, while G ≡ C has 3 hydrogen bonds." },
    { subject: "Biology", q: "Which enzyme is used to join DNA fragments in recombinant DNA technology?", options: ["Restriction endonuclease", "DNA helicase", "DNA ligase", "RNA polymerase"], ans: 2, exp: "DNA ligase acts as 'molecular glue' to seal phosphodiester bonds between DNA fragments." },
    { subject: "Biology", q: "Bt cotton is resistant to which group of pests?", options: ["Nematodes", "Bollworms (insects)", "Fungi", "Bacteria"], ans: 1, exp: "Cry genes from Bacillus thuringiensis produce proteins toxic to bollworms." },
    { subject: "Biology", q: "Which antibody is most abundant in colostrum (mother's first milk)?", options: ["IgG", "IgA", "IgM", "IgE"], ans: 1, exp: "IgA provides passive immunity to newborns via colostrum." },
    { subject: "Biology", q: "The pyramid of energy in any ecosystem is always:", options: ["Inverted", "Spindle-shaped", "Upright", "Variable"], ans: 2, exp: "Energy decreases at each higher trophic level (10% law), so the pyramid is always upright." },
    { subject: "Biology", q: "Which technique is used to amplify a specific DNA segment rapidly?", options: ["ELISA", "PCR", "Electrophoresis", "Centrifugation"], ans: 1, exp: "Polymerase Chain Reaction (PCR) uses Taq polymerase to make millions of DNA copies." },
    { subject: "Biology", q: "Down's syndrome is caused by:", options: ["Trisomy of chromosome 21", "Monosomy of X chromosome", "Trisomy of chromosome 18", "XXY condition"], ans: 0, exp: "An extra copy of chromosome 21 (47 chromosomes) causes Down's syndrome." },
    { subject: "Biology", q: "Biogas mainly consists of:", options: ["Oxygen and Nitrogen", "Methane and CO2", "Ethane and Propane", "Ammonia and H2"], ans: 1, exp: "Methanogens produce biogas rich in methane (CH4), CO2, and a little H2S." },

    // Physics (10)
    { subject: "Physics", q: "The SI unit of electric flux is:", options: ["N/C", "N·m²/C (or V·m)", "J/C", "C/m²"], ans: 1, exp: "Electric flux Φ = E·A, so its unit is (N/C)·m² = N·m²/C = V·m." },
    { subject: "Physics", q: "Which law is the basis of the balanced Wheatstone bridge?", options: ["Faraday's law", "Kirchhoff's laws", "Gauss's law", "Ampere's law"], ans: 1, exp: "At balance (P/Q = R/S), applying Kirchhoff's laws shows zero current through the galvanometer." },
    { subject: "Physics", q: "The SI unit of magnetic flux is:", options: ["Tesla", "Weber", "Henry", "Gauss"], ans: 1, exp: "Weber (Wb) is magnetic flux; Tesla (T) is magnetic field (1 T = 1 Wb/m²)." },
    { subject: "Physics", q: "A step-up transformer increases:", options: ["Frequency", "Power", "Voltage", "Current"], ans: 2, exp: "A step-up transformer raises voltage while lowering current (ideally power stays constant)." },
    { subject: "Physics", q: "Which phenomenon proves the transverse nature of light waves?", options: ["Interference", "Diffraction", "Polarization", "Reflection"], ans: 2, exp: "Only transverse waves can be polarized; longitudinal waves like sound cannot." },
    { subject: "Physics", q: "The power of a lens with focal length +50 cm is:", options: ["+0.5 D", "+2 D", "-2 D", "+5 D"], ans: 1, exp: "P = 1 / f(m) = 1 / 0.5 = +2 Dioptre." },
    { subject: "Physics", q: "Photoelectric effect confirms which nature of light?", options: ["Wave nature", "Particle (quantum) nature", "Magnetic nature", "Elastic nature"], ans: 1, exp: "Einstein explained photoelectric emission using photons (packets of energy E = hν)." },
    { subject: "Physics", q: "Which logic gate gives output 1 only when BOTH inputs are 1?", options: ["OR", "AND", "NOR", "XOR"], ans: 1, exp: "An AND gate outputs 1 only if A = 1 AND B = 1." },
    { subject: "Physics", q: "To convert a galvanometer into a voltmeter, we connect:", options: ["Low resistance in parallel", "High resistance in series", "Low resistance in series", "High resistance in parallel"], ans: 1, exp: "A high resistance in series limits current and allows measuring high potential differences." },
    { subject: "Physics", q: "In an n-type semiconductor, the majority charge carriers are:", options: ["Holes", "Free electrons", "Protons", "Positrons"], ans: 1, exp: "Pentavalent dopants (P, As, Sb) donate extra free electrons." },

    // Chemistry (10)
    { subject: "Chemistry", q: "Which of the following is NOT a colligative property?", options: ["Osmotic pressure", "Elevation in boiling point", "Depression in freezing point", "Optical activity"], ans: 3, exp: "Colligative properties depend only on the number of solute particles, not their nature." },
    { subject: "Chemistry", q: "The unit of rate constant (k) for a first-order reaction is:", options: ["mol L⁻¹ s⁻¹", "s⁻¹", "L mol⁻¹ s⁻¹", "L² mol⁻² s⁻¹"], ans: 1, exp: "For order n, unit is (mol L⁻¹)^(1-n) s⁻¹. When n = 1, unit is s⁻¹." },
    { subject: "Chemistry", q: "Which metal shows the highest number of oxidation states in the 3d series?", options: ["Iron (Fe)", "Chromium (Cr)", "Manganese (Mn)", "Copper (Cu)"], ans: 2, exp: "Mn (3d⁵ 4s²) shows oxidation states from +2 up to +7." },
    { subject: "Chemistry", q: "What is the coordination number of Fe in K4[Fe(CN)6]?", options: ["2", "4", "6", "8"], ans: 2, exp: "Six monodentate CN⁻ ligands are attached directly to Fe²⁺." },
    { subject: "Chemistry", q: "Lucas reagent is a mixture of:", options: ["Conc. HCl + anhydrous ZnCl2", "Conc. HNO3 + H2SO4", "Dil. H2SO4 + KMnO4", "Br2 + CCl4"], ans: 0, exp: "Lucas reagent distinguishes 1°, 2°, and 3° alcohols by turbidity speed." },
    { subject: "Chemistry", q: "Which reaction converts a primary amide into a primary amine with one less carbon?", options: ["Aldol condensation", "Hoffmann bromamide reaction", "Cannizzaro reaction", "Wurtz reaction"], ans: 1, exp: "R-CONH2 + Br2 + 4NaOH → R-NH2 + Na2CO3 + 2NaBr + 2H2O." },
    { subject: "Chemistry", q: "Cannizzaro reaction is given by aldehydes that have:", options: ["At least one α-hydrogen", "No α-hydrogen", "Two carboxyl groups", "Only ketone groups"], ans: 1, exp: "Formaldehyde (HCHO) and benzaldehyde (C6H5CHO) lack α-H and undergo Cannizzaro reaction." },
    { subject: "Chemistry", q: "Which test is used to distinguish between primary amines and other amines?", options: ["Tollen's test", "Carbylamine test", "Iodoform test", "Fehling's test"], ans: 1, exp: "Primary amines give foul-smelling isocyanides when heated with CHCl3 + alcoholic KOH." },
    { subject: "Chemistry", q: "Deficiency of Vitamin C causes:", options: ["Rickets", "Scurvy", "Night blindness", "Beri-beri"], ans: 1, exp: "Vitamin C (ascorbic acid) deficiency leads to bleeding gums (scurvy)." },
    { subject: "Chemistry", q: "Which reagent is used in Tollen's test for aldehydes?", options: ["Alkaline CuSO4", "Ammoniacal AgNO3", "Acidified K2Cr2O7", "Neutral FeCl3"], ans: 1, exp: "Aldehydes reduce ammoniacal silver nitrate to form a bright silver mirror." },

    // English (8)
    { subject: "English", q: "Who wrote 'Indian Civilization and Culture'?", options: ["Dr. Zakir Husain", "Mahatma Gandhi", "Bertrand Russell", "Pearl S. Buck"], ans: 1, exp: "It is an essay by Mahatma Gandhi from the BSEB Class 12 Rainbow Part-II prose section." },
    { subject: "English", q: "Who is the author of 'Bharat is My Home'?", options: ["Dr. Zakir Husain", "Manohar Malgonkar", "Martin Luther King Jr.", "H. E. Bates"], ans: 0, exp: "Dr. Zakir Husain delivered this speech when taking the oath as President of India in 1967." },
    { subject: "English", q: "Who wrote the poem 'Sweetest Love I Do Not Goe'?", options: ["Walt Whitman", "John Donne", "W. H. Auden", "John Keats"], ans: 1, exp: "John Donne is a leading metaphysical poet." },
    { subject: "English", q: "Choose the correct passive voice: 'She writes a letter.'", options: ["A letter was written by her.", "A letter is written by her.", "A letter is writing by her.", "A letter has written by her."], ans: 1, exp: "Simple present active (writes) becomes 'is + past participle' (is written)." },
    { subject: "English", q: "'I Have a Dream' is a famous speech delivered by:", options: ["Abraham Lincoln", "Martin Luther King Jr.", "Nelson Mandela", "Mahatma Gandhi"], ans: 1, exp: "Martin Luther King Jr. delivered it in Washington, D.C. in 1963." },
    { subject: "English", q: "Fill in the blank: 'He is good ___ Mathematics.'", options: ["in", "at", "on", "with"], ans: 1, exp: "The correct preposition for skill in a subject is 'good at'." },
    { subject: "English", q: "Who wrote 'Ode to Autumn'?", options: ["T. S. Eliot", "John Keats", "D. H. Lawrence", "Rupert Brooke"], ans: 1, exp: "John Keats is one of the great Romantic poets." },
    { subject: "English", q: "Choose the correct synonym of 'Ancient':", options: ["Modern", "Old", "New", "Future"], ans: 1, exp: "'Ancient' means very old or belonging to the distant past." },

    // Hindi (7)
    { subject: "Hindi", q: "'बातचीत' शीर्षक निबंध के रचनाकार कौन हैं?", options: ["बालकृष्ण भट्ट", "चंद्रधर शर्मा गुलेरी", "जयप्रकाश नारायण", "रामधारी सिंह दिनकर"], ans: 0, exp: "'बातचीत' निबंध के लेखक बालकृष्ण भट्ट हैं।" },
    { subject: "Hindi", q: "'उसने कहा था' कहानी के लेखक कौन हैं?", options: ["प्रेमचंद", "चंद्रधर शर्मा गुलेरी", "अज्ञेय", "मोहन राकेश"], ans: 1, exp: "'उसने कहा था' (1915) हिंदी की प्रसिद्ध कहानी है जिसके लेखक चंद्रधर शर्मा गुलेरी हैं।" },
    { subject: "Hindi", q: "'संपूर्ण क्रांति' भाषण किसने दिया था?", options: ["भगत सिंह", "जयप्रकाश नारायण", "रामधारी सिंह दिनकर", "नागार्जुन"], ans: 1, exp: "5 जून 1974 को पटना के गांधी मैदान में जयप्रकाश नारायण ने यह भाषण दिया था।" },
    { subject: "Hindi", q: "'कमल' शब्द का पर्यायवाची निम्न में कौन है?", options: ["पंकज", "अनिल", "समीर", "तनु"], ans: 0, exp: "'पंकज' (कीचड़ में जन्म लेने वाला) कमल का पर्यायवाची है।" },
    { subject: "Hindi", q: "'अर्धनारीश्वर' निबंध के रचनाकार कौन हैं?", options: ["रामधारी सिंह दिनकर", "जयशंकर प्रसाद", "सूर्यकांत त्रिपाठी निराला", "महादेवी वर्मा"], ans: 0, exp: "'अर्धनारीश्वर' के लेखक राष्ट्रकवि रामधारी सिंह दिनकर हैं।" },
    { subject: "Hindi", q: "'आँख का तारा होना' मुहावरे का अर्थ है:", options: ["बहुत प्यारा होना", "गुस्सा होना", "भाग जाना", "हार जाना"], ans: 0, exp: "'आँख का तारा होना' का अर्थ है अत्यंत प्रिय होना।" },
    { subject: "Hindi", q: "'पुत्र वियोग' कविता की कवयित्री कौन हैं?", options: ["महादेवी वर्मा", "सुभद्रा कुमारी चौहान", "मीराबाई", "कृष्णा सोबती"], ans: 1, exp: "'पुत्र वियोग' सुभद्रा कुमारी चौहान की प्रसिद्ध भावुक कविता है।" },
  ],

  cheatSheets: {
    Physics: [
      {
        title: "Electrostatics & Capacitance",
        items: [
          "Coulomb's law: F = k·q₁q₂ / r²  (k = 9×10⁹ N·m²/C²)",
          "Gauss's Law: ∮E·dA = q_in / ε₀",
          "Electric potential of point charge: V = k·q / r",
          "Parallel plate capacitor: C = ε₀A / d  (with dielectric K: C = Kε₀A / d)",
          "Energy stored: U = ½CV² = Q²/(2C)",
        ]
      },
      {
        title: "Current Electricity & Magnetism",
        items: [
          "Drift velocity: v_d = eEτ / m  |  Current: I = n·e·A·v_d",
          "Balanced Wheatstone bridge: P/Q = R/S",
          "Biot-Savart law: dB = (μ₀/4π) · (I dl sinθ) / r²",
          "Ampere's circuital law: ∮B·dl = μ₀I",
          "Force on moving charge: F = q(v × B) = qvB sinθ",
        ]
      },
      {
        title: "EMI, AC & Optics",
        items: [
          "Faraday's law: ε = −dΦ / dt  (Transformer: V_s/V_p = N_s/N_p)",
          "Impedance of LCR circuit: Z = √[R² + (X_L − X_C)²]",
          "Lens maker's formula: 1/f = (μ − 1)(1/R₁ − 1/R₂)",
          "Power of lens: P = 1 / f(m)   (unit: Dioptre)",
          "YDSE fringe width: β = λD / d",
        ]
      },
      {
        title: "Top 5-Mark Derivations (Must Practice)",
        items: [
          "Electric field due to an electric dipole (axial & equatorial)",
          "Gauss's law → field of infinite charged wire / plane sheet",
          "Kirchhoff's laws & Wheatstone bridge balance condition",
          "Lens maker's formula & prism refractive index formula",
          "Young's double-slit experiment (YDSE) fringe width",
        ]
      },
    ],
    Chemistry: [
      {
        title: "Named Reactions — Part 1",
        items: [
          "Wurtz: 2R-X + 2Na → R-R + 2NaX (dry ether)",
          "Sandmeyer: Ar-N₂⁺Cl⁻ + CuCl/HCl → Ar-Cl + N₂",
          "Reimer-Tiemann: Phenol + CHCl₃ + NaOH → Salicylaldehyde",
          "Kolbe's: Phenol + NaOH + CO₂/H⁺ → Salicylic acid",
          "Williamson ether: R-ONa + R'-X → R-O-R' + NaX",
        ]
      },
      {
        title: "Named Reactions — Part 2",
        items: [
          "Aldol condensation: Aldehydes/ketones with α-H + dil. NaOH",
          "Cannizzaro: Aldehydes without α-H (HCHO, PhCHO) + conc. NaOH",
          "Hoffmann bromamide: R-CONH₂ + Br₂ + 4NaOH → R-NH₂",
          "Carbylamine test: R-NH₂ + CHCl₃ + alc. KOH → R-NC (foul smell)",
          "Clemmensen reduction: >C=O + Zn-Hg/HCl → >CH₂",
        ]
      },
      {
        title: "Physical Chemistry Formulas",
        items: [
          "Raoult's law: P = P₁°X₁ + P₂°X₂",
          "Boiling point elevation: ΔT_b = i · K_b · m",
          "Osmotic pressure: π = i · C · R · T",
          "Nernst equation: E = E° − (0.0591/n) log Q  (at 298 K)",
          "1st order half-life: t₁/₂ = 0.693 / k",
        ]
      },
      {
        title: "Distinguishing Tests (Board Favorites)",
        items: [
          "1°, 2°, 3° Alcohols → Lucas test (conc. HCl + anhy. ZnCl₂)",
          "Aldehyde vs Ketone → Tollen's test (silver mirror) / Fehling's test",
          "1° Amine vs 2°/3° Amine → Carbylamine test",
          "Phenol vs Alcohol → Neutral FeCl₃ (violet colour with phenol)",
          "Methyl ketones → Iodoform test (yellow ppt of CHI₃)",
        ]
      },
    ],
    Biology: [
      {
        title: "Must-Practice Labelled Diagrams",
        items: [
          "T.S. of mature anther & Embryo sac (7-celled, 8-nucleate)",
          "Human sperm & Female reproductive system",
          "DNA replication fork & Lac operon",
          "Structure of Antibody molecule (IgG: H₂L₂)",
          "PCR (Denaturation, Annealing, Extension) & Biogas plant",
        ]
      },
      {
        title: "Key Differences Table (DNA vs RNA)",
        type: "table",
        headers: ["Feature", "DNA", "RNA"],
        rows: [
          ["Sugar", "Deoxyribose", "Ribose"],
          ["Bases", "A, T, G, C", "A, U, G, C"],
          ["Strand", "Double-stranded", "Single-stranded"],
          ["Function", "Genetic material", "Protein synthesis / messenger"],
        ]
      },
      {
        title: "Key Differences (Innate vs Acquired)",
        type: "table",
        headers: ["Feature", "Innate", "Acquired"],
        rows: [
          ["Present from", "Birth", "Developed after birth"],
          ["Specificity", "Non-specific", "Pathogen-specific"],
          ["Memory", "No memory", "Immunological memory"],
          ["Examples", "Skin, saliva, WBCs", "Vaccines, antibodies"],
        ]
      },
      {
        title: "High-Yield One-Liners",
        items: [
          "Central dogma: DNA → (transcription) mRNA → (translation) Protein",
          "Start codon: AUG (methionine) | Stop codons: UAA, UAG, UGA",
          "ELISA test detects HIV; Widal test detects Typhoid",
          "10% law of energy transfer was given by Lindeman",
          "In-situ conservation: National parks | Ex-situ: Zoo, seed bank",
        ]
      },
    ],
  },

  flashcards: [
    // Biology
    { id: "fc1", subject: "Biology", q: "What is double fertilization?", a: "In angiosperms, one male gamete fuses with the egg (syngamy → zygote) and the other fuses with two polar nuclei (triple fusion → PEN/endosperm)." },
    { id: "fc2", subject: "Biology", q: "Function of Restriction Endonuclease vs DNA Ligase?", a: "Restriction endonuclease cuts DNA at specific palindromic sites ('molecular scissors'). DNA ligase joins DNA fragments ('molecular glue')." },
    { id: "fc3", subject: "Biology", q: "Which antibody crosses the placenta & which is in colostrum?", a: "IgG crosses the placenta. IgA is most abundant in colostrum (mother's first milk)." },
    { id: "fc4", subject: "Biology", q: "Start codon & three Stop codons?", a: "Start: AUG (codes for Methionine). Stop: UAA, UAG, UGA." },
    { id: "fc5", subject: "Biology", q: "3 steps of PCR in order?", a: "1. Denaturation (~94°C) → 2. Annealing (~55°C) → 3. Extension (~72°C using Taq polymerase)." },
    { id: "fc6", subject: "Biology", q: "Difference between In-situ & Ex-situ conservation?", a: "In-situ: protecting species in natural habitat (National Parks, Sanctuaries). Ex-situ: outside natural habitat (Zoos, Seed Banks)." },

    // Physics
    { id: "fc7", subject: "Physics", q: "State Gauss's Law of Electrostatics.", a: "Total electric flux through a closed surface equals q_enclosed / ε₀.  Formula: ∮E·dA = q_in / ε₀." },
    { id: "fc8", subject: "Physics", q: "Condition for balanced Wheatstone Bridge?", a: "P / Q = R / S  (no current flows through the galvanometer)." },
    { id: "fc9", subject: "Physics", q: "Formula for Lens Maker's Equation?", a: "1/f = (μ − 1)(1/R₁ − 1/R₂), where μ is refractive index of lens material w.r.t. surrounding medium." },
    { id: "fc10", subject: "Physics", q: "Formula for YDSE fringe width (β)?", a: "β = λD / d  (λ = wavelength, D = screen distance, d = slit separation)." },
    { id: "fc11", subject: "Physics", q: "How do you convert a Galvanometer into an Ammeter vs Voltmeter?", a: "Ammeter: connect a LOW resistance (shunt) in parallel. Voltmeter: connect a HIGH resistance in series." },
    { id: "fc12", subject: "Physics", q: "Einstein's Photoelectric Equation?", a: "K_max = hν − Φ₀  (where Φ₀ = hν₀ is the work function of the metal)." },

    // Chemistry
    { id: "fc13", subject: "Chemistry", q: "What is the Nernst Equation at 298 K?", a: "E = E° − (0.0591 / n) log₁₀ Q." },
    { id: "fc14", subject: "Chemistry", q: "Half-life (t₁/₂) of a First-Order reaction?", a: "t₁/₂ = 0.693 / k  (independent of initial concentration)." },
    { id: "fc15", subject: "Chemistry", q: "Hoffmann Bromamide Degradation reaction?", a: "R-CONH₂ + Br₂ + 4NaOH → R-NH₂ + Na₂CO₃ + 2NaBr + 2H₂O (primary amine with 1 less carbon)." },
    { id: "fc16", subject: "Chemistry", q: "Distinguish Aldol Condensation vs Cannizzaro Reaction.", a: "Aldol: aldehydes/ketones WITH α-hydrogen + dil. NaOH. Cannizzaro: aldehydes WITHOUT α-hydrogen (HCHO, PhCHO) + conc. NaOH." },
    { id: "fc17", subject: "Chemistry", q: "What is Lucas Reagent & its use?", a: "Conc. HCl + anhydrous ZnCl₂. Distinguishes 3° (instant turbidity), 2° (~5 min), and 1° (no turbidity at room temp) alcohols." },
    { id: "fc18", subject: "Chemistry", q: "Reimer-Tiemann vs Kolbe's Reaction?", a: "Reimer-Tiemann: Phenol + CHCl₃ + NaOH → Salicylaldehyde. Kolbe's: Phenol + NaOH + CO₂/H⁺ → Salicylic acid." },

    // English & Hindi
    { id: "fc19", subject: "English", q: "Authors of: Indian Civilization and Culture & Bharat is My Home?", a: "Mahatma Gandhi & Dr. Zakir Husain respectively." },
    { id: "fc20", subject: "English", q: "Poets of: Sweetest Love I Do Not Goe & Ode to Autumn?", a: "John Donne & John Keats respectively." },
    { id: "fc21", subject: "English", q: "Passive voice rule for Simple Present (V₁/V₅)?", a: "Object + is/am/are + V₃ + by + Subject.  (e.g., She writes a letter → A letter is written by her.)" },
    { id: "fc22", subject: "Hindi", q: "'बातचीत', 'उसने कहा था' और 'अर्धनारीश्वर' के लेखक?", a: "बालकृष्ण भट्ट, चंद्रधर शर्मा गुलेरी, और रामधारी सिंह दिनकर।" },
    { id: "fc23", subject: "Hindi", q: "'संपूर्ण क्रांति' और 'पुत्र वियोग' किसने रचा?", a: "'संपूर्ण क्रांति': जयप्रकाश नारायण (भाषण) | 'पुत्र वियोग': सुभद्रा कुमारी चौहान (कविता)।" },
    { id: "fc24", subject: "Hindi", q: "संधि और समास में मुख्य अंतर?", a: "संधि दो वर्णों (अक्षरों) के मेल से होती है; समास दो या अधिक शब्दों (पदों) के मेल से बनता है।" },
  ],

  tips: [
    "In BSEB exams, you get DOUBLE options in MCQs (35 of 70 in PCB; 50 of 100 in languages). Answer the ones you are 100% sure about first!",
    "Always draw Biology & Physics diagrams neatly with a sharp pencil and label them in straight horizontal lines on the right side.",
    "In Chemistry, write balanced equations with reagents above the arrow — examiners award step marks for correct reagents.",
    "Solve every full mock test strictly between 9:30 AM and 12:45 PM to train your brain for the exact BSEB 1st shift timing.",
    "Never leave a 5-mark Physics derivation blank: write the statement, neat diagram, and starting formula for partial credit.",
    "Keep concise 1-page author/poet matching sheets ready for English (Feb 4) and Hindi (Feb 6) — they are guaranteed free marks!",
    "Spend 15 minutes every night reviewing your mistake notebook from MCQs and mock tests before sleeping.",
  ],

  examSchedule: [
    { label: "Practicals", iso: "2027-01-11T09:00:00+05:30", date: "Jan 11–21" },
    { label: "Biology", iso: "2027-02-01T09:30:00+05:30", date: "Feb 1" },
    { label: "Physics", iso: "2027-02-03T09:30:00+05:30", date: "Feb 3" },
    { label: "English", iso: "2027-02-04T09:30:00+05:30", date: "Feb 4" },
    { label: "Chemistry", iso: "2027-02-05T09:30:00+05:30", date: "Feb 5" },
    { label: "Hindi", iso: "2027-02-06T09:30:00+05:30", date: "Feb 6" },
  ],
};
