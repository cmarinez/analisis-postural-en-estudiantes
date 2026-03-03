import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const Accordion = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={cn("space-y-2", className)} {...props} />
    )
)
Accordion.displayName = "Accordion"

interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
    value: string;
    openValue?: string;
    onToggle?: (val: string) => void;
    title: React.ReactNode;
}

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
    ({ className, value, openValue, onToggle, title, children, ...props }, ref) => {
        const isOpen = openValue === value;

        return (
            <div
                ref={ref}
                className={cn("border border-slate-700 bg-slate-800/50 rounded-lg overflow-hidden", className)}
                {...props}
            >
                <button
                    type="button"
                    onClick={() => onToggle && onToggle(isOpen ? "" : value)}
                    className="flex flex-1 items-center justify-between py-4 px-5 w-full text-base font-medium transition-all hover:bg-slate-700/50 hover:text-blue-400"
                >
                    {title}
                    <ChevronDown
                        className={cn(
                            "h-5 w-5 shrink-0 transition-transform duration-300",
                            isOpen && "rotate-180 text-blue-500"
                        )}
                    />
                </button>

                <div
                    className={cn(
                        "overflow-hidden transition-all duration-300 transform origin-top",
                        isOpen ? "max-h-[1500px] opacity-100 scale-100" : "max-h-0 opacity-0 scale-95"
                    )}
                >
                    <div className="p-5 pt-0 border-t border-slate-700/50 bg-slate-800/30">
                        {children}
                    </div>
                </div>
            </div>
        )
    }
)
AccordionItem.displayName = "AccordionItem"

export { Accordion, AccordionItem }
