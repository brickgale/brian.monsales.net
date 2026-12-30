<script lang="ts">
  import { email } from "../data/site";

  let label = $state("Copy email");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      label = "Copied";
    } catch {
      label = "Copy failed";
    }
    setTimeout(() => (label = "Copy email"), 2000);
  }
</script>

<button type="button" class="btn btn-ghost" onclick={copy} aria-live="polite">{label}</button>
