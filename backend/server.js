import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import {clerkMiddleware} from '@clerk/express'
import { connectDB } from './config/db.js';
import doctorRouter from './routes/doctorRouter.js';
import serviceRouter from './routes/serviceRouter.js';
import appointmentRouter from './routes/appointmentRouter.js';
import serviceAppointmentRouter from './routes/serviceAppointmentRouter.js';
const app = express();
const port  = 4000;

const allowdOrigins = [
    'http://localhost:5173' , 
     'https://medicare-frontend-8miz.onrender.com', // for client 
     
    'http://localhost:5174',
   ' https://medicare-admin-0my6.onrender.com',   // for admin
     
  'https://medicare.anuragkr.me']; // for domain name which i purchased for production

//middeware
app.use(cors(
    {
        origin: function(origin , callback) {
            if(!origin) return callback(null , true);
            if(allowdOrigins.includes(origin)){
                return callback(null , true);
            }
             return callback(new Error("Not allowed by CORS"));
        },
            credentials: true,
            methods: ['GET' , 'POST' , 'PUT' , 'DELETE'],
            allowedHeaders: ['Content-Type' , 'Authorization']
    }
));
app.use(clerkMiddleware());
app.use(express.json({limit: '20mb'}));
app.use(express.urlencoded({limit: '20mb', extended: true}));


//db
connectDB();

app.use("/api/doctors" , doctorRouter);
app.use("/api/services" , serviceRouter);
app.use("/api/appointments" , appointmentRouter)
app.use("/api/service-appointments" , serviceAppointmentRouter);

//routes
app.get('/' , (req , res) => {
    res.send("API IS WORKING");
});

app.listen(port , ()=> {
    console.log(`Server is running on http://localhost:${port}`);
    
})