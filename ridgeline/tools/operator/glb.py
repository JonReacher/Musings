"""Packed glTF streams used by the two Ghost Commander source rigs."""

import json
import struct
from io import BytesIO
from pathlib import Path

import numpy as np
from PIL import Image


TYPES = {5121: 'u1', 5123: '<u2', 5125: '<u4', 5126: '<f4'}
COLUMNS = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}


class GLB:
    def __init__(self, path):
        raw = Path(path).read_bytes()
        length = struct.unpack_from('<I', raw, 12)[0]
        self.doc = json.loads(raw[20:20+length])
        self.binary = memoryview(raw)[28+length:]

    def view(self, index):
        view = self.doc['bufferViews'][index]
        start = view.get('byteOffset', 0)
        return self.binary[start:start+view['byteLength']]

    def stream(self, index):
        desc = self.doc['accessors'][index]
        shape = (desc['count'], COLUMNS[desc['type']])
        return np.frombuffer(self.view(desc['bufferView']), dtype=TYPES[desc['componentType']],
                             count=shape[0]*shape[1], offset=desc.get('byteOffset', 0)).reshape(shape)

    def image(self, index):
        view = self.doc['images'][index]['bufferView']
        return Image.open(BytesIO(self.view(view)))
