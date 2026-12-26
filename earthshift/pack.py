"""Embed the glyph atlas and station ambience in the WebAssembly build."""
from pathlib import Path

out = Path("build")
out.mkdir(exist_ok=True)
with (out / "embedded.h").open("w", encoding="ascii") as header:
    for key, asset in (("face", "assets/type.bin"), ("amb", "assets/deck.s8")):
        data = Path(asset).read_bytes()
        print(f"static const unsigned char {key}Data[] =", file=header)
        for i in range(0, len(data), 1024):
            row = "".join(f"\\x{v:02x}" for v in data[i:i + 1024])
            print(f'"{row}"', file=header)
        print(";", file=header)
