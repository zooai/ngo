import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import { REPLAY as post } from '@/config/journal';

export default function Replay() {
  return (
    <Page
      title={post.title}
      author={post.author}
      description={post.summary}
      eyebrow={`${post.date} · ${post.readingTime}`}
      lede='If I sent you our grading program and a folder of answers, could you reproduce the number in our paper before lunch? That’s the first thing I want a second lab to try. It should take a laptop.'
    >
      <Band title='Five programs changed my mind'>
        <div className='prose text-secondary'>
          <p>
            In a development exercise with Zen 7, we let a coding assistant write programs
            and check its own work. It marked 31 programs as verified. Five of those failed
            cases the assistant hadn’t seen. Two programs it declined to verify passed.
          </p>
          <p>
            You can reconstruct the headline result from those counts. Take the 31 programs,
            subtract five and add two. That gives 28 passes out of 36 problems. What I’d
            want from a colleague reviewing the experiment is a list of the seven disagreements.
            A second grader could reach 28 by making seven entirely different decisions.
          </p>
          <p>
            We drew 12 problems at each of three difficulty levels from LiveCodeBench v6.
            We used up to 25 private cases per problem, 900 of the 1,332 available cases.
            That makes this a check of our development method. A reader cannot independently
            reproduce those private verdicts from the public benchmark alone.
          </p>
          <Source href='https://livecodebench.github.io/'>The LiveCodeBench project</Source>
        </div>
      </Band>
      <Band title='Make the check small enough to share'>
        <div className='prose text-secondary'>
          <p>
            I like Rust for this job because I can send a colleague a small command-line
            program that reads saved answers without asking them to install a model or a
            Python environment. When we share the source, a lockfile and a fixed compiler
            version give them a starting point for rebuilding it.
          </p>
          <p>
            The most useful public example might fit on one screen. Give the grader a list
            of five expected results, one missing answer and one answer with an extra blank
            line. State which one should fail and why. Ask the other lab to change the order
            of the rows and run it again. If the score moves, we’ve found a problem without
            using a minute of accelerator time.
          </p>
          <Source href='https://doc.rust-lang.org/cargo/commands/cargo-build.html'>
            How Cargo checks a locked build
          </Source>
        </div>
      </Band>
      <Band title='Then switch the model back on'>
        <div className='prose text-secondary'>
          <p>
            Running the same model on a different machine asks a new question. Record the
            model and tokenizer versions, numerical precision, device, time limit and sampling
            settings. Save the new answers. Run the same grader on both sets and look at the
            first place they differ.
          </p>
          <p>
            I’d welcome a result that showed us exactly where the machines disagreed. That’s
            something another team could investigate, even if it owned neither machine.
          </p>
          <Link href='/blog'>Back to the Research Journal</Link>
        </div>
      </Band>
    </Page>
  );
}
