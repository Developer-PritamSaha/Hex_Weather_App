<script setup>
import { ref, computed } from 'vue'

// Icons Imports
import clearSkySunIcon from '@/assets/images/WeatherState/icons8-sun-100.png'
import normalIcon from '@/assets/images/WeatherState/icons8-climate-care-100.png'


const temperature = ref(28)
const weatherCondition = ref('Partly Cloudy')
const weatherCondId = ref(800)
const location = ref('San Francisco, CA')
const feelsLike = ref(26)
const dt = ref(1780378886)

// 1. OpenWeather gives you seconds, but JavaScript Dates need milliseconds.
// Multiply by 1000 to convert it.
const weatherDate = new Date(dt.value * 1000); 

// 2. Extract hours and minutes from the date object
const hours = weatherDate.getHours();
const minutes = weatherDate.getMinutes();

// 3. Create your readable "HH:mm" time string
const currentTime = ref(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`) // e.g., "09:32"

// 4. Calculate Total Minutes for Logic
// Range is 0 to 1439 (23*60 + 59)
// Range match: time >= "09:00" && time <= "17:00" (Daylight hours)
const totalMinutes = (hours * 60) + minutes;


const weatherState = computed(() => {
    if (weatherCondId.value === 800 && totalMinutes >= 360 && totalMinutes <= 1080 ) return { label: 'Clear Sky', icon_link: clearSkySunIcon }
    // if (uvIndex.value < 6) return { label: 'Moderate', color: '#F59E0B', severity: 2 }
    // if (uvIndex.value < 8) return { label: 'High', color: '#EF4444', severity: 3 }
    return { label: 'Normal', icon_link: normalIcon }
})
</script>

<template>
    <div class="layout-card weather-card current-temp-card">
        <div class="weather-header">
            <h2 class="weather-title">{{ location }}</h2>
            <div class="current-time">
                {{ currentTime }}
            </div>
            <p class="weather-condition">{{ weatherCondition }}</p>
        </div>
        
        <div class="temp-display">
            <div class="temperature">
                <span class="temp-value">{{ temperature }}</span>
                <span class="temp-unit">°C</span>
            </div>
            <div class="weather-icon">
                 <img :src="weatherState.icon_link" height="100px" width="100px" alt="Weather Status">
            </div>
        </div>
        
        <div class="feels-like">
            <span class="label">Feels like</span>
            <span class="value">{{ feelsLike }}°C</span>
        </div>
    </div>
</template>

<style scoped>
.current-temp-card {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: linear-gradient(135deg, var(--p-primary-900) 20%, var(--p-surface-400) 100%);
    color: white;
    padding: 2rem;
    border-color: 2px solid var(--p-surface-200);
    border-radius: 0.5rem;
}

.p-dark .current-temp-card {
    border-color: var(--p-surface-700);
}

.weather-header {
    margin-bottom: 1.5rem;
}

.weather-title {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 600;
    opacity: 0.95;
}

.weather-condition {
    margin: 0.9rem 0 0 0;
    font-size: 0.95rem;
    opacity: 0.85;
}

.current-time{
    margin: 0.6rem 0 0 0;
    font-size: 1.5rem;
    opacity: 0.9;
}

.temp-display {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 2rem;
    flex: 1;
}

.temperature {
    display: flex;
    align-items: flex-start;
    gap: 0.25rem;
}

.temp-value {
    font-size: 3.5rem;
    font-weight: 700;
    line-height: 1;
}

.temp-unit {
    font-size: 1.5rem;
    margin-top: 0.5rem;
    opacity: 0.9;
}

.weather-icon {
    display: flex;
    padding-left: 0.8rem;
}

.feels-like {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(255, 255, 255, 0.1);
    padding: 0.75rem 1rem;
    border-radius: 0.5rem;
    backdrop-filter: blur(10px);
}

.feels-like .label {
    font-size: 0.9rem;
    opacity: 0.9;
}

.feels-like .value {
    font-weight: 600;
    font-size: 1rem;
}
</style>