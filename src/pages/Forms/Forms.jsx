import React, { useState } from "react";
import {
  Grid,
  TextField,
  Autocomplete,
  Checkbox,
  FormControlLabel,
  Switch,
  MenuItem,
  RadioGroup,
  Radio,
  FormLabel,
  FormControl,
  Button,
  Paper,
  Slider,
  Typography,
} from "@mui/material";
import validate from "validate.js";
import "./forms.css";

const schema = {
  firstName: { presence: { allowEmpty: false }, length: { minimum: 2 } },
  email: { presence: true, email: true },
  phoneNumber: { presence: true, format: { pattern: "^\\d{10}$" } },
  role: { presence: true },
  agreeToTerms: {
    inclusion: { within: [true], message: "^You must agree to continue" },
  },
  skills: {
    presence: { allowEmpty: false },
    length: { minimum: 1, message: "^Select at least one skill" },
  },
  experience: {
    numericality: {
      greaterThanOrEqualTo: 1,
      lessThanOrEqualTo: 30,
      message: "^Experience must be between 1 and 30",
    },
  },
  preferredCity: {
    presence: { allowEmpty: false, message: "^Preferred city is required" },
  },
  bio: {
    presence: { allowEmpty: false },
    length: {
      minimum: 10,
      message: "^Bio must be at least 10 characters",
    },
  },
};

const roles = [
  { label: "Admin", id: "admin" },
  { label: "User", id: "user" },
];

const skills = ["React", "Node.js", "Python", "Java", "UI/UX", "SQL"];

const cities = ["Dar es Salaam", "Dodoma", "Arusha", "Mwanza", "Mbeya"];

const Forms = () => {
  const [formValues, setFormValues] = useState({
    firstName: "",
    email: "",
    phoneNumber: "",
    role: "",
    gender: "male",
    isActive: false,
    agreeToTerms: false,
    dob: "",
    skills: [],
    experience: 2,
    bio: "",
    preferredCity: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formValues, schema);
    if (validationErrors) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      alert("Form submitted successfully!");
    }
  };

  return (
    <Paper
      style={{ padding: "20px", margin: "auto", border: "1px solid #e3e3e0" }}
      elevation={0}
    >
      <form onSubmit={handleSubmit} id="printableArea">
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              name="firstName"
              label="First Name"
              fullWidth
              variant="outlined"
              value={formValues.firstName}
              onChange={handleChange}
              error={!!errors.firstName}
              helperText={errors.firstName?.[0]}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              name="email"
              label="Email"
              fullWidth
              variant="outlined"
              value={formValues.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email?.[0]}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              name="phoneNumber"
              label="Phone Number"
              fullWidth
              variant="outlined"
              value={formValues.phoneNumber}
              onChange={handleChange}
              error={!!errors.phoneNumber}
              helperText={errors.phoneNumber?.[0]}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Autocomplete
              options={roles}
              getOptionLabel={(option) => option.label}
              onChange={(e, value) => {
                handleChange({
                  target: { name: "role", value: value?.id || "" },
                });
              }}
              value={roles.find((r) => r.id === formValues.role) || null}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Role"
                  name="role"
                  error={!!errors.role}
                  helperText={errors.role?.[0]}
                  variant="outlined"
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              type="date"
              name="dob"
              label="Date of Birth"
              InputLabelProps={{ shrink: true }}
              fullWidth
              variant="outlined"
              value={formValues.dob}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12}>
            <FormControl>
              <FormLabel>Gender</FormLabel>
              <RadioGroup
                row
                name="gender"
                value={formValues.gender}
                onChange={handleChange}
              >
                <FormControlLabel
                  value="male"
                  control={<Radio />}
                  label="Male"
                />
                <FormControlLabel
                  value="female"
                  control={<Radio />}
                  label="Female"
                />
                <FormControlLabel
                  value="other"
                  control={<Radio />}
                  label="Other"
                />
              </RadioGroup>
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <Autocomplete
              multiple
              options={skills}
              value={formValues.skills}
              onChange={(e, value) =>
                setFormValues((prev) => ({ ...prev, skills: value }))
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Skills (Multi-select)"
                  variant="outlined"
                  error={!!errors.skills}
                  helperText={errors.skills?.[0]}
                />
              )}
            />
          </Grid>

          <Grid item xs={12}>
            <Typography gutterBottom>Experience (Years)</Typography>
            <Slider
              name="experience"
              value={formValues.experience}
              onChange={(e, value) =>
                setFormValues((prev) => ({ ...prev, experience: value }))
              }
              valueLabelDisplay="auto"
              min={0}
              max={30}
            />
            {errors.experience && (
              <Typography color="error" variant="caption">
                {errors.experience[0]}
              </Typography>
            )}
          </Grid>

          <Grid item xs={12}>
            <TextField
              name="bio"
              label="Short Bio"
              fullWidth
              multiline
              rows={3}
              variant="outlined"
              value={formValues.bio}
              onChange={handleChange}
              error={!!errors.bio}
              helperText={errors.bio?.[0]}
            />
          </Grid>

          <Grid item xs={12}>
            <Autocomplete
              options={cities}
              freeSolo
              value={formValues.preferredCity}
              onInputChange={(e, value) =>
                setFormValues((prev) => ({ ...prev, preferredCity: value }))
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Preferred City (type or select)"
                  variant="outlined"
                  error={!!errors.preferredCity}
                  helperText={errors.preferredCity?.[0]}
                />
              )}
            />
          </Grid>

          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Switch
                  checked={formValues.isActive}
                  onChange={handleChange}
                  name="isActive"
                />
              }
              label="Active User"
            />
          </Grid>

          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formValues.agreeToTerms}
                  onChange={handleChange}
                  name="agreeToTerms"
                />
              }
              label="I agree to terms and conditions"
            />
            {errors.agreeToTerms && (
              <Typography color="error" variant="caption">
                {errors.agreeToTerms[0]}
              </Typography>
            )}
          </Grid>

          <Grid item xs={12}>
            <Button variant="contained" color="primary" type="submit">
              Submit Form
            </Button>
          </Grid>
        </Grid>
      </form>
      {/* <button onClick={() => window.print()}>Print Invoice</button> */}
    </Paper>
  );
};

export default Forms;
