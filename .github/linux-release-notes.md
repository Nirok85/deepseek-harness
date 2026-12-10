# DeepSeek Harness for Linux

Unsigned Linux desktop build of [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), packaged on GitHub Actions from the `linux-port` branch of this fork.

## What this port changes

- `linux-x64` and `linux-arm64` are first-class desktop packaging targets.
- electron-builder emits an **AppImage**, a **`.deb`**, and a **`.tar.gz`** for each architecture.
- Linux always builds unsigned: it reads no dotenv release settings, embeds no mandatory-update policy, and writes no release record or update feed.
- The packaged shell reports `desktop-linux` to the Platform service instead of claiming macOS.
- Closing the window hides it, and the PNG tray icon reopens it; the close notice is localized.
- Automatic update checks stay idle when the installation ships no feed.
- The bundled `dsh` CLI launcher resolves the Linux executable layout.

## Install

```sh
# AppImage: no installation
chmod +x deepseek-harness-*-linux-*.AppImage
./deepseek-harness-*-linux-*.AppImage

# Debian and Ubuntu
sudo apt install ./deepseek-harness_*_amd64.deb
sudo apt install ./deepseek-harness_*_arm64.deb

# Portable tarball
tar -xzf deepseek-harness-*-linux-*.tar.gz
```

An AppImage needs FUSE2; hosts without it run the file through `--appimage-extract-and-run`.

## Verified by the packaging run

Both architectures built the AppImage, deb, and tarball, then started the packaged application under Xvfb, where it booted its Host and served the local Web UI.

## Not included

Computer Use, the shared-texture frame receiver, and the `dsh` command installer remain macOS and Windows features. These builds are unsigned and have no auto-update feed, so your distribution's signature policy applies.
