import { FormSaveBar } from "@/components/common";
import { AppFooterHelp } from "@/components/common/AppFooterHelp";
import EmailSchedulingCard from "@/components/settings/email/EmailSchedulingCard";
import SchedulingSummaryCard from "@/components/settings/email/SchedulingSummaryCard";
import { usePersistedBanner } from "@/hooks/usePersistedBanner";
import { useRequestScheduling } from "@/hooks/useRequestScheduling";
import { shopSettingsRepository } from "@/repositories/shop-settings.repository";
import { authenticate } from "@/shopify.server";
import {
  EMAIL_WORKFLOW_DEFAULTS,
  getEmailWorkflowDefaultsForShop,
} from "@/utils/constants/emailWorkflowDefaults";
import { SCHEDULING_INTENTS } from "@/utils/constants/emails";
import { APP_PATHS, PUBLIC_PATHS } from "@/utils/constants/paths";
import { Banner, BlockStack, InlineStack, Layout, Link, List, Page } from "@shopify/polaris";
import { useLoaderData, useNavigate } from "react-router";

function parseScheduleAmount(value, fallback) {
  const parsed = parseInt(value, 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(Math.max(parsed, 0), 30);
}

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shop = await shopSettingsRepository.getByShop(session.shop);
  const workflowDefaults = getEmailWorkflowDefaultsForShop(shop);

  return {
    scheduling: {
      emailSchedulingEnabled: workflowDefaults.emailSchedulingEnabled,
      emailTrigger: workflowDefaults.emailTrigger,
      emailDelayDays: String(workflowDefaults.emailDelayDays),
      emailDelayUnit: workflowDefaults.emailDelayUnit,
      emailReminderEnabled: workflowDefaults.emailReminderEnabled,
      emailReminderDays: String(workflowDefaults.emailReminderDays),
      emailReminderUnit: workflowDefaults.emailReminderUnit,
      emailReminder2Enabled: workflowDefaults.emailReminder2Enabled,
      emailReminder2Days: String(workflowDefaults.emailReminder2Days),
      emailReminder2Unit: workflowDefaults.emailReminder2Unit,
      emailReminder3Enabled: workflowDefaults.emailReminder3Enabled,
      emailReminder3Days: String(workflowDefaults.emailReminder3Days),
      emailReminder3Unit: workflowDefaults.emailReminder3Unit,
    },
  };
};

export const action = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent !== SCHEDULING_INTENTS.SAVE) {
    return Response.json({ error: "Unknown intent" }, { status: 400 });
  }

  await shopSettingsRepository.update(session.shop, {
    emailSchedulingEnabled: formData.get("emailSchedulingEnabled") === "true",
    emailTrigger: formData.get("emailTrigger") || EMAIL_WORKFLOW_DEFAULTS.trigger,
    emailDelayDays: parseScheduleAmount(formData.get("emailDelayDays"), EMAIL_WORKFLOW_DEFAULTS.delayDays),
    emailDelayUnit: formData.get("emailDelayUnit") || EMAIL_WORKFLOW_DEFAULTS.delayUnit,
    emailReminderEnabled: formData.get("emailReminderEnabled") === "true",
    emailReminderDays: parseScheduleAmount(formData.get("emailReminderDays"), EMAIL_WORKFLOW_DEFAULTS.reminderDays),
    emailReminderUnit: formData.get("emailReminderUnit") || EMAIL_WORKFLOW_DEFAULTS.reminderUnit,
    emailReminder2Enabled: formData.get("emailReminder2Enabled") === "true",
    emailReminder2Days: parseScheduleAmount(formData.get("emailReminder2Days"), EMAIL_WORKFLOW_DEFAULTS.reminder2Days),
    emailReminder2Unit: formData.get("emailReminder2Unit") || EMAIL_WORKFLOW_DEFAULTS.reminder2Unit,
    emailReminder3Enabled: formData.get("emailReminder3Enabled") === "true",
    emailReminder3Days: parseScheduleAmount(formData.get("emailReminder3Days"), EMAIL_WORKFLOW_DEFAULTS.reminder3Days),
    emailReminder3Unit: formData.get("emailReminder3Unit") || EMAIL_WORKFLOW_DEFAULTS.reminder3Unit,
  });

  return Response.json({ success: true, intent });
};

export default function RequestSchedulingPage() {
  const { scheduling } = useLoaderData();
  const navigate = useNavigate();
  const [showBanner, setShowBanner] = usePersistedBanner("spark_banner_request_scheduling");
  const { state, setters, submit, handleDiscard, isSaving, isDirty } = useRequestScheduling(scheduling);

  return (
    <Page
      title="Request Scheduling"
      fullWidth
      primaryAction={{
        content: "View requests",
        onAction: () => navigate(APP_PATHS.settingsRequestReviews),
      }}
      secondaryActions={[{
        content: showBanner ? "Hide guide" : "Show guide",
        onAction: () => setShowBanner((previous) => !previous),
      }]}
    >
      <FormSaveBar
        id="request-scheduling-save-bar"
        open={isDirty}
        saving={isSaving}
        onSave={submit}
        onDiscard={handleDiscard}
      />

      <Layout>
        <Layout.Section>
          <BlockStack gap="500">
            {showBanner && (
              <Banner title="How request scheduling works" onDismiss={() => setShowBanner(false)}>
                <BlockStack gap="400">
                  <List type="bullet">
                    <List.Item>
                      Choose which order event triggers a review request — created, paid, fulfilled,
                      delivered, or archived. Only the selected trigger creates request rows; all other
                      webhooks are received but ignored.
                    </List.Item>
                    <List.Item>
                      Set a delay to give customers time to receive their order before asking for a
                      review — or choose &quot;Immediately&quot; to queue the email right away.
                    </List.Item>
                    <List.Item>
                      Enable reminders to follow up if no review is submitted. Reminders are skipped
                      automatically if all products in the order are already reviewed.
                    </List.Item>
                    <List.Item>
                      Up to three follow-up reminders can be chained: each fires after the previous
                      one is sent. Enable the second and third reminders once the first is active.
                    </List.Item>
                    <List.Item>
                      Emails are sent by the background scheduler every 60 seconds. Use
                      &quot;Send pending now&quot; on the Request Reviews page to process them immediately.
                    </List.Item>
                  </List>
                  <Link url={PUBLIC_PATHS.helpRequestReviews} target="_blank">
                    Learn more in the request reviews guide →
                  </Link>
                </BlockStack>
              </Banner>
            )}
            <EmailSchedulingCard
              state={state}
              setters={setters}
              saving={isSaving}
              isDirty={isDirty}
              onSave={submit}
            />
          </BlockStack>
          <InlineStack align="center">
            <AppFooterHelp
              links={[{ label: "View Request Reviews Guide", url: PUBLIC_PATHS.helpRequestReviews }]}
            />
          </InlineStack>
        </Layout.Section>

        <Layout.Section variant="oneThird">
          <SchedulingSummaryCard state={state} />
        </Layout.Section>
      </Layout>
    </Page>
  );
}
