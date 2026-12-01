import { SCHEDULING_INTENTS } from "@/utils/constants/emails";
import { useAppBridge } from "@shopify/app-bridge-react";
import { useCallback, useEffect, useState } from "react";
import { useFetcher } from "react-router";

export function useRequestScheduling(scheduling) {
  const shopify = useAppBridge();
  const fetcher = useFetcher();

  const [schedulingEnabled, setSchedulingEnabled] = useState(scheduling.emailSchedulingEnabled);
  const [trigger, setTrigger] = useState(scheduling.emailTrigger);
  const [delayDays, setDelayDays] = useState(scheduling.emailDelayDays);
  const [delayUnit, setDelayUnit] = useState(scheduling.emailDelayUnit);
  const [reminderEnabled, setReminderEnabled] = useState(scheduling.emailReminderEnabled);
  const [reminderDays, setReminderDays] = useState(scheduling.emailReminderDays);
  const [reminderUnit, setReminderUnit] = useState(scheduling.emailReminderUnit);
  const [reminder2Enabled, setReminder2Enabled] = useState(scheduling.emailReminder2Enabled);
  const [reminder2Days, setReminder2Days] = useState(scheduling.emailReminder2Days);
  const [reminder2Unit, setReminder2Unit] = useState(scheduling.emailReminder2Unit);
  const [reminder3Enabled, setReminder3Enabled] = useState(scheduling.emailReminder3Enabled);
  const [reminder3Days, setReminder3Days] = useState(scheduling.emailReminder3Days);
  const [reminder3Unit, setReminder3Unit] = useState(scheduling.emailReminder3Unit);

  const isSaving =
    fetcher.state === "submitting" &&
    fetcher.formData?.get("intent") === SCHEDULING_INTENTS.SAVE;

  const isDirty =
    schedulingEnabled !== scheduling.emailSchedulingEnabled ||
    trigger !== scheduling.emailTrigger ||
    delayDays !== scheduling.emailDelayDays ||
    delayUnit !== scheduling.emailDelayUnit ||
    reminderEnabled !== scheduling.emailReminderEnabled ||
    reminderDays !== scheduling.emailReminderDays ||
    reminderUnit !== scheduling.emailReminderUnit ||
    reminder2Enabled !== scheduling.emailReminder2Enabled ||
    reminder2Days !== scheduling.emailReminder2Days ||
    reminder2Unit !== scheduling.emailReminder2Unit ||
    reminder3Enabled !== scheduling.emailReminder3Enabled ||
    reminder3Days !== scheduling.emailReminder3Days ||
    reminder3Unit !== scheduling.emailReminder3Unit;

  useEffect(() => {
    if (fetcher.data?.intent === SCHEDULING_INTENTS.SAVE && fetcher.data?.success) {
      shopify.toast.show("Schedule settings saved.");
    }
  }, [fetcher.data, shopify]);

  const submit = useCallback(() => {
    const fd = new FormData();
    fd.append("intent", SCHEDULING_INTENTS.SAVE);
    fd.append("emailSchedulingEnabled", String(schedulingEnabled));
    fd.append("emailTrigger", trigger);
    fd.append("emailDelayDays", delayDays);
    fd.append("emailDelayUnit", delayUnit);
    fd.append("emailReminderEnabled", String(reminderEnabled));
    fd.append("emailReminderDays", reminderDays);
    fd.append("emailReminderUnit", reminderUnit);
    fd.append("emailReminder2Enabled", String(reminder2Enabled));
    fd.append("emailReminder2Days", reminder2Days);
    fd.append("emailReminder2Unit", reminder2Unit);
    fd.append("emailReminder3Enabled", String(reminder3Enabled));
    fd.append("emailReminder3Days", reminder3Days);
    fd.append("emailReminder3Unit", reminder3Unit);
    fetcher.submit(fd, { method: "POST" });
  }, [
    delayDays, delayUnit, fetcher,
    reminderDays, reminderEnabled, reminderUnit,
    reminder2Days, reminder2Enabled, reminder2Unit,
    reminder3Days, reminder3Enabled, reminder3Unit,
    schedulingEnabled, trigger,
  ]);

  const handleDiscard = useCallback(() => {
    setSchedulingEnabled(scheduling.emailSchedulingEnabled);
    setTrigger(scheduling.emailTrigger);
    setDelayDays(scheduling.emailDelayDays);
    setDelayUnit(scheduling.emailDelayUnit);
    setReminderEnabled(scheduling.emailReminderEnabled);
    setReminderDays(scheduling.emailReminderDays);
    setReminderUnit(scheduling.emailReminderUnit);
    setReminder2Enabled(scheduling.emailReminder2Enabled);
    setReminder2Days(scheduling.emailReminder2Days);
    setReminder2Unit(scheduling.emailReminder2Unit);
    setReminder3Enabled(scheduling.emailReminder3Enabled);
    setReminder3Days(scheduling.emailReminder3Days);
    setReminder3Unit(scheduling.emailReminder3Unit);
  }, [scheduling]);

  return {
    state: {
      schedulingEnabled, trigger, delayDays, delayUnit,
      reminderEnabled, reminderDays, reminderUnit,
      reminder2Enabled, reminder2Days, reminder2Unit,
      reminder3Enabled, reminder3Days, reminder3Unit,
    },
    setters: {
      setSchedulingEnabled, setTrigger, setDelayDays, setDelayUnit,
      setReminderEnabled, setReminderDays, setReminderUnit,
      setReminder2Enabled, setReminder2Days, setReminder2Unit,
      setReminder3Enabled, setReminder3Days, setReminder3Unit,
    },
    submit,
    handleDiscard,
    isSaving,
    isDirty,
  };
}
