import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { TextField, Button, Box, Typography } from "@mui/material";
const RegisterForm = () => {
    return (
        <Formik
            initialValues={{ fullName: '', email: '', password: '', confirmPassword: '' }}
            validationSchema={Yup.object({
                fullName: Yup.string().required('Full name is required'),
                email: Yup.string()
                    .email("Invalid email address")
                    .required("Email is required"),
                password: Yup.string()
                    .min(6, "Password must be at least 6 characters")
                    .required("Password is required"),
                confirmPassword: Yup.string()
                    .oneOf([Yup.ref("password"), null], "Passwords must match")
                    .required("Please confirm your password"),
            })}
            onSubmit={(values) => {
                console.log("Registered:", values);
                alert("Registered successfully!");
            }}>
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
                        }}>
                        <Typography variant="h5" align="center">Register</Typography>
                        <Field
                            name='fullName'
                            as={TextField}
                            label="Full Name"
                            variant="outlined"
                            error={touched.fullName && Boolean(errors.fullName)}
                            helperText={<ErrorMessage name="fullName" />}
                            fullWidth>

                        </Field>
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

            <Field
              name="confirmPassword"
              as={TextField}
              label="Confirm Password"
              type="password"
              variant="outlined"
              error={touched.confirmPassword && Boolean(errors.confirmPassword)}
              helperText={<ErrorMessage name="confirmPassword" />}
              fullWidth
            />

            <Button type="submit" variant="contained" fullWidth>
              Register
            </Button>
                    </Box>
                </Form>
            )}

        </Formik>
    )
}
export default RegisterForm;