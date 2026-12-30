<script lang="ts">
  import { onMount } from "svelte";

  let canvas: HTMLCanvasElement;

  /** A dot grid that brightens and parts around the pointer. Draws only when something changes. */
  onMount(() => {
    const ctx = canvas.getContext("2d");
    const host = canvas.parentElement;
    if (!ctx || !host) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gap = 30;
    const reach = 140;
    const pointer = { x: -999, y: -999 };
    const eased = { x: -999, y: -999 };
    let frame = 0;

    function draw() {
      frame = 0;
      eased.x += (pointer.x - eased.x) * 0.14;
      eased.y += (pointer.y - eased.y) * 0.14;
      const { clientWidth: width, clientHeight: height } = canvas;
      ctx!.clearRect(0, 0, width, height);
      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          const dx = x - eased.x;
          const dy = y - eased.y;
          const d = Math.hypot(dx, dy) || 1;
          const force = Math.max(0, 1 - d / reach);
          ctx!.fillStyle = force
            ? `rgba(45, 212, 191, ${0.18 + force * 0.75})`
            : "rgba(148, 163, 160, 0.18)";
          ctx!.beginPath();
          ctx!.arc(x + (dx / d) * force * 9, y + (dy / d) * force * 9, 1.4 + force, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
      if (Math.abs(pointer.x - eased.x) + Math.abs(pointer.y - eased.y) > 0.5) queue();
    }

    function queue() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function resize() {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      queue();
    }

    function move(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      queue();
    }

    function leave() {
      pointer.x = pointer.y = -999;
      queue();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (!still) {
      host.addEventListener("pointermove", move);
      host.addEventListener("pointerleave", leave);
    }
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  });
</script>

<canvas bind:this={canvas} class="pointer-events-none absolute inset-0 size-full" aria-hidden="true"
></canvas>
