import { useState } from "react"

const useFormFields=(initialValues:any)=>{
    const [values,setValues]=useState(initialValues);

    const handleChange=(field: string, value: any)=>{
        setValues((prev:any)=>({
            ...prev,[field]:value
        }))
    }
    const reset = () => {
    setValues(initialValues);
  };

  return { values, handleChange, reset };

}
export default useFormFields;