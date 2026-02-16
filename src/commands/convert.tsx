
import React from "react";
import { ActionPanel, Action, Form, Clipboard, Toast, showToast } from "@raycast/api";
import { convertToBlockText } from "../utils/convert";

export default function Command() {
async function handleSubmit(values: { text: string }) {
const converted = convertToBlockText(values.text ?? null);
if (!converted) {
await showToast({ style: Toast.Style.Failure, title: "No text provided" });
return;
}
await Clipboard.copy(converted);
await showToast({ style: Toast.Style.Success, title: "Copied", message: converted });
} 
 return (
     <Form
         actions={
             <ActionPanel>
                 <Action.SubmitForm title="Convert & Copy" onSubmit={handleSubmit} />
             </ActionPanel>
         }
     >
         <Form.TextArea id="text" title="Text to convert" placeholder='Type or paste text, e.g. "ok"' />
     </Form>
 );
}