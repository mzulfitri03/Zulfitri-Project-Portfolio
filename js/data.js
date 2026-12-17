/* ============================================================
   Portfolio content — edit this file to update the site.
   Every fact here comes from the uploaded documents:
   - PSM Seminar 2 slides (FYP: Talkative Power Communication)
   - IDP proposal slides (Aqua Automation & Vertical Growing)
   - Resume (Muhamad Zulfitri Bin Sufian)
   Projects marked `documented: false` have no source material yet.
   Add their details and images (assets/img/) when available.
   ============================================================ */

const IMG = 'assets/img/';
const img = (name, caption) => ({ src: `${IMG}${name}.webp`, thumb: `${IMG}${name}-thumb.webp`, caption });

window.PORTFOLIO = {
  skills: [
    { id: 'prog', title: 'Programming & Software', icon: 'code',
      items: ['C / C++', 'Python', 'MATLAB', 'Arduino IDE', 'Postman (API testing)', 'Software QA testing'] },
    { id: 'elec', title: 'Electronics & Hardware', icon: 'chip',
      items: ['Class-E resonant inverter design', 'LC impedance matching', 'Oscilloscope measurement', 'Signal validation', 'Hardware debugging', 'PC hardware troubleshooting'] },
    { id: 'embedded', title: 'Embedded Systems', icon: 'cpu',
      items: ['Arduino Nano 33 BLE', 'FSK switching-signal generation', 'Raspberry Pi', 'Wokwi simulation', 'Sensor calibration'] },
    { id: 'iot', title: 'IoT & Microcontrollers', icon: 'wifi',
      items: ['ESP32 Wi-Fi module', 'Blynk IoT platform', 'pH / TDS / temperature sensors', 'Cloud data logging', 'Threshold-based control'] },
    { id: 'plc', title: 'PLC & Industrial Automation', icon: 'factory',
      items: ['Siemens TIA Portal (STEP 7 / WinCC)', 'S7-1200 PLC', 'HMI panels', 'Ladder Diagram (LAD)', 'Function Block Diagram (FBD)', 'PROFINET IO', 'System commissioning'] },
    { id: 'net', title: 'Networking & Troubleshooting', icon: 'network',
      items: ['TCP/IP networking', 'Network setup & bottleneck resolution', 'RJ45 cabling', 'CCTV installation', 'TP-Link VIGI & Omada (exposure)'] },
    { id: 'tools', title: 'Engineering Software & Tools', icon: 'tool',
      items: ['MATLAB / Simulink', 'Cadence Virtuoso Schematic Editor', 'Siemens TIA Portal', 'AutoCount Accounting & POS', 'Keysight oscilloscopes'] },
  ],

  projects: [
    {
      id: 'talkative-cpt',
      documented: true,
      featured: true,
      title: 'Talkative Power Communication for Wireless CPT in Biomedical Applications',
      short: 'Talkative Wireless CPT',
      category: 'Final Year Project · Power Electronics',
      year: '2026',
      summary: 'A single capacitive power transfer (CPT) link that carries both power and data to a biomedical implant, using a Class-E inverter whose switching frequency is FSK-modulated.',
      tech: ['Class-E inverter', 'FSK modulation', 'MATLAB/Simulink', 'Arduino Nano 33 BLE', 'Oscilloscope'],
      stats: [
        { v: '6.78 MHz', l: 'ISM-band design, verified in simulation' },
        { v: '100%', l: 'Data accuracy on all tested samples (1 MHz prototype)' },
        { v: '61.7–92.6%', l: 'Measured efficiency range' },
      ],
      meta: { supervisor: 'Dr. Yusmarnita Binti Yusop', cosupervisor: 'Dr. Noor Badariah Binti Asan', faculty: 'FTKEK, UTeM' },
      overview: 'Most medical implants use separate links for power and data, making them bulkier and more power-hungry. This project embeds data inside the power signal itself: a Class-E LC inverter drives a capacitive link, and its gate signal switches between two frequencies (Frequency Shift Keying) to encode binary data, so one link delivers power and information at the same time.',
      problem: [
        'CPT systems lose efficiency from poor impedance matching and unstable Class-E operation; Class-E inverters are sensitive to load and coupling changes, which causes waveform distortion and power loss.',
        'Most CPT systems need a separate communication circuit, adding size, complexity and power consumption that is impractical for compact implants.',
        'Data accuracy in CPT systems can be degraded by noise, frequency distortion and coupling strength, causing bit errors as distance changes.',
      ],
      objectives: [
        'Design an efficient Class-E LC inverter for wireless capacitive power transfer in biomedical applications.',
        'Implement an FSK scheme that embeds data within the inverter switching signal for simultaneous wireless power and data transmission.',
        'Evaluate the talkative CPT system in terms of power transfer efficiency and data transmission accuracy.',
      ],
      architecture: 'A DC supply feeds a Class-E resonant inverter with an LC impedance-matching network. In the MATLAB Simulink design, power crosses four capacitive coupling plates through a heterogeneous biological tissue model (implant-to-skin distance of about 1–2 mm) to the implant-side load; the hardware prototype represents the skin with an equivalent coupling capacitance and series loss resistance (ESR). An embedded PWM-FSK modulator (Arduino Nano 33 BLE) generates the gate signal, switching between f1 and f2 according to the data bit. Output power is limited to about 1 W at 6.78 MHz for safe biomedical operation.',
      components: {
        hardware: ['Arduino Nano 33 BLE — FSK switching frequencies, data pattern, Class-E gate control', 'Class-E inverter with LC matching network', 'Keysight oscilloscope — VGS waveforms, FSK switching, ZVS verification', 'DC power supply (12 V input)'],
        note: { title: 'How the hardware represents human skin', text: 'The hardware prototype does not use real skin. Instead, the electrical effect of skin (its permittivity and dielectric loss) is represented by an equivalent coupling capacitance and a series loss resistance (ESR) in the Class-E resonant circuit. This means the loading and damping caused by skin are already built into the circuit values.' },
        software: ['MATLAB Simulink — Class-E inverter, CPT modelling, FSK simulation, efficiency analysis', 'Wokwi — verification of the Arduino FSK signal before hardware', 'Arduino IDE — FSK control code development and upload'],
      },
      process: [
        { t: 'Objective 1 · Calculation & simulation', d: 'Literature review, Class-E LC inverter design, component value selection, and simulation under varying coupling capacitance in MATLAB Simulink with a tissue model.' },
        { t: 'Objective 2 · PWM-FSK design', d: 'FSK embedded in the inverter switching signal: f1 = 6.78 MHz and f2 = 6.102 MHz in simulation, with data patterns such as 00101, 10101 and 10111.' },
        { t: 'Objective 3 · Experimental validation', d: 'Power and data transfer tested on a 1 MHz hardware prototype (f1 = 1 MHz, f2 = 900 kHz, 50 kHz data rate) with amplitude-threshold detection (Vo > 15 V = 1, Vo < 15 V = 0).' },
      ],
      contributions: [
        'Modelled the Class-E inverter, LC matching network and tissue-coupled CPT link in MATLAB Simulink.',
        'Designed the FSK scheme and wrote the Arduino Nano 33 BLE code that generates the data-modulated gate signal, verified first in Wokwi.',
        'Built the 1 MHz bench prototype and ran oscilloscope-based waveform, switching and ZVS validation.',
        'Analysed simulation and experimental data for efficiency and data-transfer accuracy.',
      ],
      challenges: [
        { c: 'Class-E inverters are sensitive to load and coupling variation, which can break zero-voltage switching (ZVS).', s: 'Used an LC impedance-matching network and verified ZVS on the oscilloscope for different data patterns (11111 shows ZVS; 00000 does not).' },
        { c: 'Adding a separate data link increases implant size and power consumption.', s: 'Encoded data directly in the inverter switching frequency (FSK), so no extra communication hardware is needed.' },
        { c: 'Recovering bits reliably at the receiver.', s: 'Used amplitude-threshold detection on the load voltage: the two FSK frequencies produce distinct peak voltages (about 17–20 V vs 13–15 V).' },
      ],
      results: [
        'Simulation (6.78 MHz): efficiency varied with data pattern, from 42.41% (00000) to 97.02% (11111).',
        'Hardware (1 MHz prototype): five tested patterns (10101, 11011, 10100, 10111, 10110) were all recovered correctly — 100% data-transfer accuracy.',
        'Measured efficiency ranged from 61.7% (00000) to 92.6% (11111) with a 12 V input.',
        'ZVS confirmed on the oscilloscope for the 11111 pattern.',
      ],
      limitations: [
        'Hardware validation was done on a 1 MHz prototype; the 6.78 MHz system was verified in simulation only. The 6.78 MHz hardware prototype is being built by a PhD student.',
        'The hardware prototype represents skin with equivalent circuit values (coupling capacitance and ESR), not with a physical tissue phantom.',
        'A complete receiver with envelope detection and real-time bit demodulation is still future work.',
        'Performance across different transmission distances, loads and data rates has not yet been evaluated.',
      ],
      highlight: {
        label: 'Research context',
        title: 'Integrated Wireless Power and Data Transfer for Implantable Biomedical Devices through Heterogeneous Tissue Phantom',
        text: 'My final year project topic sits in the same research area as this funded research project, led by my supervisor Ts. Dr. Yusmarnita binti Yusop (FTKEK), with co-researchers Ir. Ts. Dr. Noor Badariah binti Asan and Dr. Siti Huzaimah binti Husin.',
        figure: 'RM165,100',
        figureLabel: 'Approved research allocation',
        card: 'Same research area as my supervisor\'s funded project (RM165,100 approved allocation).',
        image: img('cpt-research-grant', 'Approved research project: Integrated Wireless Power and Data Transfer for Implantable Biomedical Devices through Heterogeneous Tissue Phantom. Lead researcher Ts. Dr. Yusmarnita binti Yusop; allocation RM165,100'),
      },
      poster: Object.assign(img('cpt-inotek-poster', 'INOTEK competition poster (booth HIT22): Talkative Power Communication for Wireless CPT in Biomedical Applications'), { note: 'Summarises the objectives, methodology, simulation and experimental results, novelty and commercial potential.' }),
      lead: img('cpt-lab-setup', 'Experimental validation setup: oscilloscopes, DC supply, laptop and breadboard prototype'),
      listImage: img('cpt-bench-photo', 'FYP test bench used for FSK power and data validation'),
      chapters: [
        { t: 'System design', d: 'The proposed wireless CPT system for a biomedical implant, and the tools used to build and verify it.', imgs: [img('cpt-block-diagram', 'Proposed WCPT system for a biomedical implant — block diagram'), img('cpt-tools', 'Software and hardware tools used in the project')] },
        { t: 'Simulation (6.78 MHz)', d: 'Class-E inverter, LC matching network and tissue model in MATLAB Simulink, with FSK switching between 6.78 MHz and 6.102 MHz.', imgs: [img('cpt-simulink-model', 'MATLAB Simulink model: Class-E inverter, LC matching, tissue model and data transfer'), img('cpt-fsk-waveforms', 'Simulated VGS at f1 and f2, data signal and final switching signal'), img('cpt-fsk-data-patterns', 'Simulated FSK output for data 10101 and 10111'), img('cpt-sim-efficiency', 'Simulated input/output power and efficiency for each data pattern')] },
        { t: 'Hardware validation (1 MHz prototype)', d: 'Oscilloscope captures of transmitted and recovered data, with amplitude-threshold detection at the load.', imgs: [img('cpt-bench-photo', 'Experimental bench: oscilloscopes, DC supply and laptop running the FSK control code'), img('cpt-scope-10100', 'Oscilloscope capture: sample data 10100 (f1 = 1 MHz, f2 = 900 kHz)'), img('cpt-scope-10101', 'Oscilloscope capture: sample data 10101'), img('cpt-scope-other', 'Other hardware results: 10110, 10111, 11011, 11111, 00000')] },
        { t: 'Results', d: 'Data-transfer accuracy, ZVS verification and measured efficiency.', imgs: [img('cpt-accuracy-table', 'Data-transfer accuracy table with amplitude-threshold detection'), img('cpt-zvs', 'ZVS verification: 11111 achieves ZVS, 00000 does not'), img('cpt-efficiency', 'Measured parameters and efficiency range (61.7–92.6%)')] },
      ],
    },
    {
      id: 'aquaponics',
      documented: true,
      featured: true,
      title: 'Efficient Urban Farming through Aqua Automation and Modified Vertical Growing Systems',
      short: 'Automated IoT Vertical Aquaponics',
      category: 'Integration Design Project · IoT',
      year: '2025',
      summary: 'An IoT-monitored vertical aquaponics system for small urban spaces, with pH, TDS and temperature sensing and remote monitoring through the Blynk app.',
      tech: ['ESP32', 'STM32F446RE', 'pH / TDS / temp sensors', 'Blynk', 'Arduino IDE', 'C'],
      stats: [
        { v: 'Gold Medal', l: 'INOTEK 2025 (Series 2), plus Second Prize in the IDP category' },
        { v: 'Project Manager', l: 'Role in a three-person team' },
        { v: '3', l: 'Water-quality parameters monitored' },
      ],
      meta: { supervisor: 'Ts. Zarina binti Baharudin Zamani', team: 'Muhammad Akmal Fakhrullah Bin Semail, Mohd Aliff Bin Mohd Nazli, Muhamad Zulfitri Bin Sufian', course: '3 BERR S1' },
      overview: 'Aquaponics pairs fish and plants: fish waste feeds the plants, and the plants clean the water. This project combines it with a vertical growing structure for limited urban space and microcontroller-based automation so the system needs minimal manual work, with key water parameters monitored remotely over IoT.',
      problem: [
        'Limited space and resources in urban areas make traditional farming difficult.',
        'Users cannot easily monitor water parameters such as pH, nutrients and temperature in real time, which makes a healthy aquaponic system hard to maintain.',
        'Manual monitoring of water quality and plant health is time-consuming and inefficient.',
      ],
      objectives: [
        'Develop an automated aquaponic system that manages fish tanks and plant growth with minimal human intervention.',
        'Develop a compact, efficient vertical aquaponics system usable in urban areas with limited space.',
        'Monitor key environmental factors — pH, temperature and nutrient levels — using sensors.',
      ],
      architecture: 'pH, temperature and TDS sensors feed an STM32F446RE microcontroller. An ESP32 Wi-Fi module links the system to the Blynk cloud, and a mobile phone running the Blynk app shows readings and sends control commands back to the system.',
      components: {
        hardware: ['ESP32 module — Wi-Fi for remote monitoring and data logging', 'STM32F446RE MCU (per block diagram)', 'pH sensor — water acidity/alkalinity', 'Temperature sensor — water temperature', 'TDS sensor — dissolved solids / nutrient concentration'],
        software: ['Arduino IDE — ESP32 code, wireless communication and IoT integration', 'Blynk — app connection and dashboard interface'],
      },
      process: [
        { t: 'Market study', d: 'Online survey on urban-farming interest and challenges, plus two field interviews: an agripreneur running IoT hydroponics (Dimpian Agro Farm, Muar) and a vegetable supplier practising aquaponics (Abe Peraih, Kota Bharu).' },
        { t: 'Design', d: 'Literature review of IoT aquaponics systems, system layout, block diagram and component selection.' },
        { t: 'Build & integrate', d: 'Set up hardware, connect sensors to the microcontroller, program it to read sensors and control components, and link it to Blynk.' },
        { t: 'Test & tune', d: 'Test water-quality readings and system functions, add fish and plants, monitor performance, collect data and adjust.' },
      ],
      contributions: [
        'Project Manager of the three-person team.',
        'Conducted the field interview with Abe Peraih on practical aquaponics problems, including the difficulty of monitoring nitrate and ammonia manually.',
        'Developed the ESP32-based real-time monitoring and closed-loop control with pH, TDS and temperature sensors and automated actuators.',
        'Carried out sensor calibration, threshold tuning and cloud data-logging validation.',
      ],
      challenges: [
        { c: 'Practitioners reported they lack the skills to maintain or set up IoT sensing, and still check water quality manually.', s: 'Designed for simple remote monitoring through a phone app (Blynk) so users see readings without specialist tools.' },
        { c: 'Keeping water-quality parameters stable for both fish and plants.', s: 'Continuous sensor calibration and threshold tuning for the automated control loop.' },
      ],
      results: [
        'Built and exhibited a working vertical aquaponics prototype at INOTEK (booth IDP36), with lettuce growing on the top tier and the sensor electronics mounted on the rack.',
        'Market study: online survey and two practitioner interviews supported the need for automated, space-efficient urban farming.',
        'Awarded a Gold Medal at the Innovation and Technology Competition (INOTEK) 2025, Series 2, FTKEK UTeM.',
        'Awarded Second Prize in the Integrated Design Project category at the Innovation and Technology Competition (INOTEK) 2025, FTKEK UTeM.',
        'Measured sensor or growth results are not included in the uploaded documents.',
      ],
      limitations: [
        'Measured sensor readings and plant-growth results are not yet included on this page.',
        'Nitrate and ammonia, which practitioners highlighted as important, are not measured directly; TDS is used as a nutrient indicator.',
      ],
      poster: Object.assign(img('aqua-inotek-poster', 'INOTEK 2025 poster: Efficient Urban Farming through Aqua Automation & Modified Vertical Growing Systems (IDP, Sem 2024-2025)'), { note: 'Summarises the product features, objectives, block diagram, labelled prototype, monitoring app and OLED display, crop and fish results, novelty and commercial potential.' }),
      lead: img('aqua-prototype-inotek', 'Working prototype on display at INOTEK (booth IDP36)'),
      listImage: img('aqua-prototype-inotek', 'Working prototype on display at INOTEK (booth IDP36)'),
      listFit: 'portrait',
      chapters: [
        { t: 'Team and recognition', d: 'The project team with our supervisor, alongside the prototype rack, the INOTEK poster and our certificate. The project won a Gold Medal and Second Prize (Integrated Design Project category) at INOTEK 2025.', imgs: [img('aqua-team-supervisor', 'Project team with supervisor Ts. Zarina binti Baharudin Zamani, with the INOTEK poster on the prototype rack and our certificate of achievement'), img('cert-inotek-2025-gold-medal', 'Certificate of Achievement: Gold Medal, INOTEK 2025'), img('cert-inotek-2025-second-prize', 'Certificate of Achievement: Second Prize, Integrated Design Project category, INOTEK 2025')] },
        { t: 'Market study and field research', d: 'Interviews with an IoT hydroponics agripreneur in Muar and an aquaponics practitioner in Kota Bharu, plus an online survey.', imgs: [img('aqua-field-visit-1', 'Field interview at Dimpian Agro Farm, Muar'), img('aqua-field-visit-2', 'Field interview with Abe Peraih, Kota Bharu'), img('aqua-survey-1', 'Online survey results (1/3)'), img('aqua-survey-2', 'Online survey results (2/3)'), img('aqua-survey-3', 'Online survey results (3/3)')] },
        { t: 'System design', d: 'Early concept sketch of the vertical rack, then the system block diagram, hardware and software scope, and the development flow.', imgs: [img('aqua-design-sketch', 'Early concept sketch: rack (iron/plastic) with planting trays, water pipe and wiring, pump, and the aquarium tank at the base'), img('aqua-block-diagram', 'System block diagram: sensors, STM32F446RE, ESP32 Wi-Fi and Blynk'), img('aqua-hardware', 'Hardware scope: ESP32, pH, temperature and TDS sensors'), img('aqua-software', 'Software scope: Arduino IDE and Blynk'), img('aqua-methodology', 'Methodology flowchart')] },
      ],
    },
    {
      id: 'tia-portal',
      documented: 'partial',
      title: 'Factory I/O and Siemens TIA Portal V17 Automation Project',
      short: 'PLC Automation (TIA Portal)',
      category: 'Industrial Automation · Training',
      year: '2026',
      summary: 'PLC and HMI programming on Siemens S7-1200 with TIA Portal at the KHTP Skills Centre, using LAD and FBD logic and PROFINET IO. Hands-on work also included an electro-pneumatic kit and a FANUC LR Mate 200i robot cell with its teach pendant.',
      tech: ['Siemens TIA Portal', 'S7-1200', 'WinCC HMI', 'LAD / FBD', 'PROFINET IO', 'Factory I/O'],
      overview: 'Hands-on industrial automation training at Kulim Hi-Tech Park (KHTP) Skills Centre, October–November 2026.',
      contributions: [
        'Configured and programmed Siemens S7-1200 PLC systems and HMI panels in TIA Portal (STEP 7 / WinCC).',
        'Applied Ladder Diagram (LAD) and Function Block Diagram (FBD) logic for operator control and process monitoring.',
        'Set up PROFINET IO communication between PLC, HMI and I/O modules, and verified sensor-actuator integration and commissioning workflows.',
      ],
      status: 'KHTP Skills Centre · Oct–Nov 2026',
      images: [
        img('tia-ladder-program', 'TIA Portal ladder program: start/stop latch for auto mode, TON timers (3 s and 6 s) sequencing outputs PH1 to PH3, and a TOF timer for the buzzer'),
        img('tia-plc-hmi-conveyor', 'S7-1200 PLC trainer with SIMATIC HMI panel, wired to a conveyor sorting model with sensors'),
        img('tia-electro-pneumatic-kit', 'Electro-pneumatic training kit: solenoid valves, cylinder, relay, start/stop buttons and 24 V supply'),
        img('tia-fanuc-robot-cell', 'FANUC LR Mate 200i robot cell with gripper and conveyor, operated from the teach pendant'),
        img('tia-robot-teach-pendant', 'FANUC teach pendant showing a taught motion program'),
        img('tia-sce-course-book', 'Siemens SCE TIA-MICRO1 course book: SIMATIC S7-1200 Basic Course'),
      ],
    },
    {
      id: 'ai-robotics',
      documented: 'partial',
      title: 'AI in Robotics and Manufacturing with Raspberry Pi',
      short: 'AI in Robotics (Raspberry Pi)',
      category: 'AI · Robotics · Certified course',
      summary: 'Ten-day programme (28 Sep – 7 Oct 2026) on applying AI to robotics and manufacturing with a Raspberry Pi, assessed through a group assignment, project work and a written examination. Projects: PatrolBot, an AI-based game and an AI website.',
      tech: ['Raspberry Pi', 'Python', 'AI'],
      overview: 'Certificate of Participation: Artificial Intelligence in Robotics and Manufacturing with Raspberry Pi Microprocessor, Premium Bumi Resources, Melaka.',
      status: 'Premium Bumi Resources · 2026',
    },
    { id: 'patrolbot', documented: false, title: 'PatrolBot using RaspBot V2', short: 'PatrolBot', category: 'Robotics', tech: ['RaspBot V2', 'Raspberry Pi'], status: 'AI in Robotics programme · 2026', image: img('patrolbot-raspbot-v2', 'PatrolBot on a RaspBot V2 (Raspberry Pi, camera, mecanum wheels) on its black-tape patrol track') },
    { id: 'ai-game', documented: false, title: 'AI-Based Game Development', short: 'AI Game', category: 'Software · AI', tech: [], status: 'AI in Robotics programme · 2026' },
    { id: 'ai-website', documented: false, title: 'AI Website Development', short: 'AI Website', category: 'Web · AI', tech: [], status: 'AI in Robotics programme · 2026' },
  ],

  experience: [
    {
      role: 'R&D Software Assistant & Technical Support Intern',
      org: 'Solveit Innovation Company / Sakti Sales & Service',
      place: 'Kelantan',
      period: '21 Jul 2025 – 26 Sep 2025',
      points: [
        'Deployed and commissioned AutoCount POS and Accounting software for new client accounts, with frontend and backend testing to catch bugs before go-live.',
        'Assisted with software research and development, documenting troubleshooting findings for continuous R&D improvement.',
        'Installed desktop PCs and CCTV hardware; troubleshot motherboards and replaced and tested SSDs.',
        'Configured network setups, terminated and troubleshot RJ45 cabling, and resolved network bottlenecks; gained exposure to TP-Link VIGI and Omada.',
        'Created technical tutorial videos for customer onboarding, cutting repetitive configuration enquiries by about 4 hours a week.',
      ],
      tags: ['AutoCount', 'Hardware', 'Networking', 'RJ45', 'TP-Link VIGI / Omada'],
      photo: img('internship-solveit', 'Internship at Solveit Innovation, Kelantan'),
    },
    {
      role: 'AI in Robotics and Manufacturing with Raspberry Pi',
      org: 'Program Intervensi Kebolehpasaran Graduan 2026 · Premium Bumi Resources with UTeM',
      place: 'Melaka',
      period: '28 Sep 2026 – 7 Oct 2026',
      points: [
        'Ten-day certified programme on applying AI to robotics and manufacturing with a Raspberry Pi microprocessor.',
        'Assessed through a group assignment, project work and a written examination; awarded a Certificate of Participation.',
        'Projects: PatrolBot using RaspBot V2, AI-Based Game Development and AI Website Development.',
      ],
      tags: ['Raspberry Pi', 'RaspBot V2', 'AI', 'Robotics', 'Python'],
      photo: img('ai-robotics-programme', 'Graduate Employability Intervention Programme 2026 (Program Intervensi Kebolehpasaran Graduan) cohort, Melaka'),
      photoWide: true,
    },
    {
      role: 'Industrial Automation & PLC Programming Training',
      org: 'Kulim Hi-Tech Park (KHTP) Skills Centre',
      place: 'Kulim, Kedah',
      period: 'Oct 2026 – Nov 2026',
      points: [
        'Programmed Siemens S7-1200 PLCs and HMI panels in TIA Portal (STEP 7 / WinCC) with LAD and FBD.',
        'Established PROFINET IO communication between PLC, HMI and I/O modules and verified commissioning workflows.',
      ],
      tags: ['TIA Portal', 'S7-1200', 'PROFINET'],
      photo: img('khtp-siemens-training', 'Siemens SCE training cohort at KHTP Skills Centre, with S7-1200 PLC hardware and Siemens SCE training books'),
      photoWide: true,
    },
  ],

  education: [
    { school: 'Universiti Teknikal Malaysia Melaka (UTeM)', award: 'Bachelor of Computer Engineering with Honours', period: 'Oct 2022 – Jul 2026', extra: 'CGPA 3.05' },
    { school: 'Kolej Matrikulasi Kelantan', award: 'Life Science', period: 'Sep 2021 – Sep 2022', extra: 'CGPA 3.37' },
  ],

  achievements: [
    { title: 'Gold Medal', org: 'INOTEK 2025 (Series 2) — Innovation and Technology Competition, Integrated Design Project, FTKEK UTeM', icon: 'medal',
      note: 'Project: Efficient Urban Farming through Aqua Automation and Modified Vertical Growing Systems. Awarded to the three-member team with Ts. Zarina binti Baharudin Zamani and Ts. A. Nasoruddin bin Mohamad.',
      project: 'aquaponics', image: img('cert-inotek-2025-gold-medal', 'Certificate of Achievement: Gold Medal, Innovation and Technology Competition (INOTEK) 2025') },
    { title: 'Second Prize', org: 'INOTEK 2025 — Innovation and Technology Competition, Integrated Design Project category, FTKEK UTeM', icon: 'trophy',
      note: 'Project: Efficient Urban Farming through Aqua Automation and Modified Vertical Growing Systems. Awarded to the three-member team with Ts. Zarina binti Baharudin Zamani and Ts. A. Nasoruddin bin Mohammad.',
      project: 'aquaponics', image: img('cert-inotek-2025-second-prize', 'Certificate of Achievement: Second Prize, Integrated Design Project category, INOTEK 2025') },
  ],

  certifications: [
    { title: 'Artificial Intelligence in Robotics and Manufacturing with Raspberry Pi Microprocessor', org: 'Premium Bumi Resources · Certificate of Participation', date: '28 Sep – 7 Oct 2026, Melaka',
      image: img('cert-ai-robotics-raspberry-pi', 'Certificate of Participation: Artificial Intelligence in Robotics and Manufacturing with Raspberry Pi Microprocessor') },
    { title: 'Cadence Virtuoso Schematic Editor Course — Analog Design Analysis and Simulation Training', org: 'Cadence Academic Network (Cadence Design Systems), at UTeM', date: 'June 2026',
      image: img('cert-cadence-virtuoso', 'Cadence Virtuoso Schematic Editor Course certificate, Cadence Academic Network') },
    { title: 'SIEMENS SCE SIMATIC TIA Portal S7-1200 Basic — System Integration in Automation', org: 'KHTP Skills Centre', date: 'Oct – Nov 2026' },
  ],
};
