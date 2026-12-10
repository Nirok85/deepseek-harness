/** Resolve Linux packaging concurrency. */

/**
 * Validate the pack worker limit for an unsigned Linux build.
 * @param {NodeJS.ProcessEnv} environment Local packaging environment and inherited build settings.
 * @returns {{packConcurrency: number}} Worker limit defaulting to four.
 */
export function resolveLinuxPackageSettings(environment) {
  const pack = environment.DSH_DESKTOP_LINUX_PACK_CONCURRENCY ?? '4'
  if (!/^[1-9]\d*$/u.test(pack) || !Number.isSafeInteger(Number(pack))) {
    throw new Error('desktop package: DSH_DESKTOP_LINUX_PACK_CONCURRENCY must be a positive integer')
  }
  return { packConcurrency: Number(pack) }
}
