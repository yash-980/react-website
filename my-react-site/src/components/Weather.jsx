import React, { useState } from 'react';

const Weather = () => {
    const [city, setCity] = useState('');
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const apiKey = 'b2c7a639a11f36b53e6f0f4be0916cbe';

    const fetchWeather = async (e) => {
        e.preventDefault();
        if (!city) return;

        setLoading(true);
        setError('');
        
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (data.cod !== 200) {
                setError(data.message);
                setWeatherData(null);
            } else {
                setWeatherData(data);
            }
        } catch (err) {
            setError("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ marginTop: '30px', textAlign:'center', borderTop: '1px solid #ccc', paddingTop: '20px' }}>
            <h3>Check Your City Weather</h3>
            <form onSubmit={fetchWeather}>
                <input 
                    type="text" 
                    placeholder="Enter City (e.g. London)" 
                    value={city}
                    onChange={(e) => setCity(e.target.value)} 
                    style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
                />
                <button type="submit" style={{ padding: '10px 20px', marginLeft: '10px', cursor: 'pointer' }}>
                    {loading ? 'Searching...' : 'Search'}
                </button>
            </form>

            {error && <p style={{ color: 'red', marginTop: '10px' }}>Error: {error}</p>}

            {weatherData && (
                <div style={{ background: '#fff', color: '#333', padding: '20px', borderRadius: '10px', marginTop: '20px', display: 'inline-block', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                    <h4>{weatherData.name}, {weatherData.sys.country}</h4>
                    <img 
                        src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} 
                        alt="icon" 
                    />
                    <h2 style={{ margin: '0' }}>{Math.round(weatherData.main.temp)}°C</h2>
                    <p style={{ textTransform: 'capitalize' }}>{weatherData.weather[0].description}</p>
                    <div style={{ fontSize: '0.8rem', marginTop: '10px' }}>
                        <span>Humidity: {weatherData.main.humidity}%</span> | <span>Wind: {weatherData.wind.speed} m/s</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Weather; 