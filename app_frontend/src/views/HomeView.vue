<template>
    <div class="layout-container">
        <AppTopbar />
        <div class="layout-grid">
            <div class="layout-main">
                <div class="layout-left">
                    <CurrentTempWidget />
                </div>
                <div class="layout-right">
                    <div class="layout-grid-row">
                        <UvIndexWidget />
                        <HumidityWidget />
                    </div>
                    <div class="layout-grid-row">
                        <AQIWidget />
                        <WindStatsWidget />
                    </div>
                </div>
            </div>
        </div>
        <AppFooter />
    </div>
</template>

<script setup>
  import { ref } from 'vue'
  import AppTopbar from "@/components/AppTopbar.vue";
  import AppFooter from "@/components/AppFooter.vue";
  import CurrentTempWidget from "@/components/widgets/CurrentTemp.vue";
  import UvIndexWidget from "@/components/widgets/UvIndex.vue";
  import HumidityWidget from "@/components/widgets/Humidity.vue";
  import AQIWidget from "@/components/widgets/AQI.vue";
  import WindStatsWidget from "@/components/widgets/WindStats.vue";
  
</script>

<style scoped>

.layout-grid {
    margin-top: 2rem;
}
</style>