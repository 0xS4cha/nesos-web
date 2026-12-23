# Adding a scene to the island

A scene is what the island shows during a section: the player, the timer, a call.

1. Add its name to `Scene` in `src/lib/island.tsx`.
2. Write its component in `src/components/Island.tsx`, next to the others, and return it from `content()`. Give it a width: the island takes the size of what it holds.
3. If it changes over time or has buttons, keep its state in `useDemo` in `src/lib/demo.ts`. There it lives on while another scene shows.
4. Add its texts to `src/strings.ts`, in English and French.
5. Show it from a section:

   ```tsx
   const section = useRef<HTMLElement>(null);
   useScene(section, "timer");
   return <section ref={section}>…</section>;
   ```

Then go through the [checks](getting-started.md#before-you-open-a-pull-request). Look closely at 390 px: an open island is almost as wide as the screen there, so the section needs free space at its top.
