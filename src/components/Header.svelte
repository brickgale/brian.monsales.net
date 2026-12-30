<script lang="ts">
  import { onMount } from "svelte";
  import { nav } from "../data/site";

  let open = $state(false);
  let dark = $state(false);
  let active = $state("");

  const icons = {
    sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
    moon: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
    menu: "M4 6h16M4 12h16M4 18h16",
    close: "M6 6l12 12M18 6 6 18",
  };

  function toggleTheme() {
    dark = !dark;
    const theme = dark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }

  onMount(() => {
    dark = document.documentElement.dataset.theme === "dark";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) active = `#${entry.target.id}`;
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });
</script>

{#snippet icon(path: string)}
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"><path d={path} /></svg
  >
{/snippet}

<svelte:window onkeydown={(e) => e.key === "Escape" && (open = false)} />

<header class="fixed inset-x-0 top-3 z-50 px-6">
  <div
    class="mx-auto max-w-[1112px] rounded-3xl border border-white/12 bg-[#101413]/80 text-white shadow-lg backdrop-blur-md"
  >
    <div class="flex items-center justify-between py-2 pr-2 pl-5">
      <a href="#home" class="flex items-center gap-2.5 font-display text-lg font-bold">
        <span class="logo inline-block size-6 bg-white"></span>
        Brian Monsales
      </a>
      <div class="flex items-center gap-1">
        <nav class="hidden items-center md:flex" aria-label="Main">
          {#each nav as link}
            <a
              href={link.href}
              class="rounded-full px-3 py-2 text-sm transition-colors hover:text-white {active ===
              link.href
                ? 'text-accent-soft'
                : 'text-white/65'}">{link.label}</a
            >
          {/each}
        </nav>
        <button
          class="grid size-10 place-items-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
          onclick={toggleTheme}
          aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
        >
          {@render icon(dark ? icons.sun : icons.moon)}
        </button>
        <button
          class="grid size-10 place-items-center rounded-full hover:bg-white/10 md:hidden"
          onclick={() => (open = !open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {@render icon(open ? icons.close : icons.menu)}
        </button>
      </div>
    </div>
    {#if open}
      <nav class="flex flex-col border-t border-white/10 p-2 md:hidden" aria-label="Mobile">
        {#each nav as link}
          <a
            href={link.href}
            onclick={() => (open = false)}
            class="rounded-xl px-4 py-3 text-white/80 hover:bg-white/10">{link.label}</a
          >
        {/each}
      </nav>
    {/if}
  </div>
</header>
