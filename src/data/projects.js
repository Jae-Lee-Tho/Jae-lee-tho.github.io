// Display order is set by hand (array order = row order on the homepage).
// Optional fields: `image` (4:3 thumbnail, also shown on the detail page), `poster`,
// `video` + `videoLabel`, `link` + `linkLabel` for a non-GitHub page, and
// `gallery` (+ `galleryLabel`) for extra images or GIFs on the detail page.
export const projects = [
  {
    slug: 'drone-control',
    title: 'Voice + SSVEP Drone Control',
    image: '/projects/drone-poster.jpg',
    poster: '/projects/drone-poster.jpg',
    shortDesc:
      'Hands-free drone control with a second opinion: a brain-signal (SSVEP) channel has to agree with the voice command before the drone moves.',
    description:
      'Voice commands are fast, but one misheard word moves a drone. Our team of four added an independent second channel, a brain signal, that has to agree with the voice command before anything is sent. Looking at a light that flickers at a set frequency produces EEG activity at that frequency (SSVEP), so each command gets its own flicker frequency between 9.25 and 14.75 Hz. Voice is recognized with Vosk, the SSVEP channel is classified with canonical correlation analysis (CCA), and a command goes from the ESP32 to the flight controller only when both agree. The work was advised by Prof. John Raiti and accepted as a poster at UW’s 29th Research Symposium.',
    tags: ['UAV', 'Signal Processing', 'EEG / SSVEP', 'Embedded Systems', 'Assistive Tech'],
    tech: ['Python', 'Vosk', 'CCA', 'ESP32', 'Raspberry Pi', 'PID Tuning'],
    github: 'https://github.com/jlee1296',
    live: null,
    period: '2026',
    highlights: [
      'Built the ESP32 bridge between the Raspberry Pi sensing unit and the flight controller to cut command latency, and tuned the PID loops for stable flight',
      'Handled airworthiness checks, drawing on an FAA Airframe & Powerplant (A&P) background, on a team spanning CS, ECE and biochemistry',
      'Combined mode reached 98.8% command accuracy, against 98.9% for voice only and 95.4% for SSVEP only: requiring agreement cost 0.1 points while rejecting every command the two channels disagreed on',
      'Our own real-time EEG was too noisy to show SSVEP peaks, so the SSVEP channel was evaluated on an open EEG dataset (Nakanishi et al.) with the acceptance threshold set by Youden’s J index',
    ],
    bgColor: '#2563eb',
  },
  {
    slug: 'pick-and-place',
    title: 'Pick and Place with a Robot Arm',
    image: '/projects/pick-and-place.jpg',
    imageCaption: 'The arm gripping the top block of the tower in the human-robot routine',
    galleryLabel: 'Simulation',
    gallery: [
      { src: '/projects/pick-and-place-letter-h.gif', caption: 'Simulation of the letter H build: the arm places the 12 blocks one at a time, then returns home' },
      { src: '/projects/pick-and-place-tower.gif', caption: 'Simulation of the tower routine: the 5-block tower moved block by block between position A (+20°) and position B (−20°)' },
    ],
    shortDesc:
      'A 6-DOF mechArm 270 Pi that assembles the letter H from 12 blocks on its own, using inverse kinematics only.',
    description:
      'Course project for EE 347 at the University of Washington. I programmed a 6-DOF mechArm 270 Pi to assemble the letter H from 12 blocks on a tabletop on its own, with inverse kinematics as the only control method. Every block was placed within a 40 mm tolerance.',
    tags: ['Robot Manipulation', 'Inverse Kinematics', 'Path Planning', 'Human-Robot Interaction'],
    tech: ['Python', 'pymycobot', 'mechArm 270 Pi', 'Inverse Kinematics', 'Forward Kinematics'],
    github: null,
    live: null,
    video: 'https://youtube.com/shorts/2kHSlDNeMPo',
    videoLabel: 'Watch Video',
    period: 'Fall 2026',
    highlights: [
      'Designed the block placement order and the collision-free pick-and-place paths for all 12 blocks',
      'Validated the inverse-kinematics solutions against forward kinematics, logging joint angles and Cartesian coordinates to CSV',
      'Wrote a human-robot routine in which the arm and a person take turns taking apart and rebuilding a 5-block tower, each in a separate zone so their paths never cross',
      'Placed every block within a 40 mm tolerance',
    ],
    bgColor: '#0d9488',
  },
  {
    slug: 'line-following-car',
    title: 'Line-Following Car',
    image: '/projects/line-following-car.jpg',
    shortDesc:
      'A PID line-following car built end to end, from CAD to Arduino code, that finished the course in 28 seconds.',
    description:
      'Course project for EE 201 at the University of Washington. I did the whole build, from CAD and design to the Arduino code. The car calibrates on white and black, then follows the line with PID control. It finished the course in 28 seconds, a top-3 time in the class.',
    tags: ['Robotics', 'Control', 'Embedded Systems'],
    tech: ['Arduino', 'PID Control', 'CAD'],
    github: null,
    live: null,
    video: 'https://youtube.com/shorts/aZMPWQFY8pI',
    videoLabel: 'Watch Video',
    period: 'EE 201 · UW',
    highlights: [
      'Did the whole build solo, from CAD and mechanical design to the Arduino code',
      'Calibrates on white and black, then follows the line with PID control',
      'Finished the course in 28 seconds, in the top 3 of the class',
    ],
    bgColor: '#ea580c',
  },
  {
    slug: 'otv',
    title: 'Over Terrain Vehicle (OTV)',
    image: '/projects/otv.jpg',
    shortDesc:
      'A seed-planting vehicle that navigates past obstacles and identifies plantable substrate, built by a team of eight at the University of Maryland.',
    description:
      'Team project at the University of Maryland, where I was coding lead and co-electrician on a team of eight. The vehicle runs on an Arduino Mega with four DC motors, stops on an ultrasonic reading at 20 cm, uses a Jetson-trained vision model to identify plantable substrate, and plants a seed with two servo arms. The lesson I took from it: check the CAD against the real parts.',
    tags: ['Arduino', 'Jetson', 'C++', 'Robotics', 'ML'],
    tech: ['Arduino Mega', 'NVIDIA Jetson', 'C++', 'Computer Vision', 'Ultrasonic Sensing', 'Servos'],
    github: null,
    link: 'https://sites.google.com/terpmail.umd.edu/the-seeders/electronics-and-key-components',
    linkLabel: 'Team Site',
    live: null,
    period: 'Aug 2023 – Dec 2023',
    highlights: [
      'Coding lead and co-electrician on a team of eight',
      'Arduino Mega driving four DC motors, with an ultrasonic stop at 20 cm',
      'Jetson-trained vision model for classifying plantable substrate',
      'Two servo arms that plant a seed',
    ],
    bgColor: '#0891b2',
  },
  {
    slug: 'make-paper-easy',
    title: 'make-paper-easy',
    image: '/projects/make-paper-easy.jpg',
    shortDesc:
      'An open-source tool that turns a research paper into a one-page study sheet with a method diagram and result charts, written for undergraduates.',
    description:
      'An open-source tool I wrote that turns a research paper into a one-page study sheet with a method diagram and result charts, written for undergraduates. It is packaged as an Agent Skill backed by Python scripts: it takes a PDF, a PDF link, or a paper webpage such as arXiv, converts the paper to text, and produces the study sheet along with a printable PDF.',
    tags: ['Open Source', 'Research Tools', 'Agent Skill', 'Education'],
    tech: ['Python', 'Agent Skills', 'MarkItDown', 'PDFium', 'matplotlib', 'resvg'],
    github: 'https://github.com/Jae-Lee-Tho/make-paper-easy',
    live: null,
    period: '2026',
    highlights: [
      'Takes a PDF file, a PDF link, or a paper webpage as input',
      'Summarizes the paper as a TL;DR, background terms, the problem, the method, key findings, and limitations',
      'Generates a method diagram and result charts for the sheet',
      'Outputs a one-page study sheet image and a printable multi-page PDF, plus the full paper as Markdown',
    ],
    bgColor: '#4f46e5',
  },
  {
    slug: 'fpga-slot-machine',
    title: 'FPGA Jackpot Slot Machine',
    shortDesc:
      'A hardware slot machine on a DE1-SoC FPGA board with state-based control logic, memory registers, and multi-display output.',
    description:
      'Designed a full hardware system on a DE1-SoC FPGA board integrating memory registers, control logic, and datapath components. Implemented state-based control logic and register memory modules that manage data write, hold, and read operations across multiple hardware components. Developed a hardware comparator and multi-display output system, applying fundamental digital design principles relevant to semiconductor memory architecture.',
    tags: ['SystemVerilog', 'FPGA', 'Digital Logic'],
    tech: ['SystemVerilog', 'DE1-SoC FPGA', 'Digital Logic Design', 'Hardware Simulation'],
    github: 'https://github.com/jlee1296',
    live: null,
    period: 'Feb 2026 – Mar 2026',
    highlights: [
      'Synthesized full design on Altera DE1-SoC FPGA',
      'State machine with write, hold, and read operations',
      'Hardware comparator logic for jackpot detection',
      'Multi-7-segment display output with custom decoder',
    ],
    bgColor: '#7c3aed',
  },
  {
    slug: 'teragotchi',
    title: 'Dr. Teragotchi – AI Emotional Companion',
    shortDesc:
      'A cross-platform mental wellness app featuring AI virtual pets that respond to emotions and evolve through consistent interaction.',
    description:
      'Designed and developed a cross-platform mental wellness app featuring AI-powered virtual pets that respond to user emotions and evolve through consistent interaction. Built a FastAPI backend with Supabase integration and connected OpenAI APIs for emotional context processing, enabling dynamic diary generation and mood tracking. Engineered therapeutic prompt design and conversation logic to deliver emotionally coherent, engaging support.',
    tags: ['Flutter', 'FastAPI', 'Supabase', 'OpenAI', 'AI'],
    tech: ['Flutter', 'FastAPI', 'Supabase', 'OpenAI API', 'Dart'],
    github: 'https://github.com/orgs/DrTheragotchi/repositories',
    live: null,
    period: 'Apr 2025',
    highlights: [
      'Cross-platform mobile app (iOS & Android) with Flutter',
      'OpenAI integration for dynamic emotional diary generation',
      'Virtual pet evolution system based on interaction streaks',
      'Therapeutic prompt engineering for non-clinical support',
    ],
    bgColor: '#059669',
  },
  {
    slug: 'ai-compatibility',
    title: 'AI Couple Compatibility Scoring',
    shortDesc:
      'A TensorFlow AI model for couple compatibility scoring trained on 50,000+ labeled images with 95% accuracy.',
    description:
      'Developed a TensorFlow AI model for couple compatibility scoring, trained on 50,000+ labeled images with 95% accuracy. Created real-time scoring APIs using Django and AWS, employing embedding-based similarity techniques. Delivered responsive AI-powered user experiences across both web (React) and mobile (Flutter) platforms.',
    tags: ['Flutter', 'React', 'TensorFlow', 'Django', 'AWS'],
    tech: ['TensorFlow', 'Flutter', 'React', 'Django', 'AWS', 'TailwindCSS'],
    github: 'https://github.com/KissingBooth-App-Team',
    live: null,
    period: 'Dec 2024 – Feb 2025',
    highlights: [
      'TensorFlow model trained on 50K+ labeled image pairs',
      '95% accuracy on validation set',
      'Real-time scoring API on AWS with embedding similarity',
      'Dual-platform delivery: React web + Flutter mobile',
    ],
    bgColor: '#dc2626',
  },
  {
    slug: 'food-chatbot',
    title: 'Food Delivery Chatbot',
    shortDesc:
      'A DialogFlow chatbot system for handling food delivery orders and customer interactions with FastAPI and MySQL.',
    description:
      'Built a chatbot system for handling food delivery orders and customer interactions using DialogFlow for natural language understanding. Implemented backend logic using FastAPI and integrated MySQL database functionalities for order tracking. Enhanced real-time capabilities through API and webhook integrations.',
    tags: ['DialogFlow', 'Python', 'FastAPI', 'MySQL'],
    tech: ['DialogFlow', 'Python', 'FastAPI', 'MySQL', 'Webhooks'],
    github: 'https://github.com/Jae-Lee-Tho/Dialogflow_Chatbot',
    live: null,
    period: 'Dec 2024 – Jan 2025',
    highlights: [
      'Natural language order processing via DialogFlow',
      'FastAPI webhook handler with under 100ms response time',
      'MySQL schema for order lifecycle management',
      'Handles order placement, tracking, and cancellation flows',
    ],
    bgColor: '#ea580c',
  },
]
