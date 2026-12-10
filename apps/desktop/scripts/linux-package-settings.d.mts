/**
 * Validate the pack worker limit before an unsigned Linux build starts.
 * @param environment Local packaging environment and inherited build settings.
 * @returns A positive integer pack limit, defaulting to four. Invalid values throw.
 */
export function resolveLinuxPackageSettings(environment: NodeJS.ProcessEnv): { packConcurrency: number }
