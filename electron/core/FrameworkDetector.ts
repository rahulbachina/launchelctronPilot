import fs from 'fs'
import path from 'path'

export type Framework = 'flutter' | 'expo' | 'react-native' | 'ios' | 'android' | 'unknown'

export class FrameworkDetector {
  /**
   * Detects the mobile framework used in the given directory.
   * Based on the original LaunchPilot macOS app logic.
   */
  static detect(dirPath: string): Framework {
    try {
      const files = fs.readdirSync(dirPath)
      const hasFile = (name: string) => files.includes(name)
      const hasDir = (name: string) => {
        try {
          return fs.statSync(path.join(dirPath, name)).isDirectory()
        } catch {
          return false
        }
      }

      // Check for Flutter
      if (hasFile('pubspec.yaml') && hasDir('android') && hasDir('ios')) {
        return 'flutter'
      }

      // Check package.json for Expo / React Native
      if (hasFile('package.json')) {
        try {
          const pkg = JSON.parse(fs.readFileSync(path.join(dirPath, 'package.json'), 'utf8'))
          const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) }
          
          if (deps['expo'] || hasFile('app.json') || hasFile('app.config.js') || hasFile('app.config.ts')) {
            return 'expo'
          }
          
          if (deps['react-native'] && hasDir('android') && hasDir('ios')) {
            return 'react-native'
          }
        } catch (e) {
          console.error('Error parsing package.json:', e)
        }
      }

      // Check for Native iOS
      const hasXcodeProj = files.some(f => f.endsWith('.xcodeproj') || f.endsWith('.xcworkspace'))
      if (hasXcodeProj) {
        return 'ios'
      }

      // Check for Native Android
      if (hasFile('settings.gradle') || hasFile('settings.gradle.kts') || 
          hasFile('build.gradle') || hasFile('build.gradle.kts')) {
        return 'android'
      }

      return 'unknown'
    } catch (e) {
      console.error('Error detecting framework:', e)
      return 'unknown'
    }
  }
}
