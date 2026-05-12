function CountryCard({ country }) {
  return (
    <div className="country-card">
      <img
        src={country.flags.svg}
        alt={`Flag of ${country.name.common}`}
        className="country-card__flag"
      />
      <div className="country-card__info">
        <h3 className="country-card__name">{country.name.common}</h3>
        <p><span>Population:</span> {country.population.toLocaleString()}</p>
        <p><span>Region:</span> {country.region}</p>
        <p><span>Capital:</span> {country.capital?.[0] || 'N/A'}</p>
      </div>
    </div>
  )
}

export default CountryCard