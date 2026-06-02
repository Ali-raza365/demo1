import React, { useState, useCallback } from "react"

const ValidatedInput = ({
  name,
  wasSubmitted,
  errors,
  fieldSchema,
  placeholder,
  isTextArea,
  ...props
}:any) => {
  const [value, setValue] = useState("")
  const [touched, setTouched] = useState(false)

  const getErrors = useCallback(() => {
    const validationResult = fieldSchema.safeParse(value)
    return validationResult.success
      ? []
      : validationResult.error.flatten().formErrors
  }, [fieldSchema, value])

  const fieldErrors = errors || getErrors()
  const shouldRenderErrors = errors || wasSubmitted || touched

  const handleBlur = () => setTouched(true)
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setValue(e.currentTarget.value)

  return (
    <div className="inline-block ">
    <div
       className={`${isTextArea == true  ? "p-2 border  border-gray-300  w-[350px] h-[160px]" : "p-2 border  border-gray-300  w-[350px] h-[64px]"}`}>


    <span className="text-sm text-gray-400">{name}</span>
  {isTextArea ? (
    <textarea
      id={name}
      name={name}
      onBlur={handleBlur}
      placeholder={placeholder}
       className={` w-full h-auto  ${fieldErrors.length > 0 ? "border-red-500" : ""}`}
      
        />
  ) : (
      <input
        id={name}
        name={name}
        onBlur={handleBlur}
        onChange={handleChange}
        placeholder={placeholder}
        placeholderTextColor="text-gray-400"
        placeholderClassName="text-[14px] text-gray-400"
        className={` w-full h-auto  ${fieldErrors.length > 0 ? "border-red-500" : ""}`}
        {...props}
      />)}
    </div>
          {/* {shouldRenderErrors && (
        <span className="text-sm text-red-500">{fieldErrors}</span>
      )} */}
      </div>
  )
}
export { ValidatedInput }