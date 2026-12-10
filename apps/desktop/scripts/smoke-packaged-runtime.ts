/** Validate the assembled application, including native Office conversion outside ASAR. */
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { desktopArtifactOutput, resolveDesktopBuildTarget, resolveDesktopTargetBuildPaths } from './desktop-build-paths.mjs'
import { readDesktopRuntime, verifyDesktopRuntime } from '../src/runtime-tree.ts'
import { verifyWindowsCode } from './windows-runtime-signature.mjs'
import { smokePreparedRuntime } from './smoke-prepared-runtime.ts'
import { resolveDesktopPackageTarget } from './package-target.ts'

const paths = resolveDesktopTargetBuildPaths()
const { values } = parseArgs({ options: { unsigned: { type: 'boolean', default: false }, 'skip-notarization': { type: 'boolean', default: false } }, allowPositionals: false })
const target = resolveDesktopBuildTarget()
const windows = target === 'win-x64'
const artifacts = desktopArtifactOutput(paths, { unsigned: values.unsigned, skipNotarization: values['skip-notarization'] }).directory
/** Packaged application layout per release target, relative to the artifact directory. */
const APPLICATION_LAYOUTS = {
  'mac-arm64': { root: join('mac-arm64', 'DeepSeek Harness.app', 'Contents'), resources: 'Resources', executable: join('MacOS', 'DeepSeek Harness') },
  'mac-x64': { root: join('mac', 'DeepSeek Harness.app', 'Contents'), resources: 'Resources', executable: join('MacOS', 'DeepSeek Harness') },
  'win-x64': { root: 'win-unpacked', resources: 'resources', executable: 'DeepSeek Harness.exe' },
  'linux-x64': { root: 'linux-unpacked', resources: 'resources', executable: 'deepseek-harness' },
  'linux-arm64': { root: 'linux-arm64-unpacked', resources: 'resources', executable: 'deepseek-harness' },
}
const layout = APPLICATION_LAYOUTS[target]
const application = join(artifacts, layout.root)
const resources = join(application, layout.resources)
const executable = join(application, layout.executable)
const descriptor = await verifyDesktopRuntime(paths.dsh, readDesktopRuntime(paths.dsh).release.version,
  resolveDesktopPackageTarget(target))
if (windows && !values.unsigned) await verifyWindowsCode(application)
await smokePreparedRuntime(join(resources, 'app.asar', 'dsh'), executable, join(resources, 'runtime'), descriptor)
