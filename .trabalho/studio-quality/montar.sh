n=$1
cd q-$n && ffmpeg -loglevel error -y -f concat -safe 0 -i lista.txt -vf "fps=30,crop=${2:-1080:1800}:0:0,format=yuv420p" -c:v libx264 -preset slow -crf 23 -tune stillimage -movflags +faststart -an ../$n.mp4 && cd .. \
 && ffmpeg -loglevel error -y -i $n.mp4 -vf "scale=in_range=auto:out_range=tv,format=yuv420p" -color_range tv -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 -an $n.webm \
 && ffmpeg -loglevel error -y -i $n.mp4 -frames:v 1 -c:v libwebp -quality 82 $n.webp
ls -la $n.*; ffprobe -v error -show_entries stream=width,height,r_frame_rate:format=duration -of csv=p=0 $n.mp4
