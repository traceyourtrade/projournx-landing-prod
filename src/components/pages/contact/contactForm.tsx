"use client";

import { InputWithLabel } from "@/components/custom";
import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { contactFormSchema } from "@/helpers/formValidators/contactForms";
import { cn } from "@/lib/utils";


const ContactForm = () => {

  const {
    register,
    handleSubmit,
    watch, // not used but useful to watch form values
    formState: { errors }, // not used but useful to show form errors
  } = useForm({
    resolver: yupResolver(contactFormSchema),
  })
  const onSubmit: SubmitHandler<ContactFormType> = data => console.log(data); // FIXME: call the form submit api (make sure to use next js server function for it.)

  return (
    <form className=" py-16 px-8 w-full flex flex-col gap-8" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <InputWithLabel label="First Name" type="text" required {...register("firstName")} />
        <InputWithLabel label="Last Name" required {...register("lastName")} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <InputWithLabel label="Email" type="email" required {...register("email")} />
        <InputWithLabel label="Phone Number" type="number" {...register("phoneNumber")} />
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="font-semibold">Select Subject?</h3>
        <div className="flex gap-4 flex-wrap">
          <InputWithLabel
            value="feature-request"
            wrapperClass="min-w-min max-w-max"
            label="Feature request"
            type="radio"
            {...register("subject")}
          />
          <InputWithLabel
            value="platform-improvements"
            wrapperClass="min-w-min max-w-max"
            label="Platform Improvements"
            type="radio"
            {...register("subject")}
          />
          <InputWithLabel
            value="broker-integrations"
            wrapperClass="min-w-min max-w-max"
            label="Broker Integrations"
            type="radio"
            {...register("subject")}
          />
          <InputWithLabel
            value="general-inquiry"
            wrapperClass="min-w-min max-w-max"
            label="HelpDesk"
            type="radio"
            {...register("subject")}
          />
        </div>
      </div>
      <div className="flex flex-col gap-4 mt-2">
        <InputWithLabel label="Enter a short Title" placeholder="Write your title..." className="mt-0" {...register("title")} />
        <InputWithLabel label="Message" placeholder="Write your message..." className="mt-0" {...register("message")} />
      </div>
      <button
        type="submit"
        className={cn("bg-white hover:bg-white/80 hover:scale-102 text-black dark:text-black font-semibold \
        py-2 px-8 rounded-lg transition-all duration-300 ease-in-out self-center lg:self-end mt-4 cursor-pointer w-full lg:w-fit")}
      >
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;
