import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { cn } from "@/lib/utils";

const SERVICES = [
  "Precision Fades",
  "Beard Trims",
  "Line-ups & Details",
  "Classic Haircuts",
  "Straight Razor Shaves",
  "Styling & Products",
] as const;

const bookingSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  visitedBefore: z.enum(["first_time", "visited_before"]),
  service: z.string().min(1, "Please select a service"),
  date: z.date(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export function BookingModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "+1 ",
      visitedBefore: undefined,
      service: "",
    },
  });

  function onSubmit(data: BookingFormValues) {
    toast.success("Appointment booked successfully!", {
      description: "We look forward to seeing you at Vintage Barbershop.",
    });
    onOpenChange(false);
    form.reset();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px] bg-background border border-[rgba(212,165,116,0.3)] shadow-cinematic max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl text-gold" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700 }}>
            Book Your Appointment
          </DialogTitle>
          <DialogDescription className="text-[rgba(255,255,255,0.7)] text-base font-light font-sans">
            Secure your spot with one of our master barbers.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-2">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[rgba(255,255,255,0.9)]">First Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John" className="dark:bg-input/30" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[rgba(255,255,255,0.9)]">Last Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Doe" className="dark:bg-input/30" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[rgba(255,255,255,0.9)]">Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="+1 (555) 000-0000" className="dark:bg-input/30" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="visitedBefore"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel className="text-[rgba(255,255,255,0.9)]">Have you visited us before?</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex gap-6"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="first_time" />
                        </FormControl>
                        <FormLabel className="font-normal text-[rgba(255,255,255,0.8)] cursor-pointer">
                          It will be my first time
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="visited_before" />
                        </FormControl>
                        <FormLabel className="font-normal text-[rgba(255,255,255,0.8)] cursor-pointer">
                          I have visited before
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="service"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[rgba(255,255,255,0.9)]">Service</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full data-[placeholder]:text-muted-foreground border-input dark:bg-input/30">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {SERVICES.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-[rgba(255,255,255,0.9)]">Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal border-input dark:bg-input/30 transition-colors hover:bg-input/50",
                            !field.value ? "text-muted-foreground" : "text-[rgba(255,255,255,0.9)]"
                          )}
                        >
                          {field.value ? (
                            new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(field.value)
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 border border-[rgba(212,165,116,0.3)] shadow-cinematic" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => {
                          const today = new Date();
                          today.setHours(0,0,0,0);
                          return date < today || date.getDay() === 0; // Sundays closed
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" size="lg" className="w-full mt-4 bg-gold hover:bg-gold/90 text-black font-semibold text-lg glow-gold py-6">
              Book Now
            </Button>
            
            <div className="text-center mt-6">
              <a 
                href="#services" 
                onClick={() => onOpenChange(false)}
                className="text-sm text-[rgba(255,255,255,0.5)] hover:text-gold transition-colors block py-2"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Want to check out our services? <span className="underline decoration-[rgba(212,165,116,0.5)] underline-offset-4">View Services</span>
              </a>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
