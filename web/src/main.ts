import { createApp } from "vue";
import App from "./App.vue";
import { creerRouteur } from "./routeur";
import "./theme.css";

createApp(App).use(creerRouteur()).mount("#app");
