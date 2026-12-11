-- Phase 5.2: Section 10 KPI Views for ALOHA Funnel & Tradeoff Correlation
-- All views use security_invoker = true and remain restricted from anon/authenticated.

create or replace view public.phase1_funnel_metrics
with (security_invoker = true) as
select
  count(distinct cs.id) as total_sessions,
  count(distinct cs.id) filter (where cs.step_reached >= 5) as sessions_reached_take_plan,
  count(distinct l.id) as total_leads_handed_to_partner,
  count(distinct l.id) filter (where l.status = 'issued') as total_issued_policies,
  case
    when count(distinct cs.id) = 0 then 0::numeric(5,2)
    else round(
      (count(distinct cs.id) filter (where cs.step_reached >= 5))::numeric
      * 100.0 / count(distinct cs.id),
      2
    )
  end as take_plan_rate_pct,
  case
    when count(distinct l.id) = 0 then 0::numeric(5,2)
    else round(
      (count(distinct l.id) filter (where l.status = 'issued'))::numeric
      * 100.0 / count(distinct l.id),
      2
    )
  end as issued_conversion_rate_pct
from public.chat_sessions cs
left join public.leads l on l.session_id = cs.id;

create or replace view public.tradeoff_conversion_metrics
with (security_invoker = true) as
with session_flags as (
  select
    cs.id as session_id,
    cs.converted_to_lead,
    exists (
      select 1
      from public.analytics_events ae
      where ae.session_id = cs.id
        and ae.event_name = 'tradeoff_viewed'
    ) as viewed_tradeoff
  from public.chat_sessions cs
)
select
  viewed_tradeoff,
  count(*) as session_count,
  count(*) filter (where converted_to_lead) as converted_count,
  case
    when count(*) = 0 then 0::numeric(5,2)
    else round(
      (count(*) filter (where converted_to_lead))::numeric * 100.0 / count(*),
      2
    )
  end as conversion_rate_pct
from session_flags
group by viewed_tradeoff;

create or replace view public.lead_status_breakdown
with (security_invoker = true) as
select
  product_interest,
  status,
  count(*) as lead_count
from public.leads
group by product_interest, status;

revoke all on table public.phase1_funnel_metrics from anon, authenticated;
revoke all on table public.tradeoff_conversion_metrics from anon, authenticated;
revoke all on table public.lead_status_breakdown from anon, authenticated;
