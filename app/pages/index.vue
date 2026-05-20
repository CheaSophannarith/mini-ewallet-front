<template>
  <div class="min-h-screen bg-background p-10 space-y-10">

    <!-- Tailwind color swatches -->
    <section class="space-y-2">
      <h2 class="text-2xl font-bold text-foreground">Tailwind Colors</h2>
      <div class="flex flex-wrap gap-3">
        <div class="w-16 h-16 rounded bg-red-500 flex items-center justify-center text-white text-xs">red</div>
        <div class="w-16 h-16 rounded bg-blue-500 flex items-center justify-center text-white text-xs">blue</div>
        <div class="w-16 h-16 rounded bg-green-500 flex items-center justify-center text-white text-xs">green</div>
        <div class="w-16 h-16 rounded bg-yellow-400 flex items-center justify-center text-black text-xs">yellow</div>
        <div class="w-16 h-16 rounded bg-purple-500 flex items-center justify-center text-white text-xs">purple</div>
        <div class="w-16 h-16 rounded bg-pink-500 flex items-center justify-center text-white text-xs">pink</div>
        <div class="w-16 h-16 rounded bg-slate-800 flex items-center justify-center text-white text-xs">slate</div>
      </div>
    </section>

    <!-- shadcn Button variants -->
    <section class="space-y-2">
      <h2 class="text-2xl font-bold text-foreground">Button Variants</h2>
      <div class="flex flex-wrap gap-3">
        <Button>Default</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
      </div>
    </section>

    <!-- shadcn Button sizes -->
    <section class="space-y-2">
      <h2 class="text-2xl font-bold text-foreground">Button Sizes</h2>
      <div class="flex flex-wrap items-center gap-3">
        <Button size="sm">Small</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon">+</Button>
      </div>
    </section>

    <!-- Tailwind typography -->
    <section class="space-y-2">
      <h2 class="text-2xl font-bold text-foreground">Typography</h2>
      <p class="text-xs text-muted-foreground">text-xs muted</p>
      <p class="text-sm text-foreground">text-sm foreground</p>
      <p class="text-base font-medium">text-base medium</p>
      <p class="text-lg font-semibold">text-lg semibold</p>
      <p class="text-xl font-bold text-primary">text-xl bold primary</p>
    </section>

    <!-- shadcn card-like box using Tailwind -->
    <section class="space-y-2">
      <h2 class="text-2xl font-bold text-foreground">Card (Tailwind only)</h2>
      <div class="rounded-lg border bg-card text-card-foreground shadow-sm p-6 max-w-sm space-y-3">
        <h3 class="font-semibold text-lg">Card Title</h3>
        <p class="text-sm text-muted-foreground">This card uses shadcn CSS variables via Tailwind.</p>
        <Button class="w-full">Action</Button>
      </div>
    </section>

  </div>
</template>
