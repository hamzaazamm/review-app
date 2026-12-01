import { EMAIL_TEMPLATE_MODAL_TABS } from "@/utils/constants/emailTemplateModal";
import {
  getModalTemplateSignature,
  toModalTemplateState,
} from "@/utils/helpers/emailTemplateModal";

export function buildEmailTemplateStateMap(templates) {
  return EMAIL_TEMPLATE_MODAL_TABS.reduce((acc, tab) => ({
    ...acc,
    [tab.type]: toModalTemplateState(
      templates.find((template) => template.type === tab.type),
      tab.type
    ),
  }), {});
}

export function buildEmailTemplateSignatures(stateMap) {
  return Object.fromEntries(
    Object.entries(stateMap).map(([type, settings]) => [type, getModalTemplateSignature(settings)])
  );
}
