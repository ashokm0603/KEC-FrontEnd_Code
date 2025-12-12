import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

const EditDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [studentDetails, setStudentDetails] = useState([]);

  const getStudent = async () => {
    try {
      const res = await axios.get(`https://kec-backend-code.onrender.com/api/getstudent/${id}`);
      setStudentDetails(res.data.studentDetails);
    } catch (err) {
      toast.error("Student Not Found");
    }
  };

  useEffect(() => {
    getStudent();
  }, []);

  const handleEdit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.put(
        `https://kec-backend-code.onrender.com/api/updatestudent/${id}`,
        studentDetails
      );
      toast.success(res.data.message);

      setTimeout(() => {
        navigate("/getusers");
      }, 1000);
    } catch (err) {
      toast.error("Error to Update Details");
    }
  };

  return (
    <div>
  
      <h1>Edit Student Details</h1>
      <form onSubmit={handleEdit}>
        <fieldset>
          <label htmlFor="">Name :</label>
          <input
            type="text"
            value={studentDetails.name}
            placeholder="Enter Name"
            onChange={(e) => {
              setStudentDetails({ ...studentDetails, name: e.target.value });
            }}
          />{" "}
          <br />
          <br />
          <label htmlFor="">Email :</label>
          <input
            type="email"
            value={studentDetails.email}
            placeholder="Enter email"
            onChange={(e) => {
              setStudentDetails({ ...studentDetails, email: e.target.value });
            }}
          />{" "}
          <br />
          <br />
          <label htmlFor="">Type :</label>
          <select
            value={studentDetails.type}
            onChange={(e) => {
              setStudentDetails({ ...studentDetails, type: e.target.value });
            }}
          >
            <option value="">--Choose Type---</option>
            <option value="Student">Student</option>
            <option value="Staff">Faculty</option>
          </select>
          <br />
          <br />
          <label htmlFor="">Phone No: </label>
          <input
            type="tel"
            value={studentDetails.phone}
            required
            placeholder="+91"
            onChange={(e) => {
              setStudentDetails({ ...studentDetails, phone: e.target.value });
            }}
            pattern="[5-9]{1}[0-9]{9}"
          />
          <br />
          <br />
          <label htmlFor="">Gender</label>
          <input
            type="radio"
            name="gender"
            value="Male"
            required
            onChange={(e) => {
              setStudentDetails({ ...studentDetails, gender: e.target.value });
            }}
          />
          Male
          <input
            type="radio"
            name="gender"
            value="Female"
            required
            onChange={(e) => {
              setStudentDetails({ ...studentDetails, gender: e.target.value });
            }}
          />
          Female
          <br />
          <br />
          <label htmlFor="">Branch :</label>
          <select
            value={studentDetails.branch}
            onChange={(e) => {
              setStudentDetails({ ...studentDetails, branch: e.target.value });
            }}
          >
            <option value="">--Choose Branch---</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="ISE">ISE</option>
            <option value="IT">IT</option>
            <option value="AIML">AIML</option>
            <option value="AIML & DS">AIML & DS</option>
            <option value="AIDS">AIDS</option>
          </select>
          <br />
          <br />
          <label htmlFor="">Roll Number : </label>
          <input
            type="text"
            value={studentDetails.rollNo}
            placeholder="23CSR..."
            required
            onChange={(e) => {
              setStudentDetails({ ...studentDetails, rollNo: e.target.value });
            }}
          />
          <button type="submit">Edit</button>
          <button type="reset" onClick={()=>{navigate("/")}} >Cancel</button>
        </fieldset>
      </form>

      <ToastContainer />
    </div>
  );
};

export default EditDetails;
