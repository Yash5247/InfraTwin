import json
import re
import sys
from pathlib import Path

values = json.loads(Path(sys.argv[1]).read_text())
output = Path(sys.argv[2])
root = Path(__file__).resolve().parent

for source in root.rglob("*.tmpl"):
    content = source.read_text()

    for key, value in values.items():
        content = content.replace(f"@@{key}@@", value)

    if re.search(r"@@[A-Z_]+@@", content):
        raise ValueError(f"Missing configuration: {source.name}")

    relative = source.relative_to(root).with_suffix("")
    destination = output / relative
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(content)

    print(f"Rendered: {relative}")
