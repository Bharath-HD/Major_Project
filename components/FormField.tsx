import React from 'react'
import {FormControl, FormDescription, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import {Input} from "@/components/ui/input";
import {Control, Controller, FieldValues, Path} from "react-hook-form"
import {T} from "tailwindcss/dist/types-WlZgYgM8";
interface FormFieldProps<T extends FieldValues>{
  control:Control<T>;
  name: Path<T>;
  label:string;
  placeholder?:string;
  type?:'text' | 'email' | 'password' | 'file'
}
const  FormField =({control,name,placeholder,label,type="text"}:FormFieldProps<T>)=>(
    <Controller
        name={name} control={control} render={({field})=>(
        <FormItem>
            <FormLabel className="label">Username</FormLabel>

            <FormControl>

                <Input className="input"
                       placeholder={placeholder}
                       type={type}
                       {...field}
                />
            </FormControl>

            <FormDescription>This is your public display name.</FormDescription>

            <FormMessage />
        </FormItem>
    )}
    />

);
export default FormField;

