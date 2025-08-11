// LoginForm.js
import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { TextField, Button, Box, Typography } from "@mui/material";

const LoginForm = () => {
  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      validationSchema={Yup.object({
        email: Yup.string()
          .email("Invalid email address")
          .required("Required"),
        password: Yup.string()
          .min(6, "Password must be at least 6 characters")
          .required("Required"),
      })}
      onSubmit={(values) => {
        console.log("Submitted values:", values);
      }}
    >
      {({ errors, touched }) => (
        <Form>
          <Box
            sx={{
              maxWidth: 400,
              margin: "auto",
              mt: 5,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              p: 3,
              border: "1px solid #ccc",
              borderRadius: 2,
              boxShadow: 2,
            }}
          >
            <Typography variant="h5" align="center">
              Login
            </Typography>

            <Field
              name="email"
              as={TextField}
              label="Email"
              variant="outlined"
              error={touched.email && Boolean(errors.email)}
              helperText={<ErrorMessage name="email" />}
              fullWidth
            />

            <Field
              name="password"
              as={TextField}
              label="Password"
              type="password"
              variant="outlined"
              error={touched.password && Boolean(errors.password)}
              helperText={<ErrorMessage name="password" />}
              fullWidth
            />

            <Button variant="contained" type="submit" fullWidth>
              Login
            </Button>
          </Box>
        </Form>
      )}
    </Formik>
  );
};

export default LoginForm;
