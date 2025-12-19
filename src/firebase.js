import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAEmuyPqEdG5etHKdomRuROSCmZr-3ZQ-8",
  authDomain: "vcapture-468c7.firebaseapp.com",
  projectId: "vcapture-468c7",
  storageBucket: "vcapture-468c7.firebasestorage.app",
  messagingSenderId: "251930225260",
  appId: "1:251930225260:web:b3277637e4d73ec7d64649",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
