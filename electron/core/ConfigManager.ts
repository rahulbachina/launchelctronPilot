import fs from 'fs'
import path from 'path'
import yaml from 'yaml'
import { Framework } from './FrameworkDetector'

export interface LaunchPilotConfig {
  version: number
  project: {
    name: string
    framework: Framework
    root: string
  }
  apps: {
    ios?: any
    android?: any
  }
  environments?: any
  commands?: any
  publishing?: any
  artifacts?: any
  advanced?: any
}

export class ConfigManager {
  static getConfigPath(projectRoot: string): string {
    return path.join(projectRoot, 'launchpilot.yaml')
  }

  static hasConfig(projectRoot: string): boolean {
    return fs.existsSync(this.getConfigPath(projectRoot))
  }

  static readConfig(projectRoot: string): LaunchPilotConfig | null {
    const configPath = this.getConfigPath(projectRoot)
    if (!fs.existsSync(configPath)) {
      return null
    }

    try {
      const fileContents = fs.readFileSync(configPath, 'utf8')
      const config = yaml.parse(fileContents)
      return config as LaunchPilotConfig
    } catch (e) {
      console.error('Error reading launchpilot.yaml:', e)
      throw new Error('Failed to parse launchpilot.yaml')
    }
  }

  static writeConfig(projectRoot: string, config: LaunchPilotConfig): void {
    const configPath = this.getConfigPath(projectRoot)
    try {
      const yamlStr = yaml.stringify(config)
      fs.writeFileSync(configPath, yamlStr, 'utf8')
    } catch (e) {
      console.error('Error writing launchpilot.yaml:', e)
      throw new Error('Failed to write launchpilot.yaml')
    }
  }

  static createDefaultConfig(projectRoot: string, framework: Framework): LaunchPilotConfig {
    const projectName = path.basename(projectRoot)
    
    const config: LaunchPilotConfig = {
      version: 1,
      project: {
        name: projectName,
        framework,
        root: '.'
      },
      apps: {
        ios: { enabled: ['ios', 'flutter', 'react-native', 'expo'].includes(framework) },
        android: { enabled: ['android', 'flutter', 'react-native', 'expo'].includes(framework) }
      },
      environments: {
        production: { display_name: 'Production' },
        beta: { display_name: 'Beta' }
      }
    }

    this.writeConfig(projectRoot, config)
    return config
  }
}
