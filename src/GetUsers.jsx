import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

const GetUsers = () => {
  const [studentDetails, setStudentDetails] = useState([]);
 
  const navigate = useNavigate();
  const fetchStudentDetails = async () => {
    try {
      const res = await axios.get(`https://kec-backend-code.onrender.com/api/getallstudents`);
      setStudentDetails(res.data.allStudentDetails);
      toast.success("student details fetch successfully..");
    } catch (err) {
      toast.error("Error to fetch student Details");
    }
  };

  const deleteUser = async (id) => {
    try {
      const res = await axios.delete(
        `https://kec-backend-code.onrender.com/api/deletestudent/${id}`
      );
      toast.success(res.data.message);
      fetchStudentDetails();
    } catch (err) {
      toast.error(err);
    }
  };

  const EditStudentDetails = (id) => {
    navigate(`/edit-student/${id}`);
  };

  useEffect(() => {
    fetchStudentDetails();
  }, []);

  return (

    
    <div className="student-Details-container">

      <table className="table my-5">
        <thead>
          <tr>
            <th className="bg-success-subtle border  border-success">
              {" "}
              Created Date
            </th>
            <th className="bg-success-subtle border  border-success">Name</th>
            <th className="bg-success-subtle border  border-success">
              {" "}
              Gender
            </th>
            <th className="bg-success-subtle border  border-success"> Phone</th>
            <th className="bg-success-subtle border  border-success"> Email</th>
            <th className="bg-success-subtle border  border-success">
              {" "}
              Branch
            </th>
            <th className="bg-success-subtle border  border-success">
              {" "}
              RollNo
            </th>
            <th className="bg-success-subtle border  border-success">
              {" "}
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {studentDetails.length > 0 ? (
            studentDetails.map((std, ind) => (
              <tr key={ind}>
                <td className="border  border-success">{std.createdAt}</td>
                <td className="border  border-success">{std.name}</td>
                <td className="border  border-success">{std.gender}</td>
                <td className="border  border-success">{std.phone}</td>
                <td className="border  border-success">{std.email}</td>
                <td className="border  border-success">{std.branch}</td>
                <td className="border  border-success">{std.rollNo}</td>
                <td className="border  border-success">
                  <button
                    className="btn btn-warning mx-2"
                    onClick={() => EditStudentDetails(std._id)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => deleteUser(std._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              {" "}
              <td className="text-center" colSpan="8">
                Student Details Not Found
              </td>{" "}
            </tr>
          )}
        </tbody>
      </table>
      <ToastContainer />
    </div>
  );
};

export default GetUsers;
