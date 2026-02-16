"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { registerSchema, registerSchemaType } from "@/schema/register.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";




export default function Register() {

  const router = useRouter()

  const form = useForm<registerSchemaType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",

    },
    resolver : zodResolver(registerSchema)
  })

  const {handleSubmit} = form

  function handleRegister (values : registerSchemaType){

    axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup" , values).then((res)=>{
      if(res.data.message == "success"){
        toast.success("you registered successfully" , {
          duration : 4000 ,
          position : "top-center"
        })
        router.push("/login")
      }
    }).catch((err) => {
      toast.error(err.response.data.message , {
          duration : 4000 ,
          position : "top-center"
        })
    })
  }

  return <>
    <div className='w-[50%] mx-auto my-5'>
      <h2 className='text-2xl font-semibold text-center'>Register Now</h2>
      <form onSubmit={handleSubmit(handleRegister)}>
        <FieldGroup>
          <Controller
            name="name"
            control={form.control}
            render={({field , fieldState}) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> name </FieldLabel>
                <Input
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="text"
                  {...field}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({field , fieldState}) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> Email </FieldLabel>
                <Input
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="email"
                  {...field}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <FieldGroup>
          <Controller
            name="password"
            control={form.control}
            render={({field , fieldState}) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> Password </FieldLabel>
                <Input
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="password"
                  {...field}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <FieldGroup>
          <Controller
            name="rePassword"
            control={form.control}
            render={({field , fieldState}) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> RePassword </FieldLabel>
                <Input
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="password"
                  {...field}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <FieldGroup>
          <Controller
            name="phone"
            control={form.control}
            render={({field , fieldState}) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> Phone </FieldLabel>
                <Input
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="number"
                  {...field}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <Button className="bg-emerald-600 w-full my-5" type="submit">Register</Button>
        
        
      </form>
    </div>
  </>
}
