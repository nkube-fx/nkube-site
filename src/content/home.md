## hero

# Nkube

Kubernetes for .NET developers.

One native CLI to bring your .NET projects closer to Kubernetes. Build, deploy, test, and debug without losing your flow.

## delivery

One tool, three ways to run it. **Native binaries** keep local workflows fast and dependency-free. The **.NET tool** makes Nkube part of your project's versioned toolchain. The **OCI image** brings the same experience to CI pipelines and Kubernetes environments.

## introduction

### From your project to your cluster.

Kubernetes is powerful. Getting your application there shouldn't mean stitching together a dozen different workflows. Nkube is being built to make the journey feel like one.

## deploy

### /deploy

Go from an ASP.NET Core project to a development deployment with a workflow built for .NET.

`Build` `Containerize` `Deploy`

## inspect

### /inspect

Use the Kubernetes commands you know to find resources, follow logs, and understand what's running.

`Get` `Logs` `Describe`

## debug

### /debug

Bring debugging closer to your cluster with a path to attaching your familiar .NET debugger.

`Connect` `Diagnose` `Debug`

## toolkit-quote

---

> For the good old days of .NET: Nkube's developer experience is a tribute to the **Super-Duper-Happy-Path (SDHP)** ethos coined by Andreas Håkansson, Steven Robbins, and the [Nancy](https://github.com/NancyFx/Nancy/) contributors (as famously highlighted in [Visual Studio Magazine](https://visualstudiomagazine.com/articles/2013/03/01/simple-web-uis-with-the-nancy-framework.aspx))—where things just work out of the box with sensible defaults, while still letting you customize everything when you need to.

## kubectl

### Familiar commands. Native execution.

Nkube's command-line interface is generated from the upstream kubectl Go code, keeping the command structure and options aligned with kubectl.

Core Kubernetes commands are supported natively through a generic workflow. The generated interface covers the wider command tree, while commands not yet implemented remain recognizable and report their support status clearly.

## workflow

### Less between you and your code.

Nkube keeps the familiar Kubernetes command model where it helps, then adds developer-first workflows where local development and the cluster meet.

The goal: one executable, multiple roles, and a shorter path from an idea to a running application.

## example

```bash
cd MyApi
nkube deploy
nkube test
nkube debug
```

## debug-demo

### Interactive debug

**Attach a .NET debugger to a running Pod in seconds.**
Most Kubernetes debugging workflows force a trade-off: either bake debug tools into your production images or manually wire up port-forwards, PIDs, and vsdbg sockets. In this proof-of-concept recording, Nkube spins up an isolated debug session using an ephemeral sidecar container, hits a breakpoint inside Program.cs, steps over execution (next), and inspects live local variables over the Debug Adapter Protocol (DAP) — leaving the original workload untouched.


## roadmap-intro

### Small steps. Big picture.

The first 90 days are about making one useful developer workflow real. Here's where we're headed.

## foundation

### Foundation

An installable preview, Native AOT validation, and the Kubernetes commands developers use every day.

## project-to-cluster

### Project to cluster

An opinionated path from an ASP.NET Core project to a working development deployment.

## debug-slice

### Debug vertical slice

Connect to a workload and hit a breakpoint with a normal .NET debugger.

## closing

### Built in the open. Just getting started.

Nkube is experimental and under active development. Commands, behavior, and architecture may change before 1.0.
