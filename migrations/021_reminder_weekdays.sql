-- Erfassungserinnerung nur an gewaehlten Wochentagen (wie beim Wecker).
-- ISO-Wochentage: 1 = Montag ... 7 = Sonntag. Standard Montag bis Freitag -
-- auch fuer bestehende Erinnerungen, die bisher jeden Tag kamen.
--
-- WICHTIG: VOR dem Deploy des Backends ausfuehren, das die Spalte "weekdays"
-- liest/schreibt. Das Skript ist wiederholbar.

ALTER TABLE public.entry_reminders
  ADD COLUMN IF NOT EXISTS weekdays SMALLINT[] NOT NULL DEFAULT '{1,2,3,4,5}';
