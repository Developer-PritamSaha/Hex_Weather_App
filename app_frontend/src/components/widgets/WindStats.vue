<script setup>
import { ref } from 'vue'

const windSpeed = ref(12)
const windGust = ref(18)
const windDirection = ref('NW')
const windDegree = ref(199)
</script>

<template>
    <div class="layout-card stat-card wind-card">
        <div class="card-header">
            <h3 class="card-title">Wind</h3>
            <i class="pi pi-compass stat-icon"></i>
        </div>
        
        <div class="wind-display">
            <div class="wind-direction" :style="{ transform: `rotate(${windDegree}deg)` }">
                <i class="pi pi-arrow-up"></i>
            </div>
            <div class="wind-info">
                <div class="wind-main">
                    <span class="wind-speed">{{ windSpeed }}</span>
                    <span class="wind-unit">m/s</span>
                </div>
                <div class="wind-direction-text">{{ windDirection }}</div>
            </div>
        </div>
        
        <div class="wind-metrics">
            <div class="metric-row">
                <span class="metric-label">Wind Speed</span>
                <span class="metric-value">{{ windSpeed }} m/s</span>
            </div>
            <div class="metric-row">
                <span class="metric-label">Gust</span>
                <span class="metric-value">{{ windGust }} m/s</span>
            </div>
        </div>
    </div>
</template>

<style scoped>
.wind-card {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.card-title {
    margin: 0;
    font-size: 1rem;
    font-weight: 600;
    color: var(--p-surface-700);
}

.p-dark .card-title {
    color: var(--p-surface-200);
}

.stat-icon {
    font-size: 1.5rem;
    /* color: var(--p-primary-500); */
    color: #08a9e9;
}

.wind-display {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 1rem;
    background: linear-gradient(135deg, var(--p-primary-50) 0%, var(--p-surface-50) 100%);
    border-radius: 0.5rem;
}

.p-dark .wind-display {
    background: linear-gradient(135deg, color-mix(in srgb, var(--p-primary-500), transparent 90%) 0%, var(--p-surface-800) 100%);
}

.wind-direction {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background-color: var(--p-primary-500);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    transition: transform 0.3s ease;
    flex-shrink: 0;
}

.wind-info {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.wind-main {
    display: flex;
    align-items: flex-start;
    gap: 0.25rem;
}

.wind-speed {
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--p-primary-600);
}

.p-dark .wind-speed {
    color: var(--p-primary-400);
}

.wind-unit {
    font-size: 0.9rem;
    color: var(--p-surface-600);
    margin-top: 0.25rem;
}

.p-dark .wind-unit {
    color: var(--p-surface-400);
}

.wind-direction-text {
    font-size: 0.9rem;
    color: var(--p-surface-600);
    font-weight: 500;
}

.p-dark .wind-direction-text {
    color: var(--p-surface-400);
}

.wind-metrics {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.metric-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem;
    background-color: var(--p-surface-50);
    border-radius: 0.5rem;
    font-size: 0.9rem;
}

.p-dark .metric-row {
    background-color: var(--p-surface-800);
}

.metric-label {
    color: var(--p-surface-600);
    font-weight: 500;
}

.p-dark .metric-label {
    color: var(--p-surface-400);
}

.metric-value {
    font-weight: 600;
    color: var(--p-surface-900);
}

.p-dark .metric-value {
    color: var(--p-surface-0);
}
</style>