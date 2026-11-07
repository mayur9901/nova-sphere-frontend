// shadcn-ui components
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// types
import {
  DetailedHTMLProps,
  HTMLInputTypeAttribute,
  InputHTMLAttributes,
} from "react";

interface FormInputProps extends DetailedHTMLProps<
  InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> {
  label: string;
  id: string;
  type?: HTMLInputTypeAttribute;
  placeholder?: string;
  error?: any;
}

const FormInput = ({
  label = "",
  id = "",
  type = "text",
  placeholder = "",
  error,
  ...props
}: FormInputProps) => {
  return (
    <>
      <Field>
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        <div>
          <Input
            id={id}
            type={type}
            placeholder={placeholder}
            className="shadow-sm focus-visible:ring-green-200"
            {...props}
          />
        </div>
        {error && (
          <FieldDescription className="text-red-600">
            {error.message}
          </FieldDescription>
        )}
      </Field>
    </>
  );
};

export default FormInput;
