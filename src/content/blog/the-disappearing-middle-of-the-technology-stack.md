---
title: "The Disappearing Middle of the Technology Stack"
description: "My hypothesis is that AI will significantly shrink the middle layer of the technology stack, changing how we build software and where value lies."
pubDate: 2026-12-26
tags: ["ai", "architecture", "software", "engineering"]
pinned: false
draft: false
---

A significant portion of the technology we have built over the years exists to make other technology easier to work with.

I see the technology landscape as having three broad layers: foundational technologies, intermediary technologies that make foundational technologies easier to work with, and applications that solve real-world problems.

My hypothesis is that AI will significantly shrink the middle layer, fundamentally changing how we build software and where value lies in the technology stack.

## The three layers of technology

<figure style="margin:2rem 0;padding:clamp(12px,3vw,20px);border:1px solid #dedede;border-radius:10px;font-family:inherit;">
<div style="padding:16px;border-radius:7px;background:#E4EEE6;color:#254D38;line-height:1.5;"><small style="display:block;font-size:.75rem;">Layer 3</small><strong style="display:block;font-size:1.15rem;">Value creation</strong><span style="display:block;">Applications and vertical solutions that solve real-world problems.</span><small style="display:block;font-size:.8rem;margin-top:6px;">Healthcare · Banking · CRM · E-commerce · Logistics</small></div><div aria-hidden="true" style="text-align:center;color:#777;font-size:1.2rem;line-height:1.5;">↑</div><div style="padding:16px;border-radius:7px;background:#F8E8D5;color:#91551D;line-height:1.5;"><small style="display:block;font-size:.75rem;">Layer 2</small><strong style="display:block;font-size:1.15rem;">Abstraction and enablement</strong><span style="display:block;">Technology that makes other technology easier to work with.</span><small style="display:block;font-size:.8rem;margin-top:6px;">Frameworks · Agent orchestration · Low-code platforms · Management interfaces</small></div><div aria-hidden="true" style="text-align:center;color:#777;font-size:1.2rem;line-height:1.5;">↑</div><div style="padding:16px;border-radius:7px;background:#E2E9F2;color:#304B70;line-height:1.5;"><small style="display:block;font-size:.75rem;">Layer 1</small><strong style="display:block;font-size:1.15rem;">Foundational capabilities</strong><span style="display:block;">Technology that provides the building blocks for creating and running software.</span><small style="display:block;font-size:.8rem;margin-top:6px;">Operating systems · Browsers · Programming languages · Cloud computing · AI models and coding agents</small></div>
<figcaption style="margin-top:12px;font-size:.85rem;line-height:1.5;color:#666;">Figure 1. A functional view of the three layers of technology.</figcaption>
</figure>

At the bottom are what I would consider foundational technologies. Operating systems, programming languages, browsers, cloud computing and, increasingly, technologies like Claude Code.

The middle layer consists of technologies that we have built to make these foundational technologies easier to work with. Frameworks like React, agent orchestration frameworks, low-code platforms and the various user interfaces we have built to manage underlying technologies fall into this category.

At the top are the applications where someone has taken these technological capabilities, applied their understanding of a domain and built something that delivers value to an end user.

These are not strictly architectural layers. Depending on how a technology is used, it could fall into more than one category.

## The cost of the middle layer

There is a reason we built so many layers of abstraction. As humans, we have limitations in how much complexity we can manage, how much we can learn and how much code we can write and maintain.

Frameworks have helped us overcome some of these limitations. But they have also introduced their own set of problems.

Frameworks are opinionated. When we adopt a framework, we are adopting someone else's way of solving a problem. We make architectural decisions based on the capabilities and limitations of the framework, sometimes at the expense of what would be the best solution for our particular problem.

We spend a considerable amount of engineering capacity learning these technologies, managing dependencies, working around their limitations and keeping up with upgrades. A decision made to accelerate development five years ago can become a significant maintenance burden today.

In some cases, we introduce additional layers of abstraction to manage the complexity introduced by an earlier layer of abstraction.

We have accepted these trade-offs because the alternative was more expensive. Building directly on the foundational technologies required more expertise, more people and more time.

AI changes that equation.

## Do we still need the same layers of abstraction?

Take React as an example. If an AI agent has a good understanding of the underlying capabilities of a browser and can build, test and maintain an application using those capabilities, would we still make the same decision to use React? Which of the problems React solves would we still need it to solve?

I have similar questions about some of the agent orchestration frameworks being built today. As agents become more capable of planning, delegating, managing context and coordinating work, how much of the orchestration we are building around them will still be necessary?

Another example is low-code and no-code platforms. A significant part of their value proposition has been enabling people who don't know how to write code to build applications. AI is now giving those same people the ability to build applications using actual code, without necessarily being constrained by the capabilities of a low-code platform.

In each of these examples, a technology that was built to address a limitation of the human building the software is now competing with AI's ability to overcome that limitation.

I expect AI itself to become a substitute for some of these layers of abstraction.

## The compression of the technology stack

<figure style="margin:2rem 0;padding:clamp(12px,3vw,20px);border:1px solid #dedede;border-radius:10px;font-family:inherit;">
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(8px,3vw,18px);"><div style="display:flex;flex-direction:column;gap:6px;min-width:0;"><strong style="text-align:center;color:#333;font-size:clamp(.8rem,2.6vw,1rem);line-height:1.3;margin-bottom:4px;">Traditional stack</strong><div style="min-height:66px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#E4EEE6;color:#254D38;border-radius:6px;padding:8px 5px;text-align:center;line-height:1.3;font-size:clamp(.78rem,2.6vw,1rem);"><strong>Value creation</strong></div><div style="min-height:120px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#F8E8D5;color:#91551D;border-radius:6px;padding:8px 5px;text-align:center;line-height:1.3;font-size:clamp(.78rem,2.6vw,1rem);"><strong>Middle layers</strong><small style="font-size:.76rem;margin-top:5px;">Frameworks, tools and abstractions</small></div><div style="min-height:84px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#E2E9F2;color:#304B70;border-radius:6px;padding:8px 5px;text-align:center;line-height:1.3;font-size:clamp(.78rem,2.6vw,1rem);"><strong>Foundations</strong></div></div><div style="display:flex;flex-direction:column;gap:6px;min-width:0;"><strong style="text-align:center;color:#333;font-size:clamp(.8rem,2.6vw,1rem);line-height:1.3;margin-bottom:4px;">Possible future stack</strong><div style="min-height:116px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#E4EEE6;color:#254D38;border-radius:6px;padding:8px 5px;text-align:center;line-height:1.3;font-size:clamp(.78rem,2.6vw,1rem);"><strong>Value creation</strong><small style="font-size:.76rem;margin-top:5px;">More specialized and tailored solutions</small></div><div style="min-height:36px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#F8E8D5;color:#91551D;border-radius:6px;padding:8px 5px;text-align:center;line-height:1.3;font-size:clamp(.78rem,2.6vw,1rem);"><strong>Thinner middle layer</strong></div><div style="min-height:118px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#E2E9F2;color:#304B70;border-radius:6px;padding:8px 5px;text-align:center;line-height:1.3;font-size:clamp(.78rem,2.6vw,1rem);"><strong>AI + Foundations</strong><small style="font-size:.76rem;margin-top:5px;">Intelligence and execution</small></div></div></div>
<figcaption style="margin-top:12px;font-size:.85rem;line-height:1.5;color:#666;">Figure 2. A possible evolution of the technology stack with AI. A conceptual illustration, not a quantitative forecast.</figcaption>
</figure>

I see a future where we have increasingly powerful foundational technologies at one end and increasingly specialized applications at the other, with fewer intermediary technologies.

Foundational technologies that are composable, well-documented and accessible programmatically will become increasingly valuable. They give AI the building blocks to solve a wide variety of problems without prescribing how those problems should be solved.

At the application layer, I expect to see much more specialization.

There are many business problems today that do not warrant the investment required to build a custom software solution. Instead, businesses adopt generic solutions and change their processes to accommodate the software.

If the economics of building and maintaining software change significantly, we could see more businesses building software around their processes rather than building their processes around software.

We could also see software being built for a whole category of problems that we have historically addressed through manual processes because the cost of developing software could not be justified.

## Not all complexity is the same

There is an important distinction between technologies that help humans manage complexity and technologies that solve problems that are inherently complex.

<figure style="margin:2rem 0;padding:clamp(12px,3vw,20px);border:1px solid #dedede;border-radius:10px;font-family:inherit;">
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px;"><div style="border-radius:7px;padding:16px;background:#F8E8D5;color:#91551D;display:flex;flex-direction:column;line-height:1.5;"><strong style="display:block;min-height:3em;font-size:1rem;">Abstractions that address human limitations</strong><div style="border-top:1px solid currentColor;opacity:.8;margin:8px 0;"></div><ul style="font-size:.9rem;line-height:1.5;padding-left:1.15em;margin:0 0 12px;"><li style="margin:.35em 0;">Code scaffolding</li><li style="margin:.35em 0;">Visual API builders</li><li style="margin:.35em 0;">Configuration interfaces</li><li style="margin:.35em 0;">Boilerplate generation</li><li style="margin:.35em 0;">Low-code development tools</li></ul><strong style="margin-top:auto;border-top:1px solid currentColor;padding-top:10px;font-size:.85rem;">Potentially less relevant with AI</strong></div><div style="border-radius:7px;padding:16px;background:#E2E9F2;color:#304B70;display:flex;flex-direction:column;line-height:1.5;"><strong style="display:block;min-height:3em;font-size:1rem;">Abstractions that address inherent complexity</strong><div style="border-top:1px solid currentColor;opacity:.8;margin:8px 0;"></div><ul style="font-size:.9rem;line-height:1.5;padding-left:1.15em;margin:0 0 12px;"><li style="margin:.35em 0;">Distributed computing</li><li style="margin:.35em 0;">Transaction management</li><li style="margin:.35em 0;">Security and authorization</li><li style="margin:.35em 0;">Fault tolerance</li><li style="margin:.35em 0;">Data consistency</li></ul><strong style="margin-top:auto;border-top:1px solid currentColor;padding-top:10px;font-size:.85rem;">Continues to provide value</strong></div></div>
<figcaption style="margin-top:12px;font-size:.85rem;line-height:1.5;color:#666;">Figure 3. Two types of complexity that intermediary technologies help address. Many technologies address both.</figcaption>
</figure>

AI may make it easier to write code for a distributed system, but it doesn't eliminate the inherent complexity of distributed computing. There is tremendous value in leveraging technologies that have solved these problems well.

There is also value in standardization and reuse within a software organization. One of my concerns with agentic development is that the ease with which we can now build software could lead to multiple implementations of essentially the same capability within an organization. We could end up with a lot more software without necessarily having better software.

I don't advocate for building everything ourselves simply because we now have the ability to do so.

However, I would like us to be more intentional about why we introduce a layer of abstraction into our technology stack and whether the value it provides continues to justify the dependency we are taking on.

## Rethinking build vs. buy

For those of us leading software organizations, there are some immediate implications.

Historically, our build-versus-buy decisions have been heavily influenced by the cost of development, the expertise available within our teams and our capacity to maintain what we build.

How often have we adopted a third-party technology that met 80% of our needs because building something that met 100% of our needs was not economically viable? And how much engineering capacity have we subsequently spent trying to address that remaining 20%?

We also tend to evaluate the cost of adopting a technology at the time of adoption. The longer-term costs of architectural constraints, dependencies, upgrades and eventually migrating away from that technology are much harder to quantify.

As the cost of developing software comes down, some of these decisions may have very different outcomes. We still need to account for the cost of operating, securing and maintaining the software, but the economics of the decision are changing.

I would like to see engineering teams revisit some of their assumptions about what they need a framework for, what they need a third-party platform for and what they could reasonably build themselves.

## What does this mean for technology companies?

If I were building a technology company whose primary value proposition was making another technology easier to consume, I would be concerned about the long-term sustainability of that value proposition.

If AI can interact directly with the underlying technology, what value does my product continue to provide?

I see opportunities at both ends of the technology stack.

At the foundational layer, there is value in building robust, composable capabilities that can be consumed directly by AI. I expect the quality of APIs, documentation and programmatic access to become increasingly important.

At the application layer, there is value in deep domain expertise, access to data and an understanding of the problems businesses are trying to solve.

As the barriers to building software come down, I expect domain expertise to become a more significant differentiator. Companies that previously did not have the technical expertise or resources to translate their domain knowledge into software may now be able to do so.

This could change who builds software, what problems we build software for and where value accrues across the technology industry.

## Where do we go from here?

Much of the conversation around agentic development today is centered on developer productivity. We are measuring how much faster we can write code, deliver features and build applications.

I would argue that we also need to spend time questioning the way we architect software in the first place.

If we continue to build the same applications using the same frameworks, the same abstractions and the same architectural patterns, we are applying AI to a way of working that evolved around human limitations.

**How much of our technology stack exists because the problems we are solving are inherently complex, and how much of it exists because we, as humans, needed them to be simpler?**

Until recently, we didn't have much of a reason to distinguish between the two. Now we do.

I suspect that as we make that distinction, we will find that we need considerably less technology in the middle.
