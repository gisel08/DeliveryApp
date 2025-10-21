import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // Importa el módulo de Firestore

// Tu configuración de Firebase (NO TOCAR)
const firebaseConfig = {
  apiKey: "AIzaSyA3h-b9Cr2grkwQn1k7L78jYlaww63n0DA",
  authDomain: "pasteleriaecommerce.firebaseapp.com",
  projectId: "pasteleriaecommerce",
  storageBucket: "pasteleriaecommerce.firebasestorage.app",
  messagingSenderId: "870572101599",
  appId: "1:870572101599:web:2b45a20c9863bad1ef7e6a",
  measurementId: "G-ZMW7Q6N1XY"
};

// Inicializar la App de Firebase
const app = initializeApp(firebaseConfig);

// Inicializar y Exportar los servicios
export const auth = getAuth(app); // Necesario para el registro/login
export const db = getFirestore(app); // Necesario para guardar datos en la base de datos

// Opcional: Exportar Analytics
const analytics = getAnalytics(app);

export default app;
