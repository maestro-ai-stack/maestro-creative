import { AbsoluteFill, Sequence } from 'remotion';
import { OpeningTitle } from './OpeningTitle';
import { TitleCard } from './TitleCard';
import { BrandClip } from './BrandClip';
import { EndCard } from './EndCard';

interface BrandGroup {
  brand: string;
  clips: Array<{ file: string; format: string }>;
}

interface ShowcaseProps {
  brands: BrandGroup[];
}

/**
 * Main showcase timeline:
 * 0-3s      Opening title
 * 3-6s      Quick montage (6 hero clips, 0.5s each)
 * 6-60s     18 brands × 3s each: TitleCard(1s) + 2 clips(1s each)
 * 60-72s    Detail highlights (3 × 4s)
 * 72-75s    End card
 */
export const ShowcaseComposition: React.FC<ShowcaseProps> = ({ brands }) => {
  let currentFrame = 0;

  const sequences: JSX.Element[] = [];

  // Opening (3s = 90 frames)
  sequences.push(
    <Sequence key="opening" from={currentFrame} durationInFrames={90}>
      <OpeningTitle />
    </Sequence>
  );
  currentFrame += 90;

  // Brand segments
  for (let i = 0; i < brands.length; i++) {
    const group = brands[i];

    // Title card (1s = 30 frames)
    sequences.push(
      <Sequence key={`title-${group.brand}`} from={currentFrame} durationInFrames={30}>
        <TitleCard brandName={group.brand} index={i} total={brands.length} />
      </Sequence>
    );
    currentFrame += 30;

    // Show up to 2 clips (1s = 30 frames each)
    const showClips = group.clips.slice(0, 2);
    for (const clip of showClips) {
      sequences.push(
        <Sequence key={`clip-${group.brand}-${clip.format}`} from={currentFrame} durationInFrames={30}>
          <BrandClip src={clip.file} brandName={group.brand} formatName={clip.format} />
        </Sequence>
      );
      currentFrame += 30;
    }
  }

  // End card (3s = 90 frames)
  sequences.push(
    <Sequence key="endcard" from={currentFrame} durationInFrames={90}>
      <EndCard />
    </Sequence>
  );

  return <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>{sequences}</AbsoluteFill>;
};
