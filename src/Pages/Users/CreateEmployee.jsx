import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createEmployee } from "../../redux/action/user";
import {
  Divider,
  Dialog,
  DialogContent,
  DialogTitle,
  Slide,
  DialogActions,
  TextField,
} from "@mui/material";
import { PiNotepad, PiXLight } from "react-icons/pi";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const CreateUser = ({ open, setOpen, scroll }) => {
  //////////////////////////////////////// VARIABLES /////////////////////////////////////
  const { isFetching } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const initialEmployeeState = {
    firstName: "",
    lastName: "",
    username: "",
    password: "",
    phone: "",
    email: "",
  };

  //////////////////////////////////////// STATES /////////////////////////////////////
  const [employeeData, setEmployeeData] = useState(initialEmployeeState);
  const [errors, setErrors] = useState({}); // <- NUEVO: errores por campo

  //////////////////////////////////////// FUNCTIONS /////////////////////////////////////
  const validate = () => {
    const e = {};
    if (!employeeData.firstName.trim()) e.firstName = "First name is required";
    if (!employeeData.lastName.trim()) e.lastName = "Last name is required";
    if (!employeeData.username.trim()) e.username = "User name is required";
    if (!employeeData.password.trim()) e.password = "Password is required";
    if (!employeeData.phone.trim()) e.phone = "Phone is required";
    // Email es opcional en tu UI, pero si se rellena, validamos formato:
    if (employeeData.email && !/\S+@\S+\.\S+/.test(employeeData.email)) {
      e.email = "Invalid email";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return; // <- SIN alert. Los errores se ven debajo del campo.

    dispatch(createEmployee(employeeData, setOpen));
    setEmployeeData(initialEmployeeState);
    setErrors({});
  };

  const handleChange = (field, value) => {
    setEmployeeData((prev) => ({ ...prev, [field]: value }));
    // limpiar el error de ese campo al escribir
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleClose = () => {
    setOpen(false);
    setEmployeeData(initialEmployeeState);
    setErrors({});
  };

  return (
    <div>
      <Dialog
        scroll={scroll}
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        fullWidth   // <- corregido (boolean). Antes era "sm"
        maxWidth="sm"
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle className="flex items-center justify-between">
          <div className="text-sky-400 font-primary">Add New Employee</div>
          <div className="cursor-pointer" onClick={handleClose}>
            <PiXLight className="text-[25px]" />
          </div>
        </DialogTitle>

        <DialogContent>
          <div className="flex flex-col gap-2 p-3 text-gray-500 font-primary">
            <div className="text-xl flex justify-start items-center gap-2 font-normal">
              <PiNotepad size={23} />
              <span>Employee Details</span>
            </div>
            <Divider />

            <table className="mt-4">
              <tbody>
                <tr>
                  <td className="pb-4 text-lg">First Name</td>
                  <td className="pb-4">
                    <TextField
                      size="small"
                      fullWidth
                      value={employeeData.firstName}
                      onChange={(e) => handleChange("firstName", e.target.value)}
                      error={!!errors.firstName}
                      helperText={errors.firstName}
                    />
                  </td>
                </tr>

                <tr>
                  <td className="pb-4 text-lg">Last Name</td>
                  <td className="pb-4">
                    <TextField
                      size="small"
                      fullWidth
                      value={employeeData.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      error={!!errors.lastName}
                      helperText={errors.lastName}
                    />
                  </td>
                </tr>

                <tr>
                  <td className="pb-4 text-lg">User Name</td>
                  <td className="pb-4">
                    <TextField
                      size="small"
                      fullWidth
                      value={employeeData.username}
                      onChange={(e) => handleChange("username", e.target.value)}
                      error={!!errors.username}
                      helperText={errors.username}
                    />
                  </td>
                </tr>

                <tr>
                  <td className="pb-4 text-lg">Email</td>
                  <td className="pb-4">
                    <TextField
                      size="small"
                      fullWidth
                      placeholder="Optional"
                      value={employeeData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      error={!!errors.email}
                      helperText={errors.email}
                    />
                  </td>
                </tr>

                <tr>
                  <td className="flex items-start pt-2 text-lg">Password</td>
                  <td className="pb-4">
                    <TextField
                      type="password"
                      size="small"
                      fullWidth
                      value={employeeData.password}
                      onChange={(e) => handleChange("password", e.target.value)}
                      error={!!errors.password}
                      helperText={errors.password}
                    />
                  </td>
                </tr>

                <tr>
                  <td className="flex items-start pt-2 text-lg">Phone</td>
                  <td className="pb-4">
                    <TextField
                      type="text"
                      size="small"
                      fullWidth
                      value={employeeData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      error={!!errors.phone}
                      helperText={errors.phone}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </DialogContent>

        <DialogActions>
          <button
            onClick={handleClose}
            type="reset"
            className="bg-[#d7d7d7] px-4 py-2 rounded-lg text-gray-500 mt-4 hover:text-white hover:bg-[#6c757d] border-[2px] border-[#efeeee] hover:border-[#d7d7d7] font-thin transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="bg-primary-red px-4 py-2 rounded-lg text-white mt-4 hover:bg-red-400 font-thin"
          >
            {isFetching ? "Submitting..." : "Submit"}
          </button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default CreateUser;
