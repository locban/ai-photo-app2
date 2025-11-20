import type { PromptOption } from './types';

export const PROMPTS: PromptOption[] = [
  {
    id: 1,
    title: "Airplane Window Seat",
    // FIX: Corrected a syntax error where `instruction"` should be `instruction:`.
    instruction: "Take the person from the uploaded image and place them sitting in a window seat on an AirAsia airplane, looking outside the window. The airplane cabin should be visible, with the AirAsia logo on the headrest. Make it look realistic, as if the person is actually sitting on the plane, gazing at the sky through the window. Use natural daylight for lighting."
  },
  {
    id: 2,
    title: "Next to the Plane",
    instruction: "Take the person from the uploaded image and place them next to an AirAsia plane, as if they are taking a picture. The person should be smiling and appear happy, posing for the photo with the airplane clearly visible in the background. Ensure the AirAsia logo is visible on the plane. The scene should be bright and cheerful, with natural daylight."
  },
  {
    id: 3,
    title: "Check-in Zone",
    // FIX: Corrected a syntax error where `instruction"` should be `instruction:`.
    instruction: "Take the person from the uploaded image and place them in the AirAsia check-in zone. Make sure the person is holding a passport in one hand and a model of an AirAsia airplane in the other hand. Show AirAsia branding and check-in counters in the background. The person should look happy and excited, ready for their journey."
  }
];
