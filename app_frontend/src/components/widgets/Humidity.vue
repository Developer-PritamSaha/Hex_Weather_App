<script setup>
import { ref } from 'vue'

const humidity = ref(65)
const dewPoint = ref(18)
</script>

<template>
    <div class="layout-card stat-card">
        <div class="card-header">
            <h3 class="card-title">Humidity</h3>
            <i class="pi pi-filter-fill stat-icon"></i>
        </div>
        
        <div class="stat-value-large">{{ humidity }}%</div>
        
        <div class="progress-bar">
            <div class="progress-fill" :style="{ width: humidity + '%' }"></div>
        </div>
        
        <div class="stat-row">
            <span class="stat-label">Dew Point</span>
            <span class="stat-value">{{ dewPoint }}°C</span>
        </div>
    </div>
</template>

<style scoped>
.stat-card {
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
    color: #8472c5;
}

.stat-value-large {
    font-size: 2rem;
    font-weight: 700;
    color: var(--p-primary-600);
}

.p-dark .stat-value-large {
    color: var(--p-primary-400);
}

.progress-bar {
    height: 0.5rem;
    background-color: var(--p-surface-200);
    border-radius: 0.25rem;
    overflow: hidden;
}

.p-dark .progress-bar {
    background-color: var(--p-surface-700);
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--p-primary-500), var(--p-primary-400));
    border-radius: 0.25rem;
    transition: width 0.3s ease;
}

.stat-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.9rem;
    padding-top: 0.5rem;
    border-top: 1px solid var(--p-surface-200);
}

.p-dark .stat-row {
    border-top-color: var(--p-surface-700);
}

.stat-label {
    color: var(--p-surface-600);
}

.p-dark .stat-label {
    color: var(--p-surface-400);
}

.stat-value {
    font-weight: 600;
    color: var(--p-surface-900);
}

.p-dark .stat-value {
    color: var(--p-surface-0);
}
</style>