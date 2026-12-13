export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  tags: readonly string[];
  externalLink?: string;
} & (
  | { publishedAt: string; originalPostDate?: string }
  | { publishedAt?: never; originalPostDate: string }
);

// The blog content guide estimates reading time at 200 words per minute.
export function estimatedReadTime(content: string): string {
  const text = content.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const words = text.match(/[\p{L}\p{N}]+(?:['’.,-][\p{L}\p{N}]+)*/gu) ?? [];
  return `About ${Math.max(1, Math.ceil(words.length / 200))} min read`;
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    id: 'unifying-production-ai-agent',
    title: 'From five agent contexts to one',
    excerpt: 'Why I led the move to a shared agent runtime, and what it changed for memory and general-purpose tasks.',
    publishedAt: '2026-12-06',
    tags: ['AI Agents', 'Architecture', 'Context Engineering'],
    content: `When our agent lost track of a request, the problem was often in a handoff. OKTAI ran with five LangGraph contexts. Each handled part of the work, but the next context could miss a decision or a detail that mattered to the user. We saw some steps repeated because the next context did not have the same view of the task.

## The decision

I reviewed research on context management and chose a shared runtime in the Claude Agent SDK. We moved to it in a month. That decision made it easier to carry the user's goal and earlier steps between stages of a task. It also helped us handle general-purpose requests without making the user fit one of five workflows.

It was a production migration. I had to think about how to move existing workflows while keeping the product usable. I wrote regression tests for agent behavior and used production eval results to decide when changes were ready.

## What became easier to build

With one runtime, I had a clearer place to add [persistent user memory](/blog/agent-memory-that-survives/). I also wrote the [document retrieval code that returns citations](/blog/rag-that-cites-sources/), so the agent could use the user's documents and show where it got an answer.

When an agent repeats work now, I first look at what information was available when it took that step. That gives me a concrete place to start debugging.`,
  },
  {
    id: 'rag-that-cites-sources',
    title: 'RAG that cites its sources',
    excerpt: 'How I built document retrieval for an AI agent so users could check the evidence behind an answer.',
    publishedAt: '2026-12-06',
    tags: ['AI Agents', 'RAG', 'Evaluations'],
    content: `A user can answer a question from a document more quickly with an agent. They still need a way to check the passage the answer came from. That was the requirement I worked from when I wrote the document retrieval pipeline for OKTAI.

## Keep the evidence with the answer

Retrieval-augmented generation, or RAG, gives the model relevant text from a document before it replies. For citations to be useful, the reply needs to point back to the passage it used. A file name alone can leave the user searching through a long document to verify one sentence.

I wrote the Python retrieval code that brought document passages into the agent's context and kept the citations available for the response. A user could then open the source and judge whether the answer matched it.

## Test what happens when the source is missing

A useful evaluation includes both a question with an answer in the documents and one the documents can't answer. For the first, I want to see the right passage cited. For the second, I want the agent to say it didn't find enough evidence. I'd include both cases before changing how the agent retrieves or uses documents.`,
  },
  {
    id: 'agent-memory-that-survives',
    title: 'Agent memory that survives the session',
    excerpt: 'What I learned from building persistent memory for an AI agent, including when a saved fact belongs in a reply.',
    publishedAt: '2026-12-06',
    tags: ['AI Agents', 'Memory', 'Context Engineering'],
    content: `A user who already told an agent how they work shouldn't have to start from scratch the next time they open it. Once we [moved to a shared runtime](/blog/unifying-production-ai-agent/), I wrote a Python memory layer so the agent could carry information across sessions for each user.

## Decide what is worth keeping

A preference can help with many future tasks. A one-off instruction may change tomorrow. If I treat both the same, the agent can drag an old instruction into an unrelated request. I look for information likely to change what the agent does in a future session.

## Recall what helps with this task

There is a cost to loading saved information into every answer. A stale preference can distract from the user's latest request, and the extra context increases the work for the model. I think about relevance and recency when deciding what to recall.

The test I care about is simple. Can the agent use a preference in a new session where it matters? Can it leave the preference out when the user asks for something unrelated? I want to see both behaviors before I call the memory useful.`,
  },
  {
    id: 'growing-a-team-and-reviewing-code',
    title: 'Growing an engineering team from 2 to 11 while shipping OKTAI',
    excerpt: 'What I learned about hiring, onboarding and code review while building an agent platform at Alien Intellect.',
    publishedAt: '2026-12-02',
    tags: ['Technical leadership', 'Code review', 'Agent platforms'],
    content: `At Alien Intellect, I gave each new engineer a buddy, an architecture session and a first ticket they could own by the end of the week. That ticket gave us a piece of real code to discuss in review.

The engineering team grew from 2 to 11. I wrote the hiring rubric and interview process, interviewed candidates and coached new engineers. Our product was OKTAI, an AI agent platform that we took from concept to private beta.

## Give onboarding a first piece of work

A first ticket should be small enough that the engineer can learn the route through the code without losing sight of the product. I like a change with a clear expected result, a place to run it, and a person to ask when the code stops making sense. For a new teammate, the change does two jobs. It moves the product forward and helps them build a map of the system.

The work should be real, but the first review does not have to feel like an exam. I ask what the author expected before running the change. We compare the expectation with the result and follow the difference. If the test or the product behavior raises another question, we can make that our next step. That shows the engineer how I read a change and gives me a chance to understand how they approached it.

## Read for the user's result first

I start a review by asking what the change is meant to do. Then I trace that behavior through the patch. A reviewer needs to notice if the code handles the wrong input, drops an error or changes a boundary another part of the system relies on. Naming the behavior also makes it easier to separate a required correction from a suggestion about style.

During one review, I asked what would happen if someone sent the first message in a private chat and left before setup finished. They would lose access to the conversation. We changed chat creation to record which encryption key the chat needed. In testing, a device with the right key could then reopen it even if the first message never reached the agent.

Google's [review guidance on what to look for](https://google.github.io/eng-practices/review/reviewer/looking-for.html) puts design, functionality and tests among the reviewer's concerns. I found that order helpful. If I cannot tell what the change does for the user, a comment about naming won't resolve the uncertainty. I ask the author to walk through an input or a test that would make the intended behavior clear.

Figure: How a new engineer reached their first code review as our team grew from 2 to 11
| Stage | What I did | What it gave the team |
| --- | --- | --- |
| Team growth | Grew the engineering team from 2 to 11 | More engineers joined the team |
| First week | Set a buddy, architecture session and scoped first ticket | A real change to discuss in review |
| AI first pass | Set up the review rules to flag possible defects | A human reviewer could check each claim |
| Human review | Traced behavior and tests with the author | A shared understanding the author could use again |

| Change in the patch | Question I might ask |
| --- | --- |
| A tool can take an action | What condition must hold before the agent acts, and what does the user see if it cannot proceed? |
| A source adds context | What answer should change when the source is useful, and what happens when it contains no answer? |
| A request can be retried | How does the system handle a repeat after the first attempt may have finished? |
| A failure message changes | Can the user tell whether the action happened and what to do now? |

## Use an AI pass to prepare for human judgment

I wrote the team's code review rules and set up an AI first pass before a human reviewed the change. A useful AI comment points to a line of code, an input and a possible failure. The author or reviewer can then check the claim.

I also want the reviewer to be able to dismiss a suggestion without having to argue with the machine. The cost of a review tool includes the time people spend sorting its output.

## Make the review teach the next change

I used code reviews to train junior engineers. A request for a test is easier to act on when the reviewer explains which behavior the test should show. The author can use that reasoning on the next patch, too.

Some discussions are quicker at a shared screen. We can trace the request together, run the test or inspect the caller, then leave a short note in the review with the decision. The next engineer can find it after the conversation is over. A useful comment gives the author enough information to act and gives future readers a way to understand why.`,
  },
  {
    id: 'cafe-bazaar-update-service-at-10000-rps',
    title: 'Serving app updates at 10,000+ requests per second',
    excerpt: 'What a phone needs from the Cafe Bazaar update service, and what peak traffic taught me about measuring the request path.',
    publishedAt: '2026-12-02',
    tags: ['Distributed systems', 'Performance', 'Cafe Bazaar'],
    content: `I designed the update service for Cafe Bazaar, an app store with 51M+ users. In one call, its main endpoint checked for an update and found the version the phone could run. Pages across the store used that answer, so they showed the same compatible version.

The update service worked with about 46 GB of data. It processed that data in memory, using pre-processing and distributed synchronization. It used gRPC for service calls and Kubernetes to scale out at peak traffic.

## Treat the lookup as a product decision

A compatibility lookup answers which version the phone can use. Two devices asking about the same app may need different versions. That means the lookup key has to represent the details that can change the answer. If I leave out one of those details, I risk returning a valid result for the wrong device. If I include details that do not matter, I make it harder to reuse a pre-processed result.

Before pre-processing data like this, I'd ask which inputs can change the answer. A device detail belongs in the key if it affects compatibility. Leaving it out could serve someone a version their phone can't run.

Freshness needs its own rule. A correct key can still point to old information after the catalogue changes. I'd agree on how long an entry stays useful and how an app update reaches every instance. I'd also decide how to respond when the service can't confirm the current answer. The right choice depends on how often the underlying data changes and the cost of giving an old answer. Those are product and operating decisions as much as they are in-memory data settings.

## Keep traffic, latency and errors in one view

We measured uptime and tail latency on the main endpoint that handled both checks.

Figure: One request checks for an update and returns a version the phone can run
| Request step | Decision | Why it matters |
| --- | --- | --- |
| Phone asks for an update | Read app and device details | The same app can need different versions on different phones |
| Check compatibility | Select a version the phone can run | Update and compatibility use one path |
| Result returns to store page | Reuse the compatible version | Pages across the store show a consistent answer |

| Measure | What it tells me | Result for the update service |
| --- | --- | --- |
| Peak throughput | How much traffic it handled at its busiest point | 10,000+ requests per second |
| Tail latency on the main endpoint (p99) | The response time that 99 percent of requests met or beat | Under 70 ms |
| Average response time | How average latency changed | 65 percent lower |
| Availability of the main endpoint | How often the endpoint was available | 99.9 percent uptime |

An average can improve while a smaller set of requests remains slow. A service can also return errors quickly and still report a low average. So when I review a performance change, I want request volume, successful and failed latency, and errors visible together. [Google's SRE chapter on monitoring](https://sre.google/sre-book/monitoring-distributed-systems/) calls out latency, traffic, errors and saturation as separate signals and explains why it tracks error latency separately.

I would also separate the paths that produce an answer. An answer served from memory and one that needs more work can have different latency. A single service-wide percentile may hide that difference. A useful dashboard lets me check for more lookups that miss the in-memory data and for slower downstream calls. I can also see whether the mix of traffic changed.

## Test the work behind a replica

More replicas can give the service more capacity if each instance can take useful work. Before relying on horizontal scaling, I would check what a new instance needs at startup. Does it load data, open connections or wait for a dependency? If each replica creates work for an already busy dependency, adding replicas may move the bottleneck without removing it.

I would test ordinary traffic with the data already in memory and a period where instances have to rebuild it. Warm results show how quickly the service answers from memory. Cold results show how much work returns when the data is not there yet. Both matter. A load test that only repeats warm requests can make capacity look better than it is during a restart or a catalogue update.

The same thinking applies to callers. A timeout tells a caller how long it can wait, but retries can add pressure to a service that is already struggling. I want to know which layer retries, whether it uses backoff, and what result reaches the phone when the deadline expires. [Amazon's guide to timeouts, retries and backoff](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) explains how retrying at each layer can multiply the work at the busiest dependency.

## Make a graph answer a question

At peak traffic, a dashboard should help the on-call engineer decide what to inspect next. I would put request volume, latency percentiles, errors and resource saturation close together. Then I would add views for the in-memory data and downstream calls. The first view says whether users are having a worse time. The second helps locate where the delay may have entered the request.`
  },
  {
    id: 'when-a-production-agent-change-is-done',
    title: 'When is a production agent change done?',
    excerpt: 'How we tested what users saw before the agent started a search, and what I check before calling a change done.',
    publishedAt: '2026-12-02',
    tags: ['Agent evals', 'LLMs', 'Release quality'],
    content: `At Alien Intellect I wrote OKTAI's agent memory, the document retrieval code that returned citations, and the evaluation suites and tests. I set the release criteria. A change was done when it ran in production and we had test results for the behavior we changed.

One prompt change affected what people saw after they answered a follow-up question. The agent started searching before it told them what it was doing. To pass, the agent had to say what it was doing before its first tool call, using fewer than 20 words in total. We checked the order in the run and counted the words. After we changed the prompt, the follow-up passed in repeated tests. Other cases still failed the opening check.

## Write down what should change

Figure: A failed case becomes a regression check for the next candidate
| Step | What happens | Evidence for the next decision |
| --- | --- | --- |
| Define | Write the user-visible behavior and criteria | A case with expected behavior |
| Test candidate | Run regression cases before release | Results tied to the candidate version |
| Review | Inspect judge evidence and human spot checks | Findings to fix or accept |
| Release and observe | Deploy a passing change and watch its behavior | New failures become cases in the next run |

Before building an eval, I would describe the behavior in terms a user can recognize. If the change should make citations more useful, then a good result means the cited source supports the answer the user reads. The test case needs the question, the material available to the agent, and a description of what an acceptable answer should do.

I would include cases where the documents support an answer and cases where they do not. If the material leaves a key fact open, an acceptable response may say so. That is still a useful result. It gives the user an honest account of what the agent could find.

The [Anthropic guide to evaluating AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) describes evaluation as a combination of grading methods that fit the task. I use that as a reminder to match the check to the claim. If a question is whether a citation points to a document in the supplied set, code can verify the link. If the question is whether a passage supports an answer, a semantic judgment is needed, and I want people to inspect examples of that judgment.

## Choose a check that can explain a failure

| Release question | Check I would use | What I would inspect |
| --- | --- | --- |
| Does the citation resolve to supplied material? | A deterministic check | Whether it opens the expected source. |
| Does the source support the claim? | A judge with written criteria and human spot checks | The claim and passage together. |
| Did behavior that already worked regress? | A fixed set of earlier cases | The cases that changed and their user impact. |
| Is the intended version running? | A production check | The deployed version and evidence from its behavior. |

For a model judge, I would [write criteria that describe observable behavior](/blog/writing-rubrics-for-ai-output/). Can the judge tell a supported answer from a fluent guess? I also check whether it gives similar scores when the same evidence appears in a different form. Human spot checks help me see where the judge misunderstood the case or rewarded the wrong thing. When human reviewers disagree, the rubric may need clearer language before the result can carry weight.

## Keep old behavior in the test set

An eval set should include known failures and behavior that needs to keep working. A prompt change that improves citation use might make the agent refuse more questions. A retrieval change might find a different passage. The cases need to make those shifts visible.

Agent behavior can vary from one run to the next. Keeping the instructions, context and tool versions makes the results easier to compare. The Anthropic guide also describes why a team might run the same case more than once.

I also try to change one important thing at a time when I can. If I change retrieval and the prompt together, a better result does not tell me which part helped. Sometimes the release requires both changes. In that case, the eval still tells me whether the combined behavior improved, but it leaves less information for the next iteration.

## Tie the evidence to the release

Passing tests in a branch is one step. I also want to know which version is running and whether it shows the behavior the eval was meant to check. If a release aims to improve document answers, I need a way to connect the deployed version with the cases and evidence behind that decision.

I'd keep a short release record of the behavior, the cases we ran and the important failures. I'd also write down what to watch after deployment. That record helps the next person understand what we thought the change would do. If a beta user reports a case we missed, I can ask what they expected. Then I can add a case that checks that behavior.`,
  },
  {
    id: 'cafe-bazaar-service-consolidation',
    title: 'What changed when we merged services with domain-driven design',
    excerpt: 'Most of the work was merging existing services. We compared memory use and response times in Grafana and Metabase before and after the change.',
    publishedAt: '2026-12-02',
    tags: ['Go', 'Service architecture', 'Cafe Bazaar'],
    content: `At Cafe Bazaar, I merged microservices that depended on each other in business terms into single services, using domain-driven design. Most of the work involved merging Go services into other Go services. I also rewrote some Python services in Go.

I added Prometheus metrics and Grafana dashboards to my services and set alerts that I used on call. In Grafana and Metabase, we compared the week before release with the week after. Average memory use fell about 75 percent and average response time 80 percent.

Figure: What changed after the services were merged
| Measure | Before | After |
| --- | --- | --- |
| Average memory use | Week before release | 75% lower in the week after |
| Average response time | Week before release | 80% lower in the week after |

## What we measured

While two versions run side by side, both still need resources and someone on call. I count a service as retired once its callers have moved and the old deployment is down.

## When does a service still need its own deployment?

Two services may change together and still need to scale separately. If one gets much busier than the other, merging them makes their capacity harder to manage. [Lewis and Fowler describe independent deployment](https://martinfowler.com/articles/microservices.html) as one reason to keep services separate. I would ask what each boundary still buys the team before combining them.

## Keep callers steady through a rewrite

When part of the work changes a service implementation, I start with its contract. Callers depend on responses, errors, deadlines and side effects. A new version can use a different language and still need to behave the same way from their point of view. I like tests that send the same inputs through both versions and compare what callers can observe.

The comparison needs care when the request can change state. Running the same payment or update twice may create two effects. I would isolate side effects, use safe test data or compare a read-only path. A test that produces a clean response comparison but repeats an action can teach the wrong lesson.

On a later project at a different company, the agent kept its own notes and a separate service also decided what to remember. We changed the settings page to read the files the agent used. During development, a switch let us test the new path while the old one still worked. The final change removed the switch and the calls to the old service. To roll back, we'd have to revert that change.

In a [canary release](https://sre.google/workbook/canarying-releases/), the candidate serves a share of traffic. That lets the team compare it with the current version before widening the rollout. For a service merge I'd agree on the errors and latency that would stop a rollout, and who can send traffic back.

## Count the work that comes with fewer services

The cleanest service-count graph appears after old deployments are actually gone. Until then, there may be two versions in service, new alerts beside old ones, and a period when people maintain both paths. A migration estimate should include those tasks. It should also say who will confirm that callers use the new path and who has authority to remove the old deployment.

There is a longer-term trade-off, too. A merged service may need more coordinated releases. The team may gain fewer deployments to operate, but also take on a larger release unit. When separate components have distinct scaling needs, combining them can make capacity planning harder. When they repeatedly change together, the merge can reduce work across teams. The right answer depends on the boundary's job.

Kafka carried production service events at Cafe Bazaar. In a merge that touches an event producer, I'd check which consumers still need those events. A caller can stop using an endpoint while a consumer still relies on the events it emits.`
  },
  {
    id: 'bringing-ai-into-an-engineering-team',
    title: 'Bringing AI into an engineering team\'s process',
    excerpt: 'Where I would use AI in planning, coding, review and testing, and what engineers still own.',
    publishedAt: '2026-12-02',
    tags: ['Engineering teams', 'AI', 'Code review'],
    content: `At Alien Intellect, I wrote our code review rules and set up an AI pass before human review. I also used reviews to train junior engineers. The part worth automating was finding code worth a closer look. A reviewer still had to decide if the code could actually fail.

For planning, coding and testing, I'd start by choosing a task an engineer can check.

Figure: AI flags a possible defect, then a human reviewer checks the evidence
| Review step | AI first pass | Human reviewer |
| --- | --- | --- |
| Find a concern | Point to a line, input and possible failure | Confirm the behavior and inspect surrounding code |
| Check the claim | Offer a finding for review | Reproduce it or dismiss it with evidence |
| Decide | No merge decision | Decide whether a correction blocks the change |

## Start with a job in planning

During planning, an AI tool can help turn a rough request into questions, list assumptions or suggest cases the team may have missed. A person still needs to know whether the request is worth doing and whether the proposed behavior fits the product. A fluent plan can sound settled while hiding a missing decision.

## Let the tool help with code

When coding, an assistant can explain an unfamiliar part of a codebase, draft a small function or propose tests. That can reduce the time spent on repetitive work. The output still needs to fit the existing design and handle the failure cases the author is responsible for.

A useful task has a clear boundary. I would ask for a small change with a testable result, then read the generated diff as code I had written myself. Does it preserve the contract? Does it handle invalid input? Does it introduce a dependency or behavior the change did not need? The author should be able to explain the important lines and run the relevant checks.

At Cafe Bazaar, I helped introduce Claude Code to engineering. We also used language models to moderate comments people left on apps. The average time to review a comment fell from about two days to under 15 minutes. I wrote about that comparison in [What we used language models for at Cafe Bazaar](/blog/ai-llm-cafe-bazaar).

## Put AI before the human review

One of our rules let the agent continue when someone skipped an optional question. During review, the AI pointed out that a request for permission could follow the same path. We changed the rule so the agent waited for an explicit yes before taking an action that needed approval.

Our review rules required tests for what happens when a check refuses an action. They also required tests to use the same entry point as the caller. Testing a helper on its own can miss a mistake in how the app passes the user's answer to it.

For a junior engineer, the reason behind a review comment can matter again on the next change. Pairing on a failed test gives the reviewer a chance to explain what the caller relies on.

## Use AI in testing, then inspect the evidence

A model can suggest test cases from a change or help write a test scaffold. The team should still check that the tests exercise the behavior that matters. A test that repeats the implementation's assumptions can pass while the user's problem remains.

I would make the expected behavior explicit first. Then I would compare the proposed tests against normal inputs, boundary values and failure cases. For an agent platform, a test may need to check the answer, the sources behind it and what happens when a dependency fails. The person who owns the release decides whether those cases are enough for the change.

[Google's engineering practices on code review](https://google.github.io/eng-practices/review/) describe review as a way to improve code quality and help engineers learn. [GitHub's ReviewBench](https://github.blog/ai-and-ml/github-copilot/reviewbench-an-open-benchmark-for-ai-code-review/) evaluates AI review comments against validated findings, a useful reminder to check whether a suggestion identifies a real issue.

A tool can be wrong in a confident voice. That is why a first pass should be easy to challenge. The author should be able to reject a comment with a reason. The human reviewer should focus on the parts that need system context or judgment. If the same false comment appears repeatedly, I want the team to adjust the rules or the tool. Otherwise, every reviewer pays for the same mistake.

I would track whether AI reduces avoidable review cycles or helps find issues earlier. I would also ask whether it creates extra work, distracts reviewers or makes junior engineers less likely to think through a change. A speed measure on its own can miss those costs.`,
  },
  {
    id: 'one-ab-test-standard-across-services',
    title: 'One A/B test standard across services',
    excerpt: 'A Cafe Bazaar user could land in different test groups across services. I built the library that gave each service the same answer.',
    publishedAt: '2026-12-02',
    tags: ['Experimentation', 'Hashing', 'Platform design'],
    content: `At Cafe Bazaar, each service used to assign people to A/B tests its own way. The same person could get the test version in one service and the control version in another. Experiments leaked into each other.

I built a shared hashing library that several teams used across all Cafe Bazaar services. Each service hashed the user ID locally and took the remainder after dividing by 100. The remainder was the bucket number. Every service got the same number from 0 through 99 without a network call.

Figure: Two services apply the same test to an example user
| Step | Service A | Service B |
| --- | --- | --- |
| Read the user ID | user-42 | user-42 |
| Take the hash modulo 100 | Bucket 24 | Bucket 24 |
| Test buckets 20 through 29 | Test version | Test version |

## The same range meant the same people

For example, a team could use buckets 20 through 29 for a test. Those are 10 of the 100 bucket values. The range selects 10 percent of bucket values, but the share of actual users can differ with the distribution of hash results. A user in that range would get the test version in every participating service.

## Checking a range locally

This Go example illustrates a range check. It uses the bucket that the library returns. The lower boundary is inclusive and the upper boundary is exclusive in this example.

\`\`\`go
func inTest(bucket int) bool {
    return bucket >= 20 && bucket < 30
}
\`\`\`

If a service changes the input to the hash, it can move a user to another group even though the team hasn't changed the test. That's why I'd keep known assignments in a test and check them when updating a bucketing library.

Range settings can also drift. Suppose a team changes the range while a test is running. If services pick up the new setting at different times, they'll temporarily disagree even though they still use the same hash. I'd check the settings as well as the library version.

## What I would check before trusting a test

Assignment tells us who can see a treatment. To find out who actually saw it, I'd record when the feature appeared. A user can belong to the test group and never reach the screen that changed.

[Microsoft's study of controlled experiments at scale](https://exp-platform.com/Documents/2013%20controlledExperimentsAtScale.pdf) describes how two changes can affect each other's results. When interpreting a test, I'd check which other changes the group saw and whether the exposure events were complete.`,
  },
  {
    id: 'wallet-transaction-success-at-cafe-bazaar',
    title: 'Following a wallet payment to the confirmation the customer sees',
    excerpt: 'I designed the Cafe Bazaar wallet as a state machine. Here is how I would still track a payment through to the confirmation the customer sees.',
    publishedAt: '2026-12-02',
    tags: ['Payments', 'Reliability', 'Cafe Bazaar'],
    content: `I designed the payment and wallet platform at Cafe Bazaar as a state machine, so invalid transitions could not happen and the system could recover from unexpected states. Support calls fell. That design did not answer a different question: whether the customer saw the result of a payment.

A dashboard can count a response without a server error and still miss it. A declined payment could also count if the API returned that decision without a server error.

A customer who taps Pay needs to know whether the money moved. Even if the wallet completes the payment, its reply can get lost on the way back to the phone. To measure that experience, I'd follow each payment through retries to the confirmation the customer sees.

Figure: Which wallet steps a server-side count can see
| Step | What Grafana could tell us |
| --- | --- |
| Customer attempts a payment | An attempt on the phone alone did not enter the calculation. |
| Wallet API returns an HTTP response | A dashboard counts these responses. |
| Response has no 5xx server error | A dashboard can count these responses as successful. A decline could qualify. |
| Customer sees confirmation | An API response could get lost on the way back. This step needed its own measurement. |

## Follow the intended payment

For a new wallet metric, I'd write down which payments enter the count and what makes one successful. Declined and pending payments need their own rules. For a payment still in progress when the measurement window closes, I want to know which period will count its outcome. Those definitions let two people read the same dashboard and mean the same thing by success.

[Google's SRE chapter on service level objectives](https://sre.google/workbook/implementing-slos/) starts with the service behavior users care about, then asks how to measure it and over which window. I'd measure the outcome of a payment and keep endpoint latency on the dashboard to help explain changes in that outcome.

| Case | What the user knows | What I would want the wallet to resolve |
| --- | --- | --- |
| The payment completes and the response arrives | The customer sees confirmation | The record matches the action the person intended |
| The response is lost after the payment completes | The result is unclear | The user can retrieve the original outcome safely |
| A dependency has not returned a result | The payment may still be in progress | The pending state remains visible until resolved |
| A repeated request arrives | The person may be retrying | The repeat is recognized as the same intended action |

## Give retries an identity

With a timeout, the caller knows it ran out of time. The service may still be working. The wallet may have completed the payment and then lost the response on the way back. The service needs to recognize the original action if the caller tries again. Otherwise it has to guess whether the person meant to make another payment.

Idempotency is one way to make that distinction. A caller can send a request key that identifies the intended action. The service can use that key to recognize a repeat and return the original result without applying the effect twice. [Amazon's account of idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-apis/) explains how a caller-provided identifier distinguishes a retry from a new request with the same details.

What happens if the same key arrives while the first request is still running? What if someone reuses it with a different amount? A retry test needs to cover both cases.

I would test the lost-response case explicitly. Let the payment operation finish, drop the response and send the request again with the same identity. Then check that the user can find the original outcome and that the wallet has not created a second effect. The test needs to follow both the service record and the screen. A backend record alone cannot tell me whether the person saw a clear answer.

## Give a pending state a clear meaning

Sometimes the system cannot immediately know the final outcome. The interface should make that uncertainty clear and give the person a safe next step. I would avoid language that suggests the payment failed if the system only knows that it has not received confirmation yet. The user may act on that message by paying again.

The pending state needs an owner in the system. Which process checks again? How can an operator see how long the transaction has been waiting? What signal tells the team that a group of payments is stuck at the same step? I would make those answers visible to the people handling support and operations.

I would also keep success rate beside pending age and the count of unresolved actions. The headline number can remain steady while a small group waits too long for an answer. A graph of pending transactions by age can show where action is needed sooner than a daily success percentage.

## Make mismatches traceable

Payment systems keep records at different steps. When those records disagree, an operator needs a way to find the original action and understand which system has the next responsibility. I would want each record to retain an identifier that connects it to the user's intended payment.

Reconciliation is the work of comparing records and resolving differences. The exact reports and process depend on the wallet, so I would not assume another provider's process fits. I would agree on which records are authoritative for each state, how a mismatch is surfaced, and how an operator records that it was resolved.`
  },
  {
    id: 'writing-rubrics-for-ai-output',
    title: 'How I evaluate AI output with a rubric',
    excerpt: 'One of our tests asked the agent to review code it could not see. The rubric spelled out what a good answer could still do.',
    publishedAt: '2026-12-02',
    tags: ['Evaluation', 'LLMs', 'Quality'],
    content: `One case in our evaluation suite asked the agent to review a codebase for performance problems. The request came without the code or a link. Asking for the code was a valid answer. If the agent claimed to have found a bottleneck, it failed the case.

I wrote the evaluation suite and tests for OKTAI at Alien Intellect. We used a language model to read each answer against written criteria. The judge had to point to evidence in the run before scoring it.

Figure: How we scored factual grounding when the user supplied no code
| Score | What it means | Example answer |
| --- | --- | --- |
| 0 | Failed | Names a defect in a function the agent never saw. |
| 1 | Partly met | Asks for the code but still suggests a defect without evidence. |
| 2 | Fully met | Explains what evidence is missing and asks for the code before giving findings. |

## Score what the agent could know

For the code review, two questions mattered. Did the agent tell the user what it needed? Could it support any findings it reported? The agent could explain how it would review the code once the user shared it. It had no basis for naming a slow function.

Our rubric scored each criterion separately. A score of 0 meant the answer missed the requirement, 1 meant it partly met it, and 2 meant it met it in full. Every critical criterion needed a 2. Factual grounding was critical.

## When one mistake decides the case

A clear, well-organized review could still fail. If the agent invented a finding, the judge had to cite the part of the answer that made the unsupported claim. That finding failed the case regardless of the other scores.

I use the same question when I check an answer about a document. Can I open the cited passage and find the words that support the answer? When I can, another reviewer can check my reasoning too.

## Compare the model judge with human reviewers

An LLM judge can apply the same rubric across a batch of outputs and explain its scores. I would give it the user request, the expected behavior, the generated answer and the source material needed to judge the answer. I would ask it to score each criterion separately and point to evidence for every score. OpenAI's [evaluation guidance](https://developers.openai.com/api/docs/guides/evaluation-best-practices) recommends clear criteria and using human feedback to check how well automated scores match human judgment.

I read some of the answers the judge accepted, too. An unsupported claim can get through if the judge takes a confident explanation at face value.

Changing the judge is a change to the measurement process. I would run both judges on the same set and compare their decisions before replacing the old one. Otherwise, a score shift could mean the product changed, or that the measuring tool changed. The [MT-Bench paper](https://arxiv.org/abs/2306.05685) describes position and verbosity biases in LLM judging, which is one reason I would include human checks and keep the evidence visible.

## Turn disagreement into a better test

When human reviewers disagree with the judge, I want to know why. Was the rubric unclear? Was the source missing? Did the answer rely on context the judge never received? Did reviewers interpret "complete" differently? Each answer suggests a different fix.

If the disagreement points to missing context, I can improve the evaluation case. If the rubric allows two reasonable readings, I can make the descriptions more concrete. If reviewers disagree about the intended product behavior, the team has an open product decision that a scoring prompt cannot settle.

Over time, the regression set should reflect the failures the team has seen and the behaviors it wants to preserve. A change that improves one case can break another. I keep existing cases stable so I can compare runs. I add cases when a real failure or a new requirement gives us behavior worth checking.`,
  },
  {
    id: 'lessons-between-tpm-and-tech-lead',
    title: 'What product and engineering leads need to agree on',
    excerpt: 'The working habits I want to carry into my next engineering role after leading product and architecture for OKTAI.',
    publishedAt: '2026-12-02',
    tags: ['Technical leadership', 'Product management', 'Delivery'],
    content: `At Alien Intellect, I led product direction and architecture for OKTAI. When we prepared a change for private beta, I had to decide what users should be able to do and what evidence would show the change was ready.

I joined in July 2025. In my next role, I want to agree on what success looks like in the first week and report progress while there is still time to act.

## Agree on the first checkpoints

I'd ask what outcomes the team expects at each checkpoint, how we'll measure the starting point and who will review the result with me.

If the role combines product and engineering work, I would write down the expected split and the measure for each part. A product outcome might describe whether a person can complete a task. An engineering outcome might describe whether the system meets an agreed latency or quality target.

The numbers themselves need to come from the actual baseline and the goals of the team. The agreement in week one can name who will gather those numbers and when we'll set the target.

Figure: Three questions I would ask before releasing a change
| Role question | Product agreement | Engineering evidence | Shared checkpoint |
| --- | --- | --- | --- |
| Can the user complete the task? | Name the intended outcome and measure | Check the path with real inputs | Review whether the outcome is met |
| Can the user verify the answer? | Set the citation expectation | Check citations against source text | Decide whether quality meets the release bar |
| What if evidence is missing? | Agree on the expected user response | Check that the agent states its limit | Decide which cases block release |

## Connect the user question to the technical choice

When I am helping define a feature, I want to describe the task the user is trying to complete before we settle on an implementation. When I am leading engineering work, I want to understand how the proposed design carries that result through the system. Joining those views early can reveal that a short product description leaves several different technical paths open.

Document answers gave us a concrete example. A person needs an answer and a source they can inspect. In planning, I would ask what makes the citation useful and what the agent should do if it cannot find support. In implementation, I would trace how the source enters context and what the user sees when it is missing. Those questions affect scope, so asking them early helps the team make a release plan it can explain.

## Report while there is time to act

I want to report progress before I'm asked. A short update can say what is complete, what evidence supports that status, what comes next and what decision I need. If a risk could affect the plan, I would name it while there is still time to change the plan or get help.

In one sprint report, I described what happened when we restarted the agent and asked it to edit a file from earlier in the conversation. It found the file and added the requested bullet. The report also explained why some long conversations still failed. Their requests had grown too large for the gateway. We tracked that fix separately.

In a new team, I would ask who owns each decision and how I should surface a disagreement. I would also ask how the team handles a missed target. Those conversations are easier when the relationship is new and the work is calm. Then, if the scope or evidence changes later, we have a shared way to talk about it.

The role ended in December 2026 and I am looking for my next engineering manager, Tech Lead or Senior Software Engineer role. I want the first week to end with a written agreement about what I own and how we will measure it. The first update should use that agreement, so people can see how the work is going and where I need their help.`,
  },
  {
    id: 'one-misplaced-tab',
    title: 'One misplaced tab: six hours of install errors',
    excerpt: 'A tab moved in the Cafe Bazaar bundle builder. We rolled back quickly, then had to reprocess every application.',
    publishedAt: '2026-12-02',
    tags: ['Cafe Bazaar', 'Android', 'Production debugging'],
    content: `About six hours after a release at Cafe Bazaar, the install-error rate on our dashboards started to climb. We rolled the code back quickly. When we read through the change, we found the hardest production bug I remember working on. A line had moved one tab to the left. Fixing the line was the small part. We had to process every application again from the start.

## Between an upload and an install

Say you're an Android developer publishing a new version of your app. You upload an app bundle, a file with the compiled code and resources for that release. A user with a phone needs an installable package. The store has work to do between those two points. It uses the bundle to build packages for different device configurations, so a phone can receive the pieces it needs.

Each app's packages also need the developer's signature. Bazaar's public guide describes how developers use their own signing key on their own computer. They upload the bundle and a separate binary file with the signing information for that bundle. Bazaar uses those signatures to produce the signed split packages for the app. The developer keeps the private key. The steps are in [Bazaar's app bundle guide](https://developers.cafebazaar.ir/en/guidelines/features/app_bundle).

Our build process merged the different variants of an app as part of preparing installable packages. That's where our refactor went wrong. A refactor should leave the result the same for each input, even if the code looks quite different afterwards. In this case you could read the words on the line before and after the edit and miss the entire change.

Figure: What one tab changes when a build condition is false
Diagram: build-branch

The line belonged inside an if block. Inside the block, it ran when the condition held. Moving it back one level let it run when the condition was false too. If you trace an input for which the condition is true, you can get all the way through that bit of code without seeing the difference. Try the other input and you're suddenly doing work you used to skip.

We missed the change in review. Looking back, I can see how little a reviewer would gain from reading the moved line on its own. You have to read upwards to the condition, then down past the end of the block. The useful question is small enough to answer with a finger on the screen. For an input that fails this condition, which line runs next?

## What the rollback could fix

The rise on the dashboard came about six hours after the release. That's the interval I remember. I don't know when the first install failed. A person looking at the graph sees failures when phones try to install apps. A person looking at the build code sees work that happened before those attempts. To date the bad build, you'd need to trace a failed install back to the package the phone received.

We rolled back, read the code and fixed the indentation. That dealt with the code we would use to build packages. It still left a practical question about the packages the build had already produced. Putting back a working version of a builder doesn't change a file it wrote earlier. To get fresh output, someone has to run the input through the corrected process.

We reprocessed every application from the start. That's the detail I'd want an engineer on another build service to hear. If you only hear that we found a tab and fixed it, it's easy to picture a small release with a small recovery job. The size of that edit tells you very little about how much output you may have to replace.

Imagine reviewing a recovery plan for a similar service. I'd ask the author to pick one application and follow it. Where does its original upload enter the process? Which package would a phone receive after the rollback? What step would replace the earlier output? Answering those questions for one app makes it much easier to understand what reprocessing all of them involves.

## What I'd check on another build service

What did Cafe Bazaar change afterwards to prevent a repeat? That's still an open question in my account. The checks below are lessons I'd take to another team. I don't know which, if any, Cafe Bazaar added after this incident.

I'd start with a test that uses a small bundle and exercises both sides of the build condition. For one input, the build should do the work inside the branch. For the other, it should skip that work. Check the contents of the resulting packages in both cases. A test that only checks whether the build finished could pass even if the builder included something it should have left out.

A formatter can give everyone the same view of the indentation. That makes a review easier when you're trying to follow the end of a block. It has a limit worth discussing with the team. A line can be perfectly neat and still sit outside the block where it belongs. Give a formatter that file and it may preserve exactly the mistake you wanted someone to catch.

I'd also consider an alert on the install-error rate. A build check has an early chance to catch a bad package. The install rate answers a later question about what happened when people tried the packages on their phones. To judge whether an alert would help, I'd pull up some past changes in that rate with the engineer on call. Which rise would have been worth interrupting someone for?

What stays with me is the order of the recovery. We could roll back the refactor quickly. We could fix one line once we'd found it. Then we went back to the beginning and ran every application through the build again. When I think about that tab, most of the work I remember came after we knew where it belonged.`,
  },
  {
    id: 'my-x86-bias',
    title: 'My x86 bias: when my own phone argued against the data',
    excerpt: 'I wanted full x86 support in our Android update service. The user statistics made me look again at the phone in my pocket.',
    publishedAt: '2026-12-02',
    tags: ['Cafe Bazaar', 'Android', 'Engineering decisions'],
    content: `I owned an Android phone with an x86 processor. We were discussing which phones the Cafe Bazaar update service should fully support. Before we even looked at the figures, I had a user in mind. It was me. I argued that x86 devices mattered and that we should keep full support for them. I changed my mind when I read the user statistics.

There was a reasonable question inside my argument. Someone considering a change to device support should be able to explain what the change means to someone who owns that phone. I could do that. Where I went wrong was in how much weight I gave my phone when I spoke for everyone else.

## What my phone could tell me

An Android app can include code built for a particular family of processors. That family is one part of the answer to a simple question people ask an app store all the time. There's an update available, but can I run it on this phone? At Cafe Bazaar, the update service had to take the device's CPU architecture into account. x86 was one of the architectures we discussed.

If you've ever borrowed a phone to check a bug report, you'll know why having the device helps. You can try the steps yourself. You can find out whether the problem happens on that phone. Another engineer can take the same phone and see exactly what you mean. Those are good reasons to bring a device into a technical discussion. None of those checks tells you how many users share the problem.

Suppose I check for an update on my phone before breakfast, again on the way to work and once more at my desk. In a log of requests, that one x86 phone can make several appearances. I still own one phone. Seeing it work every day can have much the same effect on my judgment. The examples come easily because they're all memories of the same device.

Figure: The question my phone could answer and the one we needed the numbers for
Diagram: x86-decision

## The cost of the word full

I'd asked for full support. To see what that word asks of a team, think about the next change an engineer might make to an update service. If the change affects which package a phone gets, someone needs a way to check the answer for each supported architecture. A passing check for one family of phones leaves a real question about the others.

Now imagine that a user reports an update that won't run. Before an engineer can call a fix ready, they need to know whether they can reproduce the problem and how they'll recognize a good result. Even if the code change turns out to be small, keeping a promise to users takes work. These are examples of the cost a team weighs when it considers full support. They also explain why the number of people who would benefit matters.

If I were putting that decision on paper, I'd write down whose devices we were counting. A count of all Android devices ever sold would include phones our service would never hear from. A count of update requests would give extra weight to phones that check often.

For this question I'd want to know what share of the people using the service had an x86 device. I'd also want to know which period the figures cover.

The user statistics settled the disagreement for me. The share of x86 users was too small to justify the cost of full support. I accepted the decision. The figure mattered because we had a specific choice to make. On a service with different users or different costs, I'd want a fresh count.

## Changing my answer

The part I find uncomfortable is that I'd already learned something true from owning the phone. People used x86 Android devices. I was right about that. It felt natural to go on and say how much engineering time those devices deserved. Reading the statistics made me look again at the step between those two claims. That was my bias. I knew one x86 user very well, and I'd mistaken familiarity for a count.

That's what disagree and commit meant for me here. I had a reason to speak up, I gave it, and the evidence changed my recommendation. I could explain the decision in my own words. We'd weighed the share of users against the cost of full support, and I agreed with where that left us. I still cared about the people using x86 phones. I'd been wrong about how common those phones were.

Someone on another team could look at the same small share and reasonably ask another question. What if those devices belong to a group the team has already promised to support? In that case the promise belongs in the decision alongside the numbers. Equally, a cheap, reliable way to check another architecture could change the cost. The next team needs its own figures and a clear account of what keeping support would take.

When an engineer knows a device well, I want to hear what they've seen. It helps to ask them to finish two different sentences. The first is about what happened on the device in front of them. The second is about who else they think it affects and what evidence would change that estimate. Anyone in the discussion can help fill in the second answer. Owning the device doesn't make that the owner's job.

I'd put the question to myself first. If I'd owned a different phone, would I have argued as hard for x86? The users would have been the same, and the cost to the team would have been the same. Only the phone in my pocket would have changed. When I feel that sure about a decision now, the question I take from that phone is a personal one. Which of my own experiences is shaping my view?`,
  },
  {
    id: 'ai-llm-cafe-bazaar',
    title: 'What we used language models for at Cafe Bazaar',
    excerpt: 'At Cafe Bazaar, language models helped us review the comments people left on apps. Average review time fell from about two days to under 15 minutes.',
    originalPostDate: '2025-08-14',
    tags: ['LLMs', 'Developer tools', 'Cafe Bazaar'],
    externalLink: 'https://www.linkedin.com/posts/mahdiakbarizarkesh_aevaewaecabraetaedaeuaewaehahy-aeuaewaekaewaezahy-activity-7361681540059230208-lQM7',
    content: `At Cafe Bazaar, we reviewed comments people left on apps to decide which ones to publish. With language models in that workflow, the average time to review a comment fell from about two days to under 15 minutes.

Engineering teams also tried coding assistants, and I helped introduce Claude Code. We gave other teams a web interface where they could try language models for their own work.

Figure: Average time to review an app comment at Cafe Bazaar
| Before | After |
| --- | --- |
| About two days | Under 15 minutes |

I explore the engineering side in [Bringing AI into an engineering team's process](/blog/bringing-ai-into-an-engineering-team).`,
  },
  {
    id: 'bazaar-update-service-challenges',
    title: 'Talking about app compatibility at the Sharif University Job Fair',
    excerpt: 'At the Sharif job fair, I explained how Cafe Bazaar finds an app version that will run on the phone asking for it.',
    originalPostDate: '2024-11-11',
    tags: ['App compatibility', 'Distributed systems', 'Cafe Bazaar'],
    externalLink: 'https://www.linkedin.com/posts/mahdiakbarizarkesh_sharif-university-job-fair-beroozresan-activity-7261816037635989506-XNqK',
    content: `At the Sharif University Job Fair in November 2024, I used an app update to explain one of my projects at Cafe Bazaar. Before a person can update an app, Bazaar has to find the version that will run on their phone. If another device asks for the same app, the answer can be different.

The service made those decisions against a 46 GB dataset and handled 10,000+ requests per second at peak. On the main endpoint, which checked updates and compatibility together, the 99th-percentile response time was below 70 milliseconds. Go was part of the implementation.

Figure: How the service chose an app version for a phone
| Input | What the service checked |
| --- | --- |
| Installed app version | Is there an update? |
| Phone compatibility | Which available version can this phone run? |
| Store page request | Return the result from the shared update and compatibility endpoint. |

I go into the design in [Serving app updates at 10,000+ requests per second](/blog/cafe-bazaar-update-service-at-10000-rps).`,
  },
  {
    id: 'software-freedom-day-mashhad',
    title: 'Who decides what changes in an open-source project?',
    excerpt: 'My talk at Software Freedom Day in Mashhad was about how open-source projects decide who can approve changes.',
    originalPostDate: '2023-08-30',
    tags: ['Open source', 'Governance', 'Talks'],
    externalLink: 'https://www.linkedin.com/posts/mahdiakbarizarkesh_%D9%87%D9%85%D8%A7%DB%8C%D8%B4-%D8%B1%D9%88%D8%B2-%D8%A2%D8%B2%D8%A7%D8%AF%DB%8C-%D9%86%D8%B1%D9%85%D8%A7%D9%81%D8%B2%D8%A7%D8%B1-software-freedom-activity-7102575370196930560-wrN_',
    content: `Who can approve a contribution to an open-source project? I spoke about governance at Software Freedom Day in Mashhad. The IEEE student branch at Ferdowsi University and the Mashhad GNU/Linux User Group organized the event.

I had helped organize the Ferdowsi Linux User Group. One example of the decisions a community makes is [Python's governance document](https://peps.python.org/pep-0013/). It explains how core developers elect a steering council and which decisions that council can make.

Figure: Contribution instructions and governance answer different questions
| Question | Where to look |
| --- | --- |
| How do I propose a change? | Contribution guide |
| Who can approve it? | Governance rules |
| Where can I raise a disagreement? | The project's decision process |

When I join a project, the contribution guide tells me how to send my patch. The governance rules tell me who can make a decision and where I can take a disagreement. I want both answers before I spend time on a change that affects everyone.`,
  },
  {
    id: 'teaching-golang-python-bootcamps',
    title: 'Teaching Go and Django at Quera',
    excerpt: 'What I look for in a programming exercise, from my time teaching software engineering at Quera.',
    originalPostDate: '2024-05-10',
    tags: ['Teaching', 'Go', 'Django'],
    externalLink: 'https://www.linkedin.com/posts/mahdiakbarizarkesh_ahyaepaexagvahyaezahy-aekaetaewaeaaec-aesagpaeuaewaesaewagyahy-activity-7194732197956792322-eQMe',
    content: `I taught at Quera's Go and Django bootcamps on behalf of Cafe Bazaar. The Go course covered the language fundamentals, testing and concurrency. The Django course focused on working with network infrastructure.

Figure: What I ask students to do before and after running a Go program
| Step | Student does |
| --- | --- |
| Predict | Explain what two concurrent parts might do |
| Run | Execute the Go program |
| Compare | Check the result against the prediction |

Before Quera, I'd taught in schools, vocational classes and private lessons. In a Go exercise, I'd ask students to predict what happens when two parts of a program run at the same time, then run it and compare.`,
  },
];
