import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import { FEDERATION as post } from '@/config/journal';

export default function Federation() {
  return (
    <Page
      title={post.title}
      author={post.author}
      description={post.summary}
      eyebrow={`${post.date} · ${post.readingTime}`}
      lede='Imagine two field stations trying to recognize the same animal. One gets clear photographs in daylight. The other gets a pair of eyes in a rainstorm. I want the second station to benefit from the first without asking either to hand over a map of its camera traps.'
    >
      <Band title='Start with the station that sees less'>
        <div className='prose text-secondary'>
          <p>
            I’d start with a question for the people who check the photographs. How many hours did
            you spend looking through empty frames last week? Then I’d ask which sighting they
            could least afford to miss. A model can save a great deal of time by throwing away
            every dark frame. It might also discard the one image the team went out to collect.
          </p>
          <p>
            In this proposed experiment, each station keeps a set of images from a new season
            aside. Both start with the same classifier. Each trains a local version and measures
            how many real sightings it finds at a fixed daily limit on the number of images
            a person can review.
          </p>
          <p>
            Now the teams have a reason to try federated learning. They can combine updates from
            local training and compare the resulting classifier with each station’s own version.
            The photographs stay at the station. The updates leave it.
          </p>
          <Source href='https://proceedings.mlr.press/v54/mcmahan17a.html'>
            How federated averaging works
          </Source>
        </div>
      </Band>
      <Band title='Who gets to say no?'>
        <div className='prose text-secondary'>
          <p>
            An update can reveal information about the examples that shaped it. With just two
            stations, a participant who knows its own contribution and the averaging weights
            could even work out the other station’s contribution from a simple average.
          </p>
          <p>
            I’d rehearse the exchange with public images first. Before any field data entered
            the experiment, the people responsible for each collection would need to approve
            what leaves, who receives it, how long it persists and what happens if a station
            withdraws. Some collections should stay entirely local.
          </p>
          <Source href='https://arxiv.org/abs/1912.04977'>
            Open questions about privacy in federated learning
          </Source>
        </div>
      </Band>
      <Band title='Publish both results'>
        <div className='prose text-secondary'>
          <p>
            Suppose the daylight station finds ten extra sightings and the night station loses
            two. Reporting eight extra sightings would hide the most useful discovery in the
            study. Sharing made one team worse off.
          </p>
          <p>
            I’d publish each team’s change in missed sightings and review time at an agreed
            level of detail. I’d also give each station the choice to keep its local model.
            That’s the condition under which I’d ask a third team to join.
          </p>
          <Link href='/blog'>Back to the Research Journal</Link>
        </div>
      </Band>
    </Page>
  );
}
