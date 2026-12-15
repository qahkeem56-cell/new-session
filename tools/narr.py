import sys,subprocess,json
role,src,out=sys.argv[1],sys.argv[2],sys.argv[3]
segs=json.loads(sys.argv[4])  # [[start,end],...]
durs=[round(e-s+0.9,2) for s,e in segs]
subprocess.run(["node","rec.js",role,json.dumps(durs)],check=True)
marks=json.load(open(f"vid/{role}.marks.json"))
assert len(marks)==len(segs),(len(marks),len(segs))
fc=[];ins=[]
for i,((s,e),m) in enumerate(zip(segs,marks)):
    a=max(0,s-0.12); d=e-s+0.32
    fc.append(f"[0:a]atrim=start={a}:duration={d},asetpts=PTS-STARTPTS,afade=t=in:d=0.04,afade=t=out:st={d-0.08}:d=0.08,adelay={int((m+0.25)*1000)}:all=1[a{i}]")
    ins.append(f"[a{i}]")
fc.append("".join(ins)+f"amix=inputs={len(segs)}:normalize=0,highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=11[aout]")
subprocess.run(["ffmpeg","-v","error","-y","-i",src,"-filter_complex",";".join(fc),"-map","[aout]","-ar","48000",f"aud/{role}.wav"],check=True)
subprocess.run(["ffmpeg","-v","error","-y","-i",f"vid/{role}.webm","-i",f"aud/{role}.wav","-vf","crop=390:844:0:0,scale=780:1688:flags=lanczos,fps=30","-c:v","libx264","-preset","medium","-crf","20","-pix_fmt","yuv420p","-c:a","aac","-b:a","160k","-movflags","+faststart",out],check=True)
print("marks",marks)
