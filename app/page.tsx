'use client'
import Image from "next/image";

import { ValidatedInput } from "./componets/Input";
import { useActionState, useState } from "react"
import { signUpFormSchema } from "./services/action";
import { signUpAction } from "./services/validation";
import { ValidatedDropdown } from "./componets/Dropdown";

export default function Home() {
  const [wasSubmitted, setWasSubmitted] = useState(false)

  const [state, action, isPending] = useActionState(signUpAction, {})

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    setWasSubmitted(true)
    const formData = new FormData(event.currentTarget)
    const data = Object.fromEntries(formData)

    const validationResult = signUpFormSchema.safeParse(data)
    if (!validationResult.success) {
      event.preventDefault()
    }
  }

  return (
    <div className="flex flex-row flex-1 py-7  justify-between">
      <div className="">
        <Image
          className="h-auto"
          src="/assets/images/heroImage.png"
          alt="image"
          width={850}
          height={420}
        />
      </div>
      <div className=" ml-[80px] ">
        <span className="text-1xl text-black weight-medium">
          Kontakt
        </span>
        <h1 className="text-2xl font-medium text-black mt-4 weight-[300]">
          Headline 1
        </h1>
        <p className=" mt-4 text-sm">
          Haben Sie eine Frage oder ein Projekt im Sinn?
        </p>
        <p className=" mt-4 text-sm">
          Senden Sie uns eine Nachricht, und wir werden uns in Kürze bei Ihnen melden.
        </p>
        <form onSubmit={handleSubmit} action={action} noValidate>
          <div className="mt-4 flex flex-1 flex-row flex-wrap gap-6 ">
            <ValidatedInput
              type="Name"
              name="name"
              placeholder="Bitte Namen eingeben"
              wasSubmitted={wasSubmitted}
              fieldSchema={signUpFormSchema.shape["email"]}
              defaultValue={state.form?.email}
              errors={state.errors?.email}
            />
          <ValidatedInput
            type="Position"
            name="Position"
            placeholder="Bitte Position eingeben"
            fieldSchema={signUpFormSchema.shape["password"]}
            wasSubmitted={wasSubmitted}
            defaultValue={state.form?.password}
            errors={state.errors?.password}
          />
             <ValidatedInput
            type="Unternehmen"
            name="Unternehmen"
            placeholder="Bitte Unternehmen eingeben"
            fieldSchema={signUpFormSchema.shape["password"]}
            wasSubmitted={wasSubmitted}
            defaultValue={state.form?.password}
            errors={state.errors?.password}
          />
            <ValidatedInput
            type="Position"
            name="Position"
            isTextArea={true}
            placeholder="Bitte Position eingeben"
            fieldSchema={signUpFormSchema.shape["password"]}
            wasSubmitted={wasSubmitted}
            defaultValue={state.form?.password}
            errors={state.errors?.password}
          />
          </div>
   <ValidatedInput
            type="Unternehmen"
            name="Unternehmen"
            placeholder="Bitte Unternehmen eingeben"
            fieldSchema={signUpFormSchema.shape["password"]}
            wasSubmitted={wasSubmitted}
            defaultValue={state.form?.password}
            errors={state.errors?.password}
          />
        </form>
      </div>

      {/* <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
    
      </main> */}
    </div>
  );
}
