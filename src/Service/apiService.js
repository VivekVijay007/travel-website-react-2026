import axiosService from "../api/axiosService";

//save bill called by  payment component when conform booking clicked

export const saveBillApi  = async (bookingData) =>{

   return await axiosService("POST","/Bill",bookingData)

}


//show booking api

// Get all bookings
export const getAllBookingsApi = async () => {
  return await axiosService("GET", "/Bill", "");
};

// Remove

// Remove booking
export const deleteBookingApi = async (id) => {
    return await axiosService("DELETE", `/Bill/${id}`, "");
};

 