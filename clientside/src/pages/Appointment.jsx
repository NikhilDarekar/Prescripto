// import React, { useContext, useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { AppContext } from "../context/AppContext";
// import { assets } from "../assets/assets";
// import RelatedDoctors from "../components/RelatedDoctors";
// import { toast } from "react-toastify";
// import axios from "axios";




// const bookAppointment = async (req, res) => {
//   try {
//     const { userId, docId, slotDate, slotTime } = req.body;

//     // 🔴 safety checks
//     if (!userId) {
//       return res.json({
//         success: false,
//         message: "User not authenticated",
//       });
//     }

//     if (!docId || !slotDate || !slotTime) {
//       return res.json({
//         success: false,
//         message: "Missing appointment details",
//       });
//     }

//     const docData = await doctorModel
//       .findById(docId)
//       .select("-password");

//     if (!docData) {
//       return res.json({
//         success: false,
//         message: "Doctor not found",
//       });
//     }

//     if (!docData.available) {
//       return res.json({
//         success: false,
//         message: "Doctor not available",
//       });
//     }

//     let slots_booked = docData.slots_booked || {};

//     // check slot
//     if (
//       slots_booked[slotDate]?.includes(slotTime)
//     ) {
//       return res.json({
//         success: false,
//         message: "Slot not available",
//       });
//     }

//     // initialize date if not exists
//     if (!slots_booked[slotDate]) {
//       slots_booked[slotDate] = [];
//     }

//     slots_booked[slotDate].push(slotTime);

//     const userData = await userModel
//       .findById(userId)
//       .select("-password");

//     if (!userData) {
//       return res.json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     delete docData.slots_booked;

//     const appointmentData = {
//       userId,
//       docId,
//       userData,
//       docData,
//       amount: docData.fees,
//       slotTime,
//       slotDate,
//       date: Date.now(),
//     };

//     await new appointmentModel(
//       appointmentData
//     ).save();

//     await doctorModel.findByIdAndUpdate(
//       docId,
//       { slots_booked }
//     );

//     res.json({
//       success: true,
//       message: "Appointment Booked",
//     });

//   } catch (error) {
//     console.log(error);
//     res.json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// export default bookAppointment;

// // const Appointment = () => {
// //   const { docId } = useParams();
// //   const { doctors, currencySymbol, backendUrl, token, getDoctorsData } =
// //     useContext(AppContext);
// //   const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

// //   const navigate = useNavigate();

// //   const [docInfo, setDocInfo] = useState(null);
// //   const [docSlots, setDocSlots] = useState([]);
// //   const [slotIndex, setSlotIndex] = useState(0);
// //   const [slotTime, setSlotTime] = useState("");

// //   const fetchDocInfo = async () => {
// //     const docInfo = doctors.find((doc) => doc._id === docId);
// //     setDocInfo(docInfo);
// //   };

// //   const getAvailableSlots = async () => {
// //     setDocSlots([]);

// //     // getting current date
// //     let today = new Date();

// //     for (let i = 0; i < 7; i++) {
// //       // getting date with index
// //       let currentDate = new Date(today);
// //       currentDate.setDate(today.getDate() + i);

// //       // setting end time of the date with index
// //       let endTime = new Date();
// //       endTime.setDate(today.getDate() + i);
// //       endTime.setHours(21, 0, 0, 0);

// //       // setting hours
// //       if (today.getDate() === currentDate.getDate()) {
// //         currentDate.setHours(
// //           currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
// //         );
// //         currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
// //       } else {
// //         currentDate.setHours(10);
// //         currentDate.setMinutes(0);
// //       }

// //       let timeSlots = [];

// //       while (currentDate < endTime) {
// //         let formattedTime = currentDate.toLocaleTimeString([], {
// //           hour: "2-digit",
// //           minute: "2-digit",
// //         });

// //         let day = currentDate.getDate();
// //         let month = currentDate.getMonth() + 1;
// //         let year = currentDate.getFullYear();

// //         const slotDate = day + "_" + month + "_" + year;
// //         const slotTime = formattedTime;

// //         // const isSlotAvailable =
// //         //   docInfo.slots_booked[slotDate] &&
// //         //   docInfo.slots_booked[slotDate].includes(slotTime)
// //         //     ? false
// //         //     : true;

// //         const isSlotAvailable =
// //           docInfo?.slots_booked?.[slotDate] &&
// //           docInfo.slots_booked[slotDate].includes(slotTime)
// //           ? false
// //         : true;

// //         if (isSlotAvailable) {
// //           // add slot to array
// //           timeSlots.push({
// //             datetime: new Date(currentDate),
// //             time: formattedTime,
// //           });
// //         }

// //         // Increment current time by 30 minutes
// //         currentDate.setMinutes(currentDate.getMinutes() + 30);
// //       }

// //       setDocSlots((prev) => [...prev, timeSlots]);
// //     }
// //   };

// //   const bookAppointment = async () => {
// //     if (!token) {
// //       toast.warn("Login to book appointment");
// //       return navigate("/login");
// //     }

// //     try {
// //       const date = docSlots[slotIndex][0].datetime;

// //       let day = date.getDate();
// //       let month = date.getMonth() + 1;
// //       let year = date.getFullYear();

// //       const slotDate = day + "_" + month + "_" + year;

// //       const { data } = await axios.post(
// //         backendUrl + "/api/user/book-appointment",
// //         { docId, slotDate, slotTime },
// //         { headers: { token } }
// //       );
// //       if (data.success) {
// //         toast.success(data.message);
// //         getDoctorsData();
// //         navigate("/my-appointments");
// //       } else {
// //         toast.error(data.message);
// //       }
// //     } catch (error) {
// //       console.log(error);
// //       toast.error(error.message);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchDocInfo();
// //   }, [doctors, docId]);

// //   useEffect(() => {
// //     getAvailableSlots();
// //   }, [docInfo]);

// //   useEffect(() => {
// //     console.log(docSlots);
// //   }, [docSlots]);

// //   return (
// //     docInfo && (
// //       <div>
// //         {/* -------------------- Doctor Details -------------------- */}
// //         <div className="flex flex-col sm:flex-row gap-4">
// //           <div>
// //             <img
// //               className="bg-primary w-full sm:max-w-72 rounded-lg"
// //               src={docInfo.image}
// //               alt=""
// //             />
// //           </div>

// //           <div className="flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0">
// //             {/* -------------------- Doc Info : name, degree, experience -------------------- */}
// //             <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
// //               {docInfo.name}
// //               <img className="w-5" src={assets.verified_icon} alt="" />
// //             </p>
// //             <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
// //               <p>
// //                 {docInfo.degree} - {docInfo.speciality}
// //               </p>
// //               <button className="py-0.5 px-2 border text-xs rounded-full">
// //                 {docInfo.experience}
// //               </button>
// //             </div>

// //             {/* -------------------- Doctor About -------------------- */}
// //             <div>
// //               <p className="flex items-center gap-1 text-sm font-medium text-gray-600 mt-3">
// //                 About <img src={assets.info_icon} alt="" />
// //               </p>
// //               <p className="text-sm text-gray-500 max-w-[700px] mt-1">
// //                 {docInfo.about}
// //               </p>
// //             </div>
// //             <p className="text-gray-500 font-medium mt-4">
// //               Appointment fee:{" "}
// //               <span className="text-gray-600">
// //                 {currencySymbol}
// //                 {docInfo.fees}
// //               </span>
// //             </p>
// //           </div>
// //         </div>

// //         {/* -------------------- Booking Slots -------------------- */}
// //         <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
// //           <p>Booking slots</p>
// //           <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
// //             {docSlots.length &&
// //               docSlots.map((item, index) => (
// //                 <div
// //                   onClick={() => setSlotIndex(index)}
// //                   className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
// //                     slotIndex === index
// //                       ? "bg-primary text-white"
// //                       : "border border-gray-200"
// //                   }`}
// //                   key={index}
// //                 >
// //                   <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
// //                   <p>{item[0] && item[0].datetime.getDate()}</p>
// //                 </div>
// //               ))}
// //           </div>

// //           <div className="flex items-center gap-3 w-full overflow-x-scroll mt-4">
// //             {docSlots.length &&
// //               docSlots[slotIndex].map((item, index) => (
// //                 <p
// //                   onClick={() => setSlotTime(item.time)}
// //                   className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${
// //                     item.time === slotTime
// //                       ? "bg-primary text-white"
// //                       : "text-gray-400 border border-gray-300"
// //                   }`}
// //                   key={index}
// //                 >
// //                   {item.time.toLowerCase()}
// //                 </p>
// //               ))}
// //           </div>
// //           <button
// //             onClick={bookAppointment}
// //             className="bg-primary text-white text-sm font-light px-14 py-3 rounded-full my-6"
// //           >
// //             Book an appointment
// //           </button>
// //         </div>

// //         {/* -------------------- Listing Related Doctors -------------------- */}
// //         <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
// //       </div>
// //     )
// //   );
// // };

// // export default Appointment;
import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import RelatedDoctors from "../components/RelatedDoctors";
import { toast } from "react-toastify";
import axios from "axios";

const Appointment = () => {

  const { docId } = useParams();

  const {
    doctors,
    currencySymbol,
    backendUrl,
    token,
    getDoctorsData,
  } = useContext(AppContext);

  const navigate = useNavigate();

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  // =========================
  // GET DOCTOR INFO
  // =========================
  useEffect(() => {

    const found = doctors.find((doc) => doc._id === docId);

    setDocInfo(found);

  }, [doctors, docId]);

  // =========================
  // GENERATE SLOTS
  // =========================
  useEffect(() => {

    if (!docInfo) return;

    const getSlots = () => {

      let today = new Date();

      let slots = [];

      for (let i = 0; i < 7; i++) {

        let currentDate = new Date(today);

        currentDate.setDate(today.getDate() + i);

        let endTime = new Date();

        endTime.setDate(today.getDate() + i);

        endTime.setHours(21, 0, 0, 0);

        if (today.getDate() === currentDate.getDate()) {

          currentDate.setHours(
            currentDate.getHours() > 10
              ? currentDate.getHours() + 1
              : 10
          );

          currentDate.setMinutes(
            currentDate.getMinutes() > 30 ? 30 : 0
          );

        } else {

          currentDate.setHours(10);

          currentDate.setMinutes(0);
        }

        let timeSlots = [];

        while (currentDate < endTime) {

          let formattedTime = currentDate.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });

          let day = currentDate.getDate();

          let month = currentDate.getMonth() + 1;

          let year = currentDate.getFullYear();

          const slotDate = `${day}_${month}_${year}`;

          const isBooked =
            docInfo?.slots_booked?.[slotDate]?.includes(
              formattedTime
            );

          if (!isBooked) {

            timeSlots.push({
              datetime: new Date(currentDate),
              time: formattedTime,
            });
          }

          currentDate.setMinutes(
            currentDate.getMinutes() + 30
          );
        }

        slots.push(timeSlots);
      }

      setDocSlots(slots);
    };

    getSlots();

  }, [docInfo]);

  // =========================
  // BOOK APPOINTMENT
  // =========================
  const bookAppointment = async () => {

    try {

      if (!token) {

        toast.warn("Login to book appointment");

        return navigate("/login");
      }

      if (!slotTime) {

        toast.warn("Please select a time slot");

        return;
      }

      const date = docSlots[slotIndex][0].datetime;

      const slotDate = `${date.getDate()}_${
        date.getMonth() + 1
      }_${date.getFullYear()}`;

      console.log("TOKEN:", token);

      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        {
          docId,
          slotDate,
          slotTime,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("BOOKING RESPONSE:", data);

      if (data.success) {

        toast.success(data.message);

        getDoctorsData();

        navigate("/my-appointments");

      } else {

        toast.error(data.message);
      }

    } catch (error) {

      console.log("BOOKING ERROR:", error);

      toast.error(error.message);
    }
  };

  // =========================
  // UI
  // =========================
  return (
    docInfo && (
      <div>

        {/* Doctor Info */}
        <div className="flex flex-col sm:flex-row gap-4">

          <img
            src={docInfo.image}
            className="w-72 rounded-lg"
            alt=""
          />

          <div className="border p-6 rounded-lg flex-1">

            <h2 className="text-2xl font-medium">
              {docInfo.name}
            </h2>

            <p className="text-gray-500">
              {docInfo.degree} - {docInfo.speciality}
            </p>

            <p className="mt-3 text-gray-600">
              {docInfo.about}
            </p>

            <p className="mt-4 font-medium">
              Fee: {currencySymbol}
              {docInfo.fees}
            </p>

          </div>
        </div>

        {/* Slots */}
        <div className="mt-6">

          <h3 className="font-medium">
            Booking Slots
          </h3>

          <div className="flex gap-3 overflow-x-scroll mt-3">

            {docSlots.map((item, index) => (

              <div
                key={index}
                onClick={() => setSlotIndex(index)}
                className={`p-4 rounded-full cursor-pointer ${
                  slotIndex === index
                    ? "bg-blue-500 text-white"
                    : "border"
                }`}
              >

                <p>
                  {item[0] &&
                    daysOfWeek[
                      item[0].datetime.getDay()
                    ]}
                </p>

                <p>
                  {item[0]?.datetime.getDate()}
                </p>

              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-4 overflow-x-scroll">

            {docSlots[slotIndex]?.map((item, index) => (

              <p
                key={index}
                onClick={() => setSlotTime(item.time)}
                className={`px-4 py-2 border rounded-full cursor-pointer ${
                  slotTime === item.time
                    ? "bg-blue-500 text-white"
                    : ""
                }`}
              >
                {item.time}
              </p>
            ))}
          </div>

          {/* BUTTON */}
          <button
            onClick={bookAppointment}
            className="bg-blue-600 text-white px-8 py-3 rounded-full mt-6"
          >
            Book Appointment
          </button>
        </div>

        {/* Related Doctors */}
        <RelatedDoctors
          docId={docId}
          speciality={docInfo.speciality}
        />

      </div>
    )
  );
};

export default Appointment;