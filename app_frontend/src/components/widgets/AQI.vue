<script setup>
import { ref, computed } from 'vue'

const aqi = ref(72)
const aqiCategory = ref('Moderate')

const aqiInfo = computed(() => {
    if (aqi.value <= 50) return { category: 'Good', color: '#10B981', icon: 'pi-check-circle' }
    if (aqi.value <= 100) return { category: 'Moderate', color: '#F59E0B', icon: 'pi-exclamation-circle' }
    if (aqi.value <= 150) return { category: 'Unhealthy for Sensitive Groups', color: '#F97316', icon: 'pi-exclamation-circle' }
    if (aqi.value <= 200) return { category: 'Unhealthy', color: '#EF4444', icon: 'pi-x-circle' }
    return { category: 'Hazardous', color: '#DC2626', icon: 'pi-x-circle' }
})
</script>

<template>
    <div class="layout-card stat-card aqi-card">
        <div class="card-header">
            <h3 class="card-title">Air Quality</h3>
            <i class="pi pi-heart-fill stat-icon"></i>
        </div>
        
        <div class="aqi-display">
            <div class="aqi-value" :style="{ color: aqiInfo.color }">{{ aqi }}</div>
            <div class="aqi-category" :style="{ color: aqiInfo.color }">{{ aqiInfo.category }}</div>
        </div>
        
        <div class="aqi-metrics">
            <div class="metric-item">
                <span class="metric-label">PM2.5</span>
                <span class="metric-value">45 µg/m³</span>
            </div>
            <div class="metric-item">
                <span class="metric-label">PM10</span>
                <span class="metric-value">62 µg/m³</span>
            </div>
        </div>
    </div>
</template>

<style scoped>
.aqi-card {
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
    color: #d33317e8;
}

.aqi-display {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem;
    background-color: var(--p-surface-50);
    border-radius: 0.5rem;
}

.p-dark .aqi-display {
    background-color: var(--p-surface-800);
}

.aqi-value {
    font-size: 2.5rem;
    font-weight: 700;
}

.aqi-category {
    font-size: 0.95rem;
    font-weight: 600;
}

.aqi-metrics {
    display: flex;
    gap: 1rem;
}

.metric-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.75rem;
    background-color: var(--p-surface-50);
    border-radius: 0.5rem;
    border-left: 3px solid var(--p-primary-500);
}

.p-dark .metric-item {
    background-color: var(--p-surface-800);
}

.metric-label {
    font-size: 0.75rem;
    color: var(--p-surface-600);
    font-weight: 500;
}

.p-dark .metric-label {
    color: var(--p-surface-400);
}

.metric-value {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--p-surface-900);
}

.p-dark .metric-value {
    color: var(--p-surface-0);
}
</style>