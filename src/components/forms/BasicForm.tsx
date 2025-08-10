import React from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

// enum Gender {
//   Male = "male",
//   Female = "female",
//   Other = "other",
// }

type Gender = "male" | "female" | "other";

type Input = {
  name: string;
  dob: string;
  email: string;
  phone: string;
  gender: Gender;
};

const BasicForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Input>({
    defaultValues: {
      name: "",
      dob: new Date().toISOString().split("T")[0],
      email: "",
      phone: "",
    },
  });

  const onSubmit: SubmitHandler<Input> = (data: Input) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>
        First Name:
        <input
          {...register("name", {
            required: {
              value: true,
              message: "Name is required",
            },
            minLength: {
              value: 3,
              message: "Name must be at least 3 characters",
            },
            maxLength: {
              value: 20,
              message: "Name must be at most 20 characters",
            },
          })}
        />
        {errors.name && <p>{errors.name.message}</p>}
      </label>
      <br />
      <label>
        Date of Birth:
        <input
          type="date"
          {...register("dob", {
            required: {
              value: true,
              message: "Date of Birth is required",
            },
            pattern: {
              value: /^\d{4}-\d{2}-\d{2}$/,
              message: "Date of Birth must be in YYYY-MM-DD format",
            },
          })}
        />
        {errors.dob && <p>{errors.dob.message}</p>}
      </label>
      <br />
      <label>
        Email:
        <input
          {...register("email", {
            required: {
              value: true,
              message: "Email is required",
            },
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Enter a valid email address",
            },
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
      </label>
      <br />
      <label>
        Phone Number:
        <input
          {...register("phone", {
            minLength: {
              value: 10,
              message: "Phone Number must be 10 digits",
            },
            maxLength: {
              value: 10,
              message: "Phone Number must be 10 digits",
            },
          })}
        />
        {errors.phone && <p>{errors.phone.message}</p>}
      </label>
      <br />
      <label>
        Gender:
        <select
          {...register("gender", {
            required: {
              value: true,
              message: "Gender is required",
            },
          })}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        {errors.gender && <p>{errors.gender.message}</p>}
      </label>
      <br />
      <button type="submit">Submit</button>
    </form>
  );
};

export default BasicForm;
