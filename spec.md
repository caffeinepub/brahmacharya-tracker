# Specification

## Summary
**Goal:** Replace the static, one-shot AI Guru chat with a real multi-turn conversational AI powered by on-chain Motoko logic.

**Planned changes:**
- Add a stateful chat method to the Motoko backend actor that accepts a conversation history (array of role + message pairs) and the user's latest message, returning a contextually relevant, varied response based on the input and spiritual/brahmacharya domain content
- Update the `useSpiritualGuidance` hook in `useQueries.ts` to send the full accumulated conversation history with each new message to the backend chat method
- Update the `AIGuruChat` frontend component to maintain a local multi-turn message history in state, render a scrollable thread of alternating user and guru message bubbles, and display each new AI response without resetting prior messages

**User-visible outcome:** Users can have a real back-and-forth conversation with the AI Guru, sending multiple messages and receiving distinct, contextually aware replies that reference the ongoing dialogue — rather than a single static response.
