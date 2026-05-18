/** Rotating prompts shown on the floating assistant bubble */
export const ASSISTANT_BUBBLE_MESSAGES = [
  "Portfolio Assistant",
  "Ask Me Anything",
  "Ask About My Projects",
  "AI Assistant",
  "Need Help?",
  "Questions?",
] as const;

export type AssistantBubbleMessage = (typeof ASSISTANT_BUBBLE_MESSAGES)[number];

/** Rotation interval bounds (ms) */
export const BUBBLE_ROTATE_MIN_MS = 2800;
export const BUBBLE_ROTATE_MAX_MS = 3800;

export function nextBubbleInterval(): number {
  return (
    BUBBLE_ROTATE_MIN_MS +
    Math.random() * (BUBBLE_ROTATE_MAX_MS - BUBBLE_ROTATE_MIN_MS)
  );
}
