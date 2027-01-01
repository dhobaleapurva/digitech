// SAMPLE DATA: prices, MRP and stock are placeholders for the admin to replace.
let n = 0;
const p = (name, categoryId, price, originalPrice, stock, description, specifications, keywords = [], image = '', featured = false) => {
  n += 1;
  return {
    id: `product-${String(n).padStart(3, '0')}`,
    name, categoryId, price, originalPrice, description, specifications, keywords,
    image: image ? `/images/parts/${image}.svg` : '',
    images: [], stock, available: true, featured,
    createdAt: `2026-${String(Math.min(12, Math.ceil(n / 2))).padStart(2, '0')}-${String((n % 27) + 1).padStart(2, '0')}`,
  };
};

export const seedProducts = [
  p('Arduino Uno R3', 'microcontrollers', 399, 499, 20, 'A widely used development board for first electronics and robotics projects, with plenty of tutorials and libraries.',
    { Microcontroller: 'ATmega328P', 'Operating voltage': '5 V', 'Digital I/O pins': '14 (6 with PWM)', 'Analog inputs': '6', 'Clock speed': '16 MHz', 'Flash memory': '32 KB', Interfaces: 'UART, I2C, SPI' }, ['atmega', 'beginner'], 'arduino-uno', true),
  p('ESP32 Development Board', 'microcontrollers', 379, 449, 25, 'A Wi-Fi and Bluetooth enabled board for IoT and wireless automation projects.',
    { 'Microcontroller family': 'ESP32 (dual-core Xtensa LX6)', 'Clock speed': 'Up to 240 MHz', 'Wi-Fi': '802.11 b/g/n, 2.4 GHz', Bluetooth: 'Bluetooth 4.2 and BLE', GPIO: 'Up to 34 on the chip; exposed pins vary by board', 'Operating voltage': '3.3 V logic', Interfaces: 'UART, I2C, SPI, ADC, DAC, PWM' }, ['wifi', 'iot', 'wroom'], 'esp32-devkit', true),
  p('Raspberry Pi Pico', 'microcontrollers', 349, null, 15, 'A compact RP2040 microcontroller board programmable in MicroPython or C/C++.',
    { Microcontroller: 'RP2040, dual-core Cortex-M0+', 'Clock speed': 'Up to 133 MHz', SRAM: '264 KB', 'Flash memory': '2 MB', GPIO: '26', 'Operating voltage': '3.3 V logic (1.8 to 5.5 V input)', Wireless: 'None' }, ['rp2040', 'micropython'], '', true),
  p('HC-SR04 Ultrasonic Sensor', 'sensors', 79, 99, 40, 'Non-contact distance measurement for obstacle avoidance and level sensing.',
    { 'Operating voltage': '5 V', Range: '2 cm to 400 cm', Frequency: '40 kHz', Interface: 'Trigger and Echo pins' }, ['distance', 'obstacle'], 'hc-sr04', true),
  p('IR Sensor Module', 'sensors', 39, null, 60, 'Infrared proximity module with adjustable sensitivity, used in line followers and obstacle detection.',
    { 'Operating voltage': '3.3 V to 5 V', Output: 'Digital', Comparator: 'LM393', 'Detection range': 'About 2 cm to 30 cm, surface dependent' }, ['infrared', 'line follower'], '', true),
  p('L298N Motor Driver', 'motors', 149, 179, 18, 'Dual H-bridge driver to control two DC motors or one bipolar stepper motor.',
    { 'Driver IC': 'L298N dual H-bridge', 'Motor supply': 'Up to 35 V (module)', 'Current per channel': '2 A peak', 'Logic voltage': '5 V' }, ['h-bridge', 'dc motor'], '', true),
  p('SG90 Servo Motor', 'motors', 99, 129, 35, 'A small 9 g servo for robotic arms, sensor mounts and light mechanisms.',
    { 'Operating voltage': '4.8 V to 6 V', Rotation: 'About 180 degrees', Torque: 'About 1.8 kgf·cm at 4.8 V', Weight: '9 g', Control: 'PWM' }, ['micro servo'], 'servo', true),
  p('DHT11 Temperature and Humidity Sensor', 'sensors', 69, null, 0, 'Basic digital temperature and humidity sensor for weather and monitoring projects.',
    { 'Operating voltage': '3.3 V to 5.5 V', Temperature: '0 to 50 °C (±2 °C)', Humidity: '20 to 90 % RH (±5 %)', Interface: 'Single-wire digital' }, ['weather', 'climate'], '', true),
  p('0.96 inch OLED Display (SSD1306)', 'sensors', 199, 249, 12, 'Small monochrome display for showing readings and menus.', { Resolution: '128 × 64', Controller: 'SSD1306', Interface: 'I2C' }, ['screen'], 'oled-ssd1306'),
  p('BO Geared Motor with Wheel', 'motors', 69, null, 50, 'Plastic-gear DC motor and wheel for two and four wheel drive robots.', { 'Operating voltage': '3 V to 6 V', Type: 'DC geared motor' }, ['dc motor', 'tt motor']),
  p('2WD Robot Chassis Kit', 'robotics', 299, 349, 10, 'Base chassis with motor mounts for line follower and obstacle avoider builds.', { Drive: 'Two wheel drive with castor' }, ['frame']),
  p('HC-05 Bluetooth Module', 'communication', 279, null, 14, 'Serial Bluetooth module for controlling projects from a phone.', { Version: 'Bluetooth 2.0 (SPP)', Interface: 'UART', 'RXD level': '3.3 V' }, ['wireless', 'serial']),
  p('NRF24L01+ RF Transceiver', 'communication', 89, null, 30, '2.4 GHz radio module for board-to-board wireless links.', { Frequency: '2.4 GHz', 'Supply voltage': '1.9 V to 3.6 V', Interface: 'SPI' }, ['radio']),
  p('LM2596 Buck Converter', 'power', 59, null, 45, 'Adjustable step-down regulator for powering logic from a higher voltage source.', { Input: '4 V to 35 V', Output: '1.25 V to 30 V, adjustable', 'Output current': 'About 2 A' }, ['regulator', 'dc dc']),
  p('2 × 18650 Battery Holder', 'power', 39, null, 0, 'Holder with leads for two 18650 cells in series. Cells not included.', { Cells: '2 × 18650 in series' }, ['battery']),
  p('Resistor Assortment Kit', 'components', 129, null, 22, 'A mix of common resistor values for breadboard work.', { Rating: '1/4 W' }, ['passive'], 'resistor'),
  p('5 V Single Channel Relay Module', 'components', 49, null, 33, 'Switch a higher power load from a microcontroller pin.', { 'Coil voltage': '5 V', Channels: '1' }, ['switch', 'automation']),
  p('ESP32 IoT Project Kit', 'iot', 999, 1199, 6, 'An ESP32 board bundled with a sensor, relay, breadboard and jumper wires.', { Includes: 'ESP32 board, DHT11, relay module, breadboard, jumper wires' }, ['bundle']),
  p('Jumper Wire Set (120 pieces)', 'cables', 149, 179, 28, 'Male-male, male-female and female-female jumper wires.', { Quantity: '40 of each type', Length: 'About 20 cm' }, ['dupont']),
  p('830 Point Breadboard', 'cables', 99, null, 4, 'Solderless breadboard for prototyping circuits.', { 'Tie points': '830' }, ['prototype']),
  p('Line Follower Starter Kit', 'kits', 1299, 1499, 8, 'Chassis, motors, driver, sensors and controller board for a first line following robot.', { Includes: 'Arduino Uno compatible board, L298N, 2 IR modules, chassis, motors, wheels, wires' }, ['robot', 'beginner']),
];
