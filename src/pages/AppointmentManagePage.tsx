'use client';
import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createAppointmentTokenClient } from "@/integrations/supabase/client";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { format, parseISO, addDays } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  AlertTriangle,
  RefreshCw,
  Building2,
  User,
  Stethoscope,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Clinics do not publish live calendars on AppointPanda, so patients choose a
// preferred part of the day (as in the request form) and the clinic confirms.
const timeSlots = [
  { value: 'Morning', label: 'Morning (8am to 12pm)' },
  { value: 'Afternoon', label: 'Afternoon (12pm to 5pm)' },
  { value: 'Evening', label: 'Evening (after 5pm)' },
  { value: 'Any time', label: 'Any time' },
];

const AppointmentManagePage = () => {
  const { token } = useRouter().query as { token?: string };
  const tokenClient = useMemo(() => (token ? createAppointmentTokenClient(token) : null), [token]);
  const router = useRouter(); const searchParams = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
  const action = searchParams.get("action");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [showCancelDialog, setShowCancelDialog] = useState(action === "cancel");
  const [showRescheduleDialog, setShowRescheduleDialog] = useState(action === "reschedule");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [actionCompleted, setActionCompleted] = useState<"cancelled" | "rescheduled" | null>(null);

  // Set noindex for appointment management pages - they should not be indexed
  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'noindex, nofollow');
    
    return () => {
      meta?.setAttribute('content', 'index, follow');
    };
  }, []);

  const { data: appointment, isLoading, error } = useQuery({
    queryKey: ["appointment-manage", token],
    queryFn: async () => {
      if (!token) throw new Error("No token provided");

      const { data, error } = await tokenClient!
        .from("appointments")
        .select(`
          *,
          clinic:clinics!appointments_clinic_id_fkey(id, name, phone, address, slug),
          dentist:dentists(id, name, slug),
          treatment:treatments(id, name)
        `)
        .eq("manage_token", token)
        .maybeSingle();

      if (error) throw error;
      if (!data) throw new Error("Appointment not found");

      return data;
    },
    enabled: !!token,
  });

  const cancelMutation = useMutation({
    mutationFn: async () => {
      if (!token) throw new Error("No token");

      const { error } = await tokenClient!
        .from("appointments")
        .update({ status: "cancelled" })
        .eq("manage_token", token);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointment-manage", token] });
      setShowCancelDialog(false);
      setActionCompleted("cancelled");
      toast({
        title: "Appointment Cancelled",
        description: "Your appointment has been successfully cancelled.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const rescheduleMutation = useMutation({
    mutationFn: async () => {
      if (!token || !selectedDate || !selectedTime) {
        throw new Error("Please select a new date and time");
      }

      const { error } = await tokenClient!
        .from("appointments")
        .update({
          preferred_date: format(selectedDate, "yyyy-MM-dd"),
          preferred_time: selectedTime,
          status: "pending",
          confirmed_date: null,
          confirmed_time: null,
        })
        .eq("manage_token", token);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointment-manage", token] });
      setShowRescheduleDialog(false);
      setActionCompleted("rescheduled");
      toast({
        title: "Appointment Rescheduled",
        description: "Your preferred time has been updated. The clinic will call you to confirm a time.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleCancel = async () => {
    setIsProcessing(true);
    await cancelMutation.mutateAsync();
    setIsProcessing(false);
  };

  const handleReschedule = async () => {
    setIsProcessing(true);
    await rescheduleMutation.mutateAsync();
    setIsProcessing(false);
  };

  if (isLoading) {
    return (
      <PageLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-white shadow-card flex items-center justify-center mx-auto mb-4 animate-pulse motion-reduce:animate-none">
              <CalendarIcon className="h-7 w-7 text-ink" aria-hidden="true" />
            </div>
            <p className="text-navy-700" role="status">Loading appointment details...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (error || !appointment) {
    return (
      <PageLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="glass-card text-center max-w-md mx-4 p-8">
            <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="h-8 w-8 text-destructive" aria-hidden="true" />
            </div>
            <h1 className="text-[2.25rem] font-light leading-tight tracking-[-0.045em] text-ink mb-3">Appointment Not Found</h1>
            <p className="text-navy-700">
              This link may have expired or the appointment doesn't exist. Please contact the clinic directly if you need assistance.
            </p>
          </div>
        </div>
      </PageLayout>
    );
  }

  const status = appointment.status || "pending";
  const isCancellable = ["pending", "confirmed"].includes(status);
  const isReschedulable = ["pending", "confirmed"].includes(status);
  const appointmentDate = appointment.confirmed_date || appointment.preferred_date;
  const appointmentTime = appointment.confirmed_time || appointment.preferred_time;

  const statusConfig: Record<string, { color: string; bg: string; icon: React.ReactNode; label: string }> = {
    pending: { color: "text-amber-600", bg: "bg-amber-50 border-amber-200", icon: <Clock className="h-5 w-5" />, label: "Pending Confirmation" },
    confirmed: { color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-200", icon: <CheckCircle className="h-5 w-5" />, label: "Confirmed" },
    completed: { color: "text-blue-600", bg: "bg-blue-50 border-blue-200", icon: <CheckCircle className="h-5 w-5" />, label: "Completed" },
    cancelled: { color: "text-destructive", bg: "bg-destructive/5 border-destructive/20", icon: <XCircle className="h-5 w-5" />, label: "Cancelled" },
    no_show: { color: "text-slate-600", bg: "bg-slate-50 border-slate-200", icon: <AlertTriangle className="h-5 w-5" />, label: "No Show" },
  };

  const currentStatus = statusConfig[status] || statusConfig.pending;

  return (
    <PageLayout>
      <section className="px-3 pt-6 pb-16 lg:px-6 lg:pt-10 lg:pb-24">
        <div className="mx-auto max-w-[1080px]">
          {/* Header */}
          <div className="px-2 lg:px-3">
            <span className="chip-label">Manage your booking details</span>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
              <h1 className="text-[clamp(2.6rem,6.4vw,5rem)] font-light leading-[1.0] tracking-[-0.05em] text-ink lg:font-extralight">Your Appointment</h1>
              {/* Status Badge */}
              <div className={cn("inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2", currentStatus.bg, currentStatus.color)}>
                {currentStatus.icon}
                <span className="font-semibold">{currentStatus.label}</span>
              </div>
            </div>
            <p className="mt-4 text-lg text-navy-800">Manage your booking details</p>
          </div>

          {/* Success State After Action */}
          {actionCompleted && (
            <div className={cn(
              "mt-8 flex items-start gap-4 rounded-[24px] border p-5 md:p-6",
              actionCompleted === "cancelled" ? "border-destructive/20 bg-white" : "border-emerald-200 bg-white"
            )} role="status">
              <div className={cn(
                "grid size-12 shrink-0 place-items-center rounded-full",
                actionCompleted === "cancelled" ? "bg-destructive/10" : "bg-emerald-100"
              )}>
                {actionCompleted === "cancelled" ? (
                  <XCircle className="h-6 w-6 text-destructive" aria-hidden="true" />
                ) : (
                  <RefreshCw className="h-6 w-6 text-emerald-700" aria-hidden="true" />
                )}
              </div>
              <div>
                <h2 className="text-2xl font-normal tracking-[-0.03em] text-ink">
                  {actionCompleted === "cancelled" ? "Appointment Cancelled" : "Appointment Rescheduled"}
                </h2>
                <p className="mt-1 text-navy-700">
                  {actionCompleted === "cancelled"
                    ? "Your appointment has been successfully cancelled."
                    : "Your new appointment request has been sent. The clinic will confirm your time."}
                </p>
              </div>
            </div>
          )}

          {/* Main Card */}
          <div className="glass-card mt-8 p-2.5 md:p-3">
            {/* Appointment Details */}
            <div className="grid gap-2.5 md:grid-cols-2 md:gap-3">
              {/* Date & Time */}
              <div className="feature-card !rounded-[22px] p-5 md:p-6">
                <div className="flex items-center gap-2 text-[13px] font-medium text-ink/80">
                  <span className="grid size-8 place-items-center rounded-full bg-white/70 text-ink" aria-hidden="true"><CalendarIcon className="h-4 w-4" /></span>
                  Date
                </div>
                <p className="mt-4 text-[1.75rem] font-light leading-tight tracking-[-0.04em] text-ink">
                  {appointmentDate ? format(parseISO(appointmentDate), "EEEE, MMMM d, yyyy") : "Not set"}
                </p>
              </div>
              <div className="rounded-[22px] border border-navy-100 bg-white p-5 md:p-6">
                <div className="flex items-center gap-2 text-[13px] font-medium text-navy-700">
                  <span className="grid size-8 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><Clock className="h-4 w-4" /></span>
                  Time
                </div>
                <p className="mt-4 text-[1.75rem] font-light leading-tight tracking-[-0.04em] text-ink">
                  {appointmentTime || "Not set"}
                </p>
              </div>

              {/* Clinic Info */}
              {appointment.clinic && (
                <div className="rounded-[22px] border border-navy-100 bg-white p-5 md:p-6">
                  <div className="flex items-center gap-2 text-[13px] font-medium text-navy-700">
                    <span className="grid size-8 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><Building2 className="h-4 w-4" /></span>
                    Clinic
                  </div>
                  <p className="mt-3 text-lg font-semibold text-ink">{appointment.clinic.name}</p>
                  {appointment.clinic.address && (
                    <div className="mt-2 flex items-start gap-2 text-navy-700">
                      <MapPin className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="text-sm">{appointment.clinic.address}</span>
                    </div>
                  )}
                  {appointment.clinic.phone && (
                    <a href={`tel:${appointment.clinic.phone}`} className="chip mt-3">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      {appointment.clinic.phone}
                    </a>
                  )}
                </div>
              )}

              {/* Treatment */}
              {appointment.treatment && (
                <div className="rounded-[22px] border border-navy-100 bg-white p-5 md:p-6">
                  <div className="flex items-center gap-2 text-[13px] font-medium text-navy-700">
                    <span className="grid size-8 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><Stethoscope className="h-4 w-4" /></span>
                    Service
                  </div>
                  <p className="mt-3 text-lg font-semibold text-ink">{appointment.treatment.name}</p>
                </div>
              )}

              {/* Patient Info */}
              <div className="rounded-[22px] border border-navy-100 bg-white p-5 md:col-span-2 md:p-6">
                <div className="flex items-center gap-2 text-[13px] font-medium text-navy-700">
                  <span className="grid size-8 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><User className="h-4 w-4" /></span>
                  Patient Details
                </div>
                <p className="mt-3 font-semibold text-ink">{appointment.patient_name}</p>
                <div className="mt-2 flex flex-wrap gap-2 text-sm text-navy-700">
                  <span className="inline-flex items-center gap-2 rounded-full bg-mist px-3 py-1.5">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{appointment.patient_phone}</span>
                  </span>
                  {appointment.patient_email && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-mist px-3 py-1.5">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{appointment.patient_email}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            {(isCancellable || isReschedulable) && !actionCompleted && (
              <div className="mt-2.5 rounded-[22px] border border-navy-100 bg-white p-4 md:mt-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  {isReschedulable && (
                    <button
                      type="button"
                      className="btn-ink flex-1"
                      onClick={() => setShowRescheduleDialog(true)}
                    >
                      <RefreshCw className="h-4 w-4" aria-hidden="true" />
                      Reschedule
                    </button>
                  )}
                  {isCancellable && (
                    <button
                      type="button"
                      className="btn-ghost flex-1 !border-destructive/30 !text-destructive hover:!bg-destructive/5"
                      onClick={() => setShowCancelDialog(true)}
                    >
                      <XCircle className="h-4 w-4" aria-hidden="true" />
                      Cancel Appointment
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Cancel Dialog */}
      <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <DialogContent className="sm:max-w-md rounded-[28px] border-navy-100">
          <DialogHeader>
            <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
              <XCircle className="h-8 w-8 text-destructive" />
            </div>
            <DialogTitle className="text-center text-2xl font-normal tracking-[-0.03em]">Cancel Appointment?</DialogTitle>
            <DialogDescription className="text-center">
              Are you sure you want to cancel this appointment? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col sm:flex-row gap-3 pt-4">
            <Button
              variant="outline"
              className="flex-1 min-h-11 rounded-full"
              onClick={() => setShowCancelDialog(false)}
              disabled={isProcessing}
            >
              Keep Appointment
            </Button>
            <Button
              variant="destructive"
              className="flex-1 min-h-11 rounded-full"
              onClick={handleCancel}
              disabled={isProcessing}
            >
              {isProcessing ? "Cancelling..." : "Yes, Cancel"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reschedule Dialog */}
      <Dialog open={showRescheduleDialog} onOpenChange={setShowRescheduleDialog}>
        <DialogContent className="sm:max-w-lg rounded-[28px] border-navy-100 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="w-16 h-16 rounded-full bg-mist flex items-center justify-center mx-auto mb-4">
              <RefreshCw className="h-8 w-8 text-ink" />
            </div>
            <DialogTitle className="text-center text-2xl font-normal tracking-[-0.03em]">Change your preferred time</DialogTitle>
            <DialogDescription className="text-center">
              Choose a new preferred day and time of day. The clinic will call you to confirm an exact time.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Calendar */}
            <div>
              <label className="text-sm font-medium text-foreground mb-3 block">Preferred day</label>
              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < addDays(new Date(), 1)}
                  className="rounded-[20px] border border-navy-100 pointer-events-auto"
                />
              </div>
            </div>

            {/* Time Slot */}
            <div>
              <label className="text-sm font-medium text-foreground mb-3 block">Preferred time of day</label>
              <Select value={selectedTime} onValueChange={setSelectedTime}>
                <SelectTrigger className="rounded-full h-12 border-navy-100 px-5">
                  <SelectValue placeholder="Choose a time of day" />
                </SelectTrigger>
                <SelectContent className="max-h-64">
                  {timeSlots.map((slot) => (
                    <SelectItem key={slot.value} value={slot.value}>
                      {slot.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-3 pt-4">
            <Button
              variant="outline"
              className="flex-1 min-h-11 rounded-full"
              onClick={() => setShowRescheduleDialog(false)}
              disabled={isProcessing}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 min-h-11 rounded-full"
              onClick={handleReschedule}
              disabled={isProcessing || !selectedDate || !selectedTime}
            >
              {isProcessing ? "Sending..." : "Send new preferred time"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
};

export default AppointmentManagePage;
