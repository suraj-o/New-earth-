import { Icon } from '@/components/ui/Icon';
import MeetingGroundRaw from '@/assets/icons/MeetingGround.svg?raw';

export function MeetingGround() {
  return (
    <div className="reveal in">
      <div
        className="relative aspect-[5/4] w-full p-8 md:p-10"
        style={{ background: 'rgb(251, 249, 244)', border: '1px solid #8FAF99' }}
      >
        <Icon className="w-full h-full" svgRaw={MeetingGroundRaw} />
      </div>
    </div>
  );
}
