import axios from 'axios';
import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const API_BASE = "https://medicare-backend-d4w7.onrender.com";
const VerifyPaymentPage = () => {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() =>{
        let cancelled = false;
        const verifyPayment = async () => {
            const params = new URLSearchParams(location.search || "");
            const sessionId = params.get('session_id');
             if(location.pathname === '/appointment/cancel'){
                navigate('/appointments?payment_status=Cancelled', { replace: true });
                return;
             }
              if(!sessionId) {
                 if(!cancelled) {
                    navigate('/appointments?payment_status=Failed', { replace: true });
                    return;
                 }
              }
               try {
                  // extra barkent ka dhayan rakho pending aaya tha confiermation me
                  const res = await axios.get(`${API_BASE}/api/appointments/confirm` , {
                    params: { session_id: sessionId },
                     timeout: 15000,
                  });
                    if(cancelled) return;
                    if(res?.data?.success) {
                        navigate('/appointments?payment_status=Success', { replace: true });
                    }else{
                        navigate('/appointments?payment_status=Failed', { replace: true });
                    }
               } catch (error) {
                    console.error('Error verifying payment:', error);   
                    if(!cancelled) {
                        navigate('/appointments?payment_status=Failed', { replace: true });
                    }

               }
        };
        verifyPayment();
         return () => {
            cancelled = true;
         }
    }, [location, navigate]);

  return null;
}

export default VerifyPaymentPage