import { RuntimeReactionContext } from '../types';
import { getRegisteredReactions } from '../registry';
// import { stateToCities } from './state-to-cities';

// Register built-in reactions by default
import { registerReaction } from '../registry';

// Auto-register the built-in stateToCities reaction
// registerReaction('stateToCities', stateToCities);

export function runDefaultReactions(context: RuntimeReactionContext) {
  // Get all registered reactions and run them
  const registeredReactions = getRegisteredReactions();
  registeredReactions.forEach((reaction) => reaction(context));
}

// Re-export for convenience
// export { stateToCities }; 