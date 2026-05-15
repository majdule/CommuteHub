import Layout from '../components/Layout'
import './TeamsConfig.css'

export default function TeamsConfig() {
  return (
    <Layout>
      <div className="teams-config-page">
        <h1>Teams Integration</h1>
        <div className="card">
          <h3>Microsoft Teams Tab Setup</h3>
          <p>To add CommuteHub as a Teams tab:</p>
          <ol>
            <li>Go to a channel in Microsoft Teams</li>
            <li>Click <strong>+</strong> to add a tab</li>
            <li>Search for "CommuteHub" or add a custom tab</li>
            <li>Enter the app URL: <code>{window.location.origin}</code></li>
            <li>Click Save to pin the dashboard to your channel</li>
          </ol>
        </div>

        <div className="card">
          <h3>Notification Settings</h3>
          <p>CommuteHub sends the following Teams notifications:</p>
          <ul>
            <li>Ride request received (driver)</li>
            <li>Ride request accepted (passenger)</li>
            <li>Ride request rejected (passenger)</li>
            <li>Ride cancelled (all participants)</li>
          </ul>
          <p className="note">
            Notifications are sent via the CommuteHub bot. Ensure your IT admin has
            approved the bot in the Teams admin center.
          </p>
        </div>
      </div>
    </Layout>
  )
}
