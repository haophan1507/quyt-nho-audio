import {Loop, OffthreadVideo, staticFile, useVideoConfig} from 'remotion';
import {PETALS_SEC, petalsSrc} from './footagePlan';

// Lớp cánh hoa rơi phủ toàn khung, dưới logo. Đường ffmpeg chồng cùng file này (scripts/lib/ffmpeg-render.mjs).
export const Petals = () => {
  const {fps, width, height} = useVideoConfig();
  return (
    <Loop durationInFrames={PETALS_SEC * fps}>
      <OffthreadVideo src={staticFile(petalsSrc(height > width))} transparent muted
        style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />
    </Loop>
  );
};
