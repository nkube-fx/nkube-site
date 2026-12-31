<div class="announcement"><span class="status-dot"></span> AN OPEN-SOURCE PROJECT IN THE MAKING <span class="announcement-separator">/</span> COMING SOON</div>
<header class="site-header shell">
<a class="brand" href="#top" aria-label="Nkube home"><span class="brand-mark"><parcel:include src="icons/hexagon.svg"></parcel:include><span>n</span></span> nkube<span class="brand-period">.</span></a>
<nav aria-label="Main navigation">
<a href="#about">The idea</a>
<a href="#compatibility">kubectl compatibility</a>
<a href="#workflow">Workflow</a>
</nav>
<a class="header-link" href="#roadmap">Explore the roadmap <parcel:include src="icons/arrow-up-right.svg"></parcel:include></a>
</header>
<main id="top">
<section class="hero shell" aria-labelledby="hero-title">
<div class="hero-grid" aria-hidden="true"></div>
<div class="hero-content">
<div class="eyebrow"><span class="status-dot"></span> THE DEVELOPER CLI FOR KUBERNETES <span class="eyebrow-line"></span> 01 / 04</div>
<div class="hero-copy markdown">

<h1 id="hero-title">Nkube</h1>

Kubernetes for .NET developers.

One native CLI to bring your .NET projects closer to Kubernetes. Build, deploy, test, and debug without losing your flow.

</div>
<div class="hero-actions"><a class="button-primary" href="#about">Meet Nkube <parcel:include src="icons/arrow-right.svg"></parcel:include></a><a class="button-secondary" href="#roadmap">See the roadmap <parcel:include src="icons/arrow-up-right.svg"></parcel:include></a></div>
<div class="hero-footnote"><span>OPEN SOURCE</span><span class="footnote-cross">+</span><span>NATIVE AOT</span><span class="footnote-cross">+</span><span>MADE FOR .NET</span></div>
<div class="hero-delivery markdown">

One tool, three ways to run it. **Native binaries** keep local workflows fast and dependency-free. The **.NET tool** makes Nkube part of your project's versioned toolchain. The **OCI image** brings the same experience to CI pipelines and Kubernetes environments.

</div>
</div>
<div class="hero-index" aria-hidden="true">N / K<br>001—026</div>
</section>
<section class="toolkit shell" id="about">
<div class="section-heading"><span>01 / THE IDEA</span><span class="heading-rule"></span><span>THE NKUBE TOOLKIT</span></div>
<div class="intro-row"><div class="section-copy markdown">

### From your project to your cluster.

Kubernetes is powerful. Getting your application there shouldn't mean stitching together a dozen different workflows. Nkube is being built to make the journey feel like one.

</div><span class="section-aside">A BETTER WAY<br>TO DEVELOP <span>↘</span></span></div>
<div class="feature-grid">
<div class="feature-wrap"><div class="feature-label">01 / SHIP</div><article class="feature feature-orange"><div class="feature-top"><span>01</span><span>↗</span></div><div class="markdown">

### /deploy

Go from an ASP.NET Core project to a development deployment with a workflow built for .NET.

`Build` `Containerize` `Deploy`

</div><div class="feature-bottom">PROJECT → CLUSTER <span>+</span></div></article></div>
<div class="feature-wrap"><div class="feature-label">02 / UNDERSTAND</div><article class="feature feature-lilac"><div class="feature-top"><span>02</span><span>↗</span></div><div class="markdown">

### /inspect

Use the Kubernetes commands you know to find resources, follow logs, and understand what's running.

`Get` `Logs` `Describe`

</div><div class="feature-bottom">CONTEXT → CLARITY <span>+</span></div></article></div>
<div class="feature-wrap"><div class="feature-label">03 / SOLVE</div><article class="feature feature-pink"><div class="feature-top"><span>03</span><span>↗</span></div><div class="markdown">

### /debug

Bring debugging closer to your cluster with a path to attaching your familiar .NET debugger.

`Connect` `Diagnose` `Debug`

</div><div class="feature-bottom">ISSUE → INSIGHT <span>+</span></div></article></div>
</div>
<div class="toolkit-quote markdown">

---

> For the good old days of .NET: Nkube's developer experience is a tribute to the **Super-Duper-Happy-Path (SDHP)** ethos coined by Andreas Håkansson, Steven Robbins, and the [Nancy](https://github.com/NancyFx/Nancy/) contributors (as famously highlighted in [Visual Studio Magazine](https://visualstudiomagazine.com/articles/2013/03/01/simple-web-uis-with-the-nancy-framework.aspx))—where things just work out of the box with sensible defaults, while still letting you customize everything when you need to.

</div>
</section>
<section class="compatibility shell" id="compatibility">
<div class="section-heading"><span>02 / KUBECTL COMPATIBILITY</span><span class="heading-rule"></span><span>SEE IT IN ACTION</span></div>
<div class="compatibility-inner">
<div class="compatibility-copy"><div class="markdown">

### Familiar commands. Native execution.

Nkube's command-line interface is generated from the upstream kubectl Go code, keeping the command structure and options aligned with kubectl.

Core Kubernetes commands are supported natively through a generic workflow. The generated interface covers the wider command tree, while commands not yet implemented remain recognizable and report their support status clearly.

</div><a class="text-link" href="https://asciinema.org/a/lDOvxUtaczJT0CaE" target="_blank" rel="noopener noreferrer">Open recording on asciinema <parcel:include src="icons/arrow-up-right.svg"></parcel:include></a></div>
<div class="recording"><div class="recording-header"><span>NKUBE / LIVE RECORDING</span><span>ASCIINEMA</span></div><div id="asciinema-player"></div></div>
</div>
</section>
<section class="workflow" id="workflow"><div class="shell workflow-inner">
<div class="workflow-copy"><div class="section-heading"><span>03 / THE WORKFLOW</span><span class="heading-rule"></span></div><div class="markdown">

### Less between you and your code.

Nkube keeps the familiar Kubernetes command model where it helps, then adds developer-first workflows where local development and the cluster meet.

The goal: one executable, multiple roles, and a shorter path from an idea to a running application.

</div><a class="text-link" href="#roadmap">See what's coming <parcel:include src="icons/arrow-right.svg"></parcel:include></a></div>
<div class="terminal" aria-label="Example of the planned Nkube workflow"><div class="terminal-header"><div class="terminal-dots"><span></span><span></span><span></span></div><span>YOUR PROJECT / TERMINAL</span><span>EXAMPLE</span></div><div class="terminal-body"><div class="terminal-comment"># A simpler path to Kubernetes</div><div><span class="prompt">$</span> <span data-command>cd MyApi</span></div><div><span class="prompt">$</span> <span data-command>nkube deploy</span></div><div><span class="prompt">$</span> <span data-command>nkube test</span></div><div><span class="prompt">$</span> <span data-command>nkube debug</span><span class="cursor"></span></div><div class="terminal-caption">// A glimpse of the workflow we're building.</div></div><button class="copy-button" type="button" title="Copy example commands" aria-label="Copy example commands"><parcel:include src="icons/copy.svg"></parcel:include><parcel:include src="icons/check.svg"></parcel:include></button></div>
</div></section>
<section class="debug-demo shell" id="debug-demo"><div class="section-heading"><span>04 / INTERACTIVE DEBUG DEMO</span><span class="heading-rule"></span><span>AND THE MAGIC</span></div>
<div class="debug-demo-inner">
<div class="recording"><div class="recording-header"><span>NKUBE / DEBUG SESSION</span><span>ASCIINEMA</span></div><div id="asciinema-player-debug"></div></div>
<div class="debug-demo-copy"><div class="markdown">

### Interactive debug

**Attach a .NET debugger to a running Pod in seconds.**
Most Kubernetes debugging workflows force a trade-off: either bake debug tools into your production images or manually wire up port-forwards, PIDs, and vsdbg sockets. In this proof-of-concept recording, Nkube spins up an isolated debug session using an ephemeral sidecar container, hits a breakpoint inside Program.cs, steps over execution (next), and inspects live local variables over the Debug Adapter Protocol (DAP) — leaving the original workload untouched.

</div><a class="text-link" href="https://asciinema.org/a/bHinhGCrCp4hLQxs" target="_blank" rel="noopener noreferrer">Open recording on asciinema <parcel:include src="icons/arrow-up-right.svg"></parcel:include></a></div>
</div>
</section>
<section class="roadmap shell" id="roadmap"><div class="section-heading"><span>05 / WHAT'S NEXT</span><span class="heading-rule"></span><span>THE ROAD TO PREVIEW</span></div><div class="roadmap-intro markdown">

### Small steps. Big picture.

The first 90 days are about making one useful developer workflow real. Here's where we're headed.

</div><div class="roadmap-grid">
<article class="roadmap-item"><span class="roadmap-number">01</span><span class="roadmap-time">DAYS 01—30</span><div class="markdown">

### Foundation

An installable preview, Native AOT validation, and the Kubernetes commands developers use every day.

</div></article>
<article class="roadmap-item"><span class="roadmap-number">02</span><span class="roadmap-time">DAYS 31—60</span><div class="markdown">

### Project to cluster

An opinionated path from an ASP.NET Core project to a working development deployment.

</div></article>
<article class="roadmap-item"><span class="roadmap-number">03</span><span class="roadmap-time">DAYS 61—90</span><div class="markdown">

### Debug vertical slice

Connect to a workload and hit a breakpoint with a normal .NET debugger.

</div></article>
</div></section>
<section class="closing"><div class="shell closing-inner"><div><div class="eyebrow"><span class="status-dot"></span> STILL IN THE WORKS</div><div class="markdown">

### Built in the open. Just getting started.

Nkube is experimental and under active development. Commands, behavior, and architecture may change before 1.0.

</div></div><a href="#top" class="button-dark">Back to the top <parcel:include src="icons/arrow-up-right.svg"></parcel:include></a></div></section>
</main>
<footer class="site-footer shell"><a class="brand" href="#top"><span class="brand-mark"><parcel:include src="icons/hexagon.svg"></parcel:include><span>n</span></span> nkube<span class="brand-period">.</span></a><span>FOR THE DEVELOPERS BUILDING WHAT'S NEXT.</span><span>OPEN SOURCE / COMING SOON</span></footer>
