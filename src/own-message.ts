// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: 2026 avtc <tarasenkov@gmail.com>

/**
 * Messages the extension sends on its own account: the prompts after an empty
 * response, the warning after a search it aborted.
 *
 * Each is a custom message of the type `unstuck`, so the session shows and
 * stores it as the extension's, not as something the person typed. The model
 * reads its text the way it reads a user message.
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

/** The custom type of the extension's own messages. */
const OWN_MESSAGE_TYPE = "unstuck";
const SHOWN = true;
const STARTS_A_TURN = true;

/**
 * Send `text` to the agent as the extension's own message. It starts a turn
 * when none runs, and follows the running one otherwise.
 */
export function sendOwnMessage(pi: Pick<ExtensionAPI, "sendMessage">, text: string): void {
  pi.sendMessage(
    { customType: OWN_MESSAGE_TYPE, content: text, display: SHOWN },
    { deliverAs: "followUp", triggerTurn: STARTS_A_TURN },
  );
}
