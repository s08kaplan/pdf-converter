import cors from "cors";

const corsOptions = {
  origin:[
    "http://localhost:3000",
    "http://0.0.0.0:5000",
    "http://127.0.0.1:3000",
    "http://localhost:3000/pdf-converter/index.html",
    "https://pdf-converter-ndhd.onrender.com"
  ],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true,
};

export const corsHandler = () => {
    return cors(corsOptions)
}