import * as yup from "yup"

export const loginSchema = yup.object().shape({
    email: yup.string().email("Invalid email formate").required("Email is required"),
    password: yup.string().required("Password is required").min(6, "Minimum 6 characters")
})