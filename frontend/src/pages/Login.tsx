export default function Login() {
  return (
    <div className="login-page">
      <h1>CommuteHub</h1>
      <p>Enterprise Carpooling & Parking Management</p>
      <button onClick={() => {/* TODO: trigger MSAL login */}}>
        Sign in with Microsoft
      </button>
    </div>
  )
}
