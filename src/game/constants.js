export const STORAGE_KEY = "manvinder_facility_best_score";

export const HANGAR = {
  width: 42,
  length: 90,
  height: 14,
};

export const FLIGHT_BOUNDS = {
  minX: -17.5,
  maxX: 17.5,
  minY: 0.35,
  maxY: 11.2,
  minZ: -41,
  maxZ: 40,
};

export const DIFFICULTIES = {
  standard: {
    label: "Standard",
    subtitle: "90m Hangar • 5 Checkpoints",
    windForce: 3.2,
    gustAmp: 0,
    batteryDrain: 0.55,
    landingMaxSpeed: 4.5,
    checkpointRadius: 2.25,
    padBZ: -33,
    hangarLength: 90,
    openDoor: false,
    fogColor: 0x1f242c,
    fogNear: 38,
    fogFar: 98,
    hemiIntensity: 0.9,
    keyIntensity: 1.5,
    keyColor: 0xf8fafc,
    ledIntensity: 1.4,
    turbineMult: 1.0,
  },
  precision: {
    label: "Precision",
    subtitle: "130m Long Course • Moving Gates",
    windForce: 5.5,
    gustAmp: 1.2,
    batteryDrain: 0.65,
    landingMaxSpeed: 2.8,
    checkpointRadius: 1.6,
    padBZ: -55,
    hangarLength: 130,
    openDoor: false,
    fogColor: 0x141923,
    fogNear: 34,
    fogFar: 110,
    hemiIntensity: 0.6,
    keyIntensity: 1.1,
    keyColor: 0xfef3c7,
    ledIntensity: 0.95,
    turbineMult: 1.6,
  },
  open: {
    label: "Open Sky",
    subtitle: "Exit Hangar • Infinite Flight",
    windForce: 4.5,
    gustAmp: 2.4,
    batteryDrain: 0.35,
    landingMaxSpeed: 3.2,
    checkpointRadius: 2.2,
    padBZ: -33,
    hangarLength: 90,
    openDoor: true,
    fogColor: 0x87a7c4,
    fogNear: 45,
    fogFar: 170,
    hemiIntensity: 1.15,
    keyIntensity: 1.8,
    keyColor: 0xfffbeb,
    ledIntensity: 1.2,
    turbineMult: 1.4,
  },
};

export const WIND_ZONE = {
  minX: -18,
  maxX: 18,
  minZ: -12,
  maxZ: 4,
};

export const LANDING_PAD_B = {
  x: 0,
  y: 0.22,
  z: -33,
  radius: 2.8,
};
