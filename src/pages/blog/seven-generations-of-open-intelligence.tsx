import React from 'react';
import Link from 'next/link';
import Page, { Band, List, Source } from '@/components/Page';
import Away from '@/components/Away';
import { LearningCurves, ListeningNights } from '@/components/research/SurveyLab';
import { useCorpus } from '@/config/corpus';
import { ENTITY, SEPARATION } from '@/config/foundation';
import { HISTORICAL_EXPERIMENTS, JOURNAL_POSTS, ZEN_GENERATIONS } from '@/config/journal';
import { WHERE } from '@/config/sources';

const history = 'https://github.com/hanzoai/hips/blob/main/HIPs/hip-0039-zen-model-architecture.md';
const copy = { maxWidth: '66ch', lineHeight: 1.7 };
const ZIP_BASE = 'https://github.com/zoo-apps/ZIPs/blob/main/ZIPs/';

export default function SevenGenerationsThesis() {
  const corpus = useCorpus();
  const post = JOURNAL_POSTS.find((entry) => entry.slug === 'seven-generations-of-open-intelligence')!;

  return (
    <Page
      title={post.title}
      eyebrow={post.eyebrow + ' · ' + post.date}
      description={post.summary}
      lede={
        <div className='space-y-4'>
          <p>
            A school on the coast invites a scientist to explain a graph. An underwater microphone
            recorded twice as many whale calls this June as last June. The children have already
            picked a title for the assembly. <em>The whales are coming back.</em>
          </p>
          <p>What would it take for an AI assistant to spot the problem with that title?</p>
          <p className='text-sm'>
            By {ENTITY.name}, a nonprofit research organization, in partnership with{' '}
            <a href='https://blog.hanzo.ai/2017-06-08-techstars-17/'>Techstars-backed Hanzo AI</a>.
          </p>
        </div>
      }
    >
      <Band id='summary' title='A field guide in eight experiments'>
        <div className='space-y-4 text-secondary' style={copy}>
          <p>
            A school should have the power to challenge a model’s answer. For that, the students
            need the same evidence the model saw, a way to change it and a prediction about what
            the answer ought to do. Even a class without a GPU can start there.
          </p>
          <p>
            Follow one imaginary survey through seven generations of Zen and our research proposal
            for Zen 8. The numbers in the exercises are worked examples. The links take you to
            the actual designs and model cards.
          </p>
          <nav aria-label='Jump to an experiment' className='flex flex-wrap gap-2'>
            {['Language', 'Missing data', 'Evidence', 'Time', 'Routing', 'Drafting', 'Editing', 'Learning'].map((topic, i) => (
              <a className='artifact' key={topic} href={'#zen-' + (i + 1)}>Zen {i + 1} · {topic}</a>
            ))}
          </nav>
        </div>
      </Band>

      <Band id='zen-1' title='Zen 1 — One verb, two different observations'>
        <div className='space-y-4 text-secondary' style={copy}>
          <p>
            <span lang='es'>“Se oyó una ballena.”</span> Someone heard a whale.
            Now change one word. <span lang='es'>“Se vio una ballena.”</span> Someone saw a whale.
            Only the second belongs in a table of sightings.
          </p>
          <p>
            The Zen 1 Omni design separated speech and reasoning. That gives the students a way
            to locate an error. Play the recordings, then supply the correct transcripts. If the
            error disappears, investigate the speech step. If it survives, inspect how the model
            turns words into observations.
          </p>
          <p>
            Here’s a trick for scoring the answers. Give one point only when <strong>both</strong> halves
            of a pair are right. A model that always reports a sighting gets half the individual
            questions right and zero pairs right. Ask speakers in the class to write the next pair
            in a language they know. Keep the pairs so future versions face the same test.
          </p>
          <Source href={history}>Zen 1 and 2 research archive</Source>
        </div>
      </Band>

      <Band id='zen-2' title='Zen 2 — Can silence mean two things?'>
        <div className='space-y-4 text-secondary' style={copy}>
          <p>
            Zen 2 explored language and reasoning. Here the entire problem turns on one word in
            the maintenance log. On two of ten nights the recorder was <em>off</em>. On four of the
            remaining nights it picked up calls.
          </p>
          <p>
            A spreadsheet that fills every blank with zero reports four nights out of ten.
            A scientist asking how often the instrument heard a call while working gets four
            out of eight. Change the number of failed nights below. Keep the four detections.
          </p>
          <ListeningNights />
          <p>
            At six failed nights the recorder heard whales on every night it worked.
            Can we say the whales called every night? The six missing nights might
            all be silent. Or the whales might call on all six. Even a perfect classifier
            leaves the ten-night fraction somewhere between 40% and 100%.
          </p>
          <p>
            Ask Zen to write the counting program. Give it a test that distinguishes a zero from
            a missing value. Then ask what happens if the recorder fails more often in bad weather.
            The working nights may be a very particular sample of the bay.
          </p>
        </div>
      </Band>

      <Band id='zen-3' title='Zen 3 — Two calls. How many whales?'>
        <div className='space-y-4 text-secondary' style={copy}>
          <p>
            One animal can call twice. But a voice memo says “two whales,” a photograph shows two
            backs breaking the surface and the audio file holds two calls. Does that make three
            independent votes for the same story?
          </p>
          <p>
            Zen 3 Omni brings text, images, audio and video into one model. We can ask what each
            input contributes by taking it away, a technique called <strong>ablation</strong>. Hide
            the photograph. Then hide the memo. Finally show both and mute the recording.
          </p>
          <p>
            Try every combination of those three sources. Each can be present or absent, so there
            are 2 × 2 × 2 = 8 tests, including one with no evidence. Keep the question identical.
            If a model still reports two calls without the recording or any mention of calls,
            it has supplied a detail the evidence cannot support.
          </p>
          <p>
            Now ask the observer where the memo came from. If she was describing the photograph,
            counting the two as independent evidence would count the same observation twice.
          </p>
          <Source href='https://huggingface.co/collections/zenlm/zen-3'>Zen 3 family and Omni inputs</Source>
        </div>
      </Band>

      <Band id='zen-4' title='Zen 4 — Move one sentence through time'>
        <div className='space-y-4 text-secondary' style={copy}>
          <p>
            Page 83 of the log contains six words. <em>Moved the microphone closer to shore.</em>
            The Zen 4 Ultra design describes a 256K-token context window, extendable to roughly
            a million. The students want to know whether reading all those pages changes the answer.
          </p>
          <p>
            Draw two timelines. On the first, the crew moved the microphone in May. On the
            second, they moved it in July. On both, the jump happened in June. A search engine
            can find the note in either log. A model reasoning about the dates should rule out
            the July move as the cause of June’s increase.
          </p>
          <p>
            The May case has two perfectly good explanations. Suppose the whales made 100 calls
            and we detected 25%. That gives 25 expected detections. Double the calls to 200
            or double the detection probability to 50%. Either gives 50. The graph alone
            cannot tell us which quantity changed.
          </p>
          <p>
            That gives the children an experiment for next season. Run two microphones at the
            old and new sites at the same time, then compare which calls each one heard.
          </p>
          <Source href='https://zen.hanzo.ai/blog/zen4-ultra'>Zen 4 Ultra context design</Source>
        </div>
      </Band>

      <Band id='zen-5' title='Zen 5 — What fits on the boat?'>
        <div className='space-y-4 text-secondary' style={copy}>
          <p>
            The boat has a laptop and no signal. A warning light is blinking. The crew needs
            a model that can look at a photo of the panel and find the right page of the manual
            before they sail home.
          </p>
          <p>
            The standard Zen 5 edition uses a variant of Qwen3.6-35B-A3B. Its mixture of experts
            has roughly 35 billion parameters, with about three billion active per token.
            A router selects a few groups of weights to process each token.
          </p>
          <p>
            Try a miniature router. Four experts get routing weights of 6, 3, 1 and 0. Keep the two largest. Their shares are 6/9 and 3/9.
            If the experts return 12 and 3 on one coordinate, their mixture returns
            <strong> (6 × 12 + 3 × 3) ÷ 9 = 9</strong>. Two experts sat this step out.
          </p>
          <p>
            Here is the catch for the crew. The next token might need either of those experts.
            At an ideal four bits per parameter, storing 35 billion weights takes 17.5 GB,
            even before metadata, image processing or space for the conversation. Counting
            only the active weights would predict 1.5 GB. That mistake could cost a trip.
          </p>
          <Source href='https://huggingface.co/zenlm/zen5-gguf'>Zen 5 model card and hardware options</Source>
        </div>
      </Band>

      <Band id='zen-6' title='Zen 6 — A fast guess and a careful check'>
        <div className='space-y-4 text-secondary' style={copy}>
          <p>
            A volunteer finds a bug. The importer reads every recorder timestamp as local time.
            Station North uses UTC. The coding assistant has to inspect the importer, patch it,
            run the tests and rebuild the graph before the assembly.
          </p>
          <p>
            Zen 6 pairs its 27B model with a smaller drafter. The drafter guesses several tokens
            ahead. The larger model checks the guesses together. Let’s play that game with four
            symbols under greedy decoding, where the model always selects its highest-scoring token.
          </p>
          <p>
            The draft says <strong>A B C D</strong>. Checking the proposed prefixes gives
            <strong> A B X D</strong>. Keep A and B. Emit X. Throw D away, even though it matched.
            That last prediction depended on C. We need to ask what follows X.
          </p>
          <p>
            That is how speculative decoding can save work while preserving the larger model’s
            choices. It can also reproduce the larger model’s mistakes. So the volunteer keeps
            one timestamp apart, with the correct local date written down by the crew. The
            patch must pass that test before anyone trusts the new graph.
          </p>
          <Source href='https://huggingface.co/zenlm/zen6'>Zen 6 speculative decoding</Source>
        </div>
      </Band>

      <Band id='zen-7' title='Zen 7 — Correct North without changing South'>
        <div className='space-y-4 text-secondary' style={copy}>
          <p>
            On Monday a scientist corrects Station North’s time zone. On Tuesday Zen should
            remember it. On Wednesday Station South sends a file with the same column heading,
            but South actually uses local time. How far should Monday’s correction travel?
          </p>
          <p>
            Zen 7 explores targeted neural edits. Here’s a version you can draw on graph paper.
            Imagine a layer that scores an input by multiplying corresponding coordinates by
            its weights and adding the products. We want to move the score for North,
            represented by (1, 0), while holding South, represented by (1, 1), fixed.
          </p>
          <p>
            Add (1, −1) to the weights. The change for North is 1 × 1 − 1 × 0 = <strong>1</strong>.
            For South it is 1 × 1 − 1 × 1 = <strong>0</strong>. That cancellation puts the edit in
            the null space of the observation we chose to protect.
          </p>
          <p>
            Test a third station at (0, 1). Its score shifts by −1. The algebra kept a precise
            promise about South and made no promise at all about this new station. That’s why
            we test unrelated tasks after an edit. A time zone is usually safest in a settings
            file. The habit worth teaching the model is to look there.
          </p>
          <Source href='https://hanzo.ai/zen7/'>Zen 7 and null-space alignment</Source>
        </div>
      </Band>

      <Band id='zen-8' title='Zen 8 — What did Monday teach us about Thursday?'>
        <div className='space-y-4 text-secondary' style={copy}>
          <p className='text-xl font-semibold text-primary'>
            The future of intelligence belongs to the models that learn fastest.
          </p>
          <p>
            On Thursday a new boat sends a file. One column says “depth.” Feet or meters?
            The time zones in Monday’s lesson offer no clue. But the scientist who corrected
            Zen found the answer in the recorder’s settings. Could Zen learn to remember
            <em> how a correction was verified</em> and consult the depth sounder’s settings
            before it asks her for help?
          </p>
          <p>
            Zen 8 is our first model designed for recursive self-improvement. Its proposed Neural
            Mixture of Experts architecture lets it try changes to how it writes memories,
            chooses experts and updates weights. Independent tests decide which changes survive.
            The recursion begins when an improved learning rule helps the model discover
            a better rule in the next round.
          </p>
          <p>
            Give two learners an initial score of 60% and a ceiling of 90%. Each round they
            close one tenth of the remaining gap. Their first score is 60 + 0.10 × 30 = 63%.
            After round two, suppose one learner finds a rule that closes one fifth of the
            gap each time. Slide forward until each learner passes a larger frozen model at 80%.
          </p>
          <LearningCurves />
          <p>
            The revised rule passes 80% in round six. The original takes eleven. We put the
            improvement into the arithmetic. The hard research question is whether a model can
            discover such an improvement and keep it when the task changes.
          </p>
          <p>
            In a fair trial, both learners start with the same weights and the same total compute.
            Charge the second one for every experiment it tries, including failures. Keep fresh
            tasks hidden from the learning loop. Track the minutes of help each scientist gives,
            then retest old skills. If a gain disappears on a new coast, or comes at the expense
            of the old one, we have more work to do.
          </p>
          <p>
            Zen 8 is a private research preview. This is the experiment we want to run.
            A small lab with years of careful observations should have a shot at building
            the best model in the world for the question it cares about.
          </p>
          <Source href='https://github.com/hanzoai/hips/blob/main/HIPs/hip-1491-zen8-neural-moe.md'>
            Read the Zen 8 architecture proposal
          </Source>
        </div>
      </Band>

      <Band id='reproducibility' title='Back at the assembly'>
        <div className='space-y-4 text-secondary' style={copy}>
          <p>
            The children keep their title and add a question mark. They put a line on the graph
            where the microphone moved. Beside the chart they leave the original recordings,
            a list of missing nights and instructions for repeating the count.
          </p>
          <p>
            Next year’s class can pick up exactly where they left off. They can also prove
            them wrong. That is what open intelligence means to us.
          </p>
        </div>
      </Band>

      <Band
        id='lineage'
        title='The archival benchmark comparisons'
        intro='The dates below belong to the reference families. The archive pairs each research question with a Qwen milestone for comparison. The model card for a particular Zen edition records its actual ancestry.'
      >
        <div
          className='lineage-wrap'
          role='region'
          aria-label='Zen archival benchmark comparisons'
          tabIndex={0}
        >
          <table className='lineage-table'>
            <thead>
              <tr>
                <th scope='col' className='eyebrow'>Generation</th>
                <th scope='col' className='eyebrow'>Reference &amp; date</th>
                <th scope='col' className='eyebrow'>Research theme</th>
                <th scope='col' className='eyebrow'>Archive labels</th>
                <th scope='col' className='eyebrow'>Comparison</th>
              </tr>
            </thead>
            <tbody>
              {ZEN_GENERATIONS.map((row) => (
                <tr key={row.generation}>
                  <td className='font-semibold whitespace-nowrap'>{row.generation}</td>
                  <td>
                    <div className='font-medium'>{row.backbone}</div>
                    <div className='text-xs text-muted mt-1'>{row.released}</div>
                  </td>
                  <td>
                    <div className='font-semibold'>{row.theme}</div>
                    <div className='text-sm text-secondary mt-1'>{row.focus}</div>
                  </td>
                  <td className='text-sm text-secondary'>{row.releases}</td>
                  <td>
                    <span
                      className={
                        row.status === 'Reference family'
                          ? 'pill badge-online'
                          : row.status === 'Research horizon'
                            ? 'pill badge-accent'
                            : 'pill'
                      }
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>

      <Band id='provenance' title='Which weights did a model use?'>
        <div className='space-y-6'>
          <div className='space-y-4 text-secondary' style={copy}>
            <p>
              A generation number alone cannot answer that. For example, the Zen 5 comparison
              above features Qwen 3-Next, while the standard GGUF edition traces back to a
              variant of Qwen3.6-35B-A3B. The archive also covers research programs that have
              no corresponding public checkpoint in the Zen timeline.
            </p>
            <p>
              For replication, record the repository, revision, file hashes, runtime and settings.
              Follow each model card’s upstream references and read its license and notices.
              The Qwen 1.5 family includes Tongyi Qianwen terms. Many later checkpoints use
              Apache 2.0, with exceptions even within a single family.
            </p>
            <div className='flex flex-wrap gap-3'>
              <Source href='https://huggingface.co/collections/zenlm/zen-timeline-zen-3-to-zen-7'>Zen release timeline</Source>
              <Source href='https://huggingface.co/Qwen/Qwen1.5-7B/blob/main/LICENSE'>Qwen 1.5 license</Source>
              <Source href='https://qwenlm.github.io/blog/qwen2.5/'>Qwen 2.5 exceptions</Source>
            </div>
          </div>
          <div className='card-editorial p-6' style={{ maxWidth: '68ch' }}>
            <h3 className='text-xl font-semibold'>Earlier experiments across model families</h3>
            <div className='mt-4 space-y-3'>
              {HISTORICAL_EXPERIMENTS.map((exp) => (
                <div key={exp.family} className='border-t pt-3'>
                  <p className='text-sm font-semibold'>
                    {exp.family}{' '}
                    <span className='font-normal text-muted'>({exp.examples})</span>
                  </p>
                  <p className='mt-1 text-sm text-secondary'>{exp.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Band>

      <Band
        id='commons'
        title='How to check the work'
        intro='A model card describes a particular release. A proposal describes a design. An experiment tests whether it works.'
      >
        <div className='space-y-4 text-secondary' style={{ maxWidth: '66ch', lineHeight: 1.7 }}>
          <List
            items={[
              <>
                <strong>Decentralized Semantic Optimization (ZIP-0410)</strong> and{' '}
                <strong>Hamiltonian Large Language Models (ZIP-0418)</strong>: open specifications for privacy-preserving
                collaborative improvement and energy-conserving training dynamics, paired with machine-checked{' '}
                <code>DSO.lean</code> proofs.{' '}
                <Source href={`${ZIP_BASE}zip-0410-decentralized-semantic-optimization.md`}>ZIP-0410</Source>{' '}
                <Source href={`${ZIP_BASE}zip-0418-hamiltonian-large-language-models.md`}>ZIP-0418</Source>
              </>,
              <>
                <strong>Proof of AI (ZIP-0419)</strong> and <strong>BitDelta 1-Bit Compression (ZIP-0427)</strong>:
                verifiable useful-work consensus for AI inference and training alongside compact 1-bit fine-tuning
                deltas that make open adaptation affordable on consumer hardware.{' '}
                <Source href={`${ZIP_BASE}zip-0419-proof-of-ai-consensus.md`}>ZIP-0419</Source>{' '}
                <Source href={`${ZIP_BASE}zip-0427-bitdelta-model-compression.md`}>ZIP-0427</Source>
              </>,
              <>
                <strong>{corpus.proofs} linked proof files</strong> at{' '}
                <a href={WHERE.proofs} target='_blank' rel='noopener noreferrer'>
                  proofs.zoo.ngo
                </a>
                : covering consensus, semantic optimization, cryptography, data commons, and wildlife AI. In keeping
                with rigorous formal-methods standards, a checked proof verifies that a stated property follows from
                its formal specification; it does not replace empirical evaluation in the real world.
              </>,
              <>
                <strong>{corpus.papers} research papers and the Gym training framework</strong>: complete LaTeX sources at{' '}
                <a href={WHERE.papers} target='_blank' rel='noopener noreferrer'>
                  papers.zoo.ngo
                </a>{' '}
                and post-training infrastructure at{' '}
                <a href='https://github.com/zooai/gym' target='_blank' rel='noopener noreferrer'>
                  github.com/zooai/gym
                </a>{' '}
                for labs and classrooms planning independent tests.
              </>,
            ]}
          />
        </div>
      </Band>

      <Band id='links' title='Inspect the weights, papers, and proofs'>
        <div className='flex flex-wrap gap-3'>
          <a href={WHERE.models} target='_blank' rel='noopener noreferrer' className='action' data-fill>
            huggingface.co/zenlm
            <Away />
          </a>
          <a href='https://github.com/zenlm' target='_blank' rel='noopener noreferrer' className='action'>
            github.com/zenlm
            <Away />
          </a>
          <a href={WHERE.papers} target='_blank' rel='noopener noreferrer' className='action'>
            papers.zoo.ngo ({corpus.papers})
            <Away />
          </a>
          <a href={WHERE.proposals} target='_blank' rel='noopener noreferrer' className='action'>
            zips.zoo.ngo ({corpus.proposals})
            <Away />
          </a>
          <a href={WHERE.proofs} target='_blank' rel='noopener noreferrer' className='action'>
            proofs.zoo.ngo ({corpus.proofs} files)
            <Away />
          </a>
        </div>

        <div className='mt-6 flex flex-wrap gap-4 text-sm'>
          <Link href='/models'>All {corpus.models} open models on zoo.ngo</Link>
          <Link href='/research'>Full research catalog</Link>
          <Link href='/blog'>Back to Research Journal</Link>
        </div>

        <div className='boundary-note mt-8'>
          <div style={{ maxWidth: '66ch' }}>
            <p className='eyebrow'>501(c)(3) public-research boundary</p>
            {SEPARATION.map((line) => (
              <p key={line} className='mt-2 text-sm text-secondary'>
                {line}
              </p>
            ))}
          </div>
          <div className='flex flex-wrap gap-3 shrink-0'>
            <Link href='/transparency' className='action'>
              Transparency
            </Link>
            <Link href='/donate' className='action'>
              Donate
            </Link>
          </div>
        </div>
      </Band>
    </Page>
  );
}
