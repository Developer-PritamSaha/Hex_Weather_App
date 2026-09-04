import { createApp } from 'vue';
import { createPinia } from 'pinia';
import router from '@/router';
import App from '@/App.vue';
import '@/style.css';
import PrimeVue from "primevue/config";
import ToastService from 'primevue/toastservice';
import Aura from "@primeuix/themes/aura";

const pinia = createPinia()
const app = createApp(App)
app.use(router)
app.use(pinia)

app.use(PrimeVue, {
	theme: {
		preset: Aura,
		options: {
			darkModeSelector: ".p-dark",
		}
	},
});

app.use(ToastService);

app.mount('#app')

