// Reference programs for the browser playthrough. These are never loaded by the game.
exports.missions = [
  ['print("HELLO WORLD")', 'print("ACCESS GRANTED")', 'print("LOADING")\nprint("DONE")'],
  ['agent="ghost"\nprint(agent)', 'target="LUNA"\nprint(f"Hailing {target}")', 'power=6*7\nprint(power)'],
  [
    'x=10\nif x>5: print("BIG")',
    'code="1337"\nif code=="1337": print("OPEN")\nelse: print("LOCKED")',
    'hp=3\nif hp>5: print("STRONG")\nelif hp>0: print("ALIVE")\nelse: print("DEAD")',
  ],
  ['for i in range(1,6): print(i)', 'for _ in range(3): print("PING")', 'for i in range(1,5): print(i*i)'],
  [
    'count=3\nwhile count>0:\n    print(count)\n    count-=1',
    'power=1\nwhile power<100: power*=2\nprint(power)',
    'total=0\nn=1\nwhile n<=4:\n    total+=n\n    n+=1\nprint(total)',
  ],
  [
    'ports=[22,80,443]\nprint(ports[0])',
    'codes=["a1","b2"]\ncodes.append("c3")\nprint(len(codes))',
    'hosts=["alpha","beta","gamma"]\nfor h in hosts: print(f"host: {h}")',
  ],
  [
    'print(input().strip().upper())',
    'print(input().split()[-1].lower())',
    'for tag in input().split(","):\n    if tag.strip(): print(tag.strip().upper())',
  ],
  [
    'print(int(input())*12)',
    'print(f"{float(input())/4:.2f}")',
    'n=int(input())\nc=int(input())\nprint(n//c + (n%c>0))',
  ],
  [
    'def announce(name): return f"Ready, {name}"',
    'def remaining(total, used): return max(0,total-used)',
    'def channel(team, number): return f"{team.strip().upper()}/{number*2}"',
  ],
  [
    'def fits(load, limit=8): return load<=limit',
    'def alarm(smoke, heat): return smoke or heat>=60',
    'def launch(locked,load,limit=20): return locked and 0<load<=limit',
  ],
  [
    'def stock(store,item): return store.get(item,0)',
    'def count(tags):\n    d={}\n    for t in tags: d[t]=d.get(t,0)+1\n    return d',
    'def inventory(rows):\n    d={}\n    for row in rows:\n        k,n=row.split()\n        d[k]=d.get(k,0)+int(n)\n    return d',
  ],
  [
    'def unique(tickets): return len(set(tickets))',
    'def missing(crew,boarded): return sorted(set(crew)-set(boarded))',
    'def queue(names):\n    out=[]\n    for n in names:\n        name=n.strip().upper()\n        if name and name not in out: out.append(name)\n    return out',
  ],
  [
    'def valid(weights): return [w for w in weights if w>0]',
    'def highest(scores,n): return sorted(scores,reverse=True)[:n]',
    'def priority(rows,n):\n    ranked=sorted(rows,key=lambda r:-r["score"])\n    return [r["name"] for r in ranked if r["score"]>0][:n]',
  ],
  [
    'def parse(text):\n    try: return int(text)\n    except ValueError: return None',
    'def total(readings):\n    t=0\n    for x in readings:\n        try: t+=int(x)\n        except ValueError: pass\n    return t',
    'def average(readings):\n    values=[]\n    for s in readings:\n        try: n=int(s)\n        except ValueError: continue\n        if 0<=n<=100: values.append(n)\n    if values: return sum(values)/len(values)',
  ],
  [
    'with open("beacon.txt") as f: print(f.read().strip())',
    'with open("status.txt","w") as f: print("READY",file=f)',
    'with open("flight.log") as f, open("alarms.txt","w") as out:\n    for line in f:\n        if line.startswith("ALERT"): print(line.rstrip(),file=out)',
  ],
  [
    'import csv\nwith open("crew.csv") as f:\n    for r in csv.DictReader(f): print(r["name"])',
    'import csv\nwith open("cargo.csv") as f: print(sum(int(r["qty"])*int(r["kg"]) for r in csv.DictReader(f)))',
    'import csv\nwith open("cargo.csv") as f, open("load.csv","w",newline="") as out:\n    w=csv.writer(out)\n    w.writerow(["name","mass"])\n    for r in csv.DictReader(f):\n        if int(r["qty"])>0: w.writerow([r["name"],int(r["qty"])*int(r["kg"])])',
  ],
  [
    'import json\ndef station(text): return json.loads(text)["base"]["name"]',
    'def online(data): return [r["id"] for r in data["relays"] if r.get("active")]',
    'import json\nwith open("base.json") as f: b=json.load(f)["base"]\nwith open("report.json","w") as f: json.dump({"name":b["name"],"total":sum(b.get("needs",[]))},f)',
  ],
  [
    'def index_by_id(rows): return {r["id"]:r["name"] for r in rows}',
    'def labels(ids,names): return [names.get(i,"Unknown") for i in ids]',
    'def shortages(need,stock): return {k:n-stock.get(k,0) for k,n in need.items() if n>stock.get(k,0)}',
  ],
  [
    'from pathlib import Path\nfor p in sorted(Path(".").glob("*.log")): print(p.name)',
    'from pathlib import Path\nprint(sum(len(p.read_text().splitlines()) for p in Path(".").glob("*.txt")))',
    'from pathlib import Path\nwith open("all.txt","w") as f:\n    for path in sorted(Path(".").glob("*.log")):\n        for row in path.read_text().splitlines():\n            if row.strip(): print(row.strip(),file=f)',
  ],
  [
    'from datetime import datetime\ndef hour(stamp): return datetime.fromisoformat(stamp).hour',
    'from datetime import datetime,timedelta\ndef eta(stamp,minutes): return (datetime.fromisoformat(stamp)+timedelta(minutes=minutes)).strftime("%H:%M")',
    'from datetime import datetime\ndef window(start,deadline): return max(0,int((datetime.fromisoformat(deadline)-datetime.fromisoformat(start)).total_seconds()//60))',
  ],
  [
    'def first_page(pages): return pages["first"].get("items",[])',
    'def collect(pages):\n    out=[]\n    key="first"\n    while key:\n        out.extend(pages[key]["items"])\n        key=pages[key].get("next")\n    return out',
    'def rescue(pages):\n    seen=set()\n    out=[]\n    key="first"\n    while key in pages and key not in seen:\n        seen.add(key)\n        for name in pages[key].get("items",[]):\n            if name and name not in out: out.append(name)\n        key=pages[key].get("next")\n    return out',
  ],
  [
    'def admit(count,limit): return 0<=count<=limit',
    'def free(capacity,used): return max(0,capacity-used)\nassert free(5,1)==4',
    'assert admit(8)\nassert not admit(-1)\nassert not admit(9)',
  ],
  [
    'import sys\nprint(sys.argv[1].upper())',
    'import sys\nprint(sum(map(int,sys.argv[1:])) if len(sys.argv)==3 else "USAGE")',
    'import sys\nfrom pathlib import Path\nsrc,dst=sys.argv[1:]\nPath(dst).write_text(str(sum(1 for line in Path(src).read_text().splitlines() if line.strip())))',
  ],
  [
    'import csv\n\ndef read_requests(path):\n    totals = {}\n    with open(path, newline="") as f:\n        for row in csv.DictReader(f):\n            zone = row["zone"].strip().upper()\n            try:\n                units = int(row["units"])\n            except ValueError:\n                continue\n            if zone and units > 0:\n                totals[zone] = totals.get(zone, 0) + units\n    return totals',
    'def plan(needs, stock):\n    result = []\n    for zone, amount in needs.items():\n        units = amount - stock.get(zone, 0)\n        if units > 0:\n            result.append({"zone": zone, "units": units})\n    return sorted(result, key=lambda r: (-r["units"], r["zone"]))',
    'import json\nimport sys\n\nif __name__ == "__main__":\n    src, inventory, target = sys.argv[1:]\n    with open(inventory) as f:\n        stock = json.load(f)\n    with open(target, "w") as f:\n        json.dump(plan(read_requests(src), stock), f)',
  ],
];

exports.exams = [
  'print("BREACH")\nprint("DETECTED")',
  'name="viper"\ncredits=9-4\nprint(f"{name} has {credits} credits left")',
  'x=7\nif x>5: print("LOCKDOWN")\nelif x>0: print("WATCHING")\nelse: print("CLEAR")',
  'for n in range(1,5): print(f"sector {n} clear")',
  'n=5\nwhile n:\n    n-=1\n    print(f"attempts left: {n}")',
  'servers=["alpha","beta","delta"]\nprint(servers[-1])',
];

exports.jobs = [
  'name="leviathan-7"\nprint(name.upper())\nprint(len(name))',
  'def cleared(n): return n>4000',
  'for w in call.split():\n    if w.startswith("ZX"): account=w.lower()',
  'top3=sorted(transfers,reverse=True)[:3]',
  'badges={"mallory":4471,"trent":1029,"eve":7733}\nprint(badges["eve"])\nbadges["oscar"]=5150\nprint(len(badges))',
  'total=0\nbiggest=0\nfor b in balances:\n    total+=b\n    if b>biggest: biggest=b',
  'total=0\nfor r in readings:\n    try: total+=int(r)\n    except ValueError: pass',
  'def mask(card,show=4): return "*"*(len(card)-show)+card[-show:]',
  'counts={}\nfor h in hits: counts[h]=counts.get(h,0)+1\nworst=max(counts,key=counts.get)',
  'boarded=[]\nwhile queue:\n    item=queue.pop(0)\n    if item is not None: boarded.append(item)',
  'address="".join(chr(n) for n in codes)',
  'flagged=[n*n for n in packets if n>50]',
  'seen={}\nconflicts=set()\nfor k,v in packets:\n    if k in seen and v!=seen[k]: conflicts.add(k)\n    seen[k]=v\nconflicts=sorted(conflicts)',
  'def depth(x):\n    if not isinstance(x,list): return 0\n    return 1+max([depth(y) for y in x],default=0)',
  'class Drone:\n    def __init__(self,name):\n        self.name=name\n        self.x=0\n    def move(self,dx): self.x+=dx',
];

exports.tools = [
  'best=-1\nfor name,power in readings:\n    if power>best: best=power; found=name',
  'for c in calls:\n    if "shipment" in c: where=c.split("meet me at ")[1].split()[0]',
  'import base64\nmessage=base64.b64decode(drop).decode()',
];
