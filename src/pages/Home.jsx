import { useState, useEffect } from 'react'
import SearchBar from '../components/SearchBar'
import CountryCard from '../components/CountryCard'
import Loader from '../components/Loader'

function Home() {
  const [query, setQuery] = useState('')
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (query.trim() === '') {
      setCountries([])
      return
    }

    const fetchCountries = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await fetch(
          `https://restcountries.com/v3.1/name/${query}`
        )
        if (!response.ok) {
          setCountries([])
          setError('No countries found. Try a different search.')
          return
        }
        const data = await response.json()
        setCountries(data)
      } catch (err) {
        setError('Something went wrong. Please try again.')
        setCountries([])
      } finally {
        setLoading(false)
      }
    }

    const timer = setTimeout(fetchCountries, 500)
    return () => clearTimeout(timer)

  }, [query])

  return (
    <div className="home">
      <SearchBar query={query} onQueryChange={setQuery} />

      {query === '' && (
        <p className="home__placeholder">
          Start searching to explore countries.
        </p>
      )}

      {loading && <Loader />}

      {error && <p className="home__error">{error}</p>}

      <div className="country-grid">
        {countries.map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </div>
    </div>
  )
}

export default Home