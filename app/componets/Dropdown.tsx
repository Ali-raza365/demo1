import React, { useState, useCallback } from "react"

const ValidatedDropdown = ({
  name,
  wasSubmitted,
  errors,
  fieldSchema,
  ...props
}:any) => {
  const [value, setValue] = useState("")

  const [touched, setTouched] = useState(false)
  const [open, setOpen] = useState(false)

  const getErrors = useCallback(() => {
    const validationResult = fieldSchema.safeParse(value)
    return validationResult.success
      ? []
      : validationResult.error.flatten().formErrors
  }, [fieldSchema, value])

  const fieldErrors = errors || getErrors()
  const shouldRenderErrors = errors || wasSubmitted || touched


  function toggleDropdown() {
    setOpen((prev) => !prev)
  }

  return (
    <div className="inline-block w-[300px] flex" >
    <div className="p-2 border rounded-md border-gray-300 w-full"> 
    <span id="dropdownDefaultButton" data-dropdown-toggle="dropdown" className="text-sm text-gray-500">{name}</span>

<div className={`z-10 hidden bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-full z-50 ${open === true ? "block" : "hidden"}`}>
    <ul className="p-2 text-sm text-body font-medium" aria-labelledby="dropdownDefaultButton">
      <li>
        <a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Dashboard</a>
      </li>
      <li>
        <a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Settings</a>
      </li>
      <li>
        <a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Earnings</a>
      </li>
      <li>
        <a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Sign out</a>
      </li>
    </ul>
</div>

    
      {/* <input
        id={name}
        name={name}
        onBlur={handleBlur}
        onChange={handleChange}
        className={` w-full h-[40px]  ${fieldErrors.length > 0 ? "border-red-500" : ""}`}
        {...props}
      /> */}
    </div>
          {shouldRenderErrors && (
        <span className="text-sm text-red-500">{fieldErrors}</span>
      )}
      </div>
  )
}
export { ValidatedDropdown }