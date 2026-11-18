/*
 * LOCAL DETECTION MODEL PLACEHOLDER
 * Chapter 4 proposes running an existing AI detection model in Chrome.
 * A suitable model and browser runtime have not yet been selected or tested.
 * This function MUST NOT invent a classification result.
 */
export async function classifyImage(imageFile) {
  throw new Error(
    'AI detection is not available yet. A compatible local model must be integrated and tested.'
  );
}

/*
 * When a compatible model is integrated, this function should return:
 * { label: 'AI-generated' or 'Authentic', score: number between 0 and 1 }
 * The score meaning must match the selected model's documentation.
 */
