// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_apiKey,
  authDomain:import.meta.env.VITE_authDomain,
  projectId:import.meta.env.VITE_projectId,
  storageBucket:import.meta.env.VITE_storageBucket,
  messagingSenderId:import.meta.env.VITE_messagingSenderId,
  appId:import.meta.env.VITE_appId,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;

// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyCBT2eVZDFK_cBsvAHV_yXy0Cxz1RGcuEM",
//   authDomain: "the-dragon-news-893cf.firebaseapp.com",
//   projectId: "the-dragon-news-893cf",
//   storageBucket: "the-dragon-news-893cf.firebasestorage.app",
//   messagingSenderId: "866993677888",
//   appId: "1:866993677888:web:69fe4de97d9bdaf88ba1a5",
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// export default app;
