import {spawnSync} from 'node:child_process';

// Fail immediately when a media tool reports an error, on Windows or Linux.
function run(command, args) {
  const result = spawnSync(command, args, {encoding: 'utf8'});
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(result.stderr || `${command} failed`);
  return result.stdout;
}

const exports = [
  ['out/accountability-matrix.mp4', 1920, 1080],
  ['out/accountability-matrix-vertical.mp4', 1080, 1920],
];

for (const [file, width, height] of exports) {
  const metadata = JSON.parse(run('ffprobe', [
    '-v', 'error', '-show_streams', '-show_format', '-of', 'json', file,
  ]));
  const video = metadata.streams.find((stream) => stream.codec_type === 'video');
  if (!video || video.codec_name !== 'h264' || video.pix_fmt !== 'yuv420p' ||
      video.width !== width || video.height !== height ||
      video.avg_frame_rate !== '30/1' || Number(video.nb_frames) !== 900 ||
      Math.abs(Number(metadata.format.duration) - 30) > 0.01) {
    throw new Error(`Unexpected export format: ${file}`);
  }
  // Decode the entire file, not only its first frame or metadata.
  run('ffmpeg', ['-v', 'error', '-xerror', '-i', file, '-f', 'null', '-']);
  console.log(`PASS: ${file}: ${width}x${height}, 30 s, 900 frames, H.264 yuv420p; full decode`);
}
