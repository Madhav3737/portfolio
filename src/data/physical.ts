export type LoopStage = {
  id: string
  label: string
  detail: string
}

export type LoopScenario = {
  id: string
  title: string
  kind: 'Compiled firmware' | 'Engineering study'
  summary: string
  stages: LoopStage[]
}

export const loopScenarios: LoopScenario[] = [
  {
    id: 'nodemcu',
    title: 'NodeMCU LED control',
    kind: 'Compiled firmware',
    summary:
      'A small connected-device loop from the local PlatformIO project. The firmware is written so a browser request to an ESP8266 becomes an onboard LED change. A binary was compiled; no photo or upload log was found.',
    stages: [
      {
        id: 'request',
        label: 'Request',
        detail: 'The firmware starts a local Wi-Fi access point and serves a small page that a phone or laptop can open.',
      },
      {
        id: 'http',
        label: 'HTTP',
        detail: 'The page is written to call /on or /off. The ESP8266 web server receives that request in firmware.',
      },
      {
        id: 'decide',
        label: 'Decide',
        detail: 'The handler maps the route to a GPIO action. This is control logic, even in a one-board experiment.',
      },
      {
        id: 'actuate',
        label: 'Actuate',
        detail: 'digitalWrite is written to drive the onboard LED. That is the physical output the firmware is built to change.',
      },
      {
        id: 'observe',
        label: 'Observe',
        detail: 'A person watching the board would see the LED and could send another request. That loop is human-in-the-loop. No local photo or serial log shows the board running.',
      },
    ],
  },
  {
    id: 'irrigation',
    title: 'Smart irrigation',
    kind: 'Engineering study',
    summary:
      'A study example of how sensing becomes action. This is not a personal hardware build; it is the control pattern from IoT and automation study.',
    stages: [
      {
        id: 'sense',
        label: 'Sense',
        detail: 'A soil-moisture sensor produces an electrical signal that tracks water content in the soil.',
      },
      {
        id: 'acquire',
        label: 'Acquire',
        detail: 'If the signal is analog, an ADC samples it. Resolution and sampling rate decide how small a moisture change can be seen.',
      },
      {
        id: 'decide',
        label: 'Decide',
        detail: 'The controller compares the reading with a threshold or schedule and chooses whether watering should start.',
      },
      {
        id: 'actuate',
        label: 'Actuate',
        detail: 'A pump or valve receives the control signal and moves water. The actuator is what turns logic into a physical effect.',
      },
      {
        id: 'feedback',
        label: 'Feedback',
        detail: 'The next moisture reading shows whether the action worked. That measurement closes the loop.',
      },
    ],
  },
  {
    id: 'climate',
    title: 'Temperature regulation',
    kind: 'Engineering study',
    summary:
      'Automatic cooling is another feedback system: measure, compare, act, measure again. Presented as engineering understanding, not a built appliance.',
    stages: [
      {
        id: 'sense',
        label: 'Sense',
        detail: 'A thermistor or thermocouple converts temperature into an electrical signal the controller can read.',
      },
      {
        id: 'acquire',
        label: 'Acquire',
        detail: 'Signal conditioning and conversion produce a usable temperature value, with accuracy limited by the sensor and the converter.',
      },
      {
        id: 'decide',
        label: 'Decide',
        detail: 'The controller compares the reading with the setpoint. The error tells it whether cooling should increase, hold, or stop.',
      },
      {
        id: 'actuate',
        label: 'Actuate',
        detail: 'A compressor, fan, or valve changes the physical environment. Actuators consume energy; sensors only report.',
      },
      {
        id: 'feedback',
        label: 'Feedback',
        detail: 'The room temperature is measured again. Without that return path, the system cannot know if the action was enough.',
      },
    ],
  },
]

export type PhysicalNote = {
  id: string
  code: string
  title: string
  body: string
  points: string[]
}

export const physicalNotes: PhysicalNote[] = [
  {
    id: 'connected',
    code: 'PHY-01',
    title: 'Connected Intelligence',
    body: 'IoT study treated a connected system as more than a sensor with Wi-Fi. A useful architecture has a node, a local network, a gateway or proxy, and a backend that can store or act on the data.',
    points: [
      'M2M is device-to-device exchange; IoT is broader and includes people, applications, and services.',
      'MQTT uses a broker, topics, and publish/subscribe so lightweight sensors do not need to know every consumer.',
      'CoAP is a constrained request/response protocol for devices that cannot carry a full web stack.',
      'Industrial IoT and Industry 4.0, smart homes, and agriculture showed up as application domains, not as personal deployments.',
    ],
  },
  {
    id: 'sensing',
    code: 'PHY-02',
    title: 'Sensing the World',
    body: 'A sensor is useful only if its signal can be trusted. Course notes separated accuracy, precision, resolution, drift, noise, and quantization, then asked how that signal would be acquired and used.',
    points: [
      'An LDR or photodiode turns light into a changing voltage or current. A controller can use that signal for lighting or presence logic only after it is acquired and compared with a threshold.',
      'A thermocouple or thermistor turns temperature into an electrical signal. In a cooling loop, that reading is compared with a setpoint before a fan or compressor is driven.',
      'A strain gauge or pressure switch reports force or pressure. A potentiometer or encoder reports position. Those readings become useful when a controller can decide whether motion should continue.',
      'A microphone or piezoelectric crystal turns sound or vibration into a signal. Liquid and gaseous chemical sensors report composition. None of these devices act on the world by themselves.',
      'A transducer converts one energy form into another; sensors and actuators are both transducers with different jobs.',
      'An ADC turns a continuous voltage into samples. If sampling is too slow, aliasing can invent a false signal.',
    ],
  },
  {
    id: 'action',
    code: 'PHY-03',
    title: 'Intelligence into Action',
    body: 'Controllers sit between measurement and motion. The interesting part is not the board name; it is how a digital decision becomes voltage, current, or mechanical work.',
    points: [
      'Actuators can be electric, hydraulic, pneumatic, thermal, or mechanical. Each trades force, speed, and complexity differently.',
      'Arduino and Raspberry Pi appeared in the IoT course as ways to attach sensors and actuators to software.',
      'The NodeMCU experiment is the local hands-on case: firmware, GPIO, and a small HTTP interface.',
    ],
  },
  {
    id: 'feedback',
    code: 'PHY-04',
    title: 'Systems That Respond',
    body: 'Automation is a loop. A reading without a decision is monitoring. A decision without a new reading is an open-loop guess.',
    points: [
      'Smart irrigation and temperature control are study examples of sense → decide → act → sense again.',
      'Feedback is what lets a system correct itself after the environment changes.',
      'These loops are explained here as engineering patterns. They are not claimed as finished personal products.',
    ],
  },
  {
    id: 'cps',
    code: 'PHY-05',
    title: 'Physical Meets Digital',
    body: 'Cyber-physical systems join computation with a physical process. Software, networks, and electronics have to agree on timing, failure, and what “correct” means in the real world.',
    points: [
      'Course notes listed CPS, M2M, and the Web of Things as baseline IoT ideas.',
      'Cloud, fog, and sensor-cloud topics asked where data should be processed: on the device, nearby, or remotely.',
      'Week 8 of the IoT course moved from packets to data handling and analytics: sensor streams become useful when software can store, inspect, and interpret them.',
      'The same habit shows up in software work: a model or API is only useful if the surrounding system can observe and respond.',
    ],
  },
]

export const nodemcuExperiment = {
  title: 'ESP8266 NodeMCU LED control',
  period: 'October 2025',
  status: 'Compiled PlatformIO experiment',
  summary:
    'A NodeMCU ESP8266 project built with PlatformIO and the Arduino framework. The firmware is written to start a local Wi-Fi access point, serve a small page, and toggle the onboard LED from /on and /off routes.',
  facts: [
    'Target board: NodeMCU v2 / ESP-12E',
    'Firmware was compiled to a PlatformIO binary',
    'This is connected control of an output, not a sensor network',
    'No public repository, hardware photo, or upload log was found locally',
  ],
} as const
