import { DefaultReaction } from './types';

// Global reactions registry - functional approach
const registeredReactions = new Map<string, DefaultReaction>();

/**
 * Register a reaction by name
 */
export function registerReaction(name: string, reaction: DefaultReaction): void {
  registeredReactions.set(name, reaction);
}

/**
 * Register multiple reactions at once
 */
export function registerReactions(reactions: Record<string, DefaultReaction>): void {
  Object.entries(reactions).forEach(([name, reaction]) => {
    registerReaction(name, reaction);
  });
}

/**
 * Get all registered reactions
 */
export function getRegisteredReactions(): DefaultReaction[] {
  return Array.from(registeredReactions.values());
}

/**
 * Get a specific reaction by name
 */
export function getReaction(name: string): DefaultReaction | undefined {
  return registeredReactions.get(name);
}

/**
 * Check if a reaction is registered
 */
export function hasReaction(name: string): boolean {
  return registeredReactions.has(name);
}

/**
 * Remove a reaction
 */
export function unregisterReaction(name: string): boolean {
  return registeredReactions.delete(name);
}

/**
 * Clear all reactions
 */
export function clearReactions(): void {
  registeredReactions.clear();
}

/**
 * Get all reaction names
 */
export function getReactionNames(): string[] {
  return Array.from(registeredReactions.keys());
} 