const c = (id, name, description, image = '') => ({ id, name, description, image });
export const seedCategories = [
  c('microcontrollers', 'Microcontrollers & Development Boards', 'Arduino, ESP32, Pico and similar boards.', '/images/parts/arduino-uno.svg'),
  c('sensors', 'Sensors & Modules', 'Distance, IR, temperature and display modules.', '/images/parts/hc-sr04.svg'),
  c('motors', 'Motors & Motor Drivers', 'Servo and geared motors with driver boards.', '/images/parts/servo.svg'),
  c('robotics', 'Robotics Components', 'Chassis, wheels and mechanical parts.'),
  c('communication', 'Communication Modules', 'Bluetooth and RF links for your projects.'),
  c('power', 'Power Supply & Batteries', 'Regulators and battery holders.'),
  c('components', 'Electronic Components', 'Resistors, relays and prototyping basics.', '/images/parts/resistor.svg'),
  c('iot', 'IoT Development Kits', 'Board and sensor bundles for connected projects.'),
  c('cables', 'Cables & Accessories', 'Jumper wires, USB cables and breadboards.'),
  c('kits', 'Robotics Starter Kits', 'Everything needed for a first robot.'),
];
