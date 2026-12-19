// Contact form goes through Web3Forms. Needs VITE_WEB3FORMS_KEY in .env (see .env.example).

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

// true if it sent, false if not
export async function sendEmail(fields) {
  if (!WEB3FORMS_KEY) {
    console.warn('No VITE_WEB3FORMS_KEY in .env, so nothing was sent.')
    return false
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...fields }),
    })
    const data = await response.json()
    return data.success === true
  } catch {
    return false
  }
}
