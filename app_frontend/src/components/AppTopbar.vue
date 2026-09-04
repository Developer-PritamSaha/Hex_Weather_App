<script setup>
import { ref } from 'vue'
import { useLayout } from "@/composables/useLayout";
import AppConfig from "./AppConfig.vue";
import { useToast } from 'primevue/usetoast';

const toast = useToast();

const showSuccess = () => {
    toast.add({ 
        severity: 'success', 
        summary: 'Data Updated', 
        detail: 'Weather data updated succesfully', 
        life: 3000 
    });
};

const { isDarkMode, toggleDarkMode } = useLayout();
const searchLocation = ref('')
const isLoading = ref(false)

const searchWeather = async () => {
    if (!searchLocation.value.trim()) return
    
    isLoading.value = true
    try {
      // TODO: Fetch weather data from backend using searchLocation.value
      console.log('Searching for:', searchLocation.value)
      // Example: const response = await fetch(`/api/weather?location=${searchLocation.value}`)
      setTimeout(() => {
        isLoading.value = false
      }, 1000)

      showSuccess()

    } catch (error) {
      console.error('Error searching weather:', error)
      isLoading.value = false
    }
  }

  const refreshData = async () => {
    isLoading.value = true
    try {
      // TODO: Fetch weather data from backend for current location
      console.log('Refreshing weather data...')
      // Example: const response = await fetch('/api/weather')
      setTimeout(() => {
        isLoading.value = false
      }, 1000)

      showSuccess()

    } catch (error) {
      console.error('Error refreshing weather:', error)
      isLoading.value = false
    }
  }
</script>

<template>
    <div class="controls-section">
            <div class="search-wrapper">
                <div class="search-input-group">
                    <input 
                        v-model="searchLocation" 
                        type="text" 
                        placeholder="Search location..."
                        class="search-input"
                        @keyup.enter="searchWeather"
                    />
                    <button @click="searchWeather" class="search-btn" title="Search">
                        <i class="pi pi-search"></i>
                    </button>
                    <button @click="refreshData" class="refresh-btn" :disabled="isLoading" title="Refresh">
                        <i class="pi pi-refresh" :class="{ 'spinning': isLoading }"></i>
                    </button>
                </div>
            </div>

            <div class="topbar-actions">
                <Button type="button" class="topbar-theme-button" @click="toggleDarkMode" text rounded>
                    <i :class="['pi ', 'pi ', { 'pi-moon': isDarkMode, 'pi-sun': !isDarkMode }]" />
                </Button>
                <div class="relative">
                    <Button
                        v-styleclass="{
                            selector: '@next',
                            enterFromClass: 'hidden',
                            enterActiveClass: 'animate-scalein',
                            leaveToClass: 'hidden',
                            leaveActiveClass: 'animate-fadeout',
                            hideOnOutsideClick: true,
                        }"
                        icon="pi pi-cog"
                        text
                        rounded
                        aria-label="Settings"
                    />
                    <AppConfig />
                </div>
            </div>
        </div>
</template>

<style scoped>
.controls-section {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
}

.search-wrapper {
    flex: 0 0 auto;
    max-width: 380px;
    width: 100%;
}

.search-input-group {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    width: 100%;
}

.search-input {
    flex: 1;
    padding: 0.5rem 0.875rem;
    border: 1px solid var(--p-surface-300);
    border-radius: 1.5rem;
    font-size: 0.875rem;
    background-color: var(--p-surface-0);
    color: var(--p-surface-950);
    transition: all 0.2s ease;
}

.p-dark .search-input {
    background-color: var(--p-surface-800);
    border-color: var(--p-surface-700);
    color: var(--p-surface-0);
}

.search-input:focus {
    outline: none;
    border-color: var(--p-primary-500);
    box-shadow: 0 0 0 2px rgba(var(--p-primary-500), 0.1);
}

.search-btn,
.refresh-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.25rem;
    height: 2.25rem;
    padding: 0;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.2s ease;
    background-color: var(--p-primary-500);
    color: white;
    font-size: 0.875rem;
    flex-shrink: 0;
}

.search-btn:hover,
.refresh-btn:hover {
    background-color: var(--p-primary-600);
    transform: scale(1.05);
}

.search-btn:active,
.refresh-btn:active {
    transform: scale(0.95);
}

.search-btn:disabled,
.refresh-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
}

.search-btn i,
.refresh-btn i {
    font-size: 0.875rem;
}

.spinning {
    animation: spin 1s linear infinite;
}

@keyframes spin {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}

.topbar-actions {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    flex-shrink: 0;
}

@media (max-width: 768px) {
    .controls-section {
        flex-direction: column;
        align-items: center;
    }

    .search-wrapper {
        width: 100%;
        max-width: 100%;
    }

    .topbar-actions {
        justify-content: center;
    }
}
</style>