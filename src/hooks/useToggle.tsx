import { useState } from "react";
const useToggle=(initialValue = false)=>{
  const [value, setValue] = useState<boolean>(initialValue);

  const toggle = () => {
    setValue((prev) => !prev);
  };

  const open = () => setValue(true);
  const close =() => setValue(false);

  return { value, toggle, open, close, setValue };
}

export default useToggle;