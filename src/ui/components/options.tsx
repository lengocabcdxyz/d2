import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";

import { cn } from "../../lib/utils";

function RadioGroup({
  className,
  ...props
}: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      className={cn("flex flex-col gap-3", className)}
      data-slot="radio-group"
      {...props}
    />
  );
}

function RadioGroupItem({
  className,
  ...props
}: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root                   // vòng tròn bên ngoài radio
      className={cn(
        "size-4 shrink-0 rounded-full border border-gray-400",
        "data-[checked]:border-blue-600",
        "cursor-pointer",
        className,
      )}
      data-slot="radio-group-item"
      {...props}
    >
      <RadioPrimitive.Indicator className="flex size-full items-center justify-center">    {/* Thành phần hiển thị khi Radio được chọn. */}
        <span className="size-2 rounded-full bg-blue-600" />      {/* Chấm tròn nhỏ bên trong Indicator. */}     
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  );
}

export { RadioGroup, RadioGroupItem };