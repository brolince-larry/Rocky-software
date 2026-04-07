import axios from 'axios';
const api =axios.create({
    baseURL: "https://api.rockysoftwares.ewangansinyaticbo.co.ke/api",
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    }
});
export const ContactService ={
    send: (data) => api.post("/contact/send", data),
};