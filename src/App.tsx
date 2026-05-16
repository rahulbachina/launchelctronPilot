import { useState } from 'react'
import { Rocket, Folder, Settings, History, Build, Play } from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('projects')

  return (
    <div className="app-container">
      <div className="sidebar">
        <div className="sidebar-header">LaunchPilot</div>
        <div className="sidebar-nav">
          <button 
            className={`nav-item ${activeTab === 'projects' ? 'active' : ''}`}
            onClick={() => setActiveTab('projects')}
          >
            <Folder size={18} />
            Projects
          </button>
          <button 
            className={`nav-item ${activeTab === 'builds' ? 'active' : ''}`}
            onClick={() => setActiveTab('builds')}
          >
            <History size={18} />
            Builds
          </button>
          <button 
            className={`nav-item ${activeTab === 'credentials' ? 'active' : ''}`}
            onClick={() => setActiveTab('credentials')}
          >
            <Settings size={18} />
            Credentials
          </button>
        </div>
      </div>

      <div className="main-content">
        <div className="content-header">
          {activeTab === 'projects' && 'Projects'}
          {activeTab === 'builds' && 'Build History'}
          {activeTab === 'credentials' && 'Credentials Manager'}
        </div>
        
        <div className="content-body">
          {activeTab === 'projects' && (
            <div className="card">
              <h2>Welcome to LaunchPilot</h2>
              <p>Select a project folder to get started. LaunchPilot will automatically detect your framework.</p>
              <br />
              <button className="btn btn-primary">
                <Rocket size={16} />
                Open Project Folder
              </button>
            </div>
          )}

          {activeTab === 'builds' && (
            <div className="card">
              <h2>Recent Builds</h2>
              <p>No builds have been run yet.</p>
            </div>
          )}

          {activeTab === 'credentials' && (
            <div className="card">
              <h2>Secure Credentials</h2>
              <p>Manage your App Store and Google Play API keys securely.</p>
              <br />
              <button className="btn btn-secondary">
                Add Credential
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
