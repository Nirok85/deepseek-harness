/** Resolve the Linux Actions build version and validate the unsigned packaging environment. */
import { appendFileSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { desktopTargetPlatform, resolveDesktopBuildTarget } from './desktop-build-paths.mjs'
import { desktopCiVersion } from './desktop-ci-version.mjs'
import { localLinuxPackageEnvironment, validateDesktopPackageEnvironment } from './desktop-package-environment.mjs'

const target = desktopTargetPlatform(resolveDesktopBuildTarget(process.env))
if (target.platform !== 'linux') throw new Error('Linux CI requires a Linux target')
const appRoot = resolve(import.meta.dirname, '..')
const product = JSON.parse(readFileSync(resolve(appRoot, 'package.json'), 'utf8'))
const version = desktopCiVersion(process.env, product.version)
// Linux packages are unsigned and read no dotenv release settings.
const environment = localLinuxPackageEnvironment()
validateDesktopPackageEnvironment(environment, target, { unsigned: true })
if (!process.env.GITHUB_OUTPUT || !process.env.GITHUB_STEP_SUMMARY) throw new Error('Run this adapter from GitHub Actions')
appendFileSync(process.env.GITHUB_OUTPUT, `version=${version}\nartifacts=unsigned-artifacts\nmode=unsigned\n`)
appendFileSync(process.env.GITHUB_STEP_SUMMARY, `Linux ${target.arch} unsigned AppImage, deb, and tarball\n\nVersion: ${version}\n\nCommit: ${execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()}\n\nChannel: ${process.env.DSH_DESKTOP_UPDATE_CHANNEL}\n\nSource: ${process.env.PACKAGE_SOURCE_REF}\n`)
