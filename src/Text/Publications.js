// Featured publications shown on the home page, newest first.
// image keys map to the imports in Screens/Publications.js
export const FeaturedPublications = [
  {
    image: "qubitVariations",
    id: "qubit-to-qubit-variations",
    venue: "Applied Physics Reviews, 2026",
    title: "Identifying materials-level sources of performance variation in superconducting transmon qubits",
    description: "A coordinated blind study of 22 transmon qubits tracks the structural, chemical, and physical differences between qubits on a single chip. The only three materials-level variations found to correlate with the spread in coherence are sidewall angle, trench depth, and surface oxide thickness. Magnetic flux penetration imaging and near-field THz spectroscopy emerge as potential proxies for predicting qubit performance.",
    link: "https://doi.org/10.1063/5.0299931",
  },
  {
    image: "hydrideAFM",
    id: "niobium-hydrides",
    venue: "Physical Review Materials, 2026",
    title: "Formation of niobium hydride precipitates in superconducting qubits",
    description: "Atomic force microscopy reveals topographical features that form on niobium films at cryogenic temperatures but are absent at room temperature, evidence of non-superconducting niobium hydride precipitates. Raising the free hydrogen concentration in cavity walls by roughly a factor of 2.5 cuts the low-field quality factor nearly ten-fold.",
    link: "https://doi.org/10.1103/mgnw-kjps",
  },
  {
    image: "encapsulation",
    id: "surface-encapsulation",
    venue: "npj Quantum Information, 2024",
    title: "Systematic Improvements in Transmon Qubit Coherence Enabled by Niobium Surface Encapsulation",
    description: "Encapsulating niobium passivates its surface and prevents the lossy surface oxide from forming, yielding transmon qubits with 2-5x improvements in T1 coherence times. The approach is compatible with silicon processes and scalable manufacturing, and our analysis suggests amorphous niobium oxides may induce higher losses than other amorphous oxides.",
    link: "https://www.nature.com/articles/s41534-024-00840-x",
  },
  {
    image: "RDF",
    id: "surface-oxide",
    venue: "ACS Nano, 2022",
    title: "Developing a Chemical and Structural Understanding of the Surface Oxide in a Niobium Superconducting Qubit",
    description: "Secondary ion mass spectrometry and electron microscopy give a detailed assessment of the surface oxide that forms in ambient conditions on niobium transmon test devices. Our findings suggest that oxygen vacancies likely serve as a decoherence mechanism in quantum systems.",
    link: "https://doi.org/10.1021/acsnano.2c07913",
  },
  {
    image: "SIMS",
    id: "tof-sims",
    venue: "Applied Physics Letters, 2022",
    title: "TOF-SIMS analysis of decoherence sources in superconducting qubits",
    description: "Despite multiqubit designs with coherence lifetimes on the order of hundreds of \u03bcs, material quality and interfacial structures continue to curb device performance. We identify impurities distributed throughout these devices and hypothesize their sources, to guide the fabrication of longer-lived superconducting qubits.",
    link: "https://aip.scitation.org/doi/full/10.1063/5.0079321",
  },
];
