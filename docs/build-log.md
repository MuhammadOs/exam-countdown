# Build log: where the AI got it wrong, and how it was caught

Real mistakes from building this demo with Claude Code. Use them for the slide «هو الـ AI بيغلط؟».

| Task | What the AI did wrong | What caught it | Fix |
|---|---|---|---|
| 3 | Called `setState` from inside `useEffect` through a helper function. React's lint rule forbids it (it can cause extra renders). | `npm run lint` failed: `react-hooks/set-state-in-effect`. | Moved the loading code inside the effect, with a "cancelled" flag, and made «حاول تاني» re-run the effect. |
