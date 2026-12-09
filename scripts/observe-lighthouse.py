"""Observe the original LHCI process without visiting the application."""
import json
import os
import pathlib
import subprocess
import sys
import threading
import time

OUT = pathlib.Path(".navigation-telemetry")
OUT.mkdir(exist_ok=True)
STOP = threading.Event()
HZ = os.sysconf("SC_CLK_TCK")
PAGE = os.sysconf("SC_PAGE_SIZE")

def read(path):
    try:
        return pathlib.Path(path).read_text().strip()
    except OSError:
        return None

def clocks():
    return {"wall_ns": time.time_ns(), "monotonic_ns": time.monotonic_ns()}

def snapshot():
    processes = []
    for p in pathlib.Path("/proc").iterdir():
        if not p.name.isdigit():
            continue
        stat = read(p / "stat")
        if not stat:
            continue
        try:
            start, end = stat.index("("), stat.rindex(")")
            comm = stat[start+1:end]
            fields = stat[end+2:].split()
            io = read(p / "io")
            processes.append({"pid": int(p.name), "comm": comm,
                "ppid": int(fields[1]), "state": fields[0],
                "user_ticks": int(fields[11]), "system_ticks": int(fields[12]),
                "start_ticks": int(fields[19]), "rss_pages": int(fields[21]),
                "delayacct_blkio_ticks": int(fields[39]) if len(fields)>39 else None,
                "io": dict((k, int(v)) for k, v in
                    (line.split(": ", 1) for line in io.splitlines())) if io else None})
        except (ValueError, IndexError, OSError):
            continue
    return {**clocks(), "cpu": read("/proc/stat"), "load": read("/proc/loadavg"),
        "mem": read("/proc/meminfo"), "cpu_pressure": read("/proc/pressure/cpu"),
        "io_pressure": read("/proc/pressure/io"), "memory_pressure": read("/proc/pressure/memory"),
        "diskstats": read("/proc/diskstats"), "cpu_cgroup": read("/sys/fs/cgroup/cpu.stat"),
        "processes": processes}

def observe():
    with (OUT / "processes.jsonl").open("w") as f:
        while not STOP.is_set():
            start = time.monotonic()
            f.write(json.dumps(snapshot(), separators=(",", ":")) + "\n")
            f.flush()
            STOP.wait(max(0, 1 - (time.monotonic() - start)))

def log(stream, name, file):
    for line in stream:
        file.write(json.dumps({**clocks(), "stream": name, "line": line.rstrip("\n")})+"\n")
        file.flush()
        print(line, end="", file=sys.stderr if name=="stderr" else sys.stdout, flush=True)

(OUT / "clock.json").write_text(json.dumps({**clocks(), "ticks_per_second": HZ,
    "page_bytes": PAGE, "run_id": os.environ.get("GITHUB_RUN_ID"),
    "attempt": os.environ.get("GITHUB_RUN_ATTEMPT")}, indent=2))
observer = threading.Thread(target=observe, daemon=True)
observer.start()
try:
    child = subprocess.Popen(sys.argv[1:], stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                             text=True, bufsize=1, errors="replace")
    with (OUT / "stdout.jsonl").open("w") as stdout, (OUT / "stderr.jsonl").open("w") as stderr:
        threads = [threading.Thread(target=log, args=(child.stdout,"stdout",stdout)),
                   threading.Thread(target=log, args=(child.stderr,"stderr",stderr))]
        for thread in threads: thread.start()
        status = child.wait()
        for thread in threads: thread.join()
finally:
    STOP.set()
    observer.join()
sys.exit(status)
