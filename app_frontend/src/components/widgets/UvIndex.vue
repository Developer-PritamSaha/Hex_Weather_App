<script setup>
import { ref, computed } from 'vue'

const uvIndex = ref(2)

const uvLevel = computed(() => {
    if (uvIndex.value < 3) return { label: 'Low', color: '#10B981', severity: 1 }
    if (uvIndex.value < 6) return { label: 'Moderate', color: '#F59E0B', severity: 2 }
    if (uvIndex.value < 8) return { label: 'High', color: '#EF4444', severity: 3 }
    return { label: 'Very High', color: '#DC2626', severity: 4 }
})
</script>

<template>
    <div class="layout-card stat-card uv-card">
        <div class="card-header">
            <h3 class="card-title">UV Index</h3>
            <i class="pi pi-sun stat-icon"></i>
        </div>
        
        <div class="uv-display">
            <div class="uv-circle" :style="{ borderColor: uvLevel.color }">
                <span class="uv-value">{{ uvIndex }}</span>
            </div>
            <div class="uv-info">
                <div class="uv-level" :style="{ color: uvLevel.color }">{{ uvLevel.label }}</div>
                <div vif="uvIndex > 3" class="uv-recommendation">Apply sunscreen</div>
            </div>
        </div>
        
        <div class="uv-scale">
            <div class="scale-bar">
                <div class="scale-fill" :style="{ width: (uvIndex / 11) * 100 + '%', backgroundColor: uvLevel.color }"></div>
            </div>
            <div class="scale-labels">
                <span>0</span>
                <span>11+</span>
            </div>
        </div>
    </div>
</template>

<style scoped>
.uv-card {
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
    color: #F59E0B;
}

.uv-display {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.uv-circle {
    width: 70px;
    height: 70px;
    border-radius: 50%;
    border: 3px solid;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.uv-value {
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--p-primary-600);
}

.p-dark .uv-value {
    color: var(--p-primary-300);
}

.uv-info {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.uv-level {
    font-size: 1rem;
    font-weight: 600;
}

.uv-recommendation {
    font-size: 0.8rem;
    color: var(--p-surface-500);
}

.uv-scale {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.scale-bar {
    height: 0.5rem;
    background: linear-gradient(90deg, #10B981 0%, #F59E0B 50%, #DC2626 100%);
    border-radius: 0.25rem;
    overflow: hidden;
}

.scale-fill {
    height: 100%;
    transition: width 0.3s ease;
}

.scale-labels {
    display: flex;
    justify-content: space-between;
    font-size: 0.75rem;
    color: var(--p-surface-500);
}
</style>