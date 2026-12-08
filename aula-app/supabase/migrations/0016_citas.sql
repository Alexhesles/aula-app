-- 0016 · Bandeja de citas (/citas)
-- Las notificaciones de cita ya apuntaban a /citas, pero la página no existía (404).
-- Esta función devuelve las citas donde participo, con los nombres resueltos
-- en el servidor (RLS de profiles no deja al maestro leer el nombre del tutor).

create or replace function public.my_appointments()
returns table (
  id uuid,
  subject text,
  proposed_at timestamptz,
  status text,
  note text,
  created_at timestamptz,
  i_am_target boolean,
  requester_name text,
  target_name text,
  student_name text
) language sql stable security definer set search_path = public as $$
  select a.id, a.subject, a.proposed_at, a.status, a.note, a.created_at,
         (a.target_id = auth.uid()) as i_am_target,
         rp.full_name, tp.full_name,
         st.full_name
  from public.appointments a
  left join public.profiles rp on rp.id = a.requester_id
  left join public.profiles tp on tp.id = a.target_id
  left join public.students st on st.id = a.student_id
  where a.requester_id = auth.uid() or a.target_id = auth.uid()
  order by (a.status = 'solicitada') desc, coalesce(a.proposed_at, a.created_at) desc
  limit 100
$$;

grant execute on function public.my_appointments() to authenticated;

-- Valida el estado antes de responder (antes aceptaba cualquier texto y fallaba en el check)
create or replace function public.respond_appointment(p_id uuid, p_status text)
returns void language plpgsql security definer set search_path = public as $$
declare v_req uuid; v_subject text;
begin
  if p_status not in ('aceptada','rechazada','realizada') then
    raise exception 'Estado inválido';
  end if;
  select requester_id, subject into v_req, v_subject from public.appointments where id = p_id;
  if not (public.target_id_is_me(p_id)) then raise exception 'No autorizado'; end if;
  update public.appointments set status = p_status where id = p_id;
  perform public._notify(v_req, 'cita', 'Cita ' || p_status, v_subject, '/citas');
end $$;
