import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://travelwebsiteserver-1.onrender.com",
    timeout: 10000
})

//global error handling
axiosInstance.interceptors.response.use(
    (response) => {
        console.log("API Response received")
        return response
    },
    (error) => {
        if (error.response) {
            const status = error.response.status
            if (status === 401) {
                console.log("Unauthorized access")
            } else if (status === 404) {
                console.log("API or resourse not found")
            } else if (status === 500) {
                console.log("Server Error")

            }else{
                console.log("HTTP Error ", status);
                
            }
        }else if(error.request){
            console.log("No response from server");
            

        }else{
            console.log("Error",error.message)
        }
        return Promise.reject(error)
    }
)

export default axiosInstance