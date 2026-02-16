"use client";

import { checkPayment } from "@/CheckoutActions/checkout.action";
import { checkoutCash } from "@/CheckoutActions/checkoutCash.action";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { checkoutSchema, checkoutSchemaType } from "@/schema/checkout.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";




export default function Checkout() {

  const {id} : {id:string} = useParams()

  const router = useRouter()

  const form = useForm<checkoutSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(checkoutSchema)
  })

  const { handleSubmit } = form

  async  function handleCheckout(values : checkoutSchemaType) {

    const res = await checkPayment(id , values)

    if(res.status == "success"){
      router.push(res.session.url)
    }
    
  }
  
   async function handleCheckoutOnDelivery(values : checkoutSchemaType){
    try {
      const res = await checkoutCash(id , values)
      if ( res.status == "success"){ 
        toast.success("Order Placed Successfully");
        router.push(`/allorders`)
      } else {
        toast.error(res.message || "Checkout failed");

      }
    }catch (error) {
      toast.error("an error occurred during checkout")
    }
  }

  return <>
    <div className='w-[50%] mx-auto my-5'>
      <h2 className='text-2xl font-semibold text-center'>Checkout Now</h2>
      <form onSubmit={handleSubmit(handleCheckout)}>

        <FieldGroup>
          <Controller
            name="details"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> Details </FieldLabel>
                <Input
                  aria-invalid={fieldState.invalid}
                  autoComplete="on"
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
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> Phone </FieldLabel>
                <Input
                  aria-invalid={fieldState.invalid}
                  autoComplete="on"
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
        <FieldGroup>
          <Controller
            name="city"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> City </FieldLabel>
                <Input
                  aria-invalid={fieldState.invalid}
                  autoComplete="on"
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

        <Button className="bg-emerald-600 w-full my-5" type="submit">Pay Now</Button>


      </form>
    </div>
  </>
}

