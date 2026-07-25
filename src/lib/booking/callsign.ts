/**
 * Team callsign generator. The word lists are brand vocabulary printed on the
 * ticket, so they are deliberately NOT translated.
 */

const ADJECTIVES = [
  "VELVET",
  "IRON",
  "SILENT",
  "CRIMSON",
  "GHOST",
  "AMBER",
  "NIGHT",
  "SOLAR",
  "HOLLOW",
  "LUCKY",
] as const;

const NOUNS = [
  "FOX",
  "SPARROW",
  "LANTERN",
  "VIPER",
  "COMPASS",
  "RAVEN",
  "CIPHER",
  "MIRAGE",
  "OTTER",
  "DYNAMO",
] as const;

/**
 * Call only from an event handler — never during render, or the server and
 * client will disagree.
 */
export function randomCallsign(): string {
  const adjective = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  return `${adjective} ${noun}`;
}
