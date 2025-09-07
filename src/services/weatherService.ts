import axios from 'axios';

const API_KEY = 'ef7701c3cfc4ee6aa691078edb2a3867'; // Replace with your OpenWeatherMap API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export interface WeatherData {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface MainWeather {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  humidity: number;
}

export interface Wind {
  speed: number;
  deg: number;
}

export interface CurrentWeather {
  coord: {
    lon: number;
    lat: number;
  };
  weather: WeatherData[];
  base: string;
  main: MainWeather;
  visibility: number;
  wind: Wind;
  clouds: {
    all: number;
  };
  dt: number;
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
  timezone: number;
  id: number;
  name: string;
}

export interface HourlyForecast {
  dt: number;
  main: MainWeather;
  weather: WeatherData[];
  clouds: {
    all: number;
  };
  wind: Wind;
  visibility: number;
  pop: number;
  dt_txt: string;
}

export interface ForecastResponse {
  list: HourlyForecast[];
  city: {
    id: number;
    name: string;
    coord: {
      lat: number;
      lon: number;
    };
    country: string;
    population: number;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
}

class WeatherService {
  private isApiKeyValid(): boolean {
    return typeof API_KEY === 'string' && API_KEY.trim().length > 10 && API_KEY !== 'YOUR_API_KEY_HERE';
  }

  private getMockWeatherData(city: string): CurrentWeather {
    const mockWeather = {
      coord: { lon: -0.1276, lat: 51.5074 },
      weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
      base: 'stations',
      main: {
        temp: 22,
        feels_like: 24,
        temp_min: 20,
        temp_max: 25,
        pressure: 1013,
        humidity: 65
      },
      visibility: 10000,
      wind: { speed: 3.5, deg: 230 },
      clouds: { all: 0 },
      dt: Math.floor(Date.now() / 1000),
      sys: {
        country: 'GB',
        sunrise: Math.floor(Date.now() / 1000) - 3600,
        sunset: Math.floor(Date.now() / 1000) + 3600
      },
      timezone: 0,
      id: 2643743,
      name: city
    };
    return mockWeather;
  }

  private getMockForecastData(city: string): ForecastResponse {
    const mockForecast = {
      list: Array.from({ length: 8 }, (_, i) => ({
        dt: Math.floor(Date.now() / 1000) + (i * 3600),
        main: {
          temp: 22 + Math.sin(i) * 5,
          feels_like: 24 + Math.sin(i) * 5,
          temp_min: 20 + Math.sin(i) * 3,
          temp_max: 25 + Math.sin(i) * 3,
          pressure: 1013,
          humidity: 65 + Math.sin(i) * 10
        },
        weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
        clouds: { all: 0 },
        wind: { speed: 3.5, deg: 230 },
        visibility: 10000,
        pop: 0,
        dt_txt: new Date(Date.now() + (i * 3600 * 1000)).toISOString()
      })),
      city: {
        id: 2643743,
        name: city,
        coord: { lat: 51.5074, lon: -0.1276 },
        country: 'GB',
        population: 8982000,
        timezone: 0,
        sunrise: Math.floor(Date.now() / 1000) - 3600,
        sunset: Math.floor(Date.now() / 1000) + 3600
      }
    };
    return mockForecast;
  }

  async getCurrentWeather(city: string): Promise<CurrentWeather> {
    if (!this.isApiKeyValid()) {
      console.warn('Using mock weather data. Please add a valid OpenWeatherMap API key.');
      return this.getMockWeatherData(city);
    }

    try {
      // For Indian cities, add country code to ensure correct location
      const indianCities = ['New Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Patna', 'Vadodara', 'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Noida', 'Ranchi', 'Howrah', 'Coimbatore', 'Raipur', 'Jabalpur', 'Gwalior', 'Chandigarh', 'Tiruchirappalli', 'Mysore', 'Bhubaneswar', 'Kochi', 'Bhavnagar', 'Salem', 'Warangal', 'Guntur', 'Bhiwandi', 'Amravati', 'Nanded', 'Kolhapur', 'Sangli', 'Malegaon', 'Ulhasnagar', 'Jalgaon', 'Akola', 'Latur', 'Ahmadnagar', 'Dhule', 'Ichalkaranji', 'Parbhani', 'Jalna', 'Bhusawal', 'Panvel', 'Satara', 'Beed', 'Yavatmal', 'Kamptee', 'Gondia', 'Barshi', 'Achalpur', 'Osmanabad', 'Nandurbar', 'Wardha', 'Udgir', 'Aurangabad', 'Amalner', 'Akot', 'Pandharpur', 'Shirpur', 'Parli', 'Pathri', 'Sangamner', 'Shirur', 'Malkapur', 'Wani', 'Lonavla', 'Talegaon Dabhade', 'Anjangaon', 'Umred', 'Palghar', 'Shegaon', 'Ozar', 'Phaltan', 'Yevla', 'Alandi', 'Deolali', 'Zahirābād', 'Khopoli', 'Urun-Islampur', 'Perinthalmanna', 'Sangrur', 'Nakodar', 'Sultanpur Lodhi', 'Sunam', 'Dhuri', 'Barnala', 'Fazilka', 'Abohar', 'Muktsar', 'Moga', 'Bathinda', 'Faridkot', 'Firozpur', 'Gurdaspur', 'Kapurthala', 'Malerkotla', 'Mansa', 'Patiala', 'Rupnagar', 'Tarn Taran', 'Fatehgarh Sahib'];
      
      let searchQuery = city;
      if (indianCities.some(indianCity => city.toLowerCase().includes(indianCity.toLowerCase()))) {
        searchQuery = `${city},IN`;
      }
      
      const response = await axios.get(
        `${BASE_URL}/weather?q=${searchQuery}&appid=${API_KEY}&units=metric`
      );
      return response.data;
    } catch (error) {
      console.warn('API request failed, using mock data:', error);
      return this.getMockWeatherData(city);
    }
  }

  async getForecast(city: string): Promise<ForecastResponse> {
    if (!this.isApiKeyValid()) {
      console.warn('Using mock forecast data. Please add a valid OpenWeatherMap API key.');
      return this.getMockForecastData(city);
    }

    try {
      // For Indian cities, add country code to ensure correct location
      const indianCities = ['New Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Patna', 'Vadodara', 'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Noida', 'Ranchi', 'Howrah', 'Coimbatore', 'Raipur', 'Jabalpur', 'Gwalior', 'Chandigarh', 'Tiruchirappalli', 'Mysore', 'Bhubaneswar', 'Kochi', 'Bhavnagar', 'Salem', 'Warangal', 'Guntur', 'Bhiwandi', 'Amravati', 'Nanded', 'Kolhapur', 'Sangli', 'Malegaon', 'Ulhasnagar', 'Jalgaon', 'Akola', 'Latur', 'Ahmadnagar', 'Dhule', 'Ichalkaranji', 'Parbhani', 'Jalna', 'Bhusawal', 'Panvel', 'Satara', 'Beed', 'Yavatmal', 'Kamptee', 'Gondia', 'Barshi', 'Achalpur', 'Osmanabad', 'Nandurbar', 'Wardha', 'Udgir', 'Aurangabad', 'Amalner', 'Akot', 'Pandharpur', 'Shirpur', 'Parli', 'Pathri', 'Sangamner', 'Shirur', 'Malkapur', 'Wani', 'Lonavla', 'Talegaon Dabhade', 'Anjangaon', 'Umred', 'Palghar', 'Shegaon', 'Ozar', 'Phaltan', 'Yevla', 'Alandi', 'Deolali', 'Zahirābād', 'Khopoli', 'Urun-Islampur', 'Perinthalmanna', 'Sangrur', 'Nakodar', 'Sultanpur Lodhi', 'Sunam', 'Dhuri', 'Barnala', 'Fazilka', 'Abohar', 'Muktsar', 'Moga', 'Bathinda', 'Faridkot', 'Firozpur', 'Gurdaspur', 'Kapurthala', 'Malerkotla', 'Mansa', 'Patiala', 'Rupnagar', 'Tarn Taran', 'Fatehgarh Sahib'];
      
      let searchQuery = city;
      if (indianCities.some(indianCity => city.toLowerCase().includes(indianCity.toLowerCase()))) {
        searchQuery = `${city},IN`;
      }
      
      const response = await axios.get(
        `${BASE_URL}/forecast?q=${searchQuery}&appid=${API_KEY}&units=metric`
      );
      return response.data;
    } catch (error) {
      console.warn('API request failed, using mock data:', error);
      return this.getMockForecastData(city);
    }
  }

  async getWeatherByCoords(lat: number, lon: number): Promise<CurrentWeather> {
    if (!this.isApiKeyValid()) {
      console.warn('Using mock weather data. Please add a valid OpenWeatherMap API key.');
      return this.getMockWeatherData('Current Location');
    }

    try {
      const response = await axios.get(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      return response.data;
    } catch (error) {
      console.warn('API request failed, using mock data:', error);
      return this.getMockWeatherData('Current Location');
    }
  }

  getWeatherCondition(weatherMain: string): 'sunny' | 'rainy' | 'cloudy' | 'clear' {
    switch (weatherMain.toLowerCase()) {
      case 'clear':
        return 'clear';
      case 'clouds':
        return 'cloudy';
      case 'rain':
      case 'drizzle':
      case 'thunderstorm':
        return 'rainy';
      case 'snow':
        return 'cloudy';
      default:
        return 'sunny';
    }
  }
}

export const weatherService = new WeatherService();