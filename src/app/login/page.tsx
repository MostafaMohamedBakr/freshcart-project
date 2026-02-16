"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { loginSchema, loginSchemaType } from "@/schema/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";




export default function login() {

  const Router = useRouter()

  const form = useForm<loginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema)
  })

  const { handleSubmit } = form

  async function handleLogin(values: loginSchemaType) {

    const res = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: true,
      callbackUrl: "/"
    })
    if (res?.ok) {
      toast.success("you logged successfully", {
        duration: 4000,
        position: "top-center"
      })
      window.location.href = "/"
    } else {
      toast.error(res?.error, {
        duration: 4000,
        position: "top-center"
      })
    }
  }

  return <>
    <div className='w-[50%] mx-auto my-5'>
      <h2 className='text-2xl font-semibold text-center'>Login Now</h2>
      <form onSubmit={handleSubmit(handleLogin)}>

        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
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
            render={({ field, fieldState }) => (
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

        <Button className="bg-emerald-600 w-full my-5" type="submit">login</Button>


      </form>
    </div>
  </>
}

