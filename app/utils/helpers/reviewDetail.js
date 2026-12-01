import {
  ArchiveIcon,
  CheckIcon,
  DeleteIcon,
  FlagIcon,
  UndoIcon,
  XIcon,
} from "@shopify/polaris-icons";

export function buildModerationActionGroup({
  status,
  isSubmitting,
  isDisabled,
  onApprove,
  onReject,
  onSpam,
  onArchive,
  onRestore,
  onDelete,
}) {
  const common = (intent) => ({
    loading: isSubmitting(intent),
    disabled: isDisabled,
  });

  const actionsByStatus = {
    pending: [
      { content: "Publish", icon: CheckIcon, onAction: onApprove, ...common("approve") },
      { content: "Reject", icon: XIcon, onAction: onReject, destructive: true, ...common("reject") },
      { content: "Spam", icon: FlagIcon, onAction: onSpam, ...common("spam") },
    ],
    published: [
      { content: "Archive", icon: ArchiveIcon, onAction: onArchive, ...common("archive") },
      { content: "Reject", icon: XIcon, onAction: onReject, destructive: true, ...common("reject") },
      { content: "Spam", icon: FlagIcon, onAction: onSpam, ...common("spam") },
    ],
    rejected: [
      { content: "Publish", icon: CheckIcon, onAction: onApprove, ...common("approve") },
      { content: "Archive", icon: ArchiveIcon, onAction: onArchive, ...common("archive") },
    ],
    spam: [
      { content: "Not spam - restore", icon: UndoIcon, onAction: onRestore, ...common("restore") },
    ],
    archived: [
      { content: "Publish", icon: CheckIcon, onAction: onApprove, ...common("approve") },
      { content: "Restore to pending", icon: UndoIcon, onAction: onRestore, ...common("restore") },
    ],
  };

  const actions = [
    ...(actionsByStatus[status] || []),
    {
      content: "Delete",
      icon: DeleteIcon,
      onAction: onDelete,
      destructive: true,
      ...common("delete"),
    },
  ];

  return actions.length ? [{ title: "Moderation", actions }] : [];
}
