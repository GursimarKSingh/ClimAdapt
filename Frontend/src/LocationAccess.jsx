import { useState } from 'react'

function LocationAccess() {
  const [location, setLocation] = useState(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  function requestLocation() {
    if (!navigator.geolocation) {
      setMessage('Your browser does not support location.')
      return
    }

    setLoading(true)
    setMessage('')

    // This call is what makes the browser show its permission prompt
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocation({ lat: coords.latitude, lon: coords.longitude })
        setLoading(false)
      },
      error => {
        setMessage(
          error.code === error.PERMISSION_DENIED
            ? 'Location is blocked. You can allow it in your browser’s site settings.'
            : 'We could not find your location. Please try again.'
        )
        setLoading(false)
      },
      { timeout: 10000, maximumAge: 300000 }
    )
  }

  return (
    <div className="profile-result">
      <span>Allow location so ClimAdapt can check the weather where you are.</span>

      <button type="button" className="continue-button" onClick={requestLocation} disabled={loading}>
        {loading ? 'Finding you…' : location ? 'Update my location' : 'Use my location'}
      </button>

      {location && (
        <strong>
          Location found: {location.lat.toFixed(2)}, {location.lon.toFixed(2)}
        </strong>
      )}
      {message && <p className="answer-error">{message}</p>}
    </div>
  )
}

export default LocationAccess