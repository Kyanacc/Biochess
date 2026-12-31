const biologyQuestions = [
  {
    question: "Which organelle is the main site of aerobic cellular respiration?",
    options: ["Ribosome", "Mitochondrion", "Golgi apparatus", "Lysosome"],
    answer: 1
  },
  {
    question: "What is the basic unit of heredity?",
    options: ["Cell", "Tissue", "Gene", "Organ"],
    answer: 2
  },
  {
    question: "Which molecule carries genetic information in most living organisms?",
    options: ["DNA", "Glucose", "Starch", "Phospholipid"],
    answer: 0
  },
  {
    question: "What is the role of chlorophyll in a plant cell?",
    options: ["Absorb light energy", "Store genetic information", "Break down proteins", "Transport water"],
    answer: 0
  },
  {
    question: "Which process produces two genetically identical daughter cells?",
    options: ["Meiosis", "Fertilization", "Mitosis", "Pollination"],
    answer: 2
  },
  {
    question: "In a food chain, what is the original source of energy for most ecosystems?",
    options: ["The Moon", "The Sun", "Soil minerals", "Decomposers"],
    answer: 1
  },
  {
    question: "Which blood cells help defend the body against pathogens?",
    options: ["Red blood cells", "Platelets", "White blood cells", "Osteocytes"],
    answer: 2
  },
  {
    question: "What is the movement of water across a selectively permeable membrane called?",
    options: ["Diffusion", "Osmosis", "Active transport", "Respiration"],
    answer: 1
  },
  {
    question: "Which level of biological organization contains multiple interacting populations?",
    options: ["Organism", "Community", "Organ system", "Cell"],
    answer: 1
  },
  {
    question: "What is the main function of red blood cells?",
    options: ["Carry oxygen", "Produce antibodies", "Digest fats", "Transmit nerve impulses"],
    answer: 0
  },
  {
    question: "Which nitrogen base is found in RNA but not DNA?",
    options: ["Thymine", "Cytosine", "Uracil", "Guanine"],
    answer: 2
  },
  {
    question: "An organism with two identical alleles for a gene is described as:",
    options: ["Heterozygous", "Homozygous", "Hybrid", "Dominant"],
    answer: 1
  },
  {
    question: "Which organisms break down dead matter and recycle nutrients?",
    options: ["Producers", "Consumers", "Decomposers", "Parasites"],
    answer: 2
  },
  {
    question: "Where does protein synthesis take place?",
    options: ["Ribosomes", "Vacuoles", "Centrioles", "Cell walls"],
    answer: 0
  },
  {
    question: "Which gas is released by plants during photosynthesis?",
    options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Methane"],
    answer: 1
  },
  {
    question: "What is the term for an inherited feature that improves survival and reproduction?",
    options: ["Adaptation", "Mutation", "Extinction", "Succession"],
    answer: 0
  },
  {
    question: "Which part of a neuron usually receives signals from other cells?",
    options: ["Axon", "Dendrites", "Myelin sheath", "Synaptic vesicle"],
    answer: 1
  },
  {
    question: "What is the usual effect of an enzyme on a chemical reaction?",
    options: ["It raises activation energy", "It is used up", "It lowers activation energy", "It changes the products into elements"],
    answer: 2
  },
  {
    question: "Which molecules form the main structural framework of a cell membrane?",
    options: ["Phospholipids", "Cellulose fibers", "DNA strands", "Starch granules"],
    answer: 0
  },
  {
    question: "Which feature is present in eukaryotic cells but absent from prokaryotic cells?",
    options: ["Cell membrane", "Cytoplasm", "Ribosomes", "Membrane-bound nucleus"],
    answer: 3
  },
  {
    question: "What molecule is the cell's most immediate source of usable energy?",
    options: ["ATP", "DNA", "Cellulose", "Carbon dioxide"],
    answer: 0
  },
  {
    question: "During transcription, a cell makes which molecule using DNA as a template?",
    options: ["mRNA", "Amino acid", "Lipid", "Glucose"],
    answer: 0
  },
  {
    question: "During translation, the sequence of mRNA codons helps determine the sequence of:",
    options: ["Fatty acids", "Amino acids", "Simple sugars", "Nucleotides in DNA"],
    answer: 1
  },
  {
    question: "If two heterozygous parents (Aa and Aa) have offspring, what fraction is expected to be aa?",
    options: ["One quarter", "One half", "Three quarters", "All offspring"],
    answer: 0
  },
  {
    question: "For a simple dominant-recessive trait, an individual with genotype Aa shows which allele's trait?",
    options: ["The dominant allele", "The recessive allele only", "Both traits always blend", "Neither allele"],
    answer: 0
  },
  {
    question: "Which DNA bases normally pair together?",
    options: ["A with C; G with T", "A with T; C with G", "A with G; C with T", "A with U; C with G"],
    answer: 1
  },
  {
    question: "How many chromosomes are in a typical human gamete, such as an egg or sperm?",
    options: ["23", "46", "69", "92"],
    answer: 0
  },
  {
    question: "A change in the nucleotide sequence of DNA is called a:",
    options: ["Mutation", "Translation", "Reflex", "Trophic level"],
    answer: 0
  },
  {
    question: "What does homeostasis describe?",
    options: ["Maintaining relatively stable internal conditions", "Making offspring genetically identical", "Movement of a population to a new habitat", "Breaking sunlight into colors"],
    answer: 0
  },
  {
    question: "In which direction do particles move by diffusion, overall?",
    options: ["From lower to higher concentration", "From higher to lower concentration", "Only into a cell", "Only when ATP is used"],
    answer: 1
  },
  {
    question: "Active transport can move substances against their concentration gradient by using:",
    options: ["ATP energy", "Sunlight only", "Oxygen as a catalyst", "No energy at all"],
    answer: 0
  },
  {
    question: "Which plant tissue carries water and dissolved minerals upward from the roots?",
    options: ["Phloem", "Xylem", "Epidermis", "Cork"],
    answer: 1
  },
  {
    question: "Which plant tissue transports sugars made during photosynthesis?",
    options: ["Xylem", "Phloem", "Root cap", "Stomata"],
    answer: 1
  },
  {
    question: "What is a population's carrying capacity?",
    options: ["The largest population an environment can sustainably support", "The number of species in a food web", "The rate at which an individual grows", "The total energy from sunlight"],
    answer: 0
  },
  {
    question: "In a predator-prey relationship, what may happen to the predator population after prey becomes abundant?",
    options: ["It may increase after a delay", "It always becomes extinct immediately", "It cannot change", "It turns into the prey species"],
    answer: 0
  },
  {
    question: "Why can some long-lasting pollutants become more concentrated in top predators?",
    options: ["They biomagnify through food chains", "Predators produce sunlight", "They are changed into water by digestion", "Plants create the pollutants during respiration"],
    answer: 0
  },
  {
    question: "Ecological succession is the process by which:",
    options: ["A community changes over time", "An individual organism changes its genes on purpose", "Energy is recycled without loss", "All species become predators"],
    answer: 0
  },
  {
    question: "In mutualism, how are the two interacting species affected?",
    options: ["Both benefit", "One benefits and the other is harmed", "One benefits and the other is unaffected", "Both are harmed"],
    answer: 0
  },
  {
    question: "Natural selection occurs when individuals with certain heritable traits:",
    options: ["Leave more surviving offspring in a particular environment", "Choose to change their genes", "Never compete for resources", "Stop passing traits to offspring"],
    answer: 0
  },
  {
    question: "An allele is best described as:",
    options: ["A version of a gene", "A type of organelle", "A whole chromosome set", "A protein that digests DNA"],
    answer: 0
  },
  {
    question: "An organism's observable traits, such as flower color, make up its:",
    options: ["Phenotype", "Genotype", "Karyotype", "Nucleotide sequence only"],
    answer: 0
  },
  {
    question: "Which process commonly allows bacteria to reproduce?",
    options: ["Binary fission", "Meiosis", "Pollination", "Budding of a flower"],
    answer: 0
  },
  {
    question: "How does a vaccine help protect the body?",
    options: ["It trains immune defenses to recognize a pathogen or its parts", "It replaces all white blood cells", "It prevents every possible infection instantly", "It digests pathogens in the stomach"],
    answer: 0
  },
  {
    question: "An antibody helps the immune system by:",
    options: ["Binding to a specific antigen", "Carrying oxygen to muscles", "Producing glucose from sunlight", "Forming the walls of every cell"],
    answer: 0
  },
  {
    question: "Where does most gas exchange between air and blood occur in the lungs?",
    options: ["Alveoli", "Trachea", "Diaphragm", "Larynx"],
    answer: 0
  },
  {
    question: "What is the kidney's basic filtering unit called?",
    options: ["Nephron", "Alveolus", "Neuron", "Villus"],
    answer: 0
  },
  {
    question: "Which hormone generally helps lower blood glucose by promoting its uptake by cells?",
    options: ["Insulin", "Adrenaline", "Melatonin", "Thyroxine"],
    answer: 0
  },
  {
    question: "In a negative feedback system, the response usually:",
    options: ["Reduces the original change", "Makes the original change grow without limit", "Stops all cell activity", "Changes DNA into RNA"],
    answer: 0
  },
  {
    question: "A food web differs from a food chain because it shows:",
    options: ["Many interconnected feeding relationships", "Only one organism", "The order of cell division", "How genes are inherited"],
    answer: 0
  },
  {
    question: "About how much energy is commonly passed from one trophic level to the next?",
    options: ["About 10 percent", "About 50 percent", "About 90 percent", "All of it"],
    answer: 0
  },
  {
    question: "Why is high biodiversity often valuable to an ecosystem?",
    options: ["It can make ecosystem processes more resilient to change", "It prevents all environmental change", "It means every organism has the same role", "It eliminates the need for energy"],
    answer: 0
  },
  {
    question: "Which process removes carbon dioxide from the atmosphere and incorporates carbon into sugars?",
    options: ["Photosynthesis", "Cellular respiration", "Combustion", "Decomposition only"],
    answer: 0
  },
  {
    question: "What is the main role of decomposers in an ecosystem?",
    options: ["Break down dead organisms and wastes, returning nutrients", "Produce all sunlight", "Stop nutrients from cycling", "Eat only living plants"],
    answer: 0
  },
  {
    question: "Which statement about a dominant allele is correct?",
    options: ["It can affect the phenotype when only one copy is present", "It is always the most common allele in a population", "It is always better for survival", "It permanently replaces every recessive allele"],
    answer: 0
  },
  {
    question: "Which structure controls what enters and leaves most cells?",
    options: ["Cell membrane", "Nucleolus", "Chromosome", "Ribosome"],
    answer: 0
  },
  {
    question: "Which organelle modifies, sorts, and packages many proteins for transport?",
    options: ["Golgi apparatus", "Mitochondrion", "Chloroplast", "Centromere"],
    answer: 0
  },
  {
    question: "Which type of cell division produces gametes with half the usual chromosome number?",
    options: ["Meiosis", "Mitosis", "Binary fission", "Budding"],
    answer: 0
  },
  {
    question: "In humans, which organ produces bile that helps emulsify fats?",
    options: ["Liver", "Pancreas", "Heart", "Spleen"],
    answer: 0
  },
  {
    question: "Which part of the digestive system absorbs most nutrients from digested food?",
    options: ["Small intestine", "Esophagus", "Large intestine", "Stomach"],
    answer: 0
  },
  {
    question: "What is the primary function of the pancreas in blood sugar regulation?",
    options: ["Release hormones such as insulin and glucagon", "Pump blood to the lungs", "Filter nitrogenous waste", "Store oxygen for muscles"],
    answer: 0
  },
  {
    question: "Which blood vessel carries blood away from the heart?",
    options: ["Artery", "Vein", "Capillary", "Alveolus"],
    answer: 0
  },
  {
    question: "What is the role of decomposers in the carbon cycle?",
    options: ["Release carbon compounds as they break down organic matter", "Convert all carbon into oxygen", "Prevent carbon from entering soil", "Use nitrogen to create sunlight"],
    answer: 0
  },
  {
    question: "Which type of interaction occurs when one organism benefits while the other is harmed?",
    options: ["Parasitism", "Mutualism", "Commensalism", "Cooperation"],
    answer: 0
  },
  {
    question: "A group of individuals of the same species living in the same area is a:",
    options: ["Population", "Community", "Biome", "Food web"],
    answer: 0
  },
  {
    question: "Which statement best describes an ecosystem?",
    options: ["Organisms interacting with each other and their physical environment", "All members of one species worldwide", "Only the nonliving parts of a habitat", "A single organism and its genes"],
    answer: 0
  },
  {
    question: "Which evidence is commonly used to infer evolutionary relationships among species?",
    options: ["Similarities in DNA sequences", "The color of the sky where they live", "The number of leaves on one individual", "Daily weather changes"],
    answer: 0
  },
  {
    question: "What is an adaptation?",
    options: ["An inherited characteristic that can improve reproductive success in an environment", "A change an individual chooses to make to its DNA", "A temporary response that is always inherited", "A type of cell organelle"],
    answer: 0
  },
  {
    question: "Which molecules are the building blocks of proteins?",
    options: ["Amino acids", "Nucleotides", "Fatty acids", "Monosaccharides"],
    answer: 0
  },
  {
    question: "Which macromolecule is the body's primary quick energy source?",
    options: ["Carbohydrates", "Nucleic acids", "Minerals", "Water"],
    answer: 0
  },
  {
    question: "What is the function of a catalyst in a chemical reaction?",
    options: ["Increase reaction rate without being consumed", "Become the only product", "Stop molecules from colliding", "Always add energy to the products"],
    answer: 0
  },
  {
    question: "Which structure in a plant cell captures much of the light energy for photosynthesis?",
    options: ["Chloroplast", "Lysosome", "Centriole", "Nucleolus"],
    answer: 0
  },
  {
    question: "What is the main function of the myelin sheath around some axons?",
    options: ["Insulate the axon and speed nerve impulse conduction", "Produce red blood cells", "Digest neurotransmitters in the stomach", "Store genetic information"],
    answer: 0
  },
  {
    question: "Which system coordinates rapid responses using electrical signals?",
    options: ["Nervous system", "Digestive system", "Skeletal system", "Lymphatic system"],
    answer: 0
  },
  {
    question: "Which process releases energy from glucose in cells?",
    options: ["Cellular respiration", "Osmosis", "Transpiration", "Replication"],
    answer: 0
  },
  {
    question: "In a plant, what is transpiration?",
    options: ["Loss of water vapor from aerial parts, especially through stomata", "Production of sugar by roots", "Movement of sugars through phloem", "Cell division in flowers"],
    answer: 0
  }
];

for (let index = 0; index < biologyQuestions.length; index++) {
  const question = biologyQuestions[index];
  const offset = index % question.options.length;
  question.options = question.options.slice(offset).concat(question.options.slice(0, offset));
  question.answer = (question.answer - offset + question.options.length) % question.options.length;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = biologyQuestions;
} else {
  window.BIOLOGY_QUESTIONS = biologyQuestions;
}
