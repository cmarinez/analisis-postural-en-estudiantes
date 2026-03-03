import * as React from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> { }

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
    ({ className, defaultChecked, checked, onChange, ...props }, ref) => {
        const [internalChecked, setInternalChecked] = React.useState(checked || defaultChecked || false);

        // Sincronizar estado controlado vs no-controlado 
        React.useEffect(() => {
            if (checked !== undefined) setInternalChecked(checked);
        }, [checked]);

        const handleCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
            setInternalChecked(e.target.checked);
            if (onChange) onChange(e);
        }

        return (
            <div className={cn("relative flex items-center justify-center shrink-0 w-4 h-4 rounded-sm border border-primary ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                internalChecked ? "bg-primary text-primary-foreground" : "bg-transparent",
                className)}>
                <input
                    type="checkbox"
                    className="absolute opacity-0 w-full h-full cursor-pointer z-10"
                    checked={internalChecked}
                    onChange={handleCheck}
                    ref={ref}
                    {...props}
                />
                {internalChecked && (
                    <Check className="h-3 w-3 stroke-[3]" />
                )}
            </div>
        )
    }
)
Checkbox.displayName = "Checkbox"

export { Checkbox }
