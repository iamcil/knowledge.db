# knowledge.db — Scope

A bird’s-eye view of the four pillars and 23 disciplines mapped in **knowledge.db**.

**How the stack connects:** Formal Sciences build proof, computation, and systems tools → Natural & Applied Sciences explain and engineer the physical and living world → Social Sciences & History analyze minds, societies, places, markets, and institutions → Humanities & The Arts explore meaning, language, media, creative form, and belief.

---

## 01. Formal Sciences (5)
Abstract tools of thought, proof, computation, uncertainty, and complexity.

- **01.1 Mathematics** *(Mapped)* — Arithmetic & Number Theory, Algebra & Linear Algebra, Geometry & Topology, Calculus & Analysis, Discrete Math & Combinatorics, Applied Mathematics.
- **01.2 Logic** *(Mapped)* — Propositional & Predicate Logic, Modal & Temporal Logic, Set Theory & Foundations, Computability & Proof Theory, Inductive & Informal Logic.
- **01.3 Computer Science** *(Complete — 24 chapters, 10 interactive models, 52 catalog entries, 30 timeline events, 12 paradigms, 110 glossary terms, 32 quiz items)* — Theory of Computation, Algorithms & Data Structures, Systems & Architecture, Databases & Distributed Systems, Artificial Intelligence & ML, Security & Cryptography, Human–Computer Interaction.
- **01.4 Statistics** *(Mapped)* — Probability Theory, Descriptive Statistics, Frequentist & Bayesian Inference, Regression & Multivariate Models, Causal Inference, Experimental Design.
- **01.5 Complex Systems & Information Theory** *(Mapped)* — Information Theory, Systems Theory & Emergence, Cybernetics & Feedback Control, Chaos & Nonlinear Dynamics, Network Science.

---

## 02. Natural & Applied Sciences (7)
How the material and living universe works—and how humans engineer, heal, and steward it.

- **02.1 Physics** *(Mapped)* — Classical Mechanics, Electromagnetism & Optics, Thermodynamics & Statistical Mechanics, Relativity, Quantum Mechanics, Condensed Matter & Nuclear Physics.
- **02.2 Chemistry** *(Mapped)* — General & Inorganic Chemistry, Organic Chemistry, Physical Chemistry, Analytical Chemistry, Biochemistry, Materials & Polymer Science.
- **02.3 Biology** *(Mapped)* — Cell & Molecular Biology, Genetics & Genomics, Evolutionary Biology, Physiology & Anatomy, Neuroscience, Ecology & Microbiology.
- **02.4 Earth & Space Sciences** *(Mapped)* — Geology & Geophysics, Meteorology & Atmospheric Science, Oceanography & Hydrology, Paleontology & Deep Time, Astronomy & Astrophysics, Cosmology.
- **02.5 Engineering & Technology** *(Mapped)* — Mechanical & Aerospace, Electrical & Electronic, Civil & Structural, Chemical & Materials, Biomedical, Robotics & Control Systems.
- **02.6 Medicine & Health Sciences** *(Mapped)* — Clinical Medicine & Pathology, Pharmacology & Therapeutics, Surgery & Diagnostics, Public Health & Epidemiology, Nutrition & Exercise Science, Nursing & Allied Health.
- **02.7 Environmental & Agricultural Science** *(Mapped)* — Agronomy & Crop Science, Animal Husbandry & Veterinary Science, Forestry & Fisheries, Conservation & Ecosystem Management, Soil & Water Resource Management, Renewable Energy & Sustainability.

---

## 03. Social Sciences & History (7)
How individuals think, how societies organize across space and time, and how resources and power move.

- **03.1 Psychology** *(Complete — 24 chapters, 10 interactive models, 77 catalog entries, 29 timeline events, 12 schools, 117 glossary terms, 36 quiz items)* — Methods & Psychometrics, Neurobiology & Psychopharmacology, Perception, Sleep & Learning, Memory, Cognition & Language, Emotion, Development & Personality, Social, Cultural & Forensic, Clinical, Health & Performance.
- **03.2 History** *(Mapped)* — Ancient & Classical Civilizations, Medieval & Early Modern Eras, Modern & Contemporary History, Intellectual & Scientific History, Economic & Social History, Area Studies (Classics, Sinology, Egyptology), Historiography.
- **03.3 Economics** *(Mapped)* — Microeconomics, Macroeconomics, Econometrics & Causal Methods, Game Theory & Mechanism Design, Behavioral Economics, Development & International Trade.
- **03.4 Sociology & Anthropology** *(Mapped)* — Social Stratification & Inequality, Culture, Ritual & Indigenous Knowledge, Social Networks & Institutions, Biological Anthropology & Archaeology, Deviance, Criminology & Movements, Sociology of Science & Media.
- **03.5 Political Science & Law** *(Mapped)* — Political Theory & Philosophy, Comparative Politics, International Relations, Constitutional & Public Law, Private Law (Contracts, Torts, Property), Criminal Law & Procedure.
- **03.6 Geography & Spatial Sciences** *(Mapped)* — Physical Geography, Human & Cultural Geography, Urban Studies & Planning, Cartography & GIS, Demography & Migration.
- **03.7 Business, Management & Finance** *(Mapped)* — Corporate Finance & Investing, Accounting & Auditing, Strategy & Organizational Behavior, Marketing & Consumer Behavior, Operations & Supply Chain, Entrepreneurship.

---

## 04. Humanities & The Arts (4)
Meaning, ethics, language, media, creative form, and shared cultural narratives.

- **04.1 Philosophy** *(Mapped)* — Epistemology, Metaphysics & Ontology, Ethics & Moral Philosophy, Philosophy of Mind & Consciousness, Philosophy of Science & Math, Aesthetics & Political Philosophy.
- **04.2 Literature, Linguistics & Media** *(Mapped)* — Phonetics, Syntax & Semantics, Historical & Sociolinguistics, Narrative Fiction, Drama & Poetry, Rhetoric, Semiotics & Literary Theory, World & Comparative Literature, Mass Communication, Journalism & Digital Media.
- **04.3 The Arts** *(Mapped)* — Visual Arts & Art History, Music Theory & Composition, Architecture & Spatial Design, Cinema & Moving Image, Theater & Dance, Typography & Industrial Design.
- **04.4 Religion & Mythology** *(Mapped)* — Comparative World Religions, Mythology & Archetypal Narrative, Ritual Studies & Liturgy, Theology & Contemplative Practice, Sacred Texts & Philology, Secularism & Modern Spirituality.

---

## Deliberately Folded (Not Separate Top-Level Nodes)
To prevent duplicate silos:
- **Cognitive Science** → Covered across Biology (Neuroscience), Psychology (Cognition), CS (AI), and Philosophy (Mind).
- **Education & Pedagogy** → Overlaps heavily with Psychology (Ch. 22 Learning/Education), Sociology, and Public Policy.
- **Communication & Media Studies** → Folded into **04.2 Literature, Linguistics & Media** (plus Sociology of Media in 03.4).
- **Classics & Area Studies** → Folded into **03.2 History** (Classics, Sinology, Egyptology) and **03.4 Sociology & Anthropology** (Indigenous Knowledge).

---

## Current Status
- **2 of 23** disciplines complete (**Psychology**, **Computer Science**).
- **21 of 23** disciplines mapped and ready for lazy-loaded modules.

## Build Order
Build from foundational dependencies upward so later modules can cross-reference verified roots:
1. **01 Formal Sciences:** Logic → Mathematics → Statistics → Complex Systems & Information Theory. *(Computer Science complete.)*
2. **02 Natural & Applied Sciences:** Physics → Chemistry → Earth & Space → Biology → Engineering, Medicine, Environmental & Agricultural Science.
3. **03 Social Sciences & History:** History → Sociology & Anthropology → Economics → Geography & Spatial Sciences → Political Science & Law → Business, Management & Finance. *(Psychology complete.)*
4. **04 Humanities & The Arts:** Philosophy → Literature, Linguistics & Media → Religion & Mythology → The Arts.

Keep `MODULE_MANIFESTS` strictly title-only metadata so the initial shell stays lightweight as modules are added.
