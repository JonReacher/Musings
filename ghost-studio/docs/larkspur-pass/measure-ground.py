"""Measure peak translation correlation on lossless overhead forest captures."""
import sys
from pathlib import Path
from PIL import Image
import numpy as np
from scipy.ndimage import gaussian_filter
from scipy.signal import fftconvolve


def repetition(file):
    with Image.open(file) as image:
        if image.format != 'PNG':
            raise ValueError('Use a lossless PNG from the ground capture script')
        gray = np.array(image.convert('L'), dtype=np.float32)
    h, w = gray.shape
    if (w, h) != (1152, 864):
        raise ValueError("Expected an unscaled 1152 x 864 overhead PNG")
    band = gaussian_filter(gray, .68) - gaussian_filter(gray, 6.)
    energy = np.mean(band ** 2)
    if energy <= 0:
        raise ValueError("Flat image has no measurable texture")
    c = fftconvolve(band, band[::-1, ::-1], mode='full')
    x, y = np.meshgrid(np.arange(1-w, w), np.arange(1-h, h))
    radius = np.hypot(x, y)
    c /= (w - abs(x)) * (h - abs(y)) * energy
    c[(radius < 40) | (radius > 410) | (y < 0)] = 0
    row, col = np.unravel_index(c.argmax(), c.shape)
    print(f'{file}   peak {c[row, col]:.3f}   offset ({x[row, col]}, {y[row, col]}) px')


if __name__ == '__main__':
    ref = Path(__file__).resolve().parents[3] / 'reference/studies'
    inputs = sys.argv[1:]
    if not inputs:
        if not (ref / 'before-cpu-top.png').is_file():
            sys.exit('Usage: python3 measure-ground.py path/to/cpu-top.png [more-top-images...]')
        inputs = [ref / 'before-cpu-top.png', ref / 'after-cpu-top.png']
    for path in inputs:
        repetition(path)
