-- Keep existing appointment management policies. Restrict new client requests
-- even when an older client still exposes a clinic outside Dubai.
CREATE POLICY "Public appointment requests require an active Dubai clinic"
ON public.appointments
AS RESTRICTIVE
FOR INSERT
TO anon, authenticated
WITH CHECK (
  EXISTS (
    SELECT 1
    FROM public.clinics AS clinic
    JOIN public.cities AS city ON city.id = clinic.city_id
    JOIN public.states AS emirate ON emirate.id = city.state_id
    WHERE clinic.id = appointments.clinic_id
      AND clinic.is_active IS TRUE
      AND emirate.slug = 'dubai'
  )
);
