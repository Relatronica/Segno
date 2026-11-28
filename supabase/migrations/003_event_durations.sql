-- Distinguish point events from intervals. A NULL end date on an interval
-- means that it is still ongoing; points keep both duration fields unset.
alter table events
  add column if not exists is_duration boolean not null default false,
  add column if not exists end_date date;

alter table events
  add constraint events_duration_dates_valid
  check (
    (is_duration and (end_date is null or end_date >= date))
    or (not is_duration and end_date is null)
  );

create index if not exists events_timeline_end_date_idx
  on events (timeline_id, end_date)
  where is_duration;
