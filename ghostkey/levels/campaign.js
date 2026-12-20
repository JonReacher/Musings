// Each node introduces a tool, asks the player to change it, then gives them a job.
function node(title, skill, lead, intel, example, clear, ...steps) {
  return { title, skill, lead, intel, example, clear, steps };
}

function script(p, hint, cases, start = '', extra = {}) {
  return { p, hint, cases, start, ...extra };
}

function input(p, hint, pairs, start) {
  return script(
    p,
    hint,
    pairs.map(([stdin, x]) => ({ stdin: stdin + '\n', x })),
    start
  );
}

function fn(signature, p, hint, rows, start) {
  return script(
    p,
    hint,
    rows.map((row) => ({ args: row.slice(0, -1), x: row.at(-1) })),
    start ?? 'def ' + signature + ':\n    ',
    { fn: signature.split('(')[0], signature }
  );
}

export const acts = ['Blackout', 'Floodline', 'Liftoff', 'Moonfall'];
export const fieldwork = [
  node(
    'Loose Wires',
    'Text & input',
    'A printer at the docks is spitting out cargo tags. Saltwater damaged the labels. Clean them up or the loaders will reject the whole shipment.',
    'input() reads one line as text. strip() trims the edges. upper() and lower() change case. split() with no argument splits on whitespace. Methods can be chained.',
    'line = input().strip()\nparts = line.split()\nprint(parts[0].upper())',
    'A loader recognizes your tags. The cargo doors open on a warehouse full of oxygen tanks.',
    input(
      'Read one line. Trim the outside spaces, convert the tag to uppercase and print it.',
      'Use .strip().upper() on the string before printing.',
      [
        ['  bay 5 ', 'BAY 5'],
        ['nx-01', 'NX-01'],
        ['  Écho  ', 'ÉCHO'],
      ],
      'tag = input()\n'
    ),
    input(
      'Each line contains a van and its destination, separated by spaces. Print only the last word, in lowercase.',
      'Split the line into words and take the last with [-1].',
      [
        ['Van7   MIDTOWN', 'midtown'],
        ['C9  upper PIeR ', 'pier'],
        ['A Dock', 'dock'],
      ]
    ),
    input(
      'Read a line of station labels separated by commas. Print each label, trimmed and uppercase, on its own line. Ignore empty labels.',
      'Loop over line.split(","). A trimmed empty string tests false in an if.',
      [
        [' north, bay 1, ,west', 'NORTH\nBAY 1\nWEST'],
        ['a,,B,', 'A\nB'],
        [', ,', ''],
        [' X ', 'X'],
      ]
    )
  ),

  node(
    'Heavy Lift',
    'Numbers & conversion',
    'The cargo lift is running on one cable. Overload it and we lose our only route to the launch pad. Tell the crews how many trips to make.',
    'int() converts whole-number text and float() handles decimals. / divides, // counts whole groups and % gives the remainder. Use :.2f inside an f-string for two decimal places.',
    'mass = int(input())\nprint(mass // 5, mass % 5)\nprint(f"{mass / 5:.2f}")',
    'The last tank clears the lift just before the cable snaps.',
    input(
      'Read a whole number of tanks. Each weighs 12 kg. Print the total weight as a number.',
      'Convert the input to an integer before multiplying.',
      [
        ['7', '84'],
        ['0', '0'],
        ['13', '156'],
      ]
    ),
    input(
      'Read a decimal weight in kg. Divide by 4 and print the result with exactly two decimal places.',
      'Place the calculation before :.2f inside the braces.',
      [
        ['13.0', '3.25'],
        ['4.4', '1.10'],
        ['0', '0.00'],
      ]
    ),
    input(
      'Read two lines, the tank count and a positive lift capacity. Print the minimum number of trips, including a final partial load.',
      'Start with whole groups. If the remainder is greater than zero, add one.',
      [
        ['13\n6', '3'],
        ['16\n8', '2'],
        ['1\n4', '1'],
        ['0\n7', '0'],
        ['101\n10', '11'],
      ]
    )
  ),

  node(
    'Switchboard',
    'Functions & return',
    'Every crew has its own radio. We need one small program that works on all of them. I’ll call your functions with a different crew each time.',
    'def names a reusable block. Parameters receive values when the caller runs it. return ends the function and hands the answer to the caller. The console tests your function for you.',
    'def label(name, number):\n    return f"{name}-{number}"\n\nprint(label("Sky", 3))',
    'Three rescue teams come through on the same frequency.',
    fn(
      'announce(name)',
      'Return the text “Ready, NAME” using the name supplied by the caller.',
      'Use return with an f-string inside the function.',
      [
        ['Nyx', 'Ready, Nyx'],
        ['Bo', 'Ready, Bo'],
        ['Kit 2', 'Ready, Kit 2'],
      ]
    ),
    fn(
      'remaining(total, used)',
      'Return how many units remain after use. The display must never show a negative number.',
      'If used is greater than total, return 0. Otherwise return their difference.',
      [
        [10, 4, 6],
        [6, 6, 0],
        [4, 9, 0],
        [1, 0, 1],
      ]
    ),
    fn(
      'channel(team, number)',
      'Return the team name trimmed and uppercase, a slash, and the channel number doubled. For example, " sky " and 3 become SKY/6.',
      'Store the cleaned team in a variable, then use an f-string.',
      [
        [' sky ', 3, 'SKY/6'],
        ['Unit 2', 0, 'UNIT 2/0'],
        ['ivy', 11, 'IVY/22'],
      ],
      ''
    )
  ),

  node(
    'Green Light',
    'Boolean logic & defaults',
    'The dock doors run on safety interlocks. Get the rules right so a heavy load can’t move while the hatch is open.',
    'Comparisons return True or False. Use and when both tests must pass, or for alternatives, and not to reverse a test. A parameter with a default can be omitted.',
    'def safe(temp, limit=40):\n    return temp <= limit and temp > 0\n\nprint(safe(10))  # True',
    'The doors seal. The night shift begins loading without a single alarm.',
    fn(
      'fits(load, limit=8)',
      'Return True when the load is at most the limit. Default to a limit of 8.',
      'Return a comparison directly. Include equality.',
      [
        [8, true],
        [9, false],
        [10, 11, true],
        [7, 6, false],
      ]
    ),
    fn(
      'alarm(smoke, heat)',
      'Return True if there is smoke or the temperature is at least 60.',
      'smoke is already a boolean. Combine it with a comparison.',
      [
        [false, 60, true],
        [true, 10, true],
        [false, 59, false],
        [true, 75, true],
      ]
    ),
    fn(
      'launch(locked, load, limit=20)',
      'Return True only when the hatch is locked and the load is positive and within the limit. Use 20 when the limit is omitted.',
      'Try 0 < load <= limit together with the hatch flag.',
      [
        [true, 20, true],
        [false, 2, false],
        [true, 0, false],
        [true, 21, false],
        [true, 5, 4, false],
        [true, 21, 25, true],
      ],
      ''
    )
  ),

  node(
    'Quartermaster',
    'Dictionaries & totals',
    'The supply ledger is gone. Rebuild it from the receipts before the quartermaster sends the same tanks twice.',
    'A dictionary maps keys to values. Use d[key] to read or write one. d.get(key, 0) gives a useful default for a missing key. += adds to an existing value.',
    'counts = {}\nfor tag in ["A", "A", "B"]:\n    counts[tag] = counts.get(tag, 0) + 1\nprint(counts)  # {\'A\': 2, \'B\': 1}',
    'The receipts agree. One crate is missing its passenger manifest.',
    fn(
      'stock(store, item)',
      'Return the quantity of item in the store dictionary. Return 0 if the key is missing.',
      'Use the item parameter as the key, without quotes.',
      [
        [{ air: 8 }, 'air', 8],
        [{}, 'water', 0],
        [{ a: 1, b: 2 }, 'b', 2],
      ]
    ),
    fn(
      'count(tags)',
      'Return a dictionary counting the occurrences of each tag in the list.',
      'Start with an empty dictionary before your loop. Return it after the loop.',
      [
        [['A', 'B', 'A'], { A: 2, B: 1 }],
        [[], {}],
        [['x', 'x', 'x'], { x: 3 }],
      ]
    ),
    fn(
      'inventory(rows)',
      'Each row is text like "air 4". Return a dictionary of total quantities per item. Repeated items add up.',
      'Split each row into two words. Convert the second to int before adding.',
      [
        [['air 4', 'food 3', 'air 6'], { air: 10, food: 3 }],
        [[], {}],
        [['tea 0', 'ice 18'], { tea: 0, ice: 18 }],
      ],
      ''
    )
  ),

  node(
    'Last Ferry',
    'Sets & membership',
    'The ferry captain has a boarding list and a jumble of check-ins. Find the people still on the pier before the ferry leaves.',
    'A set holds unique items. Use set() for an empty one and .add() to insert. in checks membership. Subtract two sets for the items only in the first. sorted() returns an ordered list.',
    'names = set(["Ty", "Bo", "Ty"])\nnames.add("Kit")\nprint(sorted(names - {"Ty"}))',
    'The captain turns back for the stragglers. Among them is an engineer with a flight computer.',
    fn(
      'unique(tickets)',
      'Return how many distinct ticket numbers are present.',
      'Pass a set of tickets to len.',
      [
        [[1, 1, 3], 2],
        [[], 0],
        [[5, 5, 5], 1],
      ]
    ),
    fn(
      'missing(crew, boarded)',
      'Return a sorted list of distinct crew members who have not boarded.',
      'Convert both lists to sets, subtract and sort.',
      [
        [['Bo', 'Jo', 'Nyx', 'Jo'], ['Bo'], ['Jo', 'Nyx']],
        [[], ['Kit'], []],
        [['A'], ['A'], []],
      ]
    ),
    fn(
      'queue(names)',
      'Clean each name with strip and upper. Return distinct nonempty names in the order first seen.',
      'Keep a set for membership and a separate list for order. Append only when the name is new.',
      [
        [
          [' bo', 'TY', 'BO', ' ', ' ty', 'kit '],
          ['BO', 'TY', 'KIT'],
        ],
        [[], []],
        [
          ['Z', ' a ', 'z'],
          ['Z', 'A'],
        ],
      ],
      ''
    )
  ),

  node(
    'Triage',
    'Filtering & sorting',
    'This flight computer still has the relief orders. Give priority to the most urgent ones. We can launch only a few at a time.',
    'A comprehension builds a list from an expression and a loop. A slice [:n] takes the first n items. sorted can use a key function to rank records. Equal keys keep their input order.',
    'warm = [n for n in temps if n > 0]\ndef score(row):\n    return row["score"]\ntop = sorted(rows, key=score, reverse=True)[:2]',
    'The priority crates are strapped in. A gauge flickers red.',
    fn(
      'valid(weights)',
      'Use a list comprehension to return only the positive weights in their original order.',
      'Put an if test after the loop part of your comprehension.',
      [
        [
          [2, -1, 0, 8],
          [2, 8],
        ],
        [[], []],
        [[-1], []],
      ],
      undefined
    ),
    fn(
      'highest(scores, n)',
      'Return up to n scores, largest first. Keep duplicates.',
      'Sort in reverse order and take the first n.',
      [
        [[1, 5, 2, 5], 2, [5, 5]],
        [[9], 4, [9]],
        [[1, 2], 0, []],
      ]
    ),
    fn(
      'priority(rows, n)',
      'Each record has name and score. Ignore scores of zero or less. Return up to n names in descending score order. Preserve ties in input order.',
      'Filter rows, sort with a key, slice, then extract names from the selected rows.',
      [
        [
          [
            { name: 'B', score: 3 },
            { name: 'A', score: 3 },
            { name: 'K', score: 7 },
          ],
          2,
          ['K', 'B'],
        ],
        [
          [
            { name: 'C', score: 0 },
            { name: 'D', score: 2 },
          ],
          5,
          ['D'],
        ],
        [[], 1, []],
      ],
      ''
    )
  ),

  node(
    'Static',
    'Exceptions & debugging',
    'The oxygen sensor is returning nonsense between good readings. One broken reading must never shut down the monitor.',
    'Use try for operations that might fail. except ValueError handles invalid numeric text. continue skips to the next pass. None can represent a missing measurement.',
    'for text in readings:\n    try:\n        value = int(text)\n    except ValueError:\n        continue\n    print(value)',
    'Oxygen pressure is steady. The gauge was lying. The engineer asks for a permanent log.',
    fn(
      'parse(text)',
      'Return an integer for valid whole-number text. Return None when conversion fails.',
      'Move the conversion inside try. Return None inside except ValueError.',
      [
        [' 9 ', 9],
        ['-2', -2],
        ['', null],
        ['N/A', null],
      ]
    ),
    fn(
      'total(readings)',
      'Repair this broken function. Return the sum of all valid integers, ignoring bad strings.',
      'The conversion may fail. Check when the return runs, too.',
      [
        [['4', '?', '12'], 16],
        [[], 0],
        [['bad', '-3', '8'], 5],
      ],
      'def total(readings):\n    result = 0\n    for text in readings:\n        result += int(text)\n        return result'
    ),
    fn(
      'average(readings)',
      'Return the mean of all valid integer readings between 0 and 100 inclusive. Return None if none qualify.',
      'Collect valid readings in a list. If it has items, divide sum(values) by len(values).',
      [
        [['0', '100', '15', '?', '-8', '101'], 115 / 3],
        [[], null],
        [['X', '-1'], null],
        [['20', '21'], 20.5],
      ],
      ''
    )
  ),

  node(
    'Black Box',
    'Reading & writing files',
    'The ship records every alarm on paper. Give the ground crew a file they can actually search.',
    'with closes a file when the block ends. Use "r" to read and "w" to replace the contents. Lines include their newline. Every run starts with fresh mission files.',
    'with open("in.txt", encoding="utf-8") as f:\n    lines = f.readlines()\nwith open("out.txt", "w", encoding="utf-8") as f:\n    for line in lines:\n        f.write(line.strip() + "\\n")',
    'The flight recorder is online. A forgotten log mentions emergency supplies in the Lunar Vault.',
    script(
      'Read beacon.txt and print its contents with outside whitespace removed.',
      'Use f.read().strip() inside the with block.',
      [
        { files: { 'beacon.txt': '  Sky  \n' }, x: 'Sky' },
        { files: { 'beacon.txt': 'βeta\n' }, x: 'βeta' },
      ]
    ),
    script(
      'Write exactly one line to status.txt. Use the word READY followed by a newline.',
      'Open the file in write mode. You can also use print with file=f.',
      [
        { files: { 'status.txt': 'old contents' }, x: 'READY\n' },
        { files: {}, x: 'READY\n' },
      ],
      '',
      { file: 'status.txt' }
    ),
    script(
      'Read flight.log. Write only lines beginning with ALERT to alarms.txt, in order. End each with a newline. Create an empty file if there are none.',
      'Loop over the input file. Use line.startswith("ALERT") and remove the old newline before adding one.',
      [
        { files: { 'flight.log': 'OK\nALERT low\nALERT cabin' }, x: 'ALERT low\nALERT cabin\n' },
        { files: { 'flight.log': 'OK\nNO ALERT\n' }, x: '' },
        { files: { 'flight.log': 'ALERT 8\nOK\n' }, x: 'ALERT 8\n' },
      ],
      '',
      { file: 'alarms.txt' }
    )
  ),

  node(
    'Cargo Run',
    'CSV spreadsheets',
    'The warehouse sent a spreadsheet. Some place names contain commas. A single shifted column could reroute an entire shipment.',
    'import csv gives you a parser that understands quoted commas. DictReader uses column names as keys. Cells are strings. Use newline="" with csv files. writerow accepts a list of values.',
    'import csv\nwith open("in.csv", newline="") as f:\n    for row in csv.DictReader(f):\n        print(row["name"])\nwith open("out.csv", "w", newline="") as f:\n    csv.writer(f).writerow(["x", 2])',
    'The cargo balances down to the last kilogram. Ground control hands over a new flight plan.',
    script(
      'Read crew.csv with csv.DictReader. Print each name on its own line in file order.',
      'Read the name column by key. Columns can move.',
      [
        { files: { 'crew.csv': 'name,id\n"Bee, Jay",1\nKit,2\n' }, x: 'Bee, Jay\nKit' },
        { files: { 'crew.csv': 'id,name\n5,Sky\n' }, x: 'Sky' },
      ],
      'import csv\n',
      { m: ['DictReader'] }
    ),
    script(
      'Read cargo.csv and print the total mass. Each row contributes qty times kg, both whole numbers.',
      'Initialize a total before reading. Convert both text cells to integers.',
      [
        { files: { 'cargo.csv': 'qty,kg\n3,4\n2,8\n' }, x: '28' },
        { files: { 'cargo.csv': 'kg,qty\n' }, x: '0' },
        { files: { 'cargo.csv': 'kg,qty\n11,3\n' }, x: '33' },
      ]
    ),
    script(
      'Read cargo.csv. Create load.csv with columns name,mass. Keep rows with positive qty in order. Write each name and its mass (qty times kg).',
      'Write the header once. Use a csv.writer for any names containing commas.',
      [
        {
          files: { 'cargo.csv': 'name,qty,kg\n"Ice, dry",2,5\nAir,0,1\n' },
          x: [
            ['name', 'mass'],
            ['Ice, dry', '10'],
          ],
        },
        { files: { 'cargo.csv': 'name,kg,qty\n' }, x: [['name', 'mass']] },
        {
          files: { 'cargo.csv': 'qty,kg,name\n3,2,A\n1,9,B\n' },
          x: [
            ['name', 'mass'],
            ['A', '6'],
            ['B', '9'],
          ],
        },
      ],
      '',
      { file: 'load.csv', format: 'csv' }
    )
  ),

  node(
    'Deep Space',
    'JSON & nested records',
    'The colony sends its requests as JSON. The two systems have never spoken to each other. Make the flight computer understand the feed.',
    'json.loads decodes text. json.load reads a file. Objects become dictionaries, arrays become lists and true becomes True. json.dump writes Python values into a file.',
    'import json\nwith open("data.json") as f:\n    data = json.load(f)\nprint(data["crew"][0]["name"])\nwith open("copy.json", "w") as f:\n    json.dump(data, f)',
    'The manifest resolves into a map of failing air pumps. One light is still blinking in the far crater.',
    fn(
      'station(text)',
      'Read the JSON string and return the name inside its base object.',
      'Use json.loads on the string. Access the base key and then name.',
      [
        ['{"base":{"name":"Selene"}}', 'Selene'],
        ['{"id":2,"base":{"name":"Rio"}}', 'Rio'],
      ],
      'import json\n\ndef station(text):\n    '
    ),
    fn(
      'online(data)',
      'The argument is already a dictionary. Return the ids of active relay records in data["relays"], in order. Missing active flags count as false.',
      'Loop over the relay list and check each record with .get.',
      [
        [{ relays: [{ id: 1, active: true }, { id: 2 }, { id: 4, active: false }] }, [1]],
        [{ relays: [] }, []],
        [{ relays: [{ id: 7, active: true }] }, [7]],
      ]
    ),
    script(
      'Read base.json. Create report.json with just two keys, name (the base name) and total (the sum of its needs list, defaulting to empty).',
      'Use data["base"] to get the inner object. Use .get("needs", []) on it.',
      [
        { files: { 'base.json': '{"base":{"name":"Bay","needs":[4,5]}}' }, x: { name: 'Bay', total: 9 } },
        { files: { 'base.json': '{"base":{"name":"Ridge"}}' }, x: { name: 'Ridge', total: 0 } },
        { files: { 'base.json': '{"base":{"name":"Rim","needs":[1]}}' }, x: { name: 'Rim', total: 1 } },
      ],
      '',
      { file: 'report.json', format: 'json' }
    )
  ),

  node(
    'Rendezvous',
    'Joining datasets',
    'The rescue pods are in flight. Match calls to crews across two different manifests. Nobody at the landing site has time for a manual search.',
    'Build a lookup dictionary once, then use a shared key to combine records. Loop over .items() to get both the key and value. A missing match can use a default.',
    'prices = {r["id"]: r["price"] for r in rows}\nfor item, qty in order.items():\n    print(item, qty * prices.get(item, 0))',
    'Every pod has a destination. The engines cut out for lunar descent.',
    fn(
      'index_by_id(rows)',
      'Return a dictionary mapping each id to its name. For repeated ids, use the latest record.',
      'Assign a value for each id, even if it already exists.',
      [
        [
          [
            { id: 'a', name: 'A' },
            { id: 'a', name: 'B' },
          ],
          { a: 'B' },
        ],
        [[], {}],
        [[{ id: 'b', name: 'Bo' }], { b: 'Bo' }],
      ]
    ),
    fn(
      'labels(ids, names)',
      'Return one name per id in order. Look it up in names and use "Unknown" for missing ids.',
      'Use the two-argument form of .get for each id.',
      [
        [['x', 'y', 'x'], { x: 'Bo' }, ['Bo', 'Unknown', 'Bo']],
        [[], {}, []],
        [['a'], {}, ['Unknown']],
      ]
    ),
    fn(
      'shortages(need, stock)',
      'Given two quantity dictionaries, return a dictionary of only the positive shortages (need minus stock). Missing stock means zero.',
      'Loop over need.items(). Calculate the difference before deciding to add a key.',
      [
        [
          { air: 4, ice: 3, tea: 7 },
          { air: 1, ice: 9 },
          { air: 3, tea: 7 },
        ],
        [{ x: 8 }, { x: 8 }, {}],
        [{}, { x: 3 }, {}],
      ],
      ''
    )
  ),

  node(
    'Drift',
    'Batch jobs with pathlib',
    'The landing scattered our logs across different recorders. Pull them into one file so the rescue team can read the descent.',
    'Path(".") refers to the working directory. glob finds matching files. Sort paths for a predictable order. .name gives the filename. Use read_text and write_text for small text files.',
    'from pathlib import Path\nfor p in sorted(Path(".").glob("*.txt")):\n    print(p.name, p.read_text())\nPath("out.log").write_text("ok\\n")',
    'One recording survived. A medic is asking for help from the far side of the crater.',
    script(
      'Print the names of all .log files in alphabetical order, one per line.',
      'Use a *.log pattern. Loop over the sorted paths.',
      [
        { files: { 'b.log': '', 'notes.txt': '', 'a.log': '' }, x: 'a.log\nb.log' },
        { files: { 'c.log': '' }, x: 'c.log' },
        { files: {}, x: '' },
      ],
      'from pathlib import Path\n'
    ),
    script(
      'Print the total number of lines across all .txt files. Count an unterminated final line too.',
      'len(p.read_text().splitlines()) counts lines, including a final line without a newline.',
      [
        { files: { 'a.txt': 'A\nB', 'b.txt': 'C\n', 'z.log': 'no' }, x: '3' },
        { files: { 'x.txt': '' }, x: '0' },
        { files: { 'b.txt': '\n' }, x: '1' },
      ]
    ),
    script(
      'Combine all .log files into all.txt in filename order. Strip each line and skip blank lines. End each kept line with a newline.',
      'Use a loop for paths and a second loop for lines. Start with an empty string or open all.txt in write mode.',
      [
        { files: { 'z.log': ' B', 'a.log': 'A\n  \n', 'ignore.txt': 'out' }, x: 'A\nB\n' },
        { files: {}, x: '' },
        { files: { 'β.log': ' Yo\nOK ' }, x: 'Yo\nOK\n' },
      ],
      '',
      { file: 'all.txt' }
    )
  ),

  node(
    'Night Shift',
    'Dates & deadlines',
    'The medic only has sunlight for a few more minutes. Work out which rovers can arrive before their batteries freeze.',
    'datetime.fromisoformat parses an ISO date and time. Subtracting datetimes gives a timedelta. total_seconds() includes whole days. Times here all use UTC.',
    'from datetime import datetime, timedelta\na = datetime.fromisoformat("2031-05-10T23:50")\nb = a + timedelta(minutes=25)\nprint(b.strftime("%H:%M"))  # 00:15',
    'Rover seven beats the sunset. The medic is alive, and she has the vault coordinates.',
    fn(
      'hour(stamp)',
      'Return the hour of an ISO timestamp as an integer from 0 through 23.',
      'The parsed datetime has an .hour attribute.',
      [
        ['2031-02-01T09:10', 9],
        ['2031-01-01T23:45', 23],
      ],
      'from datetime import datetime\n\ndef hour(stamp):\n    '
    ),
    fn(
      'eta(stamp, minutes)',
      'Add the travel minutes to the ISO timestamp. Return the arrival time as HH:MM on a 24-hour clock.',
      'Add a timedelta, then use strftime with the pattern in the example.',
      [
        ['2032-02-28T23:58', 5, '00:03'],
        ['2031-02-01T09:00', 72, '10:12'],
      ]
    ),
    fn(
      'window(start, deadline)',
      'Return the whole minutes left from start to deadline, both ISO timestamps. Round down and never return less than zero.',
      'Subtract the parsed times, then convert total seconds to whole minutes. Beware of crossings over midnight.',
      [
        ['2031-01-01T23:50', '2031-01-02T00:12:59', 22],
        ['2031-05-04T10:00', '2031-05-04T09:00', 0],
        ['2031-01-01T12:00', '2031-01-03T12:00', 2880],
      ],
      ''
    )
  ),

  node(
    'Lost Channels',
    'Paginated API responses',
    'We need every distress call, even the ones buried on the last page. The relay is offline. I saved its responses for you.',
    'An API often returns a page of results with a key for the next page. Here pages is a dictionary of recorded responses. Start at "first" and follow next until None. Keep a set of visited keys to avoid cycles.',
    'key = "first"\nseen = set()\nwhile key and key not in seen:\n    seen.add(key)\n    page = pages[key]\n    key = page.get("next")',
    'You find a final call, from a settlement missing from the official map.',
    fn(
      'first_page(pages)',
      'Return the items list from the first page. A missing items key means an empty list.',
      'Use .get on pages["first"].',
      [
        [{ first: { items: ['SOS'] } }, ['SOS']],
        [{ first: {} }, []],
      ]
    ),
    fn(
      'collect(pages)',
      'Return all items from the linked pages in visit order. Stop at a missing next field or None. These links never cycle.',
      'Use result.extend(items) to add a whole list to a result list.',
      [
        [
          { first: { items: [1], next: 'z' }, z: { items: [2, 3], next: null }, a: { items: [0] } },
          [1, 2, 3],
        ],
        [{ first: { items: [] } }, []],
      ]
    ),
    fn(
      'rescue(pages)',
      'Follow the same links. Stop before visiting a page twice. Return distinct nonempty callsigns in first-seen order. A page may omit items.',
      'Use one set for page keys and a result list for callsigns. Stop if the page key is absent.',
      [
        [
          { first: { items: ['A', 'B'], next: 'x' }, x: { items: ['B', '', 'C'], next: 'first' } },
          ['A', 'B', 'C'],
        ],
        [{ first: { next: 'b' }, b: { items: ['Z'], next: null } }, ['Z']],
        [{ first: { items: [] } }, []],
      ],
      ''
    )
  ),

  node(
    'Fault Line',
    'Writing regression tests',
    'That unmapped settlement vanished because of a software bug. Test the replacement before we trust it with lives.',
    'assert stops with AssertionError when its expression is false. Test ordinary inputs, boundaries and empty cases. In the last task your tests run against a correct function and three broken versions.',
    'def seats(n):\n    return max(0, 8 - n)\n\nassert seats(0) == 8\nassert seats(8) == 0\nassert seats(10) == 0',
    'Your tests catch a missing equality check. The settlement reappears on the map.',
    fn(
      'admit(count, limit)',
      'Fix the off-by-one bug. Accept groups exactly at capacity, but reject negative counts.',
      'Compare both ends of the range, including zero.',
      [
        [4, 4, true],
        [5, 4, false],
        [-1, 4, false],
        [0, 0, true],
      ],
      'def admit(count, limit):\n    return count < limit'
    ),
    fn(
      'free(capacity, used)',
      'Repair the function. Return remaining capacity, clamped to zero. Keep the example assertion.',
      'Fix the order of the subtraction and handle overbooking.',
      [
        [5, 1, 4],
        [0, 0, 0],
        [4, 6, 0],
      ],
      'def free(capacity, used):\n    return used - capacity\n\nassert free(5, 1) == 4'
    ),
    script(
      'Write assert statements for the supplied admit(n). It accepts integers 0 through 8 inclusive. Catch versions that reject 8, allow negatives, or accept 9.',
      'Use assert admit(n) for allowed groups and assert not admit(n) for rejected groups.',
      ['0 <= n <= 8', '0 <= n < 8', 'n <= 8', '0 <= n <= 9'].map((expr, i) => ({
        inject: 'def admit(n):\n    return ' + expr,
        reject: i > 0,
        label: [
          'Valid implementation',
          'Rejects a full load',
          'Accepts negative counts',
          'Allows one extra rider',
        ][i],
      })),
      '# admit is supplied by the relay\n',
      { m: ['assert '] }
    )
  ),

  node(
    'Launch Codes',
    'Command-line programs',
    'The lunar crew has no editor. They need a tool they can run from a terminal with different filenames every shift.',
    'sys.argv is the list of command-line words. The first is the program name. Read arguments starting at index 1. Use a main function so other scripts can import your work without running it.',
    'import sys\n\ndef main():\n    path = sys.argv[1]\n    print(path)\n\nif __name__ == "__main__":\n    main()',
    'The crew can run your tools on their own. Now we have one chance to open the reserve.',
    script(
      'Print the first command-line argument in uppercase.',
      'Read sys.argv[1]. Treat it as a string.',
      [
        { argv: ['dock'], x: 'DOCK' },
        { argv: ['Selene', 'skip'], x: 'SELENE' },
      ],
      'import sys\n'
    ),
    script(
      'Read two numeric arguments. Print their sum. If the count of arguments is wrong, print USAGE instead.',
      'Check len(sys.argv) before indexing. Include the filename when counting.',
      [
        { argv: ['2', '19'], x: '21' },
        { argv: ['1'], x: 'USAGE' },
        { argv: [], x: 'USAGE' },
        { argv: ['-3', '4'], x: '1' },
        { argv: ['3', '4', '5'], x: 'USAGE' },
      ]
    ),
    script(
      'Write a script that takes an input filename and output filename. Count nonblank input lines and write the decimal count to the output file, without a newline.',
      'Unpack sys.argv[1:] into two names. Use str(count) when writing.',
      [
        { argv: ['crew.txt', 'size.txt'], files: { 'crew.txt': 'Ty\n \nLee\n' }, x: '2' },
        { argv: ['a.log', 'size.txt'], files: { 'a.log': '' }, x: '0' },
        { argv: ['flight', 'count'], files: { flight: '1\nB\nC' }, x: '3' },
      ],
      '',
      { outputArg: 1 }
    )
  ),

  node(
    'The Lunar Vault',
    'Final operation · dispatch.py',
    'The vault is open. Every outpost needs oxygen. Write one dispatch tool the crew can keep using after our signal fades.',
    'Build two functions, then wire them into a standalone command. The final editor carries both functions forward. Use the field guide for any earlier example. Your finished program and sample data can leave with you.',
    'python dispatch.py requests.csv stock.json plan.json',
    'The last convoy reaches the far crater. One by one, the settlement lights come back. “Ghost, we can breathe again.”',
    fn(
      'read_requests(path)',
      'Read the CSV at path with zone and units columns. Trim and uppercase zone names. Sum positive integers by zone. Ignore blank zones and invalid units. Return a dictionary.',
      'Use csv.DictReader. Catch ValueError around int, then accumulate with .get.',
      [
        ['requests.csv', { NORTH: 9, 'BAY, A': 2 }],
        ['in.csv', {}],
        ['r.csv', { RIDGE: 8 }],
      ],
      ''
    ),
    fn(
      'plan(needs, stock)',
      'Return a list of dictionaries with zone and units for positive shortfalls only. Missing stock means zero. Largest shortage first, then zone alphabetically.',
      'Sort by a pair of keys, (-row["units"], row["zone"]). Start with the shortages logic from Rendezvous.',
      [
        [
          { B: 3, A: 5, C: 8, D: 4 },
          { A: 2, C: 1, D: 9 },
          [
            { zone: 'C', units: 7 },
            { zone: 'A', units: 3 },
            { zone: 'B', units: 3 },
          ],
        ],
        [{}, {}, []],
        [{ A: 8 }, { A: 8 }, []],
        [{ Z: 1 }, {}, [{ zone: 'Z', units: 1 }]],
      ],
      ''
    ),
    script(
      'Finish dispatch.py. Read the three command-line paths in order. Load requests from CSV and stock from a JSON dictionary. Write the plan list as JSON to the third path. Support different filenames, empty input and ties.',
      'Unpack sys.argv[1:]. Call read_requests, json.load, plan and json.dump in that order. Check the first two functions if a case fails.',
      [
        {
          argv: ['requests.csv', 'stock.json', 'plan.json'],
          files: {
            'requests.csv': 'zone,units\n North ,4\nnorth,5\n"Bay, A",2\nridge,?\n',
            'stock.json': '{"NORTH": 3}',
          },
          x: [
            { zone: 'NORTH', units: 6 },
            { zone: 'BAY, A', units: 2 },
          ],
        },
        {
          argv: ['in.csv', 's.json', 'out.json'],
          files: { 'in.csv': 'units,zone\n0,ALPHA\n3,   \nbad,B\n-2,C\n', 's.json': '{}' },
          x: [],
        },
        {
          argv: ['calls.csv', 'supply.json', 'dispatch.json'],
          files: {
            'calls.csv': 'zone,units\nz,4\nA,1\n a ,2\nC,7\nX,2\nA,-1\n',
            'supply.json': '{"Z":1,"X":3}',
          },
          x: [
            { zone: 'C', units: 7 },
            { zone: 'A', units: 3 },
            { zone: 'Z', units: 3 },
          ],
        },
        { argv: ['r', 's', 'p'], files: { r: 'zone,units\n', s: '{}' }, x: [] },
      ],
      '',
      { outputArg: 2, format: 'json' }
    )
  ),
];

fieldwork[6].steps[0].m = ['\\[.* for .* in '];
fieldwork[15].steps[1].m = ['assert '];
const finale = fieldwork.at(-1).steps;
finale[0].cases.forEach((test, i) => {
  test.files =
    i < 2
      ? { [test.args[0]]: Object.values(finale[2].cases[i].files)[0] }
      : { 'r.csv': 'zone,units\nridge,8\nridge,-2\n' };
});
